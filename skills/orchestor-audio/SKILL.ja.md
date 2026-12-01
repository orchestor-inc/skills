---
name: orchestor-audio
description: >-
  Orchestor で読み上げ音声や音楽を生成し、録音の声の変換、文字起こし、動画の吹き替えを行います。
  使う場面: 「read this aloud」「make a voiceover」「text to speech」「change my voice」「transcribe this recording」「make background music」「dub this video」「日本語で読み上げて」「文字起こしして」。
  組み合わせ: orchestor-timeline（音声を編集済みの動画に配置）。
  使わない場面: 既存音声に口の動きを合わせる作業（orchestor-video-edit）、新規動画の生成（orchestor-generate）。
version: 1.0.1
license: MIT
argument-hint: "[tts|voice-change|transcribe|music|dub] [text-or-media]"
allowed-tools: Bash
---

# Orchestor オーディオ

Orchestor でナレーションや音楽を作り、録音の声を変換し、音声を文字起こしし、動画のセリフを別の言語に吹き替えます。音声を扱う作業では、承認済みの原稿や元の発言にある語句、固有名詞、数字を保持します。実在する人物の声を複製・変換する場合や、吹き替えで本人に似せる場合は、関係する話者から明示的な同意を得てください。似せたい声を使う同意が得られない場合は、カタログのプリセット音声を提案します。

## 早見表

| やりたいこと | コマンド | 補足 |
| --- | --- | --- |
| 原稿を読み上げる | `orc tts generate` | 対応するモデルと声を先に選びます。 |
| 録音の声を変換する | `orc voice change` | `orchestor/voice-change-1.0` に対応する Eleven 系列の声を使います。 |
| 文字起こしとタイムコードを取得する | `orc stt transcribe` | 取得可能な音声 URL を使います。言語を省略すると自動で判定します。 |
| BGM を作る | `orc music generate` または `orc music generate-default` | 希望の長さや、歌声を入れないといった条件をプロンプトに書きます。 |
| 動画のセリフを翻訳する | `orc dubbing create` | 動画を指定し、リップシンクを有効にします。 |

## 手順

