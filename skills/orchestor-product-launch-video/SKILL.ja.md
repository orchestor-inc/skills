---
name: orchestor-product-launch-video
description: >-
  製品カット、ナレーション、音楽を使い、30～60 秒の製品発表動画と縦型の短縮版を作ります。
  使う場面: "product launch video", "new product reveal film", "launch announcement with vertical cutdowns", "product feature launch film", "launch film for web and social", "新製品の発表動画", "製品ローンチ動画と縦型版".
  組み合わせ: orchestor-generate (開始画像と動き)、orchestor-text-to-speech (ナレーション)、orchestor-background-music (音楽)、orchestor-video-timeline (編集).
  使わない場面: クリエイター風の広告 (orchestor-ugc-ad-video)、ランディングページ用のループ (orchestor-landing-hero-video)、支給素材をつなぐだけの依頼 (orchestor-video-timeline).
license: MIT
version: 1.0.0
metadata:
  version: 1.0.0
argument-hint: "<製品素材> <承認済みの訴求> [根拠、CTA、尺、縦型版、予算]"
allowed-tools: Bash
---

# Orchestor 製品発表動画

製品素材と訴求をもとに、30～60 秒の 16:9 の本編と、必要な本数の 9:16 の短縮版を作ります。製品の外観は元の素材に合わせ、課題、製品の登場、機能、実証、CTA の順で伝えます。承認済みの訴求には映像で確認できる根拠を使います。正確な文言とロゴは支給画像か、位置や内容を指定できる編集で入れます。

## クイックリファレンス

| 目的 | 手段 | 確認事項 |
| --- | --- | --- |
| 製品の開始画像 | `orc image generate --image-urls` | 生成する製品画像には、実際の製品写真や画面キャプチャを使う。 |
| 製品の動き | `orc video generate --image-url` | 確認済みの開始画像から動かす。機能の根拠となる実演は別に用意する。 |
| ナレーションと音楽 | `orc tts generate` と `orc music generate` | 言語と音声を確認し、両方の実尺を測る。 |
| 本編と短縮版 | 版ごとに `orc timeline plan` と `orc timeline render` | 版ごとの尺と構図で見積もり、書き出す。 |

## ワークフロー

「使わない場面」に当てはまる依頼では、該当するスキルを示した時点で、この手順を終了します。

1. **接続。** [セットアップ](references/core-setup.md) を読み、CLI または利用できる MCP ツールを選びます。ローカルファイルの入力方法と、正確な文字を入れる手段を確認します。**確認条件**：対象ワークスペースと必要な制作手段が使える。
2. **依頼内容の確認。** 製品、承認済みの訴求、写真や画面収録、根拠、CTA、言語、配信面の仕様を読みます。実在の人物の容姿や声を使う場合は本人の同意を確認します。未決事項だけを下の選択肢から最大 4 問にまとめます。無人実行では推奨値を記録します。**確認条件**：製品と承認済みの訴求が分かり、主張に根拠があり、CTA と必要な顔・音声の使用許可が確認できている。
3. **本編と短縮版の計画。** 時刻、各場面の役割、素材、構図、読み上げ、画面の文言、根拠を記した台本とカット表を作ります。追加の短縮版ごとに尺の列を設けます。見積もり前に尺付きの表を示します。課題、製品の登場、機能、実証、CTA をこの順で 1 行ずつ記載します。縦型では製品を早めに見せ、補足的な機能を削り、残した訴求の根拠は保ちます。画角ごとの切り出しや開始画像と、読みやすい締めのカードを決めます。版ごとにナレーションと音楽を指定します。尺と構成が合えば同じ曲を使います。各版の確認項目として、ナレーションの聞きやすさ、音楽の音量、曲の終わり方を計画に記載します。**確認条件**：文言の出典が分かり、尺に収まり、各カットの素材または制作方法が決まっている。
4. **全工程の見積もり。** コマンド例のモデルは `orc image models get gpt-image-2.6 --json`、`orc video models get seedance-2.5 --json`、`orc tts models get qwen-audio-3.0-tts --json`、`orc music models get lyria-3-pro --json` で確認します。`data.model.pricing` を読み、静止画の点数、画像から動画を生成する全秒数、ナレーションごとの文字数と最低課金、音楽の点数、その他の有料準備を計算します。本編と短縮版ごとに、予定の尺と、必要に応じて代表のワークスペース内 URL を使い、`orc timeline plan --stdin --json` を実行します。各プログラムで `valid: true` を確認し、書き出しごとの `estimated_credits` または `estimated_usd` をワークスペースの課金単位で足して、点数、小計、総額、分かる場合は所要時間を示します。`--dry-run` ではリクエストの内容を確認できます。料金は表示されません。必要な料金が不明なら課金前に停止します。**確認条件**：全体が承認済み、または既存の予算内。無人実行には全体を賄える明示予算がある。
5. **素材の制作と確認。** まず開始画像を 1 点作ってから動かします。静止画には `orc image generate --model gpt-image-2.6 --prompt PROMPT --image-urls PRODUCT_URL --aspect-ratio RATIO --num-images 1 --wait --idempotency-key KEY --json` を使います。動画には `orc video generate --model seedance-2.5 --prompt PROMPT --image-url STILL_URL --aspect-ratio RATIO --duration-seconds N --generate-audio false --wait --idempotency-key KEY --json` を使います。`orc tts generate` には `--transcript`、`--voice`、`--language` を指定します。音楽には `orc music generate --model lyria-3-pro --prompt PROMPT --idempotency-key KEY --json` を使います。[手順](references/workflow.md) に沿って音声の尺を測り、調整します。対応するジョブごとに別のキーを使います。ジョブ ID を保存し、待機は元の ID で再開します。**確認条件**：製品カット、根拠素材、音声、音楽、カードが [判定基準](references/qa-rubric.md) を満たす。
6. **編集と判定。** 実測値で版ごとのプログラムを組み直します。`audio.duration_seconds`、連続する映像区間、ナレーションの下に流す曲、出力寸法を指定します。`valid: true` を確認し、警告に対処して残予算を確認します。各版は確認済みの同じ本体を `orc timeline render --stdin --json` に 1 回送信します。タイムラインの計画と書き出しには待機フラグも冪等キーもありません。書き出しの ID を保存します。全版を音なしで再生して映像を確認し、音ありでナレーションの聞きやすさ、音楽の音量、曲の終わり方を確認します。**確認条件**：全版で、構成、画角、根拠、文言、尺、音声が基準を満たす。
7. **修正。** 不合格の項目を示します。素材の再生成前に、カット位置、切り出し、音量を調整します。合格素材を残し、変更は 1 回につき 1 項目、最大 3 回です。変更した版は計画を再検証し、追加料金が承認範囲内か確認します。別モデルで再実行する場合は同意を得ます。**確認条件**：各版が合格したか、残課題を記録している。
8. **納品。** 確認済みの動画と制作概要を渡します。**確認条件**：尺と縦横比が実ファイルと一致し、料金がジョブ記録と一致する。

