---
name: orchestor-product-video-ad
description: >-
  商品写真から、全景、細部、使用シーン、エンドカードを含む商品広告を横長、縦型、正方形で作ります。
  使う場面: 「商品広告動画」「商品写真から発売告知動画」「全景・細部・使用シーン入りの動画」「商品広告を 3 比率で」「静止画から商品 CM」「商品写真から商品紹介動画」「商品広告の横長版と縦型版」。
  組み合わせ: orchestor-product-photoshoot（商品静止画）、orchestor-generate（静止画の動画化）、orchestor-text-to-speech（ナレーション）、orchestor-background-music（任意の BGM）、orchestor-video-timeline（完成版の編集）。
  使わない場面: 商品静止画のみ（orchestor-product-photoshoot）、出演者が主役の広告（orchestor-ugc-ad-video）、冒頭だけを変えた本編比較（orchestor-video-ad-hooks）。
version: 1.0.0
license: MIT
metadata:
  version: 1.0.0
argument-hint: "<product photos> <brief> [durations] [ratios] [budget]"
allowed-tools: Bash
---

# Orchestor 商品広告動画

実物の商品写真から、商品を主役にした動画広告を作ります。形、色、機構、包装、ラベルの見え方を写真に合わせます。訴求は裏付けがあるものを使います。ロゴ、注意書き、価格、CTA の場所を空け、編集で支給データか承認済みの文言を重ねます。実在人物の顔や声を使う場合は本人の同意を確認します。

## 早見表

| 作業 | コマンド | 選び方 |
| --- | --- | --- |
| 商品の静止画 | `orc image generate --image-urls` | 商品撮影用の手順に沿い、実物写真を参照します。 |
| 各カットの動画化 | `orc video generate --image-url` | 確認済みの静止画を使い、カメラか被写体の動きを 1 つ指定します。 |
| 必要に応じた音声 | `orc tts generate` と `orc music generate` | 承認済みの台詞と、声を邪魔しない BGM を使います。 |
| 比率別の完成版 | `orc timeline plan` と `orc timeline render` | 横長、縦型、正方形の各出力を実際の設定で検証します。 |

## 手順

1. **準備。** [セットアップ](references/core-setup.md) を読み、対象ワークスペースで CLI または MCP を選びます。**確認条件** — ワークスペース、素材、必要な編集機能を使えます。
2. **要件確認。** 商品写真、ブランド素材、確認済みの文言、オファー、配信先、決定済み事項を読みます。写真から確認できる商品面と使用方法を把握します。不明点は下の選択肢を使い、一度に最大 4 問まで確認します。無人実行では推奨値を記録します。**確認条件** — 商品写真と必須の文言・図版がそろっています。
3. **企画。** 課金前に目的、対象者、訴求 1 点、時間を振ったカット表を返信かファイルに書きます。全景、細部、使用シーン、エンドカードを入れます。カットごとに参照素材、動き、使用範囲、文字、音声、比率別の構図を指定します。**確認条件** — 各カットに参照素材と実物で裏付けられた描写があり、指定比率で成立します。
4. **全工程の見積もり。** 静止画、各カットの動画化、任意の TTS と音楽、必要な文字・ロゴの合成、比率ごとのレンダーを明細にします。現行のモデル情報と対応する `orc estimate`、レンダーの `orc timeline plan` で見積もります。**確認条件** — 合計が既存の承認範囲内、または見積もり全体に 1 回の承認を得ています。無人実行は全額を賄える予算が必要です。
5. **素材作成と点検。** [詳しい手順](references/workflow.md) に沿って実物写真から静止画を作るか、使える支給画像を再利用します。静止画は動画化に課金する前に参照写真と照合します。各カットを画像から動画にします。対応するコマンドには `--wait` と個別の冪等キーを指定します。ジョブ ID を記録し、使用範囲、忠実度、構図、音声を [検査項目](references/qa-rubric.md) に照らして確認します。**確認条件** — エンドカードの背景と文字素材を含め、採用する全素材が合格しています。
6. **編集。** 正確なロゴと文言をエンドカードに重ねます。素材の実尺を測り、比率別のプログラムを検証して、それぞれ 1 回だけレンダーします。ID を控え、`orc jobs status` と `orc jobs result` で結果を取得します。各 MP4 を冒頭からエンドカードまで再生します。**確認条件** — 各比率で尺、セーフエリア、商品の忠実度、文字、音声が合格しています。
7. **修正。** 不合格項目を特定し、編集で直せる箇所から着手して 1 回に 1 項目だけ変えます。合格済みカットを再利用し、編集を変えた場合は再検証します。有料の修正は残りの承認額を確認し、最大 3 回で止めます。**確認条件** — 必須項目が合格したか、残った問題を記録しました。
8. **納品。** 指定比率ごとに確認済み MP4 を 1 本と、作業明細を渡します。**確認条件** — 各動画に URL、関連ジョブ、費用、実際の検査結果があります。

## 要件確認の選択肢

