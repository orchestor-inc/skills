[English](README.md) | 日本語

# Orchestor Agent Skills — Claude Code・Codex・Cursor で AI 動画と画像を生成する

Orchestor のエージェント向けスキルです。テキストから動画（text-to-video）、画像から動画（image-to-video）、AI 画像生成、商品写真、動画編集（高解像度化、字幕、縦横比の変更、リップシンク）、読み上げ（text-to-speech）、音楽、吹き替え、動きの転写による Remix、タイムラインでの動画の組み立てを扱います。Seedance 2.5、Kling、Veo 3.1、Nano Banana 2.1、GPT Image 2.6、Seedream、MAGI-2 などのモデルを `orc` CLI またはホスト型 MCP で使い、有料の生成の前に必ずクレジットを見積もり、結果を確認してから返します。

```bash
npx skills@latest add orchestor-inc/skills
```

[エージェントの設定](https://www.orchestor.io/docs/agent-setup) · [スキルのリファレンス](https://www.orchestor.io/docs/agent-resources/skills) · [llms.txt](https://www.orchestor.io/llms.txt) · [インストールガイド](INSTALL.ja.md) · [クックブック](COOKBOOK.ja.md)

## ジョブスキル

複数の工程を組み合わせて、依頼された成果物を仕上げます。

| スキル | 使う場面 |
| --- | --- |
| [orchestor-ugc-ad-video](skills/orchestor-ugc-ad-video/SKILL.ja.md) | 商品情報と素材から UGC 風の広告動画を作る。 |
| [orchestor-ad-creative-variations](skills/orchestor-ad-creative-variations/SKILL.ja.md) | 広告テスト用に切り口の異なる素材を作る。 |
| [orchestor-video-ad-hooks](skills/orchestor-video-ad-hooks/SKILL.ja.md) | 広告動画の冒頭を複数パターン作る。 |
| [orchestor-product-video-ad](skills/orchestor-product-video-ad/SKILL.ja.md) | 商品写真などの参考素材から広告動画を作る。 |
| [orchestor-ecommerce-image-set](skills/orchestor-ecommerce-image-set/SKILL.ja.md) | 商品ページに必要な画像一式を作る。 |
| [orchestor-youtube-thumbnail](skills/orchestor-youtube-thumbnail/SKILL.ja.md) | YouTube 動画のサムネイルを作る。 |
| [orchestor-faceless-explainer](skills/orchestor-faceless-explainer/SKILL.ja.md) | 映像とナレーションで、話者の顔を出さない解説動画を作る。 |
| [orchestor-talking-avatar](skills/orchestor-talking-avatar/SKILL.ja.md) | 人物画像と原稿から、人物が話す動画を作る。 |
| [orchestor-video-dubbing](skills/orchestor-video-dubbing/SKILL.ja.md) | 口の動きを合わせて動画を吹き替え、翻訳先の言語で字幕を付ける。 |
| [orchestor-social-vertical-video](skills/orchestor-social-vertical-video/SKILL.ja.md) | SNS 向けに縦型の動画を仕上げる。 |
| [orchestor-background-music](skills/orchestor-background-music/SKILL.ja.md) | BGM を作り、必要に応じて動画に重ねる。 |
| [orchestor-captions](skills/orchestor-captions/SKILL.ja.md) | 動画に字幕を付ける（焼き付け、または字幕テキスト）。 |
| [orchestor-voiceover](skills/orchestor-voiceover/SKILL.ja.md) | 台本から尺に合ったナレーションを作る。 |
| [orchestor-storyboard-to-video](skills/orchestor-storyboard-to-video/SKILL.ja.md) | 絵コンテから一貫した動画を作り、つなげる。 |
| [orchestor-landing-hero-video](skills/orchestor-landing-hero-video/SKILL.ja.md) | LP 用のループするヒーロー動画とポスター画像を作る。 |
| [orchestor-brand-asset-pack](skills/orchestor-brand-asset-pack/SKILL.ja.md) | ロゴと配色から SNS やマーケティング用の素材をそろえる。 |
| [orchestor-image-upscale-cutout](skills/orchestor-image-upscale-cutout/SKILL.ja.md) | 画像の背景を除去する、または高解像度化する。 |
| [orchestor-model-comparison](skills/orchestor-model-comparison/SKILL.ja.md) | 同じプロンプトで複数のモデルを比べてから選ぶ。 |
| [orchestor-prompt-improve](skills/orchestor-prompt-improve/SKILL.ja.md) | うまくいかないプロンプトを書き直す。 |
| [orchestor-batch-generate](skills/orchestor-batch-generate/SKILL.ja.md) | 一覧から画像や動画をまとめて生成し、納品用のフォルダにまとめる。 |
| [orchestor-ad-creative-review](skills/orchestor-ad-creative-review/SKILL.ja.md) | 既存の広告を採点し、直す点を優先度順に出す。 |
| [orchestor-ad-reverse-engineer](skills/orchestor-ad-reverse-engineer/SKILL.ja.md) | 広告の構成を分解し、自社商品用のオリジナルの企画を書く。 |
| [orchestor-trend-remix](skills/orchestor-trend-remix/SKILL.ja.md) | 流行の動画の動きを、自社のキャラクターで再現する。 |
| [orchestor-ad-resize-pack](skills/orchestor-ad-resize-pack/SKILL.ja.md) | 承認済みの広告 1 本を、配信面ごとのサイズに展開する。 |
| [orchestor-ad-localization](skills/orchestor-ad-localization/SKILL.ja.md) | 広告を別の市場向けに作り変える（コピー、音声、字幕）。 |
| [orchestor-game-ua-ad](skills/orchestor-game-ua-ad/SKILL.ja.md) | 実際のゲームプレイから、ユーザー獲得用の動画広告を作る。 |
| [orchestor-virtual-try-on](skills/orchestor-virtual-try-on/SKILL.ja.md) | 服やアクセサリーをモデルに着用させた画像を作る。 |
| [orchestor-social-carousel](skills/orchestor-social-carousel/SKILL.ja.md) | 5〜10 枚のカルーセルを、そろった画像とコピーで作る。 |
| [orchestor-article-cover-image](skills/orchestor-article-cover-image/SKILL.ja.md) | 記事のカバー画像と SNS のプレビュー画像を作る。 |
| [orchestor-music-video](skills/orchestor-music-video/SKILL.ja.md) | 権利を持つ曲に合わせて編集した動画を作る。 |
| [orchestor-picture-story](skills/orchestor-picture-story/SKILL.ja.md) | 一貫したキャラクターで絵本のような物語を作る（ナレーションも可）。 |
| [orchestor-podcast-clip-recut](skills/orchestor-podcast-clip-recut/SKILL.ja.md) | ポッドキャストやインタビューから、字幕付きの短い縦動画を切り出す。 |
| [orchestor-character-identity-kit](skills/orchestor-character-identity-kit/SKILL.ja.md) | キャラクターを一貫させるための参照シートを作る。 |
| [orchestor-product-launch-video](skills/orchestor-product-launch-video/SKILL.ja.md) | 30〜60 秒のローンチ動画と縦型の短縮版を作る。 |
| [orchestor-campaign-mockup-set](skills/orchestor-campaign-mockup-set/SKILL.ja.md) | キャンペーンのビジュアルを看板・画面・パッケージに配置して見せる。 |

## コアスキル

生成、編集、設定など、必要な機能を個別に使えます。

| スキル | 使う場面 |
| --- | --- |
| [orchestor-generate](skills/orchestor-generate/SKILL.ja.md)<br>画像生成・画像編集・text-to-video・image-to-video | 画像や動画を生成する、参考画像を使って編集する、最初と最後の画像を指定して動画にする。 |
| [orchestor-product-photoshoot](skills/orchestor-product-photoshoot/SKILL.ja.md)<br>AI 商品写真 | 商品写真をもとに、商品の細部を変えずに白背景や使用シーンの画像を作る。 |
| [orchestor-video-edit](skills/orchestor-video-edit/SKILL.ja.md)<br>AI 動画編集・高解像度化・字幕・リップシンク | 動画のトリミング、高解像度化、縦横比の変更、字幕やフィルターの追加、背景除去、人物写真の動画化を行う。 |
| [orchestor-text-to-speech](skills/orchestor-text-to-speech/SKILL.ja.md)<br>読み上げ・声の変換・文字起こし | 原稿を読み上げる、声を選ぶ、録音の声を変換する、音声を文字起こしする。 |
| [orchestor-video-remix](skills/orchestor-video-remix/SKILL.ja.md)<br>動きの転写と動画のリミックス | 参考動画を取り込む、別の被写体に動きを移す、スタイル変換用のプリセットを探す。 |
| [orchestor-video-timeline](skills/orchestor-video-timeline/SKILL.ja.md)<br>動画の組み立てと音声編集 | クリップ、ナレーション、音楽をまとめる、音声の区間を編集する、動画を小窓で重ねる。 |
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
| 見積もりとジョブの確認 | 該当する `orc <image\|video\|tts\|music> models get <model> --json` の `data.model.pricing` または専用操作の料金で見積もります。送信後は `orc jobs status` と `orc jobs result` で確認します。 |
| 動画を編集する | `orc video trim` / `orc video upscale` |
| 読み上げ・文字起こしをする | `orc tts generate` / `orc stt transcribe` |
| 参考動画を取り込む・リミックスする | `orc media-imports create` / `orc remix motion-transfer` |
| 動画の構成を確認して書き出す | `orc timeline plan` / `orc timeline render` |

エージェントに「この商品写真から白背景の画像を 3 枚作って。パッケージとラベルはそのままにして」と頼んでみてください。スキルを組み合わせる 6 つの例は [クックブック](COOKBOOK.ja.md) にあります。

## 更新

スキルインストーラーで導入した場合は `npx skills update` を実行します。プラグインはエージェント側で更新します。CLI に同梱のスキルは CLI を更新してから `orc setup skills` を再実行します。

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

## ドキュメント

- [CLI](https://www.orchestor.io/docs/en/cli)
- [MCP](https://www.orchestor.io/docs/en/mcp)
- [モデル](https://www.orchestor.io/docs/en/models)
- [エージェント向けスキル](https://www.orchestor.io/docs/en/agent-resources/skills)
- [エラー](https://orchestor.io/docs/errors)

[MIT ライセンス](LICENSE)
