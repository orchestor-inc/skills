---
name: orchestor-generate
description: >-
  Orchestor で画像の生成・編集、動画の生成、生成結果の取得を行います。
  使う場面: 「画像を生成」「画像を編集」「動画を作って」「写真を動画に」「最初と最後のフレームを指定」「モデルを選んで」「生成状況を確認」「generate an image」「animate this photo」。
  組み合わせ: orchestor-video-timeline（生成したクリップの編集と結合）、orchestor-text-to-speech（ナレーションの作成）。
  使わない場面: 商品写真を使った商品画像（orchestor-product-photoshoot）、既存動画の編集（orchestor-video-edit）、動きの転写や動画のスタイル変更（orchestor-video-remix）。
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<prompt or job ID> [reference images] [model]"
allowed-tools: Bash
---

<!-- translation-source-sha256: 2c3da744ad983c14d30122560bd2330e07ad97a594c0a65d015e5d9ee8e4a359 -->

# Orchestor Generate

テキストから画像や動画を作ります。参照画像を使った静止画の編集や、写真を起点とした動画の生成にも対応します。指定された被写体と残すべき要素を維持します。モデルが必要な入力に対応していることを確認し、有料ジョブの前に費用を確認します。

## 早見表

| 目的 | コマンドまたはモデル | 注意点 |
| --- | --- | --- |
| 新しい画像を作る | `orc image generate` · `gpt-image-2.6` | 費用を抑えるなら `seedream-5-flash`。 |
| 画像を編集する | `orc image generate` の `--image-urls` | 変更する箇所と残す箇所を指定します。 |
| 新しい動画を作る | `orc video generate` · `seedance-2.5` | テキストからの生成で費用を抑えるなら `veo-3.1-lite`。 |
| 写真を動かす、または開始と終了の画像を指定する | `orc video generate` の `--image-url` と、必要に応じて `--end-image-url` | 開始フレームと終了フレームへの対応を確認します。 |
| 動画に被写体や画風の参照を使う | `orc video generate` の `--reference-images` | 参照機能の有無と入力上限を確認します。 |
| モデルを選ぶ | `orc image models list` または `orc video models list` | 選んだモデルの最新の設定と価格を取得します。 |
| 既存ジョブの結果を取得する | `orc jobs status` と `orc jobs result` | 既存のジョブ ID を使います。 |

## 作業手順

1. **準備。** [セットアップ](references/core-setup.md)を最初に読みます。対象のワークスペースで CLI または対応する MCP ツールを使います。既存ジョブはその ID を `orc jobs status <id>` と `orc jobs result <id>` に渡し、生成は省きます。**次へ進む条件**は、対象のワークスペースに接続でき、実行経路が決まっていることです。
2. **依頼内容の確認。** 依頼文、添付ファイル、決定済みの内容を先に確認します。未確定の項目だけを最大 4 問、各 2〜4 択で聞き、推奨案を示します。無人実行では、選べる項目は推奨案を使い、その内容を記録します。**次へ進む条件**は、被写体が決まり、必須の素材がそろっていることです。
3. **計画。** モデルを選ぶときは `orc image models list --json` または `orc video models list --json` を実行します。見積もり前に `orc image models get <model> --json` または `orc video models get <model> --json` で、利用可否、機能、操作ごとの制約を確認します。枚数または尺、縦横比、参照素材の役割、プロンプトを決めます。動画では被写体の動きとカメラの動きを別々に指定します。構図を維持したい場合はカメラを固定します。**次へ進む条件**は、モデルが利用可能で、依頼内容に対応していることです。
4. **費用の確認。** [費用の手順](references/core-cost.md) に従い、実際の入力で見積もります。

   ```bash
   orc estimate gpt-image-2.6 --input '{"model":"gpt-image-2.6","prompt":"A red cube on white","num_images":1}' --json
   orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Clouds over a coast at dawn","duration_seconds":5}' --json
   ```

   位置引数はモデル ID のみです。`model` を含むリクエスト項目はすべて API のフィールド名で `--input` の JSON に入れます。`orc estimate` に指定できるリクエスト用フラグは `--input` のみです。エラー時は `orc image models get <model> --json` または `orc video models get <model> --json` で `data.model.pricing` を取得します。操作と設定に合う単価に合計枚数や尺を掛けます。ジョブ数、単価、ワークスペースの課金単位での合計額、分かる範囲で所要時間を伝えます。クレジット建てで見積もりが USD のみの場合は、カタログのクレジット単価を使います。価格を確認できなければ、見積もりを出せないことを伝えて停止します。**進む条件** — 明示の了承を待ちます。すでに実行の了承を得ている場合や、見積もりが提示された予算内に収まる場合は進めます。無人実行は提示された予算内に限ります。対話中に画像をちょうど 1 枚依頼され、確認済みの価格が 2 クレジット以下なら、事前確認を求められていない場合に限り実行し、納品時に価格を伝えます。

