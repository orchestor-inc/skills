---
name: orchestor-video-remix
description: >-
  動画のリミックスと動きの転写を Orchestor で行います。参照動画を取り込み、スタイル変換のプリセットを調べ、参照動画の動きをキャラクター画像に移します。
  使う場面: 「import this TikTok」「import this Instagram Reel」「show restyle presets」「remix a reference video」「copy this dance onto my character」「use Remix Lite」「use Kling motion control」「この動画の動きを移して」「リールを取り込んで」。
  組み合わせ: orchestor-video-edit（参照動画の切り出しや仕上げ）、orchestor-video-timeline（完成動画の組み立て）。
  使わない場面: 単一クリップの切り出しや字幕付け（orchestor-video-edit）、プロンプトから新しいシーンを生成する作業（orchestor-generate）。
version: 1.1.0
metadata:
  version: 1.1.0
license: MIT
argument-hint: "<reference-video-or-post-url> [character-image] [route]"
allowed-tools: Bash
---

<!-- translation-source-sha256: 128118a28a751084f6dbb0cfefe253daa5a0fa27f4ec090d2180962b78fafba3 -->

# 動画のリミックスと動きの転写

参照動画を取り込み、スタイル変換のプリセットを確認し、キャラクター画像に参照動画の動きを移します。利用者自身が権利を持つ映像か、使用許諾を得た映像だけを使います。目的の使い方と残す音声が許諾の範囲に含まれるか確認します。使用権のあるキャラクター画像を使い、実在する人物になりすます動画は作りません。

## 早見表

| やりたいこと | コマンド | 確認事項 |
| --- | --- | --- |
| 公開 TikTok 投稿や Instagram リールを取り込む | `orc media-imports create` の後に `orc media-imports get` | 素材が利用可能になったら保存済み URL を使います。 |
| スタイル変換のプリセットを見る | `orc remix restyle-presets` | 現在のプリセット ID とプレビュー URL を返します。 |
| キャラクターに動きを移す | `orc remix motion-transfer` | 480p または 720p。元動画の音声と縦横比を引き継ぎます。 |
| 480p で動きを移す | `orc remix-lite motion-transfer` | 480p で足りる試作を早く低コストで行う場合の候補です。実際の見積もりを比較します。 |
| どちらの構図を優先するか、元の音を残すか選ぶ | `orc kling motion-control` | 動画か画像の構図を選び、元の音声を残すか指定します。 |

## 手順

