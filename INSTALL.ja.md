[English](INSTALL.md) | 日本語

# Orchestor スキルのインストール

エージェントごとに、スキルの導入方法を 1 つ選びます。ホスト型 MCP に接続するか、エージェントを実行する環境で CLI をセットアップしてください。

## クイックスタート

プロジェクト内でスキルインストーラーを実行します。個別に選ぶ場合は `--skill orchestor-generate` を追加します。

```bash
npx skills@latest add orchestor-inc/skills
```

CLI、スキル、ホスト型 MCP をまとめて設定するには、CLI をインストールして `orc init --skills --mcp` を実行します。サインインしてワークスペースを保存し、対応エージェントにスキルとホスト型 MCP を設定します。

```bash
curl -fsSL https://orchestor.io/install | sh
orc init --skills --mcp
```

npm パッケージは `npx @orchestor-inc/cli --version` のように直接実行できます。実行ファイルは `orc` の 1 つです。バージョンを指定する場合は `npx @orchestor-inc/cli@0.7.1 --version` を使います。

同じ手順を 1 つずつ行う場合は、次のとおりです。

```bash
curl -fsSL https://orchestor.io/install | sh
orc auth login
orc status
orc workspaces list
orc workspace use WORKSPACE_ID
```

`WORKSPACE_ID` を、アクセスできるワークスペースの ID に置き換えます。CI ではシークレットストアから `ORCHESTOR_API_KEY` を渡し、`--workspace` で対象を指定します。

## ホスト型 MCP への接続

CLI 0.7.1 以降を使い、Claude Code のプロジェクトディレクトリで `orc setup mcp` を実行します。Codex や Cursor でまとめて設定する場合は、`orc init --skills --mcp` に `--agent codex` または `--agent cursor` を追加して対象を選びます。

| コマンド | 実行結果 |
| --- | --- |
| `orc setup mcp` または `orc setup mcp --target project` | プロジェクトの `.mcp.json` の `mcpServers.orchestor` に `{"type":"http","url":"https://mcp.orchestor.io/mcp"}` を追加します。 |
| `orc setup mcp --target claude-desktop` | ホスト型 MCP の URL を表示します。「Settings → Connectors」でカスタムコネクタとして追加してください。 |

`.mcp.json` に別の `orchestor` 設定がある場合は、ファイルを変更せずに終了コード `1` を返します。秘密情報を伏せた対象項目の差分を示し、利用者の承認を得てから、その項目を手動で編集します。クライアントから OAuth を完了し、ブラウザーでワークスペースを選びます。

## Claude Code

スキルとホスト型 MCP をまとめて導入するには、プラグインを使います。Node.js 24 以上が必要です。

```bash
claude plugin marketplace add orchestor-inc/orchestor-plugin
claude plugin install orchestor@orchestor
```

Claude Code で `/reload-plugins` を実行します。`/mcp` を開いて、Orchestor のワークスペースへのアクセスを許可します。スキルだけを入れた場合は、プロジェクトディレクトリで `orc setup mcp` を実行します。MCP を手動で登録する場合は、Claude Code のコマンドを使います。

```bash
claude mcp add --transport http orchestor https://mcp.orchestor.io/mcp
```

スキルを手動でコピーする場合、プロジェクト単位では `.claude/skills/`、ユーザー単位では `~/.claude/skills/` に配置します。

## Codex

Codex 用のスキルを導入します。

```bash
npx skills@latest add orchestor-inc/skills --agent codex
```

