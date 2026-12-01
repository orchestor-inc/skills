---
name: orchestor-talking-avatar
description: >-
  利用許可のある人物写真と台本や録音から、字幕付きの発話動画を作ります。
  使う場面: "talking avatar", "make my headshot speak", "speaking portrait", "photo presenter", "have this photo read my script", "顔写真を話させる", "話すアバター動画".
  組み合わせ: orchestor-text-to-speech (音声)、orchestor-video-edit (リップシンクと字幕)、orchestor-video-timeline (テイクの連結).
  使わない場面: 字幕追加やリップシンクのみ (orchestor-video-edit)、音声のみ (orchestor-text-to-speech)、既存動画の吹き替え (orchestor-video-dubbing).
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<人物写真> <台本または録音> [言語、尺、縦横比]"
allowed-tools: Bash
---

# Orchestor 話すアバター動画

承認済みの台詞を話す字幕付きの動画を作ります。顔の特徴を保ち、口の動きを音声に合わせます。実在人物の顔や声をサービスに渡す前に、台詞と配信先を含む利用許可を確認します。承認済みのブランド表記や訴求内容を維持します。

## 早見表

| 入力 | コマンド | 確認事項 |
| --- | --- | --- |
| 台本と写真 | `orc tts generate` で音声を作り、写真を動画化 | 対応する声を選び、音声の尺を測ります。 |
| 写真と音声 | `orc video generate` と `kling-avatar-2.0`、または `orc veed fabric` | 同じ音声で費用、構図、尺の上限を比較します。 |
| 発話中の動画と差し替え音声 | `orc video generate` と `sync-lipsync-2` | 指定がある場合に既存動画の映像を使います。 |
| 複数の確認済みテイク | `orc timeline plan` と `orc timeline render` | 文の切れ目でつなぎ、音声を合わせます。 |
| 完成した編集 | `orc video generate` と `veed-subtitles` | 編集後の尺に合わせて校正済みの字幕を焼き込みます。 |

## 手順

1. **準備。** [セットアップ](references/core-setup.md)を読みます。公開されている MCP ツールを利用し、専用操作などで必要なら CLI を使います。**確認** — ワークスペースと接続先を確認済みです。
2. **要件確認。** 写真、台本か録音、決定済みの条件を先に確認します。未確定の点を 1 回、最大 4 問で聞き、各問に 2〜4 個の選択肢と推奨案を添えます。無人実行では採用した推奨値を記録します。アップロードや有料処理の前に、下記の許可を確認します。**確認** — 使用できる素材、承認済みの台詞、必要な許可があります。
3. **計画。** 台詞、推定または実測の尺、配信先、トリミング範囲、声、生成方式、字幕を書き出します。提供された録音を優先します。台本だけの場合は `orc tts models get` と `orc tts voices list` でモデル、言語、カタログの声を確認します。[制作手順](references/workflow.md)に沿って 2 つの方式を比較します。Kling は切り上げ後の音声が 2〜60 秒、Fabric の専用コマンドは 1〜300 秒、10 MB 以下で、出力は 480p または 720p です。同じ音声尺で、各方式の上限、構図と解像度、同期の合格条件、課金秒数を比較します。両方式の構図も比較します。この Kling の方式には縦横比の指定がなく、出力寸法が記載されていない場合があります。Fabric は解像度を選べますが、縦横比のフラグはありません。どちらも用途に合わせて写真の切り抜きを準備し、テイクの寸法と頭上の余白を確認します。分割する場合は文の切れ目を使います。**確認** — 入力と用途に合った方式、構図、台詞の尺を決めています。
4. **費用確認。** Kling では `orc video models get` と `orc estimate` を使い、実際の入力を見積もります。音声の切り上げ秒数に基づき、Kling の単価と、選んだ解像度に対応する専用の `orchestor/veed-fabric-1.0` の単価を比較します。比較した 2 つの方式から 1 つを選び、必要な音声生成、リップシンク、編集、文字起こし、字幕を合算します。字幕は基本スタイルの単価で最低 60 秒分を計上します。単価が不明な場合は数量と計算式を明記して全工程を保留します。各小計、総クレジット、分かれば所要時間を示します。音声生成前は予定尺、人物動画の生成前は実測尺で確認します。単価が不明なら保留します。承認済みの場合を除き全体予算の承認を 1 回得ます。無人実行には総額をカバーする予算が必要です。**確認** — 承認額に全工程が収まります。
5. **制作。** 提供音声を聞くか、合成して確認します。承認済みの方式で写真を動画化します。既存動画が指定された場合は、必要に応じて音声を差し替え、リップシンクを適用します。対応するコマンドでは `--wait` とリクエストごとのキーを使い、入力とジョブ ID を記録して 1 回ずつ送信します。Fabric の専用コマンドは取得した ID で追跡します。**確認** — 各テイクに承認済みの声と使える構図があります。
6. **検品と修正。** [検品基準](references/qa-rubric.md)に従い、冒頭、中盤、終盤で唇が閉じるタイミングを確かめ、顔を元写真と見比べます。不備を特定し、構図、素材の切り出し、字幕の時刻などから 1 回に 1 項目を直します。有料の修正前に残額を確認し、失敗したジョブを別モデルで試すときは同意を得ます。修正は 3 回で打ち切ります。**確認** — 各項目が合格しているか、不備を記録しています。
7. **編集。** 分割したテイクをつなぎます。編集を確定してから、校正した字幕を焼き込みます。完成した MP4 を再生し、発話、顔、終わりのタイミングを確認します。**確認** — 完成品が検品基準を満たしています。
8. **納品。** 下記の書式で返します。**確認** — リンクが開き、方式、実測尺、費用、ジョブ ID と確認結果を記載しています。

