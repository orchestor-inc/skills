---
name: orchestor-ugc-ad-video
description: >-
  商品写真と依頼内容から、使用シーン、ナレーション、字幕を含む 15〜30 秒の縦型クリエイター広告を作ります。
  使う場面: 「UGC 広告動画」「クリエイター風の商品紹介」「スマホ撮影風のデモ広告」「縦型の開封広告」「話す人物入りの商品広告」「商品写真から UGC 広告」「開封シーン入りの縦型広告」。
  組み合わせ: orchestor-generate（商品カット）、orchestor-text-to-speech（ナレーション）、orchestor-video-timeline（編集）。
  使わない場面: 商品写真 1 枚の動画化（orchestor-generate）、冒頭だけを変えた比較（orchestor-video-ad-hooks）、完成済み広告の吹き替え（orchestor-video-dubbing）。
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<product photo> <brief> [duration] [creator or portrait] [budget]"
allowed-tools: Bash
---

# Orchestor UGC 広告動画

商品写真と依頼内容をもとに、9:16 のクリエイター広告を作ります。商品の形、色、包装、表示を写真に合わせます。訴求や文言は支給済みか承認済みのものを使います。実在人物の顔や声を使う場合は本人の同意を確認し、演出上の実演に架空の体験談を添えないでください。正確な文字は編集工程で重ねます。

## 早見表

| 作るもの | コマンドまたはモデル | 選び方 |
| --- | --- | --- |
| 出演者と商品の静止画 | `orc image generate`。商品カットには `--image-urls` を指定 | 使える顔写真や確認済みの静止画があれば再利用します。 |
| ナレーション | `orc tts generate` | 言語に合う声を選び、生成後に実尺を測ります。 |
| 話す出演者 | `orc video generate --model kling-avatar-2.0` または `orc veed fabric` | 顔写真と実尺を確認した音声を使います。 |
| 商品の差し込み映像 | `orc video generate` の `--image-url` | 確認済みの商品静止画から作ります。 |
| 縦型 MP4 と字幕 | `orc timeline plan`、`orc timeline render`、`orc video generate --model veed-subtitles` | 完成したカットに時刻確定済みの SRT を重ねます。 |

## 手順

1. **準備。** [セットアップ](references/core-setup.md) を読み、対象ワークスペースで CLI または公開 MCP ツールを選びます。ローカル素材はメディア入力ガイドに従って扱います。**確認条件** — ワークスペースと素材にアクセスできます。
2. **要件確認。** 依頼内容、写真、支給文言、決定済み事項を先に確認します。商品、対象者、根拠のある訴求、CTA、言語、尺、出演者素材を把握します。不明点は下の選択肢を使い、最大 4 問を一度にまとめます。無人実行では推奨値を記録し、必須の写真、事実、同意が欠けていれば止めます。**確認条件** — 商品写真を開けて、選んだ実演に根拠があります。
3. **企画。** 訴求を 1 文にまとめ、15〜30 秒の台本とカット案を返信またはファイルに書きます。冒頭 0〜3 秒をフックに使い、状況、商品提示、実演、成果、CTA を続けます。各場面に確認済みの台詞、画の素材、字幕を割り当てます。出演者の静止画とナレーション、または話すアバターと商品カットを選びます。**確認条件** — 台詞、カット、CTA が依頼と確認済みの訴求に合っています。
4. **全工程の見積もり。** 画像、動画、音声、アバター、字幕の仕様と現行料金を確かめます。静止画、読み上げ、商品カット、必要なアバター、タイムライン、字幕などを明細にします。`orc estimate`、カタログ、操作別の料金を使い、素材作成前に、仮の素材 URL と予定尺を `orc timeline plan --stdin --json` に渡してレンダー費用を出します。字幕費用は `orc video models get veed-subtitles --json` と対応する操作別料金または見積もりで別に計上します。有料字幕の最低課金尺は 60 秒です。必須工程の料金が出ない場合はその明細を示して、先行する有料工程も止めます。尺で課金される工程には上限を置き、実尺で再確認します。**確認条件** — 合計が承認済みの範囲内、または見積もり全体に 1 回の承認を得ています。無人実行は全額を賄える予算が必要です。
5. **素材作成と点検。** [詳しい手順](references/workflow.md) に沿って進めます。適した商品写真はそのまま使い、生成した静止画は動画化前に確認します。アバターの前に音声を生成して尺を測ります。商品カットは `--image-url` を使い、音声生成を切ります。対応する操作では別々の冪等キーと `--wait` を使い、ジョブ ID を控えます。待機が切れたら元の ID を `orc jobs status` と `orc jobs result` で確認します。**確認条件** — 静止画、音声、動画が該当する [検査項目](references/qa-rubric.md) に合格しています。
6. **編集。** 9:16 のタイムラインに音声を置き、台詞に合った位置に商品カットを差し込みます。実素材で計画を再検証し、同じ内容を 1 回レンダーします。その後、時刻を合わせた SRT を重ねます。字幕付き MP4 を最後まで再生します。**確認条件** — フック、字幕、CTA、該当する場合は口の動きと音声の同期が合格しています。
7. **修正。** 不合格項目を特定し、カット位置、字幕時刻、文字の重ね方など低コストの修正から試します。有料の修正は残りの承認額を確認し、1 回に 1 項目だけ変えます。合格済み素材を再利用し、修正は最大 3 回です。**確認条件** — 必須項目が合格したか、残った問題を記録しました。
8. **納品。** 確認済みの URL、仕様、ジョブの明細を渡します。**確認条件** — 各ファイルと料金がジョブに対応し、未完了工程がわかります。

