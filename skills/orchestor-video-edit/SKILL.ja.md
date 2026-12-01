---
name: orchestor-video-edit
description: >-
  Orchestor で既存の動画を編集し、音声を抽出し、画像の背景を除去し、人物画像に音声を合わせて話す動画を作ります。
  使う場面: 「upscale this video」「trim this clip」「extract the audio」「dim the video」「remove the background」「burn in subtitles」「make it 9:16」「lip sync this clip」「make this portrait talk」「動画を切り出して」「字幕を焼き付けて」。
  組み合わせ: orchestor-text-to-speech（音声を用意する）、orchestor-video-timeline（編集済みのクリップをつなぐ）。
  使わない場面: 新しいシーンの生成（orchestor-generate）、動きの転写（orchestor-video-remix）、動画の吹き替え（orchestor-video-dubbing）。
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<media> <edit> [target settings]"
allowed-tools: Bash
---

<!-- translation-source-sha256: f1d86b5c2212fe0340498ae1798b35267b582d17ec3aa0c1e79b00ff229120d0 -->

# Orchestor 動画編集

元の動画や画像を編集したり、動画から音声を抽出したり、人物画像と録音から話す動画を作ったりします。元素材はそのまま保ち、利用者が残したい映像、音声、タイミング、人物の特徴を守ります。

## 早見表

| やりたいこと | コマンドまたはモデル | 確認事項 |
| --- | --- | --- |
| 指定サイズに高解像度化する | `orc video upscale` | 素材の実測時間、FPS 区分、出力解像度、処理グレードで見積もります。 |
| 区間を切り出す | `orc video trim` | 開始時刻と、終了時刻か長さのどちらかを指定します。 |
| WAV や MP3 を抽出する | `orc video audio-detach` | 音声全体または指定区間を書き出します。 |
| 暗くする、切り抜く | `orc video filter check` の後に `orc video filter create` | 同じ設定で `valid: true` を確認します。 |
| 画像の背景を除去する | `orc image remove-background` | 画像の URL を指定します。 |
| 動画の背景を除去する | `orc video generate` と `sam-3.1-video` | 残す被写体と、切り抜きかマスクかを指定します。 |
| 字幕を焼き付ける | `orc video generate` と `veed-subtitles` | SRT を渡すか、動画の音声から字幕を作ります。 |
| 縦横比を変える | `orc video generate` と `luma-ray-3.2-reframe` | 画面内に残すものを記述します。 |
| 動画の口の動きを別の音声に合わせる | `orc video generate` と `sync-lipsync-2` | 動画と録音を用意します。 |
| 人物画像を話させる | `orc video generate` と `kling-avatar-2.0`、または `orc veed fabric` | 人物画像と発話音声を用意します。 |

## 手順

