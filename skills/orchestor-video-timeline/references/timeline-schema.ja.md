# タイムラインのリクエスト仕様

設定を JSON で標準入力に渡し、`--stdin` を指定します。下記の本文は事前検査とレンダリングの両方で使えます。選んだワークスペースに保存した素材の URL を指定します。例の保存先 URL は形式を示すためのものです。ファイルの保存時に返された URL に置き換えます。

## 事前検査とレンダリングの項目

| 項目 | 形式と制限 |
| --- | --- |
| `audio` | 必須です。`duration_seconds` は 1～1800 秒で、出力の長さを決めます。出力音声は、この主音声と任意の BGM から作ります。`url`、順序付きの `parts`、または `mode: "silence"` のいずれかを指定します。 |
| `audio.url` | 保存した音声の URL。任意の `source_in` は、素材を読み始める位置を 0 以上の秒数で指定します。 |
| `audio.parts` | 1～20 個の音声区間を順番に指定します。各区間は `url` が必須で、0 以上の `source_in` と、正の値の `duration` を指定できます。全区間の長さを指定する場合は、合計がタイムラインの長さ以上である必要があります。読み出し位置は区間ごとに指定します。 |
| `audio.gain_db` | 任意で −60～12 dB を指定できます。無音の場合は `mode` と `duration_seconds` だけを使います。 |
| `video` | 必須です。映像区間を 1～200 個指定します。各区間は `source_url`、タイムライン上の `start`、0.2 秒以上の `duration` が必要です。0 以上の `source_in` と、`fit` に `cover`、`contain`、`stretch`、`blur` のいずれかを指定できます。素材には保存済みの動画や静止画を使えます。 |
| `video[].transition` | 区間に入るときの切り替えを任意で `{ "type": "...", "duration": 0.5 }` の形式で指定します。種類は `fade`、`wipeleft`、`wiperight`、`slideup`、`slidedown`、`dissolve` です。FPS を指定する場合は最低 1 フレーム、最長 1 秒で、隣り合う短い方の区間の半分までです。連続する切り替えは 8 個までです。 |
| `soundtrack` | 主音声に重ねる任意の BGM です。`url` が必要です。`gain_db`（−60～12）、`loop`（真偽値）、`fade_out_seconds`（0～10）、`duck_db`（0～20）を指定できます。ダッキングを使うには主音声が必要です。 |
| `output` | 任意です。`width` と `height` は 256～2160 の偶数です。`fps` は 24、25、30、60 から選べます。`format` は `mp4` です。`fade_in_seconds` と `fade_out_seconds` はそれぞれ 0～5 秒で、全体の長さに収めます。 |
| `render` | 任意です。`strategy` は `auto`、`single`（最大 12 区間）、`chunked` のいずれかです。`chunk_max_segments` は 4～32 です。映像素材が区間より短い場合の埋め方は、`pad_mode` に `auto`、`loop`、`freeze` のいずれかを指定します。 |
| `project_id`、`metadata` | 任意です。同じワークスペースのプロジェクト ID と、メタデータの JSON オブジェクトを指定できます。 |

最初の映像区間を 0 秒に置き、トランジションは付けません。区間は開始位置の昇順で指定します。切り替え効果を使わない場合は、前の区間が終わる位置から次の区間を始めます。重なる場合は、後の区間のトランジションの長さ以内に収めます。各区間を音声の長さ以内に収め、映像が末尾の 0.5 秒以内まで届くようにします。できる限り末尾まで映像を置きます。廃止された `motion` は反映されません。事前検査の警告とレンダリング結果を確認し、意図したカットになっているか照合します。

`timeline plan` は設定、映像が埋まる範囲、料金の予約見込みを検査します。`valid`、`duration_seconds`、`segment_count`、`coverage_seconds`、`billable_minutes`、`estimated_credits`、`warnings` を返します。レンダリングは 1 分単位で切り上げて課金します。事前検査では素材を取得しないため、取得できない素材や尺不足は検出できません。

## 最小構成の例

次の本文を `timeline-minimal.json` として保存します。4 秒の動画 1 本に無音を組み合わせます。

```json
{
  "audio": { "mode": "silence", "duration_seconds": 4 },
  "video": [
    { "source_url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "start": 0, "duration": 4 }
  ]
}
```

```bash
orc timeline plan --stdin --json --dry-run < timeline-minimal.json
orc timeline render --stdin --json --dry-run < timeline-minimal.json
```

## 全体構成の例

次の本文を `timeline-full.json` として保存します。全体は 12 秒です。2 番目の映像区間は 6 秒の位置から始まり、最初の区間と 0.5 秒重なってフェードします。結合したナレーションに BGM を重ねます。