1. **接続を確認する。** [セットアップ](references/core-setup.md) を一度読み、CLI または MCP を選びます。MCP では `tts_generate`、`voice_change`、`stt_transcribe`、`music_generate` など、公開されているツールの入力スキーマを確認します。MCP で利用できる場合は `jobs_wait` と `jobs_result` を使います。吹き替え用ツールがなければ CLI を使います。**進む条件** — 使用する接続先とワークスペースへのアクセスを確認できていること。
2. **依頼内容を確認する。** 先に会話と、利用できる原稿や素材を確認します。未確定の項目だけを最大 4 問まで尋ね、各問に 2〜4 個の選択肢と推奨案を示します。例えば文字起こしでは言語の指定と自動判定を提示し、言語が分かっているなら明示を勧めます。無人実行では推奨設定を採用し、仮定を記録します。**進む条件** — 必須の素材と、必要な場合は話者の同意がそろっていること。そろわなければ停止します。
3. **1 案を計画する。** 操作、素材、モデルまたは専用の処理経路、言語、想定の長さ、合格条件を記録します。読み上げのモデルを選ぶときは `orc tts models list --json` を使います。`orc tts models get <model> --json` で `voice_family` を確認し、その値を `orc tts voices list --family <family> --json` に渡します。たとえば `qwen-audio-3.0-tts` は `qwen` です。声の対応言語と `supported_models` を確認します。声の変換には `orc tts voices list --family eleven --purpose voice_change --json` を使います。音楽のモデルを選ぶときは `orc music models list --json`、選んだモデルの確認には `orc music models get <model> --json` を使います。[メディア入力の要件](references/core-media-inputs.md) に従って素材の長さを測ります。依頼と同じ言語で答えます。**進む条件** — 素材を取得でき、モデルが入力に対応していること。
4. **費用を確認する。** [費用ガイド](references/core-cost.md) に従います。公開の `orc estimate` エンドポイントは画像と動画の生成入力に対応しています。次の読み上げ例は見積もりコマンドの書式を確認するためのプレビューです。

   ```bash
   orc estimate qwen-audio-3.0-tts --input '{"model":"qwen-audio-3.0-tts","transcript":"ご利用ありがとうございます。","voice":{"id":"Ono_Anna"},"language":"ja"}' --json --dry-run
   ```

   位置引数はモデル ID のみです。`model` を含むリクエスト項目はすべて API のフィールド名で `--input` の JSON に入れます。`orc estimate` に指定できるリクエスト用フラグは `--input` のみです。読み上げの料金は `orc tts models get <model> --json` で `data.model.pricing` を確認します。適用される単価と最低課金文字数を反映します。モデルを指定する音楽生成では `orc music models get <model> --json` の `data.model.pricing` で音源 1 件あたりの単価を確認します。

   専用の処理経路は、以下の基準で計算します。USD 建てのワークスペースでは、[Orchestor Platform の料金表](https://platform.orchestor.io/pricing) の該当行を使います。

   | 操作 | 料金表の項目と課金単位 |
   | --- | --- |
   | `orc music generate-default` | Music 1.0（`orchestor/music-1.0`）。音源生成 1 件あたりの固定料金。 |
   | `orc stt transcribe` | STT 1.0（`orchestor/stt-1.0`）。音声の実測時間を分単位で切り上げます。 |
   | `orc voice change` | Voice Changer（`orchestor/voice-change-1.0`）。素材の実測秒数を使います。 |
   | `orc dubbing create` | リップシンク付き Dubbing 1.0（`orchestor/dubbing-1.0`）。元動画の実測秒数で課金されます。尺のフラグは参考値です。 |

   適用できる見積もりや単価がなければ、見積もりを出せない旨と操作の課金基準を伝え、送信前に確認を求めます。ジョブ数、単価、ワークスペースの課金単位での合計額、分かる範囲で所要時間を伝えます。**進む条件** — 明示の了承を待ちます。すでに実行の了承を得ている場合や、見積もりが提示された予算内に収まる場合は進めます。無人実行は提示された予算内に限ります。

5. **一度だけ送信する。** 承認済みの案ごとに固有の冪等キーを使います。読み上げと声の変換は `--wait` を使います。どの操作でも返されたジョブ ID を保存します。結果が準備できるまで `orc jobs status <id>` で状態を確認し、`orc jobs result <id>` で取得します。ジョブの照会にはこの 2 つのコマンドだけを使います。タイムアウトしたら [ジョブガイド](references/core-jobs.md) に従って元のジョブを追跡します。**進む条件** — 成功したジョブの結果を取得できていること。送信できたか不明な場合に限り、同じ入力の再送に同じキーを使います。
6. **結果を確認する。** 成果物を開いて試聴するか、文字起こしを元の音声と照合します。文字起こしでは固有名詞、数値、文ごとのタイムコードを確認します。[音声の評価基準](references/qa-rubric.md) の該当項目を PASS または FAIL で記録します。**進む条件** — 確認できない項目は未確認と記録していること。
7. **修正する。** 文字起こしの訂正や手元の編集で直せる場合は、先にそちらを試します。再生成では一度に 1 項目だけ変え、再度費用を確認します。失敗した有料ジョブを別モデルで試す前に承認を得ます。**終了条件** — 合格した時点、または修正 3 回で止めます。確認済みの中で最も要件に合う案を残し、残りの問題を報告します。
8. **納品する。** 下記の書式を使います。**完了条件** — 確認済みの成果物、実際に記録された費用、ジョブ ID、未確認や未完了の項目を示すこと。

## 読み上げ・声の変換・文字起こし

1 人の原稿を読み上げる場合は、言語と声の対応をカタログで確認したうえで、`qwen-audio-3.0-tts` を最初の候補にします。モデルと声の選び方は [TTS のモデルと声](references/tts-models-and-voices.md) を参照します。TTS の入力には `transcript` と `voice.id` を指定します。言語が分かっている場合は明示します。

以下はリクエストのプレビューです。入力とキーは対象のジョブに合わせて差し替えます。費用の確認が済んでから `--dry-run` を外します。

```bash
printf '%s\n' '{"model":"qwen-audio-3.0-tts","transcript":"ご利用ありがとうございます。","voice":{"id":"Ono_Anna"},"language":"ja"}' | orc tts generate --stdin --wait --idempotency-key narration-take-1 --json --dry-run
```

声の変換では、同じワークスペースにアップロードしたファイルの ID、音声 URL、動画 URL のうち 1 つを指定します。音声の長さは 1〜300 秒です。先に現在の Eleven 系列の一覧で声の ID を確認します。

```bash
printf '%s\n' '{"file_id":"file_0123456789abcdef01234567","voice":{"id":"hpp4J3VqNfWAUOO0d1Us"}}' | orc voice change --stdin --wait --idempotency-key voice-take-1 --json --dry-run
```

文字起こしには `orchestor/stt-1.0` を使います。成果物には全文と単語ごとの時刻が含まれます。文単位のタイムコードが必要なら `--segmentation '{"mode":"sentence"}'` を指定します。

```bash
orc stt transcribe --audio-url https://example.com/take.mp3 --language-code ja --segmentation '{"mode":"sentence"}' --idempotency-key transcript-take-1 --json --dry-run
```

## 音楽と吹き替え

[音楽](references/music.md) を読み、既定の処理経路か指定モデルを選び、曲の構成を記述します。[吹き替え](references/dubbing.md) で素材の条件、言語フラグ、話者数の制約を確認します。セリフの翻訳には吹き替えを使います。手元の録音に口の動きを合わせる場合は `orchestor-video-edit` を使います。

`--source-lang` には分かっている元の言語、`--target-lang` には翻訳先の言語を指定します。`--lip-sync true` を使い、`--num-speakers` は省きます。

```bash
orc music generate-default --prompt 'About 20 seconds of quiet piano. No vocals.' --idempotency-key music-take-1 --json --dry-run
orc dubbing create --video-url https://example.com/clip.mp4 --source-lang en --target-lang ja --lip-sync true --idempotency-key dub-take-1 --json --dry-run
```

## 納品

```text
**<成果物> × n** — <URL> …
- モデル: <ID> · 費用: <クレジット数> クレジット · ジョブ: <ジョブ ID>
- 確認済み: <合格した項目>
- 残っている問題: <内容またはなし>
```

利用者の言語で返し、モデル ID、ジョブ ID、フラグの表記は維持します。文字起こしでは、求められた本文か成果物へのリンクを添えます。一部だけ完了した場合は成果物と、処理中または失敗したジョブを示します。費用や確認結果が分からなければ不明と記載します。生の JSON は返信に含めません。

## エラー

| 失敗 | 対処 |
| --- | --- |
| モデルが利用できない、または声が非対応 | 最新のモデルと声のカタログを確認し、代替案の利用を確認します。 |
| 声と言語が一致しない | 対応する声を選ぶか、その組み合わせを使う明示的な了承を得ます。 |
| 素材にアクセスできない、または長さが条件外 | URL やワークスペースへのアップロードを確認し、実際の長さを測ります。 |
| 吹き替えで話者数を指定できない | `--lip-sync true` を使う場合は `--num-speakers` を省きます。 |
| HTTP 402 | 停止します。クレジット不足を伝え、追加購入またはプラン変更後に再開する方法を示します。 |
| 送信や待機がタイムアウトする | 再試行する前に元のジョブを確認します。 |

共通の失敗については [エラー対応](references/core-errors.md) を参照します。

## よくある間違い

- 一覧の表示名や、別系列の声の ID を使う。
- 録音を入手できることを、声の利用への同意とみなす。
- 文字起こし、音楽、吹き替えで `--wait` を指定する。
- ジョブの受付やドライランの成功だけで成果物が完成したと判断する。
- 試聴の確認に使う有料の文字起こしを、見積もりに含めずに実行する。

## 参照資料

- CLI と MCP のどちらを使うか決める前に [セットアップ](references/core-setup.md) を読みます。
- ジョブを送信・再開する前に [ジョブ](references/core-jobs.md) を読みます。
- 有料処理の見積もりの前に [費用](references/core-cost.md) を読みます。
- ファイルや URL を指定する前に [メディア入力](references/core-media-inputs.md) を読みます。
- リクエストの失敗から復旧する前に [エラー対応](references/core-errors.md) を読みます。
- 読み上げや声の変換用の声を選ぶ前に [TTS のモデルと声](references/tts-models-and-voices.md) を読みます。
- 曲を計画する前に [音楽](references/music.md) を読みます。
- 動画のセリフを翻訳する前に [吹き替え](references/dubbing.md) を読みます。
- 成果物を採用する前に [音声の評価基準](references/qa-rubric.md) を読みます。
