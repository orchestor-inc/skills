import { spawnSync } from 'node:child_process';

const booleanGlobals = [
  'json', 'pretty', 'raw', 'no-pager', 'dry-run', 'yes', 'stdin',
  'from-stdin', 'page-all', 'timing', 'readonly', 'wrap-untrusted', 'help',
];
const valueGlobals = ['format', 'field', 'fields', 'output', 'workspace', 'api-url'];
export const globalFlags = new Map([
  ...booleanGlobals.map(name => [name, { type: 'boolean' }]),
  ...valueGlobals.map(name => [name, { type: 'string' }]),
]);

// Read shell words without executing expansions or evaluating the shell.
export function shellWords(source) {
  const words = [];
  let word = '';
  let quote = '';
  let started = false;
  let literal = false;
  let expansion = false;
  let continued = false;
  const push = () => {
    if (started) words.push({ value: word, literal, expansion });
    word = '';
    started = literal = expansion = false;
  };

  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    const next = source[index + 1];
    if (char === '\\' && quote !== "'") {
      if (next === undefined) {
        continued = true;
        break;
      }
      if (!quote || /[$`"\\\n]/.test(next)) {
        if (next !== '\n') {
          started = true;
          word += next;
        }
        index++;
        continue;
      }
    }
    if (quote) {
      if (char === quote) quote = '';
      else {
        if (quote === '"' && /[$`]/.test(char)) expansion = true;
        word += char;
      }
      continue;
    }
    if (char === '#' && !started) break;
    if (char === '"' || char === "'") {
      if (!started) literal = true;
      started = true;
      quote = char;
      continue;
    }
    if (/\s/.test(char)) {
      push();
      continue;
    }
    if (char === '<' && /^<[\w.-]+>/.test(source.slice(index))) {
      const placeholder = /^<[\w.-]+>/.exec(source.slice(index))[0];
      word += placeholder;
      started = expansion = true;
      index += placeholder.length - 1;
      continue;
    }
    if (';|&()<>`'.includes(char) || (char === '$' && next === '(')) {
      push();
      const value = char === '$' ? source.slice(index, ++index + 1) : char;
      words.push({ value, operator: true });
      continue;
    }
    if (/[$*?\[\]{}~]/.test(char)) expansion = true;
    word += char;
    started = true;
  }
  push();
  return { words, quote, continued };
}

export function orcBinary() {
  const { words, quote, continued } = shellWords(process.env.ORC_BIN || 'orc');
  if (!words.length || quote || continued || words.some(word => word.operator || word.expansion)) {
    throw new Error('ORC_BIN must contain an executable and literal arguments. Expand environment variables before setting it.');
  }
  return words.map(word => word.value);
}

export function runOrc([binary, ...prefix], args, input = '') {
  return spawnSync(binary, [...prefix, ...args], {
    encoding: 'utf8',
    input,
    maxBuffer: 16 * 1024 * 1024,
    timeout: 60_000,
  });
}

export function* fencedLines(markdown) {
  const lines = markdown.split(/\r?\n/);
  let fence;
  let command;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const boundary = /^\s*(`{3,}|~{3,})(.*)$/.exec(line);
    if (!fence) {
      fence = boundary?.[1];
      continue;
    }
    if (boundary?.[1][0] === fence[0] && boundary[1].length >= fence.length && !boundary[2].trim()) {
      if (command) yield command;
      fence = command = undefined;
      continue;
    }
    const value = line.trim().replace(/^\$\s+/, '');
    const previous = command;
    command = {
      line: previous?.line ?? index + 1,
      source: previous ? previous.source.slice(0, -1) + value : value,
      multiline: Boolean(previous),
    };
    const { words, continued } = shellWords(command.source);
    if (!continued) {
      const [first, second, marker] = words.slice(-3);
      if (first?.operator && first.value === '<' && second?.operator && second.value === '<' &&
          marker && /^\w+$/.test(marker.value)) {
        const end = lines.indexOf(marker.value, index + 1);
        if (end !== -1 && !lines.slice(index + 1, end).some(line => /^\s*(?:`{3,}|~{3,})\s*$/.test(line))) {
          command.stdin = lines.slice(index + 1, end).join('\n') + '\n';
          index = end;
        }
      }
      yield command;
      command = undefined;
    }
  }
  if (command) yield command;
}

export function* orcInvocations(words) {
  let start = 0;
  for (let end = 0; end <= words.length; end++) {
    if (end < words.length && !words[end].operator) continue;
    let first = start;
    while (/^[A-Za-z_]\w*=/.test(words[first]?.value ?? '') || ['env', 'command'].includes(words[first]?.value)) first++;
    if (first < end && words[first].value === 'orc' && !words[first].literal) {
      yield { words: words.slice(first, end), start: first, end, standalone: first === 0 && end === words.length };
    }
    start = end + 1;
  }
}

export function inspectCommand(words, commands) {
  const args = words.map(word => word.value);
  // These are entry-point options, not commands returned by agent-help.
  if (args.length === 2 && ['--help', '--version'].includes(args[1])) {
    return { command: args.join(' '), issues: [], flags: new Map() };
  }
  const issues = [];
  let length = args.length;
  while (length > 1 && !Object.hasOwn(commands, args.slice(0, length).join(' '))) length--;
  const command = args.slice(0, length).join(' ');
  if (length === 1) {
    // `orc <namespace> [<sub>] --help` is valid when the prefix names a namespace in the snapshot.
    const prefix = args.filter(arg => !arg.startsWith('-')).join(' ');
    if (args.includes('--help') && Object.keys(commands).some(name => name.startsWith(`${prefix} `))) {
      return { command: prefix, issues: [], flags: new Map() };
    }
    return { issues: [['unknown-command', `Unknown command: ${args.join(' ')}`]] };
  }
  const contract = commands[command];
  const supported = new Map([...globalFlags, ...contract.flags.map(flag => [flag.name, flag])]);
  const flags = new Map();
  let positionals = 0;
  let options = true;
  for (let index = length; index < args.length; index++) {
    const arg = args[index];
    if (options && arg === '--') {
      options = false;
      continue;
    }
    const flag = options && /^--([^=]+)(?:=(.*))?$/s.exec(arg);
    if (!flag) {
      positionals++;
      continue;
    }
    const [, name, inline] = flag;
    const option = supported.get(name);
    if (!option) issues.push(['unknown-flag', `${command} has no --${name} flag`]);
    const next = args[index + 1];
    const takesNext = option?.type !== 'boolean' && next !== undefined
      && (words[index + 1].literal || !next.startsWith('--'));
    flags.set(name, inline ?? (takesNext ? args[++index] : true));
  }
  if (positionals > contract.args.length) {
    issues.push(['unknown-command', `${command} has unexpected positional input: ${args.slice(length).join(' ')}`]);
  }
  return { command, issues, flags };
}