| 未決事項 | 選択肢 |
| --- | --- |
| 写真とロゴ | 推奨は正面と細部か使用中の写真、それに必要なベクターまたは透過ロゴです。写真 1 枚なら写っている特徴に絞ります。 |
| 目的と訴求 | 推奨は、実演できる特徴を 1 つ伝えて検討を促すことです。全景で認知を広げる案や、承認済みのオファーと CTA で購入を促す案もあります。 |
| 尺と比率 | 推奨は主な配信面向けの 15 秒です。短尺なら 6 秒、実演を詳しくするなら 30 秒を選びます。指定の 16:9、9:16、1:1 に従います。 |
| 音声 | 推奨は無音でも読める文字構成です。ナレーション、歌のない BGM、または両方を選べます。 |

## CLI の構文

商品写真など必須の素材がなければ、その素材を求めるところで計画を止めます。任意の好みだけが未決で推奨値が依頼に合う場合は、推奨値を記録し、指定の比率すべてをまとめて見積もります。

対象外の依頼は該当スキルに引き継いだ時点で、この手順を終えます。静止画だけの依頼は、コマンドを計画する前に `orchestor-product-photoshoot` に引き継ぎます。値は実際の入力に置き換えます。コマンドは 1 行ずつ書き、手順の説明は利用者の言語で別に書きます。承認前の有料操作には `--dry-run` を付けます。

- `orc image models list --json` または `orc video models list --json` で候補を探します。`orc video models get seedance-2.5 --json` で動画化の仕様と現行料金を確認します。
- `orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5}' --json --dry-run` にはモデル ID を 1 つ指定し、インライン JSON に `model`、`image_url`、`duration_seconds` などの API フィールドを渡します。静止画も同じ構文で画像モデルとリクエストを渡します。
- `orc image generate --model gpt-image-2.6 --image-urls photo-url --prompt "承認済みの画" --aspect-ratio 16:9 --wait --json` に参照 URL をカンマ区切りで指定できます。
- `orc video generate --model seedance-2.5 --image-url still-url --prompt "承認済みの動き" --duration-seconds 5 --aspect-ratio 16:9 --generate-audio false --wait --json` で確認済みの静止画を動画化します。
- `orc timeline compose --stdin --json < end-card.json` で承認済みロゴや文字を合成できます。`orc timeline plan --stdin --json < product-wide.json` と `orc timeline render --stdin --json < product-wide.json` に同じ JSON を渡します。寸法は `output.width` と `output.height` で指定します。タイムラインに `--wait` と `--idempotency-key` はありません。

実素材の値を入れる前に、リクエストの形式をプレビューできます。

```bash
orc estimate seedance-2.5 --input '{"model":"seedance-2.5","prompt":"Slow push toward the product","image_url":"https://storage.googleapis.com/example-creative-media/pj-files/product.png","duration_seconds":5,"aspect_ratio":"16:9","generate_audio":false}' --json --dry-run
```

## 納品

利用者の言語で報告し、ID の表記を保ちます。実際の請求額を使い、見積値は明記します。比率ごとに以下を繰り返します。

**<商品広告 MP4 と比率> × 1** — <url>
- モデル <id> · 費用 <credits> クレジット · ジョブ <job id>
- 合格項目 <rubric rows passed>
- 残っている問題 <なければ「なし」>

納品一覧、実尺、素材とジョブの ID、見積額と実費の合計、次に試せるカットまたは配信面を記載します。

## エラー

| 状況 | 対応 |
| --- | --- |
| 必要な細部が元写真にない | その面の写真を求めるか、見えている特徴を使う構成を考えます。 |
| 動画で部品が変形する | 動きを小さくし、問題なければ確認済み静止画に差し替えます。動画化をやり直す場合は同じ静止画から動きだけを変えます。 |
| 比率変更で重要な箇所が見切れる | 構図か素材の収め方を調整します。専用の静止画と動画が必要なら見積もります。 |
| 必須工程の料金が不明、または HTTP 402 | 作業を止め、カット表と確認済み素材、ジョブ ID を保存します。料金か残高を確認できたら再開します。 |

再試行の前に [共通エラー](references/core-errors.md) を読みます。

## よくあるミス

- 写真にない面や確認できない使用方法を生成する。
- 静止画を実物写真と比べる前に動画化に課金する。
- エンドカードのロゴ、CTA、価格を画像生成に任せる。
- 各比率の構図を確認せず、同じ中心位置で切り抜く。

## 参照資料

- CLI と MCP を選ぶ前に読む。[セットアップ](references/core-setup.md)
- ジョブの送信や復旧の前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや課金の前に読む。[費用](references/core-cost.md)
- ローカルファイルや URL を使う前に読む。[メディア入力](references/core-media-inputs.md)
- 共通エラーから復旧する前に読む。[エラー](references/core-errors.md)
- カット表や比率別の完成版を作る前に読む。[詳しい手順](references/workflow.md)
- 素材、ミックス、書き出しを確認する前に読む。[検査項目](references/qa-rubric.md)