```json
{
  "output": { "width": 1920, "height": 1080, "fps": 30, "format": "mp4", "fade_in_seconds": 0.25, "fade_out_seconds": 0.5 },
  "audio": {
    "duration_seconds": 12,
    "gain_db": -1,
    "parts": [
      { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-a.wav", "source_in": 0.5, "duration": 6 },
      { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-b.wav", "duration": 6 }
    ]
  },
  "soundtrack": {
    "url": "https://storage.googleapis.com/example-creative-media/pj-files/music.wav",
    "gain_db": -15,
    "loop": true,
    "fade_out_seconds": 1,
    "duck_db": 6
  },
  "video": [
    { "source_url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "start": 0, "duration": 6.5, "source_in": 1, "fit": "cover" },
    {
      "source_url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-b.mp4",
      "start": 6,
      "duration": 6,
      "fit": "contain",
      "transition": { "type": "fade", "duration": 0.5 }
    }
  ],
  "render": { "strategy": "chunked", "chunk_max_segments": 8, "pad_mode": "freeze" }
}
```

```bash
orc timeline plan --stdin --json --dry-run < timeline-full.json
orc timeline render --stdin --json --dry-run < timeline-full.json
```

どちらも上記のコマンドで送信内容を確認できます。実際の素材に置き換えたら `--dry-run` を外して事前検査します。検査に通り、費用の承認を得たら、同じ本文で `--dry-run` を外してレンダリングします。

## 音声の結合と切り出し

`operation: "concat"` に 1～20 個の `parts` を渡すと、1 本の音声ファイルに結合します。各区間に保存済み音声の `url` を指定し、必要に応じて秒単位の `source_in` と `duration` を付けます。`operation: "split"` で保存済み音声の `url` と順序付きの `ranges` を 1～20 個指定すると、区間ごとのファイルを返します。各区間の `start` は 0 以上で、`end` を付ける場合は開始より後にします。終了を省略すると素材の末尾まで切り出します。`output.format` は `wav` または `mp3` です。再結合するファイルには WAV を選びます。

```bash
orc timeline audio --stdin --json --dry-run <<'JSON'
{
  "operation": "concat",
  "parts": [
    { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-a.wav", "source_in": 0.5, "duration": 6 },
    { "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-b.wav", "duration": 6 }
  ],
  "output": { "format": "wav" }
}
JSON
orc timeline audio --stdin --json --dry-run <<'JSON'
{
  "operation": "split",
  "url": "https://storage.googleapis.com/example-creative-media/pj-files/voice-a.wav",
  "ranges": [{ "start": 2, "end": 5 }, { "start": 8, "end": 10 }],
  "output": { "format": "wav" }
}
JSON
```

## 静止画と動画の合成

どちらの合成方法でも `image.url` と `video.url` が必須です。動画には任意で `source_in` と `duration`（0.2～300 秒）を指定できます。出力サイズと FPS の指定範囲はタイムラインと同じです。

- `overlay` は静止画 1 点を動画の上に重ね、左右方向の中央に配置します。`position` は `top`、`center`、`bottom` から選びます。`width_ratio` は 0.05～1、`margin_ratio` は 0～0.45 です。
- `stack` は画面を分割します。`split: "horizontal"` では `image_region` に `top` または `bottom` を指定します。`split: "vertical"` では `left` または `right` を指定します。`ratio` は 0.1～0.9 で、画像の占める割合を指定します。必要に応じて `image_fit` と `video_fit` を `cover`、`contain`、`stretch` から選びます。`video_fit` は重ね合わせでも使えます。

```bash
orc timeline compose --stdin --json --dry-run <<'JSON'
{
  "operation": "overlay",
  "image": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/logo.png" },
  "video": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "source_in": 1, "duration": 6 },
  "layout": { "position": "top", "width_ratio": 0.25, "margin_ratio": 0.05 },
  "output": { "width": 1920, "height": 1080, "fps": 30 }
}
JSON
orc timeline compose --stdin --json --dry-run <<'JSON'
{
  "operation": "stack",
  "image": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/photo.png" },
  "video": { "url": "https://storage.googleapis.com/example-creative-media/pj-files/clip-a.mp4", "duration": 6 },
  "layout": { "split": "vertical", "image_region": "left", "ratio": 0.35, "image_fit": "contain", "video_fit": "cover" }
}
JSON
```

<!-- translation-source-sha256: 9b4b50585a3a2c71db64d026a2899b6017daa36bb45922318099d868e5b6dd00 -->
