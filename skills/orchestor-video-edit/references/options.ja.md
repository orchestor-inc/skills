# 編集オプション

## 高解像度化

`1080p`、`2K`、`4K` には専用コマンドを使います。次の本文は既定の処理グレード `fast` を使います。`standard` や `pro` も指定できます。素材の実測 FPS を 24～120 fps に収め、30 以下、30 超～60 以下、60 超のいずれかの料金区分を使います。

```json
{"video_url":"https://example.com/clip.mp4","duration_seconds":8,"resolution":"4K","enhancement_tier":"fast"}
```

処理の細かい設定が必要な場合は `topaz-video` を使います。次のオブジェクトを `--upscale` に渡します。`factor` は 1～4、`fps` は 16～60 です。既定のプリセットは `Proteus` です。倍率を 1 にして FPS を変えると、サイズを保ったままフレームレートだけを変更できます。

```json
{"factor":2,"fps":30,"model":"Proteus"}
```

## 背景除去

次のオブジェクトを `--background` で `sam-3.1-video` に渡します。特に複数の被写体が映る場合は、`--prompt` で残す被写体を明示します。`cutout` はマスクを動画に適用し、`mask` はマスク動画そのものを返します。

```json
{"output":"cutout"}
```

## 字幕

次のオブジェクトを `--captions` で `veed-subtitles` に渡します。`style` は必須です。通常のスタイルには `simple` や `plain` があり、`glass` や `fusion` は動的なスタイルです。位置は `top`、`center`、`bottom`、影の強さは `none`、`min`、`mid`、`max` から選びます。`srt` に確認済みの字幕テキストを最大 100,000 文字まで渡せます。省略すると、元動画の音声から文字起こしします。字幕の出力は 1080p です。

```json
{"style":"simple","position":"bottom","shadow":"min"}
```

## リフレーム

`luma-ray-3.2-reframe` ではトップレベルの項目を指定します。縦横比は 3:4、4:3、1:1、9:16、16:9、21:9、解像度は 540p、720p、1080p です。プロンプトは必須で、最大 6,000 文字です。動画全体で被写体が適切な位置に収まるか確認します。

```json
{
  "model":"luma-ray-3.2-reframe",
  "video_url":"https://example.com/clip.mp4",
  "aspect_ratio":"9:16",
  "resolution":"720p",
  "prompt":"Keep the actor centered and preserve the scene."
}
```

## フィルター

同じ動画 URL と操作の一覧を事前検査と作成の両方に渡します。`ops` は指定順に最大 8 項目を適用します。`dim.amount` は 0 より大きく 1 以下です。`x`、`y`、`width`、`height` は入力の幅と高さに対する比率で指定し、`crop` に渡します。切り抜く矩形が画面内に収まるようにします。`filtergraph` を使う場合は対応する画素フィルターに限り、エンコード前に事前検査の指摘を解消します。

<!-- translation-source-sha256: e7f2ee7eac408037f2e0946fbe9f2375e6d410a62618ea6d29ff8581d1f01f18 -->
