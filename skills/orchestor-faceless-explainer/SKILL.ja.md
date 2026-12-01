---
name: orchestor-faceless-explainer
description: >-
  ナレーション、場面ごとの映像、字幕、BGM を組み合わせて解説動画を作ります。
  使う場面: "faceless explainer", "illustrated explainer video", "explain this without a presenter", "narrated mini-documentary", "turn this topic into a video", "顔出しなしの解説動画", "ナレーション付きの図解動画".
  組み合わせ: orchestor-text-to-speech (音声), orchestor-generate (場面の素材), orchestor-video-timeline (編集), orchestor-video-edit (字幕).
  使わない場面: 単独の映像素材 (orchestor-generate)、音声のみ (orchestor-text-to-speech)、人物写真を話させる動画 (orchestor-talking-avatar).
version: 1.0.1
license: MIT
metadata:
  version: 1.0.1
argument-hint: "<題材または台本> [尺、縦横比、言語、画風]"
allowed-tools: Bash
---

# Orchestor 顔出しなしの解説動画

ナレーションに合わせ、各場面に静止画か動画を 1 点ずつ配置して、ひとつの題材を解説します。全編で画風と声をそろえます。事実には出典を付け、商品写真があれば参照素材に使います。正確さが必要な文字やロゴは編集で重ねます。

## 早見表

| 工程 | コマンド | 確認事項 |
| --- | --- | --- |
| ナレーション | `orc tts models get`、`orc tts voices list`、`orc tts generate` | 言語に対応する声を 1 つ選び、全編で使います。 |
| 静止画 | `orc image models get`、`orc image generate` | 初めの 1 枚を確認し、共通のプロンプト末尾と画風の参照画像を使います。 |
| 動きを加える | 開始画像を指定して `orc video generate` | 画像入力と場面の尺に対応するモデルを選びます。 |
| BGM | `orc music generate-default` または提供された音楽 | 使用権のある歌声なしの曲を使います。 |
| 編集 | `orc timeline plan`、`orc timeline render` | ナレーションに場面を合わせ、音楽の音量を下げます。 |
| 字幕 | 確認済みの SRT を `veed-subtitles` とともに `orc video generate` に渡す | レンダリングした動画の実測尺を使います。 |

## 手順

