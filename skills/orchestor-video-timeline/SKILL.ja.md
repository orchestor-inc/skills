---
name: orchestor-video-timeline
description: >-
  動画のタイムライン編集を Orchestor で行います。クリップ、ナレーション、BGM を組み合わせ、音声を結合・分割したり、動画に静止画を重ねたりします。
  使う場面: 「assemble these clips」「render my timeline」「put clips under narration」「join these audio files」「split audio into ranges」「put a picture over this video」「動画をつないで」「音声を結合して」。
  組み合わせ: orchestor-video-edit（クリップを用意する）、orchestor-text-to-speech（ナレーションを用意する）、orchestor-background-music（BGM を作る）。
  使わない場面: 新しいシーンの生成（orchestor-generate）、単一動画の字幕付けや切り出し（orchestor-video-edit）、読み上げ音声の作成（orchestor-text-to-speech）、BGM の生成（orchestor-background-music）。
version: 1.1.1
metadata:
  version: 1.1.1
license: MIT
argument-hint: "<clips-and-audio> [cut order] [output settings]"
allowed-tools: Bash
---

<!-- translation-source-sha256: 3f2956ec981d643c12325676ab9d2c0bac42763b3dc5fc12292faec32f5543dc -->

# 動画のタイムライン編集

保存済みの素材をつないで動画を仕上げたり、音声を結合・分割したり、静止画と動画を合成したりします。依頼に沿ってクリップの順序、タイミング、音声を保ちます。レンダリングする設定は、必ずその内容で事前検査します。

## 早見表

| やりたいこと | コマンド | 確認事項 |
| --- | --- | --- |
| タイミング、映像の範囲、見積もりを確認する | `orc timeline plan` | レンダリングジョブを作らず、検査結果と見積もりを返します。 |
| 検査済みの設定から MP4 を作る | `orc timeline render` | 事前検査に通った設定をそのまま使います。 |
| 選んだ音声区間をつなぐ、または指定区間を切り出す | `orc timeline audio` | 1 本に結合するなら `concat`、区間ごとに書き出すなら `split` を使います。 |
| 動画の上、または隣に静止画を置く | `orc timeline compose` | 小窓表示は `overlay`、画面の分割は `stack` を使います。静止画と動画を 1 点ずつ指定します。 |

## 手順

