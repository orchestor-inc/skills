---
name: orchestor-setup
description: >-
  Orchestor の CLI、MCP、エージェント用スキルを導入・接続し、設定の問題を診断します。
  使う場面: 「install the Orchestor CLI」「sign in to Orchestor」「select a workspace」「connect Orchestor MCP」「install Orchestor skills」「fix orc status」「Orchestor をセットアップして」「ワークスペースを切り替えて」。
  組み合わせ: orchestor-text-to-speech（接続後に音声を処理）。
  使わない場面: 画像や動画の生成（orchestor-generate）、既存動画の編集（orchestor-video-edit）。
version: 1.1.2
metadata:
  version: 1.1.2
license: MIT
argument-hint: "[cli|mcp|skills|status] [agent-or-workspace]"
allowed-tools: Bash
---

# Orchestor セットアップ

Orchestor CLI のインストール、ホスト型 MCP サーバーへの接続、スキルの導入、既存環境の診断を行います。認証情報ファイルやキーは開いたり、読み取ったり、表示したりしません。ブラウザーでの認可、または CI からのシークレット注入を使い、診断に必要な状態だけを報告します。

## 早見表

| やりたいこと | コマンド・方法 | 補足 |
| --- | --- | --- |
| CLI をインストールする | 公式インストーラー | OS 向けに公開されたものを使います。 |
| 一度にまとめて設定する | `orc init --skills --mcp` | サインイン、ワークスペースの保存、スキルの導入、対応エージェントへの MCP の設定を行います。 |
| CLI にサインインする・状態を確認する | `orc auth login`、`orc status` | 手元ではブラウザー、CI では `ORCHESTOR_API_KEY` を使います。 |
| ワークスペースを選ぶ | `orc workspaces list`、`orc workspace use` | 実際に選ばれたワークスペースを `orc status` で確認します。 |
| エージェントを MCP に接続する | `orc setup mcp` | `.mcp.json` にホスト型 MCP を追加します。Claude Desktop では `--target claude-desktop` が表示する URL を「Settings → Connectors」で追加します。 |
| 公開スキルを導入する | `npx skills@latest add orchestor-inc/skills` | 1 つだけ導入する場合は `--skill`、更新には `npx skills update` を使います。 |
| CLI 同梱のスキルを管理する | `orc setup skills` | `--status` で同梱内容と導入状態を確認します。 |

## 手順

1. **接続方法を確認する。** [セットアップ](references/core-setup.md) を一度読みます。CLI、ホスト型 MCP、スキルのうち、何が必要かを確認します。**進む条件** — 依頼に合う方法が決まっていること。
2. **依頼内容と現在の状態を確認する。** クライアント、プロジェクト、ワークスペース、秘密情報を含まない状態表示を確認します。未確定の項目だけを最大 4 問まで尋ね、各問に 2〜4 個の選択肢と推奨案を示します。例えば 1 リポジトリだけで使うならプロジェクト単位を勧め、複数プロジェクトで使うならユーザー単位を選択肢にします。無人実行で推奨設定を使う場合は記録します。**進む条件** — 既定のワークスペースを変更したり、既存の設定項目を置き換えたりする前に、対象範囲を確認できていること。無人実行では対話式のサインインを保留にします。
3. **計画する。** 設定先やインストール範囲を決めます。CLI とワークスペースの設定では `orc status --json` と `orc workspaces list --json` を使います。同梱スキルの一覧は `orc setup skills --agent claude-code --status` のエージェント名を依頼に合わせて確認します。既存の設定項目は保持します。**進む条件** — 選んだクライアントについて文書化された設定先を使い、完了済みの手順を省いていること。
4. **費用を確認する。** セットアップは無料です。**進む条件** — CLI は `orc status --json`、ホスト型 MCP は `image_models_list` で接続を確認すること。
5. **設定する。** 依頼に従い、インストール、サインイン、ワークスペースの選択、スキルの変更を行います。Claude Code のプロジェクトに MCP を設定するには `orc setup mcp` を使います。まとめて設定する場合は `orc init --skills --mcp` を使います。**進む条件** — 各手順の完了を確認できているか、ブラウザーや管理者による保留中の操作が特定できていること。
6. **結果を確認する。** CLI の設定後は `orc status` を確認します。ホスト型 MCP は OAuth 後にエージェントから画像モデルの一覧を取得します。スキルの導入後は、指定した範囲でエージェントがスキルを検出することを確認します。**進む条件** — 各確認の結果を合格、失敗、保留のいずれかで記録していること。
7. **修正する。** 診断表から原因の設定を特定して変更し、その都度、状態を確認します。修正は 3 回で打ち切ります。**終了条件** — 確認済みの結果を残し、未解決の原因を報告します。
8. **結果を報告する。** 下記の書式を使います。**完了条件** — 選んだワークスペース、実施した確認、保留中の手順を示すこと。認証情報や生の JSON は含めません。

## CLI のインストールとサインイン

macOS または Linux では公式インストーラーを使います。

```bash
curl -fsSL https://orchestor.io/install | sh
```