5. **送信。** CLI では `--wait` を使い、ジョブ ID を記録します。リクエストごとに固有の `--idempotency-key` を付け、同じ入力を再送するときだけ同じキーを使います。待機がタイムアウトしたら、元のジョブを確認します。結果が準備できるまで `orc jobs status <id>` で状態を確認し、`orc jobs result <id>` で取得します。ジョブの照会にはこの 2 つのコマンドだけを使います。 MCP では対応するジョブ用ツールを使います。**次へ進む条件**は、成功したジョブの結果を取得できていることです。
6. **検品。** 成果物を 1 つずつ開きます。動画を再生して被写体とカメラの動きを確認し、開始画像や終了画像の指定があれば該当フレームを照合します。[検品表](references/qa-rubric.md)の該当項目を PASS または FAIL にします。**次へ進む条件**は、不合格と未確認の項目を記録していることです。
7. **修正。** 不合格の原因に対応できる方法のうち、最も安いものから試します。部分修正や切り抜きで直せる場合は先に試します。生成が必要なら 1 回に 1 項目だけ変え、再度費用を確認します。修正は最大 3 回です。失敗した有料ジョブを別のモデルでやり直す場合は、先に了承を得ます。**次へ進む条件**は、必須項目に合格するか、残った問題を記録して修正を打ち切ることです。
8. **納品。** 以下の書式を使います。一部だけ成功した場合は、確認済みの成果物と残作業を伝えます。**完了条件**は、各 URL に対応するジョブ、費用、検品結果がそろっていることです。

## 確認時の選択肢

| 未確定の項目 | 選択肢 |
| --- | --- |
| 何を作りますか？ | **推奨**。静止画の依頼なら 1 枚、動きが必要なら短い動画を 1 本。依頼に応じて、静止画 1 枚、短い動画、数枚の静止画から選べます。 |
| 何を描きますか？ | **推奨**。被写体と、必要な動きや変更点を短く説明してください。参照素材を添え、残したい要素を指定する方法もあります。 |
| どこで使いますか？ | 正方形の投稿画像（`1:1`）、縦長の投稿画像（`4:5`）、縦の全画面（`9:16`）、横長（`16:9`）。**推奨**。用途に合わせます。用途が未定なら、画像は正方形、動画は横長です。 |
| 必須の参照素材をどう共有しますか？ | **推奨**。ファイルを添付してください。アクセス可能な HTTPS URL でも共有できます。開始または終了画像が足りない場合は、どちらかを明示します。 |

## モデルと実行例

[画像モデル](references/image-models.md)または[動画モデル](references/video-models.md)の一覧で候補を絞り、使う生成方法に対応しているか最新のモデル詳細で確認します。ローカルのファイルは[素材の入力方法](references/core-media-inputs.md)に従って準備します。[プロンプトの書き方](references/prompting.md)を参考に入力を組み立てます。モデルの相談には、条件に合うモデルと最新の料金を案内します。ジョブを送信するのは、ユーザーから生成や編集を依頼された場合です。