1. **準備。** [セットアップ](references/core-setup.md)を読み、ワークスペースを確認します。利用できる MCP ツールか CLI のルートコマンドを選びます。**確認** — 必要な操作をすべて利用できます。
2. **要件確認。** 依頼内容、台本、添付素材、決定済みの条件を先に読みます。未確定の点を 1 回、最大 4 問で確認し、各問に 2〜4 個の選択肢と推奨案を添えます。無人実行では下表の推奨値を使い、仮定を記録します。**確認** — 題材か台本があり、実在人物の顔や声を使う場合は許可があります。
3. **計画。** 場面番号、開始と終了、台詞、語数または読み上げ時間、画面内の動き、出典、静止画か動画かを一覧にします。1 場面は約 10 秒です。英語の 10 秒の台詞は実際に発音する語を数え、26〜30 語に収めます。短い最終場面では尺に比例させます。日本語など空白で単語を区切らない言語は、自然に読んだ時間で判定します。画像・動画モデルの機能、比率、音声モデルの言語と声の ID を確認します。詳細は[制作手順](references/workflow.md)に従います。**確認** — 各場面が解説を進め、台詞が尺に収まり、必要な操作が使えます。
4. **費用確認。** 場面ごとの音声合成の最低課金文字数、参照用を含む静止画、必要な動画化、BGM、開始分単位のレンダリング、最低 60 秒分の字幕を合算します。画像、動画、音声合成はカタログの `data.model.pricing` を確認し、単価に課金対象の枚数、秒数、文字数を掛けます。音楽には専用の Music 1.0 のジョブ単価を、レンダリングには有効な `orc timeline plan` の `estimated_credits` または `estimated_usd` を使います。素材が未完成の段階では予定尺で見積もり、後続の有料工程前に実測値で確認します。音声、静止画、動画化、BGM、レンダリング、字幕ごとに件数、単価、小計を示し、合計クレジットと分かる範囲の所要時間を添えます。使わない工程や既存素材の再利用は 0 とし、単価が不明な場合は数量と計算式を明記して全工程を保留します。承認済みの場合を除き、全体予算の承認を 1 回得ます。無人実行は提示済みの予算内に限り、必要な単価が不明なら保留します。**確認** — ワークスペースの課金単位で総額の承認があります。
5. **制作。** 固定した声でナレーションを作り、尺を測ります。最初の静止画の配色、線の太さ、構図を確認します。合格してから残りの静止画や動画を作ります。画風の参照画像がない場合は、合格した最初の画像の URL を `STYLE_URL` として設定し、以降の静止画に使います。対応コマンドでは `--wait` とリクエストごとの `--idempotency-key` を使い、入力、場面番号、費用、ジョブ ID を記録します。待機が途切れたら元の ID で再開します。**確認** — 各場面に確認済みの映像と対応する音声があります。
6. **検品と修正。** [検品基準](references/qa-rubric.md)の各項目を PASS または FAIL にします。実際の台詞と尺、配色、場面のつながりを確認します。不備を特定し、台本やタイミング、手元の編集から直します。1 回につき 1 項目を変え、合格した素材は使い続け、3 回で打ち切ります。有料の修正前に残額を確認し、失敗したジョブを別モデルで試すときは同意を得ます。**確認** — 素材が合格しているか、残る不備が記録されています。
7. **編集。** 実測した音声に合わせて場面を並べ、最終プログラムを plan で確認してから render します。校正済みの字幕を焼き込み、完成した MP4 を再生します。**確認** — 尺、縦横比、字幕同期、声と BGM のバランスが合格しています。
8. **納品。** 下記の書式で返します。**確認** — 各成果物にジョブと確認結果を添え、未完成や未確認の項目を明記しています。

## コマンドの指定方法

有料処理の前に、次の表で全工程を見積もります。素材が未完成なら予定数量を使い、実測後に承認額内に収まるか再確認します。ドライランでは送信内容を確認できます。

| 工程 | 見積もり方 |
| --- | --- |
| ナレーション | `orc tts models get MODEL --json` で、場面ごとに文字単価と最低課金文字数を適用します。 |
| 静止画と動画化 | `orc image models get MODEL --json` と `orc video models get MODEL --json` を実行します。それぞれの単価に静止画の予定枚数と動画化の課金秒数を掛けます。 |
| BGM | Music 1.0（`orchestor/music-1.0`）のジョブ単価を使います。承認済みの曲の再利用は 0 です。 |
| レンダリング | 素材が未完成なら、予定尺とサンプルの URL を使い `orc timeline plan --stdin --json` で開始分単位の費用を確認します。 |
| 字幕 | `orc video models get veed-subtitles --json` を実行し、基本スタイルの単価で予定尺を見積もります。最低 60 秒分を計上します。カタログに単価がなければ、そのスタイルで適用される確認済みの単価を使います。サービスの単価が不明で、手元の編集で対応できる場合は Orchestor の費用を 0 とします。 |

静止画 3 枚と生成した BGM で 30 秒の動画を作る例では、全場面を費用承認前の見積もりに含めます。最低課金文字数を各場面に適用した音声 3 件、静止画 3 枚、動画化 0 件、BGM 1 件、レンダリング 1 分、基本スタイルの字幕 60 秒分の合計です。計画段階で単価が分からない場合は、合計の計算式と未確定の単価を明記します。

レンダリングの見積もりには `audio.duration_seconds: 30`、実測値か予定値の `audio.parts`、`source_url`、`start`、`duration` を持つ `video` の各場面を JSON で渡します。10 秒の場面が 3 つなら開始は 0、10、20 秒です。承認を求める前に、全体を plan で確認します。字幕は基本スタイルの単価と予定尺で見積もり、最低課金秒数を適用します。送信時は `duration_seconds` に実測尺を入れ、`captions` の基本設定に `{"style":"simple","position":"bottom"}` を使います。