Windows では、環境のアーキテクチャに合うリリースを使用します。[CLI のインストールガイド](https://www.orchestor.io/docs/en/cli/installation) を参照します。

npm パッケージは `npx @orchestor-inc/cli --version` のように直接実行できます。実行ファイルは `orc` の 1 つです。

まとめて設定するには `orc init --skills --mcp` を使います。サインインして既定のワークスペースを保存し、対応エージェントにスキルとホスト型 MCP を設定します。対話なしで実行する場合は、`wks_example` を選んだ ID に置き換えてください。

```bash
orc init --skills --mcp
orc init --workspace wks_example --agent claude-code --skills --mcp --non-interactive
```

対話式のセッションでは、ブラウザーで CLI を認可します。アクセスできるワークスペースを一覧表示し、`wks_example` を選んだ ID に置き換えてから、最終的な選択を確認します。

```bash
orc auth login
orc workspaces list
orc workspace use wks_example
orc status
```

CI では、シークレットストアからジョブの環境変数 `ORCHESTOR_API_KEY` を注入します。特定のワークスペースを選ぶ必要がある場合は `ORCHESTOR_WORKSPACE_ID` を設定します。同じ実行環境で `orc status` を確認します。認証情報が未設定または無効なら、状態を伝え、管理者に注入設定の修正を依頼します。

## MCP とスキル

CLI 0.7.1 以降を使い、Claude Code のプロジェクトディレクトリで実行します。

```bash
orc setup mcp
```

既定の `--target project` は、`.mcp.json` の `mcpServers.orchestor` に `{"type":"http","url":"https://mcp.orchestor.io/mcp"}` を追加します。以前の設定が残っている可能性がある場合も、このコマンドを実行します。別の `orchestor` 設定がある場合は、ファイルを変更せずに終了コード `1` を返します。その場合は、秘密情報を伏せた `orchestor` 項目の差分を示し、利用者に承認を求めます。承認後に、その項目だけを手動で編集します。

Claude Desktop では、`orc setup mcp --target claude-desktop` が表示する URL を「Settings → Connectors」で追加します。Codex と Cursor では、`orc init --skills --mcp` でまとめて設定するか、[エージェント別の手動設定](references/agents.md) に従います。クライアントから OAuth を完了し、ブラウザーで MCP のワークスペースを選びます。CLI のワークスペース設定は CLI の呼び出しに適用されます。

公開リポジトリのスキルをまとめて選ぶ場合は 1 行目、1 つだけ導入する場合は 2 行目を使います。導入済みの公開スキルは更新コマンドを使います。

```bash
npx skills@latest add orchestor-inc/skills
npx skills@latest add orchestor-inc/skills --skill orchestor-text-to-speech
npx skills update
```

CLI の同梱スキルを使う場合は、先に利用できるスキル名を確認します。次の 2 つのコマンドで、同梱の `orchestor-generate` を導入する操作と、Claude Code 用リンクを外す操作をそれぞれプレビューします。依頼された変更の範囲を確認してから `--dry-run` を外し、変更後に状態を再確認します。

```bash
orc setup skills --agent claude-code --status
orc setup skills --agent claude-code --only orchestor-generate --dry-run
orc setup skills --agent claude-code --only orchestor-generate --uninstall --dry-run
```

`--agent` で対象を選び、`--only` でスキル名をカンマ区切りで指定します。エージェントを明示した場合、既定の対象はプロジェクトです。ユーザー単位にするには `--global` を加えます。アンインストールで外れるのはエージェント用リンクです。共有ディレクトリのコピーは引き続き検出されることがあります。

## 納品

```text
**<設定対象> × n** — <設定ファイルのパスまたは接続先 URL>
- モデル: 該当なし · 費用: 0 クレジット · ジョブ: 該当なし
- 確認済み: <CLI、ワークスペース、MCP、スキルのうち確認できた項目>
- 残っている問題: <保留中の手順またはなし>
```

利用者の言語で返します。複数の設定を依頼された場合は、対象ごとに報告します。OAuth や状態確認が済んでいない項目は保留と記載します。

## エラー

| 状態の項目 | 確認すること |
| --- | --- |
| `credential.status` | `unconfigured` なら、手元ではブラウザーでサインインし、CI ではシークレットを注入します。`invalid` なら、再認可の前に接続先と現在の認証情報の取得元を確認します。 |
| `base_url.value` と `base_url.source` | 想定外のホストが選ばれている場合は、フラグ、環境変数、保存済みの設定のどれが反映されているかを確認します。 |
| `workspace.id` と `workspace.source` | 既定値を変更する前に、優先されている設定を確認します。`orc workspaces list` でアクセスできる ID を選びます。 |
| `connection.status` | `connected` は CLI の認証情報が有効と確認された状態です。`unconfirmed` なら、接続先とネットワークからの到達性を確認します。MCP はクライアントから別途確認します。 |

詳しくは [トラブルシューティング](references/troubleshooting.md) を参照します。CLI や API に共通するエラーは [エラー対応](references/core-errors.md) を読みます。

## よくある間違い

- サインインの診断のために、キーや認証情報ファイルの内容を表示する。
- 環境変数やプロジェクトの設定が優先されている状態で、保存済みのワークスペースだけを変更する。
- MCP の設定項目があるだけで OAuth が完了していると判断する。
- 公開リポジトリにしかないスキルを CLI の同梱インストーラーで導入しようとする。
- エージェント用リンクの解除によって共有コピーも削除されると判断する。

## 参照資料

- インストールや接続方法を選ぶ前に [セットアップ](references/core-setup.md) を読みます。
- CLI や API に共通する失敗に対処する前に [エラー対応](references/core-errors.md) を読みます。
- MCP を接続したり、導入範囲を決めたりする前に [エージェント別の設定とパス](references/agents.md) を読みます。
- 状態表示、OAuth、スキルの検出を診断する前に [トラブルシューティング](references/troubleshooting.md) を読みます。
