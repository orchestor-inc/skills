[English](COOKBOOK.md) | 日本語

# Orchestor クックブック

以下は CLI で実行する例です。接続済みのエージェントは対応する MCP ツールも使えます。例の URL を実際の入力に置き換え、確認済みの出力 URL を次の工程に渡します。ワークスペースを選び、モデルの制約を確認し、有料の工程はクレジットを見積もってから承認を得ます。ジョブ ID を控えます。冪等キーに対応するコマンドで同じリクエストを再送する場合は、元のキーを使います。`--wait` が使えない場合は、`orc jobs status JOB_ID` で状態を確認し、完了後に `orc jobs result JOB_ID` で結果を取得します。

## 商品発売用の素材

### 作るもの

商品写真 1 枚から、商品画像 2 枚とナレーション付きの発売告知動画を作ります。

### この順番にする理由

動画にする前に、画像のロゴとラベルを確認できます。動画の長さはナレーションに合わせます。

### 依頼例

> この商品写真から、白背景の商品画像、キッチンでの使用シーン、ナレーション付きの 5 秒の発売告知動画を作って。パッケージとラベルはそのままにして。

### 実行するコマンド

商品画像は `orchestor-product-photoshoot`、動画素材は `orchestor-generate` で作ります。`orchestor-text-to-speech` で短いナレーションを作り、`orchestor-video-timeline` で構成を確認して書き出します。音声一覧から使う声の ID を選びます。

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/product.png --prompt "White background packshot. Preserve the exact shape, label, colors, and logo." --wait --json
orc image generate --model gpt-image-2.6 --image-urls https://example.com/product.png --prompt "Same product on a kitchen counter in window light. Preserve the exact label, colors, and logo." --wait --json
orc video generate --model seedance-2.5 --image-url https://example.com/lifestyle.png --prompt "Slow push in on the product on the kitchen counter." --duration-seconds 5 --generate-audio false --wait --json
orc tts voices list --family qwen --json
orc tts generate --model qwen-audio-3.0-tts --transcript "Meet our new bottle." --voice '{"id":"VOICE_ID"}' --language en --wait --json
```

ナレーションと動画で使う区間を計測します。この例はどちらも 5 秒です。書き出し前に構成と見積もりを確認します。

```bash
AUDIO='{"url":"https://example.com/narration.mp3","duration_seconds":5}'
VIDEO='[{"source_url":"https://example.com/product-clip.mp4","start":0,"duration":5}]'
orc timeline plan --audio "$AUDIO" --video "$VIDEO" --json
orc timeline render --audio "$AUDIO" --video "$VIDEO" --mode async --json
```

### コツ

2 枚の画像は原寸で確認します。最初のフレームには承認済みの画像を使います。ナレーションのほうが長い場合は、原稿を短くするか、動画の尺を伸ばします。

## 商品写真から UGC 風の広告

### 作るもの

スマートフォンで手持ち撮影したような縦型の商品動画に、短いナレーションを付けます。

### この順番にする理由

商品写真を使うとラベルと形を維持しやすくなります。ナレーションを別に作っておくと、映像に合わせる前に内容を確認できます。

### 依頼例

> このボトルで縦型の UGC 風広告を作って。ラベルのアップから始めて、次に机に置いたボトル全体を見せて。商品の説明は渡した資料の事実だけを使って。

### 実行するコマンド

`orchestor-product-photoshoot` で縦型の商品画像を作ります。`orchestor-generate` で動画にし、`orchestor-text-to-speech` で承認済みの原稿を読み上げます。商品発売用のレシピにあるタイムラインのコマンドに、新しい動画と音声の URL を渡します。

```bash
orc image generate --model gpt-image-2.6 --image-urls https://example.com/bottle.png --aspect-ratio 9:16 --prompt "Phone-camera photo of the exact bottle on a desk. Keep the label, shape, and colors unchanged." --wait --json
orc video generate --model seedance-2.5 --image-url https://example.com/vertical-still.png --aspect-ratio 9:16 --duration-seconds 5 --generate-audio false --prompt "Handheld close-up of the label, then pull back to show the bottle on the desk." --wait --json
orc tts generate --model qwen-audio-3.0-tts --transcript "Here is the bottle on my desk." --voice '{"id":"VOICE_ID"}' --language en --wait --json
```

### コツ

カットの最初から最後まで商品が見えるようにします。資料で裏付けられない推薦や効能は付け加えません。

## URL を使ったダンス・モーションのリミックス

### 作るもの

画像の被写体が、参考動画と同じ動きをする動画を作ります。

### この順番にする理由

参考動画を取り込むと動画ファイルの URL が得られ、動きを移す前に元の映像を確認できます。

### 依頼例

> この公開ダンス動画の動きを、参考画像のキャラクターに移して。タイミングとカメラの構図は維持して。

### 実行するコマンド

`orchestor-video-remix` で SNS の URL を取り込み、処理結果を確認してから、取得した動画の URL をモーション転送に使います。`SOCIAL_URL` は対応サイトの公開 URL に置き換えます。

```bash
orc media-imports create --url SOCIAL_URL --json
orc media-imports get IMPORT_ID --json
orc remix motion-transfer --video-url https://example.com/imported-dance.mp4 --image-urls https://example.com/character.png --resolution 720p --json
```

### コツ

参考動画は 4〜15 秒で 200 MiB 未満のものを使います。手足の動きが見えるか確認します。モーション転送では元動画の音声と縦横比が引き継がれるため、音声の利用許可も確認します。

## 動画の吹き替えと字幕

### 作るもの

吹き替え先の言語で字幕付きの動画を作り、確認用に原音の文字起こしも用意します。

### この順番にする理由

文字起こしで人名や表現を確認できます。吹き替え後に字幕を作ると、実際の発話に表示タイミングを合わせられます。

### 依頼例

> この 20 秒の日本語動画を英語版にして。話者は画面に残し、口の動きに音声を合わせて、英語字幕を入れて。

### 実行するコマンド

`orchestor-video-dubbing` で全工程を見積もり、元の音声を文字起こしし、元動画を吹き替え、確認済みの吹き替えに字幕を付けます。元動画と一致する音声があれば再利用します。次のコマンドは、日本語から英語への吹き替えのリクエストを確認するためのものです。

```bash
orc video audio-detach --video-url https://example.com/interview-ja.mp4 --export-format mp3 --json --dry-run
orc stt transcribe --audio-url https://example.com/original-audio.mp3 --language-code ja --segmentation '{"mode":"sentence"}' --idempotency-key interview-ja-transcript --json --dry-run
orc dubbing create --video-url https://example.com/interview-ja.mp4 --source-lang ja --target-lang en --lip-sync true --idempotency-key interview-en-dub --json --dry-run
orc video generate --model veed-subtitles --video-url https://example.com/dubbed-en.mp4 --duration-seconds 20 --captions '{"style":"simple","position":"bottom"}' --idempotency-key interview-en-captions --wait --json --dry-run
```

### コツ

吹き替えにはリップシンクの有効化と、実測で 8〜600 秒の動画が必要です。人名、数字、字幕のタイミングを確認します。実在する人の声を吹き替える場合は、本人の許可を得てください。

## 写真と原稿から話すアバター

### 作るもの

読み上げ音声に口の動きが合った人物動画を作ります。

### この順番にする理由

先に音声を聞いておくと、発音の誤りを動画に持ち込まずに済みます。

### 依頼例

> この人物写真に、落ち着いた英語の声で歓迎メッセージを読ませて。

### 実行するコマンド

`orchestor-text-to-speech` で声を選び、原稿を読み上げます。`orchestor-video-edit` で人物写真を動画にします。尺は承認済みの音声から測ります。

```bash
orc tts voices list --family qwen --json
orc tts generate --model qwen-audio-3.0-tts --transcript "Welcome. We are glad to have you here." --voice '{"id":"VOICE_ID"}' --language en --wait --json
orc veed fabric --image-url https://example.com/portrait.png --audio-url https://example.com/welcome.mp3 --duration-seconds 8 --mode async --json
```

### コツ

本人が使用に同意した、顔がはっきり写った写真を使います。語尾が途切れていないかを聞き、口元、顔、画面の端を確認します。

## SNS 向けに縦型へ変更

### 作るもの

既存の動画を 9:16 に変更し、字幕付きの 1080p 動画にします。

### この順番にする理由

先に画角を決めておくと、字幕を置ける場所が分かります。高解像度化が必要な場合は、採用したカットに 1 回だけ行います。

### 依頼例

> この横動画を SNS 用に縦型にして。話者が画面に収まるようにして、下に字幕を入れ、1080p で納品して。

### 実行するコマンド

`orchestor-video-edit` で画角を変更し、字幕を付けて、高解像度化します。この例では 10 秒の素材を使います。画角を確認してから字幕を付けます。

```bash
orc video generate --model luma-ray-3.2-reframe --video-url https://example.com/landscape.mp4 --aspect-ratio 9:16 --duration-seconds 10 --resolution 720p --wait --json
orc video generate --model veed-subtitles --video-url https://example.com/vertical.mp4 --duration-seconds 10 --captions '{"style":"simple","position":"bottom"}' --wait --json
orc video upscale --video-url https://example.com/captioned.mp4 --resolution 1080p --json
```

### コツ

字幕が読めるか、話者の顔に重なっていないか確認します。字幕モデルが 1080p で出力することもあるため、高解像度化を依頼する前に字幕付き動画の解像度を確認します。

## スキルの選び方

| やりたいこと | スキル |
| --- | --- |
| 新しい画像や動画を生成する | `orchestor-generate` |
| 商品の見た目を保ったまま画像を作る | `orchestor-product-photoshoot` |
| 動画を編集する、背景を除去する、人物写真を話す動画にする | `orchestor-video-edit` |
| 読み上げ、声の変換、文字起こしを行う | `orchestor-text-to-speech` |
| BGM を作る、作った BGM を動画に重ねる | `orchestor-background-music` |
| 動画を吹き替え、翻訳先の言語で字幕を付ける | `orchestor-video-dubbing` |
| 参考動画を取り込み、その動きを別の被写体に移す | `orchestor-video-remix` |
| クリップや音声をつないで 1 本の動画にする | `orchestor-video-timeline` |
| スキルを導入する、サインインする、ワークスペースを選ぶ、MCP に接続する | `orchestor-setup` |