1. **準備と確認**。[セットアップ](references/core-setup.md) を一度読みます。対象のワークスペースを確認し、記載の手順で CLI または MCP を選びます。
2. **依頼内容の確認**。依頼文、添付、決定済みの内容を先に読みます。切り出し位置、字幕の元データ、納品時の縦横比など、編集に必要な未確定事項だけを聞きます。質問は最大 4 問とし、各問に 2～4 個の選択肢と推奨案を添えます。無人実行では仕上がりの好みに関する推奨案を採用し、仮定を記録します。作業に必須の素材はそろえてください。
3. **計画と確認。** URL を確定し、素材の尺を測ります。モデルを選ぶときは `orc video models list --json` を使い、見積もり前には `orc video models get <model> --json` で詳細を確認します。字幕では `orc video models get veed-subtitles --json`、リフレームでは `orc video models get luma-ray-3.2-reframe --json` を実行します。機能とオプションの制限を確認します。切り出し、音声抽出、フィルターには同じワークスペースに保存した URL を使います。フィルターは次の手順で事前検査し、診断に従って修正します。依頼と同じ言語で答えます。
4. **費用の確認。** [費用と承認](references/core-cost.md) に従います。カタログにあるモデルは実際の入力で見積もります。以下は画面下部にシンプルな字幕を付ける例です。

   ```bash
   orc estimate veed-subtitles --input '{"model":"veed-subtitles","video_url":"https://example.com/clip.mp4","duration_seconds":8,"captions":{"style":"simple","position":"bottom"}}' --json
   ```

   位置引数はモデル ID のみです。`model` を含むリクエスト項目はすべて API のフィールド名で `--input` の JSON に入れます。`orc estimate` に指定できるリクエスト用フラグは `--input` のみです。エラー時は `orc video models get <model> --json` で `data.model.pricing` を取得します。字幕には元動画の実測秒数を整数に切り上げて渡します。見積もりには 60 秒の最低課金時間と、選んだスタイルの単価を適用します。ジョブ数、単価、ワークスペースの課金単位での合計額、分かる範囲で所要時間を伝えます。クレジット建てで見積もりが USD のみの場合は、カタログのクレジット単価を使います。

   フィルターの作成は 1 ジョブあたりの固定料金です。作成時と同じ JSON を `filter.json` に保存し、`orc video filter check --stdin --json < filter.json` を実行します。`valid: true` を確認し、ワークスペースの課金単位に応じて `estimate.credits` または `estimate.usd` を使います。`--dry-run` ではリクエストの確認だけを行います。

   その他の専用操作は、以下の基準で計算します。USD 建てのワークスペースでは、[Orchestor Platform の料金表](https://platform.orchestor.io/pricing) の該当行を使います。

   | 操作 | 料金表の項目と課金単位 |
   | --- | --- |
   | `orc video upscale` | Video Upscale（`orchestor/video-upscale-1.0`）。元動画の実測秒数を切り上げ、出力解像度、処理の品質設定、実測 FPS の区分（30 以下、30 超〜60 以下、60 超）に合う単価を掛けます。 |
   | `orc video trim` | Video Trim（`orchestor/video-trim-1.0`）。1 ジョブあたりの固定料金。 |
   | `orc video audio-detach` | Audio Detach（`orchestor/audio-detach-1.0`）。1 ジョブあたりの固定料金。 |
   | `orc image remove-background` | Remove Background（`orchestor/rmbg-1.0`）。画像 1 枚あたりの料金。 |
   | `orc veed fabric` | 専用操作の VEED Fabric 1.0（`orchestor/veed-fabric-1.0`）。音声の実測秒数を切り上げ、480p または 720p の単価を掛けます。 |

   専用操作の `--dry-run` ではリクエストの確認だけを行います。適用できる見積もりや単価がなければ、見積もりを出せない旨と操作の課金基準を伝え、送信前に確認を求めます。件数、単価、合計額、分かる範囲で所要時間を伝えます。**進む条件** — 明示の了承を待ちます。すでに実行の了承を得ている場合や、見積もりが提示された予算内に収まる場合は進めます。無人実行は提示された予算内に限ります。

5. **送信と確認。** 承認後に一度だけ送信します。`orc video generate` では `--wait` と固定の `--idempotency-key` を使います。高解像度化、画像の背景除去、Fabric にも固定キーを使います。ここで扱う専用コマンドには `--wait` がありません。結果が準備できるまで `orc jobs status <id>` で状態を確認し、`orc jobs result <id>` で取得します。ジョブの照会にはこの 2 つのコマンドだけを使います。対応する操作ではキーと元のリクエスト本文を保存します。キーを指定できない場合は、再送前に元の送信結果を確認します。
6. **結果の判定**。出力を開き、[品質チェック表](references/qa-rubric.ja.md) の該当項目を PASS または FAIL で判定します。必要に応じて動きのある区間を再生し、音声も聞きます。
7. **修正と確認**。問題の箇所を絞り、最も安い方法から直します。1 回につき 1 項目だけ変更し、最大 3 回で止めます。追加の支払い前に費用と承認範囲を確認します。失敗した有料編集を別モデルで再実行する場合は同意を得ます。
8. **納品と確認**。確認した成果物の URL と、下記の形式で結果を渡します。基準を満たせなかった項目や未確認の項目も記載します。

## 素材の長さとオプション

サーバー側で再計測される場合でも、見積もり前に素材の長さを測ります。`ffprobe` があれば、素材ファイルまたは取得可能な HTTPS URL に対して次を実行します。音声を使って口を動かす編集では、録音の長さも測ります。切り出し位置には実測値を使い、モデルが求める場合だけ端数を切り上げます。測れない場合は、実測時間か読み取れる素材を利用者に求め、推測で補いません。

```bash
ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$MEDIA"
```

高解像度化の見積もりでは `ffprobe -v error -select_streams v:0 -show_entries format=duration:stream=avg_frame_rate -of json "$MEDIA"` で元動画の尺と平均フレームレートを測り、課金秒数と FPS の区分を求めます。リフレームではモデルのトップレベルの `--aspect-ratio` と `--resolution` を使います。背景除去、字幕、モデル固有の高解像度化には [編集オプション](references/options.ja.md) のオブジェクトを使います。

## 実行例

プレビュー用の URL とキーを、実際の素材とリクエストごとに固有のキーに置き換えます。Topaz の例ではモデル固有の拡大倍率とフレームレートを使います。承認後、選んだ送信コマンドから `--dry-run` を外します。フィルターのプレビューが通っても、実際の素材と設定で事前検査してからフィルターを作成します。

```bash
orc video upscale --video-url https://example.com/clip.mp4 --duration-seconds 8 --resolution 4K --enhancement-tier fast --idempotency-key upscale-example --dry-run
orc video generate --model topaz-video --video-url https://example.com/clip.mp4 --duration-seconds 8 --upscale '{"factor":2,"fps":30,"model":"Proteus"}' --idempotency-key topaz-example --wait --dry-run
orc video trim --video-url https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4 --start 2 --end 6 --precision exact --audio keep --dry-run
orc video audio-detach --video-url https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4 --export-format wav --range '{"start":2,"end":6}' --dry-run
orc video filter check --stdin --dry-run <<'JSON'
{"video_url":"https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4","ops":[{"op":"dim","amount":0.8}]}
JSON
orc video filter create --video-url https://storage.googleapis.com/example-creative-media/pj-files/clip.mp4 --ops '[{"op":"dim","amount":0.8}]' --dry-run
orc image remove-background --image-url https://example.com/photo.png --idempotency-key image-cutout-example --dry-run
orc video generate --model sam-3.1-video --video-url https://example.com/clip.mp4 --duration-seconds 8 --prompt "Keep the person in the red jacket." --background '{"output":"cutout"}' --idempotency-key video-cutout-example --wait --dry-run
orc video generate --model veed-subtitles --video-url https://example.com/clip.mp4 --duration-seconds 8 --captions '{"style":"simple","position":"bottom"}' --idempotency-key captions-example --wait --dry-run
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/clip.mp4 --aspect-ratio 9:16 --resolution 720p --prompt "Keep the actor centered and preserve the scene." --idempotency-key reframe-example --wait --dry-run
orc video generate --model sync-lipsync-2 --video-url https://example.com/face.mp4 --audio-url https://example.com/line.mp3 --idempotency-key lipsync-example --wait --dry-run
orc video generate --model kling-avatar-2.0 --image-url https://example.com/face.png --audio-url https://example.com/line.mp3 --idempotency-key avatar-example --wait --dry-run
orc veed fabric --image-url https://example.com/face.png --audio-url https://example.com/line.mp3 --duration-seconds 8 --resolution 720p --idempotency-key fabric-example --dry-run
```

## 納品

利用者の言語で返し、ID とフラグは返された表記を保ちます。モデル、費用、ジョブが異なる場合は成果物ごとに記載します。請求額を確認できたら記載し、見積もりしかない場合はその旨を明記します。URL はそのまま返し、生の JSON は省きます。

**<成果物> × n** — <url> …
- モデル: <id> · 費用: <クレジット数> クレジット · ジョブ: <job id>
- 確認済み項目: <合格した項目>
- 残っている問題: <内容、またはなし>

## エラー

| 問題 | 対処 |
| --- | --- |
| 素材の URL が拒否された | 読み取れる HTTPS ファイルを使います。切り出し、音声抽出、フィルターでは同じワークスペースの保存済み URL を使います。 |
| フィルターの事前検査が `valid: false` を返した | `diagnostics` を確認し、設定を直して事前検査をやり直します。 |
| 動画や録音がモデルの長さ制限を外れている | 再計測し、短い素材や別の経路を使うか合意します。再見積もりしてから実行します。 |
| 音声トラックがない | 素材を確認し、抽出や自動字幕に音声が必要であれば音声付きの素材を求めます。 |
| HTTP 402 | 停止します。残高不足を伝え、チャージやプラン変更後に再開できる承認済みの編集内容を示します。 |

再試行前に [共通エラー](references/core-errors.md) を読みます。

## よくある間違い

- 長さを推測する、または切り出し位置に切り上げた値を使う。
- 切り出しやフィルターに SNS の投稿 URL を渡す。
- 入力を実測する Sync Lipsync や Kling Avatar に `--duration-seconds` を指定する。
- 字幕の見積もりで、最低 60 秒の課金や動的スタイルの割増を見落とす。
- 待機がタイムアウトした後に別のジョブを投入する。

## 参照資料

- CLI と MCP の経路を選ぶ前に読む。[セットアップ](references/core-setup.md)
- ジョブを送信または再開する前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや支払いの前に読む。[費用と承認](references/core-cost.md)
- ファイルや URL を渡す前に読む。[素材の指定](references/core-media-inputs.md)
- CLI や API の共通エラーに対処する前に読む。[エラー](references/core-errors.md)
- 編集モデルを選ぶ前に読む。[編集モデル](references/edit-models.ja.md)
- 編集リクエストを組み立てる前に読む。[編集オプション](references/options.ja.md)
- 出力を確認する前に読む。[品質チェック表](references/qa-rubric.ja.md)