手動の場合は、プロジェクト単位なら `.agents/skills/`、ユーザー単位なら `~/.agents/skills/` に配置します。CLI から Codex を指定した場合も同じ場所を使います。[Codex のスキル配置先](https://developers.openai.com/api/reference/cli)

ホスト型 MCP に手動で接続する場合は、サーバーを追加し、OAuth でアクセスを許可します。

```bash
codex mcp add orchestor --url https://mcp.orchestor.io/mcp
codex mcp login orchestor
```

MCP を設定したら、新しいセッションを開始します。

## Cursor

Cursor 用のスキルを導入します。

```bash
npx skills@latest add orchestor-inc/skills --agent cursor
```

手動の場合、プロジェクト単位では `.cursor/skills/` または `.agents/skills/`、ユーザー単位では `~/.cursor/skills/` または `~/.agents/skills/` に配置します。CLI から Cursor を指定すると `.agents/skills/` が使われます。[Cursor のスキル配置先](https://prod.cursor.com/help/customization/skills)

ホスト型 MCP に手動で接続する場合は、プロジェクトの `.cursor/mcp.json` またはユーザー単位の `~/.cursor/mcp.json` に次の設定を追加します。

```json
{
  "mcpServers": {
    "orchestor": {
      "url": "https://mcp.orchestor.io/mcp"
    }
  }
}
```

Cursor を再読み込みし、MCP 設定画面で認証します。

## その他のエージェント

スキルインストーラーを使います。エージェントが `.agents/skills/` または `~/.agents/skills/` を読む場合は、スキルのディレクトリを丸ごとコピーすることもできます。ホスト型 MCP は `https://mcp.orchestor.io/mcp` をリモート HTTP サーバーとして追加し、OAuth で認証します。[エージェント別の MCP 接続例](https://www.orchestor.io/docs/en/mcp)

## コピーまたは CLI 同梱版からの導入

このリポジトリから、`references/` を含むスキルのディレクトリを丸ごとコピーします。Claude Code の場合は次のとおりです。

```bash
mkdir -p ~/.claude/skills
cp -R skills/orchestor-generate ~/.claude/skills/
```

CLI を導入済みなら、同梱版をインストールできます。`--agent` でエージェントを選びます。ユーザー単位で入れる場合は `--global` を追加します。

```bash
orc setup skills --agent codex
orc setup skills --agent codex --status
```

Codex または Cursor にプラグインを入れる場合は、プラグインインストーラーでエージェントを選びます。対応状況と動作要件はプラグインの README を確認してください。[Orchestor プラグイン](https://github.com/orchestor-inc/orchestor-plugin#installation)

```bash
npx plugins add orchestor-inc/orchestor-plugin
```

## エージェントに渡すインストール用プロンプト

```text
このエージェントで Orchestor を使えるようにしてください。
https://github.com/orchestor-inc/skills/blob/main/INSTALL.ja.md に従ってください。
未導入の場合は、現在のプロジェクトに orchestor-setup と orchestor-generate を入れてください。
利用できる Orchestor MCP 接続があれば使ってください。なければガイドに従い、このエージェントにホスト型 MCP を設定してください。
ホスト型 MCP が利用できない場合は、CLI を設定してください。
既存の MCP 設定と競合する場合は、秘密情報を伏せた差分を示し、置き換える前に承認を求めてください。
サインインやワークスペースの選択が必要になったら知らせてください。
画像モデルの一覧が取得できることを確認してください。生成ジョブの投入や認証情報ファイルの読み取りは不要です。
```

## 確認と更新

エージェントに「このワークスペースで利用できる Orchestor の画像モデルを一覧にして」と頼みます。MCP では `image_models_list`、CLI では `orc image models list --json` を使います。

スキルインストーラーで入れた場合は `npx skills update` を実行します。CLI 同梱版は CLI を更新し、`orc setup skills` を再実行します。手動インストールの場合はリポジトリを更新し、スキルのディレクトリを丸ごと入れ替えます。プラグインはエージェント側で更新します。

## 名前が変わったスキル

| 旧名 | 新名 |
| --- | --- |
| `orchestor-audio` | [orchestor-text-to-speech](skills/orchestor-text-to-speech/SKILL.ja.md) |
| `orchestor-remix` | [orchestor-video-remix](skills/orchestor-video-remix/SKILL.ja.md) |
| `orchestor-timeline` | [orchestor-video-timeline](skills/orchestor-video-timeline/SKILL.ja.md) |

音楽生成は `orchestor-background-music`、動画の吹き替えは `orchestor-video-dubbing` に移りました。

スキルインストーラーを使った場合は、導入したときと同じプロジェクトと範囲で旧名を削除し、新しいスキルを入れます。ユーザー単位で導入した場合は両方のコマンドに `--global` を付けます。

```bash
npx skills remove orchestor-audio orchestor-remix orchestor-timeline
npx skills@latest add orchestor-inc/skills
```

CLI の同梱版を使った場合は、旧名を含む CLI で削除します。その後、新しい名前を含む CLI に更新し、スキルを入れ直します。削除には、導入時に使用した `--agent` や `--global` を指定します。

```bash
orc setup skills --uninstall --only orchestor-audio
orc setup skills --uninstall --only orchestor-remix
orc setup skills --uninstall --only orchestor-timeline
```

```bash
orc init --skills
```

ユーザー単位に入れ直す場合は `orc setup skills --agent <agent> --global` を使います。`--uninstall` はエージェント向けのシンボリックリンクを外します。エージェントが共有の `.agents/skills/` を直接読み込む場合は、その範囲に残った旧名のディレクトリも削除します。

## トラブルシューティング

| 症状 | 対処 |
| --- | --- |
| エージェントがスキルを見つけられない | エージェントごとの配置先に `<skill-name>/SKILL.md` があることを確認し、新しいセッションを開始します。 |
| 同じスキルが 2 つ表示される | 同じ範囲での導入方法を 1 つに絞ります。CLI 同梱版の導入状況は `orc setup skills --status` で確認できます。 |
| MCP の設定はあるが、ワークスペースにアクセスできない | エージェントで OAuth 認証を完了し、対象のワークスペースを選びます。CLI のサインインは別です。 |
| CLI が別のワークスペースを表示する | `orc status` で状態を確認し、`orc workspaces list` に表示されたワークスペースから対象を選びます。 |
| ガイドにある CLI コマンドが見つからない | `orc agent-help` で利用可能なコマンドを確認し、新しい CLI をインストールします。 |