## 確認する選択肢

| 未決事項 | 選択肢 |
| --- | --- |
| 製品素材と訴求 | 推奨は、製品写真と承認済みの訴求 1 点。承認済みの製品キャプチャと依頼文でも可。 |
| 根拠と CTA | 推奨は、実演と承認済みの次の行動。確認済みの細部画像や画面キャプチャ、承認済みの資料と CTA でも可。 |
| 尺 | 推奨は、30 秒の本編と 15 秒の縦型版。本編を 45 秒または 60 秒とし、短縮版の尺を指定してもよい。 |
| ナレーション | 推奨は、依頼の言語に対応するカタログ音声。使用許可のある収録音声でも可。 |

## 版ごとの設計

配信先の指定がなければ、16:9 の本編は 1920 × 1080、9:16 の短縮版は 1080 × 1920 で作ります。全版で製品、訴求、色調、承認済みの CTA をそろえます。縦型はカットごとに構図を調整し、横型の切り出しで製品、根拠、文言を保てないときだけ縦型用の開始画像と動画を作ります。その追加工程も事前に見積もります。実際の配信面のプレビューで安全域を確認します。

```bash
orc video generate --model seedance-2.5 --prompt 'Slow push toward the supplied bottle. Preserve the cap, body, and markings. Keep the product in frame and add no text.' --image-url https://storage.googleapis.com/example-creative-media/pj-files/launch-reveal.png --aspect-ratio 16:9 --duration-seconds 5 --generate-audio false --idempotency-key launch-reveal-wide-01 --wait --json --dry-run
```

## 納品

依頼者の言語で報告します。確認済みの本編と各短縮版にリンクし、書き出しごとに以下を記載します。尺を記した台本とカット表を添え、依頼があればナレーションと音楽も渡します。

**<発表動画または短縮版> × 1** — <URL>

- モデル：<ID または書き出し処理名> · 費用：<クレジット数> · ジョブ：<ジョブ ID>
- 合格項目：<判定基準の項目>
- 既知の不足：<残課題またはなし>

各版の尺と縦横比、訴求、根拠、CTA、素材ジョブと料金、見積額と実績額、未完の版や残っている確認手順を記載します。概算額と未完の書き出しを明記します。

## エラー

| 問題 | 対応 |
| --- | --- |
| 製品写真、訴求、根拠がない | 承認済みの素材を求める。同意があれば裏付けのない訴求を計画から外す。 |
| 開始画像や動画で製品が変形する | そのカットを使う後続作業を止める。承認済みの静止画を使うか、参照元から該当カットを修正する。 |
| ナレーションが長い、または音楽が短い | まず尺を調整するか、承認済みの短い文言にする。適していれば継ぎ目を確認した音楽ループを使う。再生成が必要なら再見積もりする。 |
| タイムラインが無効、または料金が不明 | プログラムを直し、全版の書き出し料金を確認する。全工程の料金が分かるまで課金を止める。 |
| HTTP 402 | 有料ジョブを止め、完成素材と書き出し ID を残す。クレジットまたはワークスペースのプランの確認を案内する。 |

再試行前に [共通エラー](references/core-errors.md) を読みます。

## よくある間違い

- 生成した実演を製品機能の根拠に使う。
- 開始画像の製品を確認する前に複数のカットを動画化する。
- 製品の登場時刻や CTA を確認せず、本編を縦長に切り出す。
- ナレーション、音楽、全版の書き出しを見積もる前に静止画を生成する。
- 音楽や素材の音をナレーションより目立たせる。

## 参考資料

- 接続前に読む。[セットアップ](references/core-setup.md)
- 送信や再開の前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや課金の前に読む。[費用](references/core-cost.md)
- メディアの URL を準備する前に読む。[メディア入力](references/core-media-inputs.md)
- 再試行前に読む。[共通エラー](references/core-errors.md)
- 構成の尺決め、素材制作、書き出しの前に読む。[制作手順](references/workflow.md)
- 本編や短縮版を採用する前に読む。[判定基準](references/qa-rubric.md)
