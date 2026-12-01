---
name: orchestor-ad-resize-pack
description: >-
  承認済みの画像または動画広告を配信面ごとのサイズに展開し、納品一覧を作成します。
  使う場面: "ad resize pack", "outpaint an approved ad", "resize ads for Meta and TikTok", "reframe this ad for every placement", "export 4:5 and 1.91:1 ad sizes", "承認済み広告を配信面ごとのサイズに展開", "広告素材の縦横比違いを一括納品".
  組み合わせ: orchestor-video-edit (素材の切り出し), orchestor-video-timeline (動画の再構成).
  使わない場面: 新規コンセプトの制作 (orchestor-ad-creative-variations)、単発の切り抜きやリフレーム (orchestor-video-edit)、市場や言語の変更 (orchestor-ad-localization)。
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<承認済みの画像または動画> <配信面またはピクセル寸法> [文言とロゴの素材] [予算]"
allowed-tools: Bash
---

# Orchestor 広告リサイズパック

承認済み広告を、指定された Meta、TikTok、YouTube、Google、X の配信面に合わせます。商品全体と実演、承認済みの訴求や文言、元素材の音声とタイミングを維持します。文言やロゴは配信面の操作表示と重ならない位置に置きます。構図を変える場合は元素材を参照入力にし、正確な文言とロゴを編集で配置します。

## 早見表

| 目的 | 手段 | 判断 |
| --- | --- | --- |
| 配信面ごとの仕様 | [配信面ガイド](references/placements.md) | 現行仕様を確認し、共用できる書き出しをまとめます。 |
| 画像の余白拡張 | `orc image generate` の `--image-urls` | 背景を広げます。必要に応じて元の商品レイヤーと承認済み素材を合成します。 |
| 動画のリフレーム | `orc video generate --model luma-ray-3.2-reframe` | 対応比率を確認し、各カットを 10 秒以内にします。元の音声を別に保持します。 |
| 非対応の比率や変更不可の構図 | 編集で全体を収めて余白を追加 | 保護対象を欠けさせません。全面表示ができない場合は未完として記録します。 |
| 納品 | 実測済みファイルとサイズ一覧 | 共用や未完も含め、配信面ごとに行を作ります。 |

## 手順

1. **準備。** [セットアップ](references/core-setup.md)と[素材ガイド](references/core-media-inputs.md)を読みます。ワークスペースと、閲覧、合成、書き出し、計測に使う手段を確認します。**確認条件** — 元素材を開けて、納品に必要な作業を行えること。
2. **確認。** 承認済みの元広告、ブリーフ、文言を先に確認します。寸法、尺、音声を調べ、商品全体、実演の手元、訴求、ロゴ、注意書き、CTA を特定します。未確定事項だけ、下の選択肢を使って一度に 4 問まで尋ねます。無人実行では採用した推奨値を記録します。**確認条件** — 元素材、保護対象、配信先または指定寸法が明確であること。
3. **設計。** 配信面ごとに素材種別、ピクセル寸法、ファイル制限、保護対象、文字領域、加工方法を記録します。現行仕様とセーフエリアを確認し、既存素材の流用、新しい構図、書き出しの点数を別々に数えます。必要に応じて画像を拡張、動画をリフレームし、保護対象が収まらない場合は余白付き配置を計画します。**確認条件** — 全配信面に加工方法または未完の理由があること。
4. **一括見積もり。** 画像は `orc image models get gpt-image-2.6 --json`、動画は `orc video models get luma-ray-3.2-reframe --json` を使います。`data.model.pricing` から、画像の構図ごとの料金と、動画の解像度および素材秒数に応じた料金を確認します。有料の切り出し、音声抽出、レンダリングなども含めます。料金の確認方法は[詳細手順](references/workflow.md)を参照します。**確認条件** — 全工程の料金が明らかで、承認済みの金額または指定予算に収まること。無人時の有料作業には予算が必要です。
5. **加工と組み立て。** 各依頼で元素材を使い、`--dry-run` で確認します。対応する場合は依頼ごとにキーを保存して一度だけ投入し、`--wait` を使ってジョブ ID を控えます。方式ごとに最初の出力を確認してから残りを処理します。動画では元の順序と音声を復元し、承認済み文言やロゴを重ねて、指定寸法で書き出します。**確認条件** — 各ファイルが確認済みの素材から作られ、承認済みの内容を維持していること。
6. **検査。** 各ファイルを開き、[検査表](references/qa-rubric.md)に沿って確認します。共用ファイルも配信面ごとに寸法とセーフエリアを確認します。動画は通して再生し、動作、カット、文言、音声を元と比較します。**確認条件** — 各行に実測値と合否、または未完の理由があること。
7. **修正。** 不合格の項目を明示します。文字位置、余白、設定の調整から始め、1 回に 1 項目だけ変えて 3 回まで試します。再生成は元素材から行い、承認範囲を超える場合は再見積もりします。**確認条件** — 各行が合格しているか、残る問題を特定できていること。
8. **納品。** 検査済みファイルとサイズ一覧を渡します。**確認条件** — 配信面ごとの状態と費用が計画と対応していること。