入力例は[制作手順](references/workflow.md)にあります。コマンドは実行できる形で示し、入力の説明や時刻の注記は本文に記載します。場面ごとに 1 回、別のキーで音声を生成します。音声合成は `orc tts generate --stdin --wait --idempotency-key KEY --json` に `model`、`transcript`、`voice: {"id":"VOICE_ID"}`、`language` を JSON で渡します。静止画は `orc image generate --model MODEL --prompt PROMPT --aspect-ratio 16:9 --num-images 1 --wait --idempotency-key KEY` を使い、末尾の文言を計画に書き、すべてのプロンプトに同じ文言を付け、2 枚目から `--image-urls STYLE_URL` を追加します。動画化は `orc video generate --model MODEL --image-url STILL_URL --prompt PROMPT --duration-seconds 10 --aspect-ratio 16:9 --wait --idempotency-key KEY` で行います。

BGM は `orc music generate-default --prompt PROMPT --idempotency-key KEY --json` で生成します。タイムラインの JSON を `orc timeline plan --stdin --json` と `orc timeline render --stdin --json` に渡し、レンダリングと BGM は `orc jobs status JOB_ID --json` で追跡し、`orc jobs result JOB_ID --json` で取得します。字幕は `orc video generate --model veed-subtitles --video-url CUT_URL --duration-seconds N --captions 'JSON' --wait --idempotency-key KEY` を使い、字幕の JSON に `style`、`position`、全文の `srt` を含めます。`--dry-run` では送信内容を確認できます。料金は表示されません。

## 確認する選択肢

| 未確定の点 | 選択肢 |
| --- | --- |
| 題材 | **推奨**は題材 1 つと想定視聴者です。台本や企画資料でも進められます。 |
| 尺と用途 | **推奨**は一般的な解説向けの 30 秒・16:9 です。スマートフォン向けは 9:16 とし、指定があれば従います。 |
| 画風 | **推奨**は配色を統一した平面的な図解です。切り絵や提供された参照画像も選べます。 |
| 声 | **推奨**は台本の言語に対応するカタログの声です。別の対応音声や、利用許可のある録音も選べます。 |

## 納品

依頼者の言語を使い、ID とフラグの表記を保ちます。実測尺、縦横比、言語、字幕の状態、事実の出典を示します。成果物ごとに以下を繰り返し、全体の成果物一覧、見積額と実績額、未解決の点がある場合は次に試す修正を添えます。

```text
**<成果物> × n** — <URL>
- モデル <ID> · 費用 <クレジット数> · ジョブ <ID>
- 合格した確認項目 <項目>
- 残る不備 <不備またはなし>
```

## エラー

| 問題 | 対応 |
| --- | --- |
| 音声が場面の尺を超える | 該当する台詞だけを書き直し、語数と新しい音声の尺を測ります。 |
| 画風がずれる | 確認済みの参照画像と共通のプロンプト末尾で、該当場面から直します。 |
| モデルが利用できない、または `402` | 有料作業を止め、原因、完成した素材、再承認が必要な案を伝えます。 |
| タイムラインに隙間がある | 場面の境界を直し、再度 plan で確認します。 |

共通のエラーは[対処方法](references/core-errors.md)を参照してください。

## よくあるミス

- 台詞の語数に演出指示を含める。
- 画風を確認する前に全場面を動画化する。
- 音声と編集が確定する前に、予定の時刻で字幕を付ける。
- 素材動画の音声がナレーションを妨げる。

## 参照

- 接続前に読む。[セットアップ](references/core-setup.md)
- ジョブを追跡、復旧する前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや支払いの前に読む。[費用](references/core-cost.md)
- ファイルや URL を渡す前に読む。[メディア入力](references/core-media-inputs.md)
- 共通のエラーに対処する前に読む。[対処方法](references/core-errors.md)
- 台本作成、見積もり、制作の前に読む。[制作手順](references/workflow.md)
- 素材や完成品を確認する前に読む。[検品基準](references/qa-rubric.md)