以下は送信内容の確認例です。サンプルの URL は実際の素材に差し替え、承認済みのリクエストごとに固有のキーを使います。費用の確認を終えてから `--dry-run` を外します。

```bash
orc image generate --model gpt-image-2.6 --prompt 'A red cube on a white background' --aspect-ratio 1:1 --num-images 1 --idempotency-key 'example-red-cube-01' --wait --json --dry-run
orc image generate --model gpt-image-2.6 --prompt 'Change only the sky to dusk. Preserve the buildings, framing and street.' --image-urls https://example.com/street.png --idempotency-key 'example-dusk-edit-01' --wait --json --dry-run
orc video generate --model seedance-2.5 --prompt 'Clouds move across a coast at dawn. Slow forward camera move.' --duration-seconds 5 --aspect-ratio 16:9 --idempotency-key 'example-coast-01' --wait --timeout 10m --json --dry-run
orc video generate --model seedance-2.5 --prompt 'A slow push-in from the garden gate to the flowers. End with the final framing.' --image-url https://example.com/start.png --end-image-url https://example.com/end.png --duration-seconds 5 --aspect-ratio 16:9 --idempotency-key 'example-garden-01' --wait --timeout 10m --json --dry-run
```

開始画像から動画を作る場合は、開始画像だけを渡します。動画内の特定時点に出す必要のない被写体や画風には、参照画像を使います。

## 納品

依頼者の言語で報告します。モデル ID、ジョブ ID、フラグは原文のまま記載します。実際の消費額を取得できる場合はその額を記載します。見積もりを記載する場合は、その旨を明記します。生の JSON は貼らず、ジョブごとに次の書式で報告します。項目名も依頼者の言語に合わせます。

```text
**<deliverable> × n** — <url> …
- Model: <id> · Cost: <credits> credits · Job: <job id>
- Checks: <rubric rows passed>
- Known gaps: <or none>
```

## エラー

| 状況 | 対処 |
| --- | --- |
| モデルの制約が `Unavailable` で始まる | 送信前に止めます。変更できる場合は、対応するモデルと新しい見積もりを示します。 |
| 縦横比、尺、解像度、参照の組み合わせが拒否された | 生成方法ごとの設定を確認します。指定された条件を変える必要があるなら先に聞きます。 |
| 参照素材を取得できない | サービスから直接取得できる HTTPS URL を使うか、ローカルファイルの手順に従います。 |
| 送信後に `--wait` がタイムアウトした | 元のジョブを確認します。ID を受け取れなかった場合は、ジョブの参照資料にある復旧手順に従います。 |
| HTTP `402` | 停止し、ワークスペースのクレジット追加またはプラン変更が必要だと伝えます。 |

共通のエラーは[エラー対応](references/core-errors.md)を参照してください。

## よくある間違い

- 開始画像を動かす依頼で、テキストからの生成専用の低価格モデルを選ぶ。
- 画風だけを伝える画像を開始フレームに指定する。
- 待機がタイムアウトしたため、同じジョブを再度作る。
- 数点で十分な依頼に、手元の参照をすべて送る。
- 成果物を開く前に、ジョブの完了だけで検品済みと報告する。

## 参照資料

- CLI と MCP のどちらを使うか決める前に読む。[セットアップ](references/core-setup.md)
- ジョブの状態確認や復旧の前に読む。[ジョブ](references/core-jobs.md)
- 見積もりやクレジットの消費前に読む。[費用](references/core-cost.md)
- ファイルや URL を使う前に読む。[素材の入力方法](references/core-media-inputs.md)
- 共通エラーに対処する前に読む。[エラー対応](references/core-errors.md)
- 画像モデルを選ぶ前に読む。[画像モデル](references/image-models.md)
- 動画モデルを選ぶ前に読む。[動画モデル](references/video-models.md)
- プロンプトや参照素材の役割を決める前に読む。[プロンプトの書き方](references/prompting.md)
- 成果物を確認する前に読む。[検品表](references/qa-rubric.md)