## 確認時の選択肢

| 確認事項 | 選択肢 |
| --- | --- |
| 元素材 | 推奨は編集可能な承認済み素材、または文字なし素材とロゴの別添です。文字入り広告と確定文言の組み合わせでも進められます。 |
| 配信先 | 推奨は配信面と広告形式の指定です。ピクセル寸法とセーフエリアの資料でも受け付けます。 |
| 画面いっぱいに収まらない場合 | 推奨はブランドカラーの背景に全体を収める方法です。全面表示が必須なら、達成できないサイズを未完として記録します。 |
| 文言 | 推奨は承認済みの原文とロゴの維持です。配信面別に承認済みのレイヤーがあれば差し替えます。 |

## CLI プレビュー

縦長への画像拡張と動画リフレームの例です。素材と対応モデルを確認してから見積もります。他の比率やピクセル寸法は[詳細手順](references/workflow.md)を読みます。

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/approved.png --prompt 'Extend the background above and below. Keep the complete product and original packaging. Leave clean space for the approved headline layer.' --aspect-ratio 9:16 --resolution 2K --num-images 1 --idempotency-key pack-portrait-still-01 --wait --json --dry-run
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/approved-select.mp4 --prompt 'Extend the surroundings while following the demo. Keep the entire product and hands visible through the last frame.' --aspect-ratio 9:16 --resolution 1080p --idempotency-key pack-portrait-video-01 --wait --json --dry-run
```

## 納品

依頼と同じ言語を使い、出力フォルダとサイズ一覧にリンクします。ファイルごとに以下を記載します。

**<サイズと成果物> × 1** — <URL>

- モデル ID または編集方法と費用、ジョブ ID
- 合格した検査項目
- 残る問題。なければ「なし」

対応した配信面、共用を除いたファイル数、生成または流用した素材、見積もりと実績をまとめます。未完の配信面と次の対応を明記します。

## エラー時の対応

| 状況 | 対応 |
| --- | --- |
| 素材種別が非対応、または配信面の仕様を確認できない | 該当行に記録し、詳細な配信形式または仕様の提示を求めます。 |
| モデルが比率に非対応 | 承認範囲内なら余白付きで全体を収めます。全面表示が必須なら未完とし、商品を切りません。 |
| 商品や動作が変化した | 元の商品レイヤーまたは元のカットを使うか、問題のある構図だけを修正します。 |
| 音声やタイミングが変化した | 元の音声を同期させ、元の尺と動作に合っているか確認します。 |
| HTTP 402 または投入の成否不明 | HTTP 402 なら新規投入を停止します。保存したジョブ ID と[共通エラーガイド](references/core-errors.md)に従って状態を確認します。 |

## よくある誤り

- 縦横比だけを確認して、正確なピクセル寸法を測らない。
- 画面を埋めるために商品や最後の CTA を切る。
- 生成で崩れた文字をそのままブランドロゴや注意書きとして使う。
- 配信面ごとの画面表示を確認せずに縦長素材を共用する。

## 参照資料

- 接続先を選ぶ前に読む。[セットアップ](references/core-setup.md)
- 投入や再開の前に読む。[ジョブ管理](references/core-jobs.md)
- 見積もり前に読む。[費用](references/core-cost.md)
- 元素材を準備する前に読む。[素材の入力](references/core-media-inputs.md)
- 復旧前に読む。[共通エラー](references/core-errors.md)
- 配信面を整理する前に読む。[配信面ガイド](references/placements.md)
- 拡張、リフレーム、書き出しの前に読む。[詳細手順](references/workflow.md)
- 各出力の確認前に読む。[検査表](references/qa-rubric.md)