## コマンドの指定方法

カタログのモデルは `orc estimate MODEL --input 'JSON' --json` の JSON に `model` と実際の入力項目を含めます。`orc veed fabric` は専用単価に実測秒数を掛けて見積もります。このコマンドはジョブを送信し、ドライランでは入力を確認できます。費用承認前に `orc video models get veed-subtitles --json` で字幕モデルを確認し、`orc estimate veed-subtitles --input '{"model":"veed-subtitles","video_url":"https://example.com/avatar-cut.mp4","duration_seconds":8,"captions":{"style":"simple","position":"bottom"}}' --json` の尺と URL を差し替えて見積もります。見積もりに必要な素材が未完成なら、確認済みの単価と予定課金秒数で計算し、完成後に実測尺で確認します。実例は[制作手順](references/workflow.md)を参照し、`--dry-run` で送信内容を確認します。

| 方式 | コマンドの指定 |
| --- | --- |
| 音声合成 | `orc tts generate --stdin --wait --idempotency-key KEY --json` に `model`、`transcript`、`voice.id`、`language` を渡します。 |
| Kling | `orc video generate --model kling-avatar-2.0 --image-url PORTRAIT_URL --audio-url SPEECH_URL --wait --idempotency-key KEY` |
| Fabric | `orc veed fabric --image-url PORTRAIT_URL --audio-url SPEECH_URL --duration-seconds N --resolution 720p --idempotency-key KEY`。`orc jobs status JOB_ID --json` で追跡し、`orc jobs result JOB_ID --json` で取得します。 |
| リップシンク | `orc video generate --model sync-lipsync-2 --video-url FOOTAGE_URL --audio-url SPEECH_URL --wait --idempotency-key KEY` |
| 連結 | 同じ JSON を `orc timeline plan --stdin --json` と `orc timeline render --stdin --json` に渡し、ジョブ ID で追跡します。 |
| 字幕 | `orc video generate --model veed-subtitles --video-url CUT_URL --duration-seconds N --captions 'JSON' --wait --idempotency-key KEY`。字幕の JSON に `style`、`position`、校正済みの `srt` を含めます。 |

## 選択肢と利用許可

| 未確定の点 | 選択肢 |
| --- | --- |
| 映像素材 | **推奨**は口元が見える明るく鮮明な顔写真です。元の演技を使う場合は許可のある動画を用意します。 |
| 音声 | **推奨**は提供された承認済みの録音です。録音がなければ対応するカタログの声か、利用許可のある録音を選びます。 |
| 構図 | **推奨**は配信先に合わせることです。配信先が未定なら元の構図を保つか、切り抜き案を示します。 |
| 利用許可 | **推奨**は台詞と公開範囲を含む許可を確認することです。許可が得られない場合は創作の人物とカタログの声を提案します。 |

実在人物の顔や声の利用、声を似せる処理、別の音声への差し替えには、今回の内容と配信先まで含む許可が必要です。素材を持っていること、一般公開されていること、別の台詞に対する許可は今回の同意に当たりません。同意が確認できない場合や、本人が承認していないのに推奨しているように見える場合は作業を止めます。合成コンテンツの表示が必要な場合は納品時に添えます。

## 納品

依頼者の言語を使い、ID とフラグの表記を保ちます。実測尺、寸法、発話の言語、字幕の状態を示します。成果物一覧、見積額と実績額、未解決の点がある場合は次に試す修正を添えます。

```text
**<成果物> × n** — <URL>
- モデル <ID> · 費用 <クレジット数> · ジョブ <ID>
- 合格した確認項目 <項目>
- 残る不備 <不備またはなし>
```

## エラー

| 問題 | 対応 |
| --- | --- |
| 許可がない | アップロードと制作を保留し、許可を確認するか創作の人物とカタログの声を提案します。 |
| 音声が上限を超える | 文の切れ目で分割して再見積もりするか、許可された対応方式を選びます。 |
| 口の動きがずれる | 再生成の前に音声の位置と顔の見え方を確認します。 |
| モデルが利用できない、または `402` | 有料作業を止め、モデルやクレジットの問題を伝えます。 |

共通のエラーは[対処方法](references/core-errors.md)を参照してください。

## よくあるミス

- 価格を比較するだけのために 2 方式とも生成する。
- 音声の尺を測らず、希望の動画尺を Kling に渡す。
- 専用コマンドに動画カタログの Fabric の上限や料金を適用する。
- 名前や数字を確認せず自動字幕を焼き込む。

## 参照

- 接続前に読む。[セットアップ](references/core-setup.md)
- ジョブを追跡、復旧する前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや支払いの前に読む。[費用](references/core-cost.md)
- ファイルや URL を渡す前に読む。[メディア入力](references/core-media-inputs.md)
- 共通のエラーに対処する前に読む。[対処方法](references/core-errors.md)
- 方式の選択、台詞の調整、制作の前に読む。[制作手順](references/workflow.md)
- 人物動画と字幕を確認する前に読む。[検品基準](references/qa-rubric.md)