## 要件確認の選択肢

| 未決事項 | 選択肢 |
| --- | --- |
| 商品素材と訴求 | 推奨は鮮明な写真の添付と、実演できる特徴 1 つです。画像に直接アクセスできる URL と確認済みの依頼文でも進められます。 |
| 訴求の切り口と CTA | 推奨は短い実演と承認済みの行動喚起です。開封、困りごとから始める実演、根拠のある比較も選べます。 |
| 出演者 | 推奨は合成の出演者静止画とカタログ音声です。承認済みの合成アバターや、同意を得た実在人物の写真と声も使えます。 |
| 尺と言語 | 推奨は依頼と同じ言語で 15 秒です。実演に時間が必要なら 20 秒または 30 秒を選びます。完成カットは 9:16 です。 |

## CLI の構文

商品写真など必須の素材がなければ、その素材を求めるところで計画を止めます。任意の好みだけが未決で推奨値が依頼に合う場合は、推奨値を記録して全工程を見積もります。

対象外の依頼は要件確認の段階で該当スキルに引き継ぎます。値は実際の入力に置き換えます。コマンドは 1 行ずつ書き、手順の説明は利用者の言語で別に書きます。承認前の有料操作には `--dry-run` を付けます。

- 画像・動画の例は `orc image models get gpt-image-2.6 --json` と `orc video models get seedance-2.5 --json` で確認します。
- `orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5}' --json --dry-run` にはモデル ID を 1 つ指定し、インライン JSON に `model`、`image_url`、`duration_seconds` などの API フィールドを渡します。
- `orc tts generate --model qwen-audio-3.0-tts --transcript "承認済み台詞" --voice '{"id":"voice-id"}' --wait --json` には言語に合う音声 ID を指定します。
- 商品カットには `orc video generate --model seedance-2.5 --image-url still-url --prompt "承認済みの動き" --duration-seconds 5 --aspect-ratio 9:16 --generate-audio false --wait --json` を使います。
- 出演者の動きが未指定なら、静止画と TTS を選びます。話すアバターを選んだ場合、`kling-avatar-2.0` には顔写真と音声を渡し、`--duration-seconds` は省略します。専用の `orc veed fabric` には `--image-url`、`--audio-url`、`--duration-seconds`、`--resolution` を使います。ジョブ ID が返り、`--wait` はありません。
- `orc video generate --model veed-subtitles --video-url cut-url --duration-seconds 15 --captions '{"style":"simple","srt":"approved SRT"}' --wait --json` の SRT は内容を JSON に入れます。
- `orc timeline plan --stdin --json < ugc-timeline.json` と `orc timeline render --stdin --json < ugc-timeline.json` に同じ JSON を渡します。タイムラインに `--wait` と `--idempotency-key` はありません。

`--dry-run` でリクエストの形式を確認できます。承認を求める前にこのフラグを外し、実際の見積もりを取ります。

```bash
orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push toward the product","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5,"aspect_ratio":"9:16","generate_audio":false}' --json --dry-run
```

## 納品

利用者の言語で報告し、ID とフラグの表記を保ちます。納品物ごとに以下を繰り返し、関連ジョブを集計します。実際の請求額を使い、見積値は明記します。

**<字幕付き広告 MP4> × 1** — <url>
- モデル <id> · 費用 <credits> クレジット · ジョブ <job id>
- 合格項目 <rubric rows passed>
- 残っている問題 <なければ「なし」>

納品一覧、実尺、比率、言語、切り口、見積額と実費の合計、依頼に沿った次の検証案を 1 つ記載します。

## エラー

| 状況 | 対応 |
| --- | --- |
| 商品写真がない、または必要な面が写っていない | 実物が写ったファイルか直接取得できる URL を求めます。利用者が同意すれば、見えている特徴に絞って構成を直します。 |
| 指定のアバターモデルが使えない | もう一方の経路と制限を確認します。代替案と再見積もりを提示し、承認を求めるところで止めます。 |
| 音声が予定尺や予算を超える | 承認済みの台詞を自然に読める長さまで整理するか、尺を調整します。承認額が変わる場合は再見積もりします。 |
| 字幕が商品や CTA にかかる | 字幕の時刻か位置を直して、書き出し後の表示範囲を確認します。 |
| HTTP 402 | 有料操作を止め、合格済み素材とジョブ ID を保存します。 |

再試行の前に [共通エラー](references/core-errors.md) を読みます。

## よくあるミス

- 商品や困りごとを見せる前に長い自己紹介を入れる。
- 演出上の実演を、出演者本人の体験談として扱う。
- ふた、ラベルなどが変形した静止画をそのまま動画化する。
- 生成音声がナレーションと重なる。編集確定前に字幕を入れる。

## 参照資料

- CLI と MCP を選ぶ前に読む。[セットアップ](references/core-setup.md)
- ジョブの送信や復旧の前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや課金の前に読む。[費用](references/core-cost.md)
- ローカルファイルや URL を使う前に読む。[メディア入力](references/core-media-inputs.md)
- 共通エラーから復旧する前に読む。[エラー](references/core-errors.md)
- 切り口や冒頭の台詞を決める前に読む。[訴求とフック](references/angles-hooks.md)
- 台本作成、素材生成、編集の前に読む。[詳しい手順](references/workflow.md)
- 静止画の採用や納品の前に読む。[検査項目](references/qa-rubric.md)
