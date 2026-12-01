[English](README.md) | 日本語

# Orchestor Agent Skills — Claude Code・Codex・Cursor で AI 動画と画像を生成する

Orchestor のエージェント向けスキルです。テキストから動画（text-to-video）、画像から動画（image-to-video）、AI 画像生成、商品写真、動画編集（高解像度化、字幕、縦横比の変更、リップシンク）、読み上げ（text-to-speech）、音楽、吹き替え、動きの転写による Remix、タイムラインでの動画の組み立てを扱います。Seedance 2.5、Kling、Veo 3.1、Nano Banana 2.1、GPT Image 2.6、Seedream、MAGI-2 などのモデルを `orc` CLI またはホスト型 MCP で使い、有料の生成の前に必ずクレジットを見積もり、結果を確認してから返します。

```bash
npx skills@latest add orchestor-inc/skills
```

[エージェントの設定](https://www.orchestor.io/docs/agent-setup) · [スキルのリファレンス](https://www.orchestor.io/docs/agent-resources/skills) · [llms.txt](https://www.orchestor.io/llms.txt) · [インストールガイド](INSTALL.ja.md) · [クックブック](COOKBOOK.ja.md)

## スキルを選ぶ

| スキル | 使う場面 |
| --- | --- |
| [orchestor-generate](skills/orchestor-generate/SKILL.ja.md)<br>画像生成・画像編集・text-to-video・image-to-video | 画像や動画を生成する、参考画像を使って編集する、最初と最後の画像を指定して動画にする。 |
| [orchestor-product-photoshoot](skills/orchestor-product-photoshoot/SKILL.ja.md)<br>AI 商品写真 | 商品写真をもとに、商品の細部を変えずに白背景や使用シーンの画像を作る。 |
| [orchestor-video-edit](skills/orchestor-video-edit/SKILL.ja.md)<br>AI 動画編集・高解像度化・字幕・リップシンク | 動画のトリミング、高解像度化、縦横比の変更、字幕やフィルターの追加、背景除去、人物写真の動画化を行う。 |
| [orchestor-audio](skills/orchestor-audio/SKILL.ja.md)<br>読み上げ・声の変換・文字起こし・音楽・吹き替え | 読み上げ、声の変換、文字起こし、音楽生成、吹き替えを行う。 |
| [orchestor-remix](skills/orchestor-remix/SKILL.ja.md)<br>動きの転写と動画の Remix | 参考動画を取り込む、別の被写体に動きを移す、スタイル変換用のプリセットを探す。 |
| [orchestor-timeline](skills/orchestor-timeline/SKILL.ja.md)<br>動画の組み立てと音声編集 | クリップ、ナレーション、音楽をまとめる、音声の区間を編集する、動画を小窓で重ねる。 |
| [orchestor-setup](skills/orchestor-setup/SKILL.ja.md)<br>CLI・MCP・スキルの設定 | スキルの導入・更新、サインイン、ワークスペースの選択、MCP の接続を行う。 |

## インストール

使うエージェントに合わせて、いずれかの方法を選びます。エージェント別のインストール先と接続手順は [インストールガイド](INSTALL.ja.md) を参照してください。

<details open>
<summary>スキルインストーラー</summary>

```bash
npx skills@latest add orchestor-inc/skills
npx skills@latest add orchestor-inc/skills --skill orchestor-generate
```

1 つ目のコマンドでは一覧から選べます。2 つ目は指定したスキルだけをインストールします。

</details>

<details>
<summary>Claude Code プラグイン</summary>

```bash
claude plugin marketplace add orchestor-inc/orchestor-plugin
claude plugin install orchestor@orchestor
```

プラグインを再読み込みし、`/mcp` で Orchestor へのアクセスを許可します。プラグインには特定のバージョンのスキルが同梱されています。

</details>

<details>
<summary>Codex または Cursor</summary>

[プラグインインストーラー](https://github.com/orchestor-inc/orchestor-plugin#installation) を実行し、表示される一覧から Codex または Cursor を選びます。プラグインには Node.js 24 以上が必要です。

```bash
npx plugins add orchestor-inc/orchestor-plugin
```

スキルだけを入れる場合は、使うエージェントに対応するコマンドを実行します。

```bash
npx skills@latest add orchestor-inc/skills --agent codex
npx skills@latest add orchestor-inc/skills --agent cursor
```

</details>

<details>
<summary>Orchestor CLI に同梱のスキル</summary>

```bash
orc setup skills
```

インストール済みの CLI に同梱されたスキルを導入します。状態は `orc setup skills --status` で確認できます。

</details>

<details>
<summary>手動コピー</summary>

このリポジトリからスキルのディレクトリを丸ごとコピーします。Claude Code の場合は次のとおりです。

```bash
mkdir -p ~/.claude/skills
cp -R skills/orchestor-generate ~/.claude/skills/
```

</details>

## よく使うコマンド

| やりたいこと | CLI コマンド |
| --- | --- |
| 接続状態を確認する | `orc status` |
| 画像・動画モデルの一覧を見る | `orc image models list` / `orc video models list` |
| 画像・動画を生成する | `orc image generate` / `orc video generate` |
| 見積もりとジョブの確認 | `orc estimate` で見積もり、投入後は `orc jobs status` / `orc jobs result` |
| 動画を編集する | `orc video trim` / `orc video upscale` |
| 読み上げ・文字起こしをする | `orc tts generate` / `orc stt transcribe` |
| 参考動画を取り込む・リミックスする | `orc media-imports create` / `orc remix motion-transfer` |
| 動画の構成を確認して書き出す | `orc timeline plan` / `orc timeline render` |

エージェントに「この商品写真から白背景の画像を 3 枚作って。パッケージとラベルはそのままにして」と頼んでみてください。スキルを組み合わせる 6 つの例は [クックブック](COOKBOOK.ja.md) にあります。

## 更新

スキルインストーラーで導入した場合は `npx skills update` を実行します。プラグインはエージェント側で更新します。CLI に同梱のスキルは CLI を更新してから `orc setup skills` を再実行します。

## ドキュメント

- [CLI](https://www.orchestor.io/docs/en/cli)
- [MCP](https://www.orchestor.io/docs/en/mcp)
- [モデル](https://www.orchestor.io/docs/en/models)
- [エージェント向けスキル](https://www.orchestor.io/docs/en/agent-resources/skills)
- [エラー](https://orchestor.io/docs/errors)

[MIT ライセンス](LICENSE)