1. **準備と確認**。[セットアップ](references/core-setup.md) を一度読みます。対象のワークスペースを確認し、CLI または MCP を選びます。
2. **依頼内容の確認**。依頼文、素材、決定済みの内容を先に読みます。利用者に参照映像と再利用する音声の権利があるか確認します。キャラクター画像や音声を残すかどうかなど、未確定の情報だけを聞きます。質問は最大 4 問とし、各問に 2～4 個の選択肢と推奨案を添えます。無人実行では仕上がりの好みに関する推奨案を採用し、仮定を記録します。権利を確認できない場合や必須素材がない場合は送信しません。
3. **計画と確認。** プリセットを探す場合は一覧を `orc remix restyle-presets --json` で取得します。対応する投稿は `orc media-imports create --url <post-url> --json` で取り込み、保存済み URL が使えるまで `orc media-imports get <media_import_id> --json` で確認します。直接取得できる動画ファイルの HTTPS URL があれば使います。動き転写の見積もり前に `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$MEDIA"` で元動画の尺を測り、課金時間と尺のフラグに反映します。動きが見える区間と、その姿勢を表現しやすいキャラクター画像を選びます。各経路の制限は [リミックスの手順](references/remix-recipes.ja.md) を参照します。依頼と同じ言語で答えます。
4. **費用の確認。** [費用と承認](references/core-cost.md) に従います。プリセット一覧の取得と `orc media-imports create` は 0 クレジットです。動き転写の料金は専用操作ごとに確認します。USD 建てのワークスペースでは、[Orchestor Platform の料金表](https://platform.orchestor.io/pricing) の該当行を使います。

   | 操作 | 料金表の項目と課金単位 |
   | --- | --- |
   | `orc remix motion-transfer` | Remix Motion Transfer（モデル ID は `orchestor-remix`）。選んだ 480p または 720p の単価。 |
   | `orc remix-lite motion-transfer` | Remix Lite Motion Transfer（`orchestor-remix-lite`）。480p の単価。 |
   | `orc kling motion-control` | Kling 3 Motion Control（`kling-3-motion-control`）。元動画の実測秒数を整数に切り上げます。 |

   Remix と Lite では、元動画の実測秒数を `s` とし、プロバイダーのフレーム数の丸めを含めて `max(ceil(s), max(81, 4 × ceil(s × 16 / 4) + 1) / 16)` 秒を課金対象にします。選んだ操作と解像度の単価を掛けます。公開の `orc estimate` は画像と動画の生成入力に対応し、動き転写の `--dry-run` はリクエストを確認するだけです。Kling のモデル機能は `orc video models get kling-3-motion-control --json` で確認します。見積もりには上の専用操作の単価を使います。

   適用できる見積もりや単価がなければ、見積もりを出せない旨と操作の課金基準を伝え、送信前に確認を求めます。件数、単価、ワークスペースの課金単位での合計額、分かる範囲で所要時間を伝えます。**進む条件** — 明示の了承を待ちます。すでに実行の了承を得ている場合や、見積もりが提示された予算内に収まる場合は進めます。無人実行は提示された予算内に限ります。
5. **送信と確認。** 承認済みのリクエストを一度だけ送信します。動き転写には固定の `--idempotency-key` を使います。ここで扱う操作には `--wait` がありません。取り込みは `orc media-imports get <media_import_id> --json` で確認します。結果が準備できるまで `orc jobs status <id>` で状態を確認し、`orc jobs result <id>` で取得します。ジョブの照会にはこの 2 つのコマンドだけを使います。送信できたか分からない場合は、再送前に元のリクエストを確認します。
6. **結果の判定**。保存した参照動画または生成した動画を開き、[品質チェック表](references/qa-rubric.ja.md) の該当項目を PASS または FAIL で判定します。キャラクターの見た目と動きを動画全体で比較します。
7. **修正と確認**。モデル変更を検討する前に、参照区間、切り抜き、動きの指示を見直します。1 回につき 1 項目だけ変更し、最大 3 回で止めます。有料の修正は再見積もりし、承認範囲を確認します。失敗した有料ジョブを別モデルで再実行する場合は同意を得ます。
8. **納品と確認**。確認した URL と結果を下記の形式で返し、残っている問題も記載します。

## 経路の選び方

720p が必要なら通常の Remix を使い、480p の試作には Lite を使います。どちらも 4～15 秒の動画に対応し、元動画の音声と縦横比を引き継ぎます。より長い参照動画や、構図と音声を個別に設定する場合は Kling を使います。Kling は動画の構図を選ぶと最大 30 秒、画像の構図を選ぶと最大 10 秒です。スタイル変換のプリセット取得は読み取り操作です。選んだ経路でスタイル変換が使える場合に、取得した ID を対応する操作に渡します。

## 実行例

サンプルの URL、取り込み ID、冪等キーを実際の値に置き換えます。下記はリクエストのプレビューです。プリセットを取得するとき、許諾済みの投稿を取り込むとき、承認済みの動き転写を送信するときに `--dry-run` を外します。

```bash
orc media-imports create --url https://www.tiktok.com/@example/video/7420000000000000000 --json --dry-run
orc media-imports get job_7513b52d-3669-4ffe-b317-8b02000715eb --json --dry-run
orc remix restyle-presets --json --dry-run
orc remix motion-transfer --video-url https://example.com/motion.mp4 --image-urls https://example.com/character.png --duration 8 --resolution 720p --idempotency-key remix-example --dry-run
orc remix-lite motion-transfer --video-url https://example.com/motion.mp4 --image-urls https://example.com/character.png --duration 8 --resolution 480p --idempotency-key remix-lite-example --dry-run
orc kling motion-control --image-url https://example.com/character.png --motion-video-url https://example.com/motion.mp4 --duration-seconds 8 --character-orientation image --keep-original-sound false --idempotency-key kling-motion-example --dry-run
```

## 納品

利用者の言語で返し、ID とフラグは返された表記を保ちます。取り込みでは保存済み URL とジョブ ID を返します。プリセット一覧だけを求められた場合は、名前、ID、プレビューへのリンクを返し、ジョブのない欄は「該当なし」とします。生の JSON は省きます。

**<成果物> × n** — <url> …
- モデル: <id> · 費用: <クレジット数> クレジット · ジョブ: <job id>
- 確認済み項目: <合格した項目>
- 残っている問題: <内容、またはなし>

## エラー

| 問題 | 対処 |
| --- | --- |
| 非対応のホスト、ログインが必要、投稿が削除された | 利用者が使用できる公開 TikTok または Instagram 投稿か、動画ファイルの HTTPS URL を求めます。 |
| 取り込みに失敗した、URL がない | 取り込みの最終状態、エラー、警告を確認してから素材を使います。 |
| 長さやファイルサイズの制限を超えている | 実際のファイルを測定し、経路の制限に収まる参照素材を用意します。編集費用を再見積もりします。 |
| プリセット一覧や動き転写の提供元を利用できない | エラーを伝えます。一覧取得に成功した場合の ID を使い、承認済みの有料経路を切り替える前に同意を得ます。 |
| HTTP 402 | 停止します。残高不足を伝え、チャージやプラン変更後に再開できる操作を示します。 |

再試行前に [共通エラー](references/core-errors.md) を読みます。

## よくある間違い

- 映像が公開されているだけで、映像や音声を使う許可があると判断する。
- 動きの参照元に SNS の投稿 URL をそのまま渡す。
- 720p の納品に Lite を使う。
- 実測と異なる長さを指定する。短くしたい場合は参照素材を先に切り出します。
- 別のリクエストで使った冪等キーを流用する、または最初のジョブが実行中に再送信する。

## 参照資料

- CLI と MCP の経路を選ぶ前に読む。[セットアップ](references/core-setup.md)
- ジョブを送信または再開する前に読む。[ジョブ](references/core-jobs.md)
- 見積もりや支払いの前に読む。[費用と承認](references/core-cost.md)
- ファイルや URL を渡す前に読む。[素材の指定](references/core-media-inputs.md)
- CLI や API の共通エラーに対処する前に読む。[エラー](references/core-errors.md)
- 参照動画の取り込みや動き転写の経路選びの前に読む。[リミックスの手順](references/remix-recipes.ja.md)
- 出力を確認する前に読む。[品質チェック表](references/qa-rubric.ja.md)