1. **準備と確認**。[セットアップ](references/core-setup.md) を一度読みます。対象のワークスペースを確認し、CLI または MCP を選びます。
2. **依頼内容の確認**。依頼文、素材、決定済みの内容を読みます。クリップ順、素材の切り出し位置、ナレーションの有無、納品サイズを確認します。未確定の事項だけを聞きます。質問は最大 4 問とし、各問に 2～4 個の選択肢と推奨案を添えます。無人実行では仕上がりの好みに関する推奨案を採用し、仮定を記録します。必須の素材や利用者が決めるタイミングは送信前に確定します。
3. **計画と確認。** 同じワークスペースに保存した素材の URL を使います。素材の長さを測り、切り出し位置を記録します。[タイムラインのスキーマ](references/timeline-schema.ja.md) に沿って設定を作ります。レンダリング前に次の手順のコマンドで最終版を検査し、映像が埋まる範囲、尺、警告を確認します。設定を変えたら再検査します。素材の読み取りと長さは別に確かめます。音声編集や合成だけの場合は、区間や配置を手元で確認し、`--dry-run` でリクエストを確認します。
4. **費用の確認。** [費用と承認](references/core-cost.md) に従います。例の JSON を、実際にレンダリングに送る内容に置き換えて事前検査します。

   ```bash
   printf '%s\n' '{"audio":{"mode":"silence","duration_seconds":4},"video":[{"source_url":"https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4","start":0,"duration":4}]}' | orc timeline plan --stdin --json
   ```

   `valid: true` を確認します。ワークスペースの課金単位に応じて `estimated_credits` または `estimated_usd` を使い、`billable_minutes` も伝えます。レンダリングでは出力尺を分単位で切り上げます。事前検査ではジョブの作成や課金は発生しません。`--dry-run` では送信内容を確認できます。料金は表示されません。

   音声編集や合成だけの場合は、Timeline Audio（`orchestor/timeline-1.0/audio`）または Timeline Compose（`orchestor/timeline-1.0/compose`）の 1 ジョブあたりの固定料金を使います。USD 建てのワークスペースでは、[Orchestor Platform の料金表](https://platform.orchestor.io/pricing) の該当行を使います。適用できる見積もりや単価がなければ、見積もりを出せない旨と操作の課金基準を伝え、送信前に確認を求めます。件数、単価、合計額、分かる範囲で所要時間を伝えます。**進む条件** — 明示の了承を待ちます。すでに実行の了承を得ている場合や、見積もりが提示された予算内に収まる場合は進めます。無人実行は提示された予算内に限ります。

5. **送信と確認。** 承認済みの本文を保存し、一度だけ送信します。ここで扱うタイムラインのコマンドには `--wait` と `--idempotency-key` がありません。返されたジョブ ID を保存します。結果が準備できるまで `orc jobs status <id>` で状態を確認し、`orc jobs result <id>` で取得します。ジョブの照会にはこの 2 つのコマンドだけを使います。 ID を受け取れなかった場合は、再送前に元の送信結果を確認します。
6. **結果の判定**。出力を開き、[品質チェック表](references/qa-rubric.ja.md) の該当項目を確認します。切り替え、音声、カットの末尾を再生し、各項目を PASS または FAIL で判定します。
7. **修正と確認**。素材を作り直す前に、カット位置や BGM の音量など 1 項目だけを調整します。1 回につき 1 項目だけ変更し、最大 3 回で止めます。レンダリング設定を変更したら、事前検査をやり直し、承認範囲内で支払えるか確認します。
8. **納品と確認**。確認済みの MP4 や音声の URL を順番に並べ、下記の形式で返します。一部だけ完成した場合は、その成果物と残っている問題を記載します。

## タイミングと配置

`audio.duration_seconds` は完成動画の長さです。無音でも指定します。各映像区間のタイムライン上の開始位置には `start`、長さには `duration` を使います。素材内の読み出し位置は `source_in` で指定します。映像区間を連続して並べ、重なる場合は後の区間に設定したトランジションの長さに収めます。動画に静止画を重ねたり、横に並べたりするだけなら、専用の合成コマンドを使います。

## 実行例

[タイムラインのスキーマ](references/timeline-schema.ja.md) の最小構成を `timeline-minimal.json` として保存し、サンプルの URL をワークスペース内の保存済み動画に置き換えます。最初のコマンドから `--dry-run` を外し、実際の設定で事前検査します。2 番目のコマンドから `--dry-run` を外すのは、事前検査に通り、費用の承認が得られた後です。

```bash
orc timeline plan --stdin --json --dry-run < timeline-minimal.json
orc timeline render --stdin --json --dry-run < timeline-minimal.json
```

## 納品

利用者の言語で返し、ID とフラグは返された表記を保ちます。分割した音声は指定区間の順に並べます。費用やモデルが異なる場合はジョブごとに記載します。事前検査だけを求められた場合は、長さ、映像の範囲、警告、見積もりを返します。レンダリングジョブの ID は「該当なし」とします。生の JSON は省きます。

**<成果物> × n** — <url> …
- モデル: <id> · 費用: <クレジット数> クレジット · ジョブ: <job id>
- 確認済み項目: <合格した項目>
- 残っている問題: <内容、またはなし>

## エラー

| 問題 | 対処 |
| --- | --- |
| 映像の空白、大きすぎる重なり、映像の長さ不足で事前検査に通らない | 区間の開始位置やトランジションの長さを調整し、レンダリング前に再検査します。 |
| 事前検査に通ったが、素材が開けない | すべての素材が選択中のワークスペースに保存され、取得できるか確認します。読み取れない素材を差し替えて再検査します。 |
| 無音指定と音声設定やダッキングが競合する | 音声素材の設定とダッキングを外すか、ナレーションを主音声に指定します。 |
| 音声の分割区間や合成の配置が拒否された | 区間の終了を開始より後にします。合成方法に対応する配置項目を使います。 |
| HTTP 402 | 停止します。検査済みの設定を保存し、チャージやプラン変更後の再開方法を伝えます。 |

再試行前に [共通エラー](references/core-errors.md) を読みます。

## よくある間違い

- 設定を変更した後に、再検査せずレンダリングする。
- 事前検査に通っただけで、素材が読める、または十分な長さがあると判断する。
- 素材内の読み出し位置とタイムライン上の開始位置を混同する。
- クリップの間に空白を残す、または先頭のクリップにトランジションを付ける。
- `stack` と `overlay` の配置項目を混ぜる。

## 参照資料

- CLI と MCP の経路を選ぶ前に読む。[セットアップ](references/core-setup.md)
- ジョブを送信または再開する前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや支払いの前に読む。[費用と承認](references/core-cost.md)
- ファイルや URL を渡す前に読む。[素材の指定](references/core-media-inputs.md)
- CLI や API の共通エラーに対処する前に読む。[エラー](references/core-errors.md)
- タイムライン、音声、合成のリクエストを作る前に読む。[タイムラインのスキーマ](references/timeline-schema.ja.md)
- 出力を確認する前に読む。[品質チェック表](references/qa-rubric.ja.md)
