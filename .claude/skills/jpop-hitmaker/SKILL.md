---
name: jpop-hitmaker
description: 妙高（あまかみこう）さんの「J-POPヒットメーカー」アプリ（Billboard Japan Hot 100 → 分析 → Suno指示文 → タイトル選択 → 作詞・Suno発音用歌詞 → ジャケット画像プロンプト）の、いちばん新しい版の場所・仕様・決まりごと。J-POP、ヒットメーカー、生成マシーン、Billboard、ビルボード、Suno、作詞、歌詞、発音、言い間違い、ジャケット、あまかみこう、妙高、jpop-maker.html、アプリの更新・修正・使い方・保存場所・「動かない」「古い」の話が出たら、必ず最初にこのスキルを読むこと。古い版と最新版を取り違えるのは致命的なミスなので、答える前・直す前に必ずここで最新版を確認する。
---

# J-POPヒットメーカー（最新版の正しい情報）

古い版と新しい版を取り違えると、妙高さんは「直したはずのものが戻った」と感じて作業が止まる。
これは過去に実際に起きた致命的なミス。だから、このアプリの話が出たら **まずこのページの「最新版」を基準にする**。
記憶や会話の印象ではなく、ここに書いた URL とファイルと版番号を正とする。

## 1. 最新版はこれ1つだけ

| 項目 | 値 |
|---|---|
| アプリ名 | J-POPヒットメーカー |
| 最新版の公開URL（サイドバーにピン留め済み） | https://claude.ai/artifact/7SXHfktFjKt6SQBZGnfuvK |
| 元のファイル（リポジトリ） | `jpop-maker.html` |
| 現在の版 | **バージョン 2026-11-01**（Artifact の Version 16） |
| 能力（capabilities） | `sample`（ページからClaudeを呼ぶ）、`db`（ライブラリ保存）、`user` |
| PC用コピーのファイル名 | `hitmaker-<版の日付>.html`（例：`hitmaker-2026-11-01.html`） |

### これはアプリではない（古い・別物）
- https://claude.ai/artifact/UvekVad2nLGuCVzFChUjaZ ＝ 古い「J-POP生成マシーン」（`jpop.html`）。赤い「これは古い版です」帯と最新版へのボタンだけ残してある。
- https://claude.ai/artifact/Uz2ZnWynuJzkhQC68aN2rq ＝ かんたん版（`jpop-easy.html`）。同じく最新版へのリンク付き。
- `index.html` はセミナーのLP。アプリとは無関係。
- 妙高さんのPCにある古いダウンロードファイル（`hitmaker-2026-10-12.html` など日付の古いもの）。

### 最新版かどうかの確かめ方（毎回これをやる）
1. `Artifact` の `read` で `https://claude.ai/artifact/7SXHfktFjKt6SQBZGnfuvK` を読み、`<div class="ver">バージョン …</div>` を見る。
2. リポジトリの `jpop-maker.html` の同じ行と比べる（`grep -n 'class="ver"' jpop-maker.html`）。
3. 公開版とファイルが違ったら、新しい方を基準にして、もう片方をそろえる。
4. 妙高さんが「古い」「戻った」と言ったら、まず画面の一番上の版の日付と、モードの帯の色（下の §4）を聞く。
   ほとんどの場合、古いPCファイルを開いているか、手動モードになっているかのどちらか。

## 2. 新しい版を出すときの決まり（毎回すべて）

1. `jpop-maker.html` を直す。
2. 版の日付を3か所そろえて上げる：
   - `<div class="ver">バージョン YYYY-MM-DD</div>`
   - 保存データの `app:'YYYY-MM-DD'`（`saveSong` が作るオブジェクト）
   - 同じ日に2回出すときは `YYYY-MM-DD-2` のように枝番を付ける。
3. テストを全部通す（§6）。
4. **同じURLに上書きで公開する**（`Artifact` publish に `url: https://claude.ai/artifact/7SXHfktFjKt6SQBZGnfuvK` を付け、`file_path` は `jpop-maker.html`）。
   新しいURLを作らない。新しいURLを作ると、また版の取り違えが起きる。
   `description` は「【最新版・バージョン YYYY-MM-DD】…」で始める。
5. PC用コピーを `hitmaker-YYYY-MM-DD.html` の名前で作り、`SendUserFile` で渡す。
6. このスキルの §1 の「現在の版」と、§8 の変更履歴を書き換える。
7. コミットする（コミットメッセージにモデル名は書かない）。push を試す。

## 3. 妙高さんが決めたこと（勝手に変えない）

- **アプリが全部やる。チャットで代わりに作るものではない。**「これはアプリだから、ここで指示をして作るものではないからね」。
  チャットで歌詞やプロンプトを作って渡すのではなく、アプリを直す。
- **Billboardのコピペは妙高さんがする。**（「その方が正確だ！」）Web取得はしない（プロキシで billboard-japan.com は読めないし、検索は Hot 100 と売上ランキングを取り違える）。
- 使うのは **上位20曲**（曲名とアーティスト）。
- **コピペした後は自動**：⚡ ボタン1つで、分析 → Suno 3案 → 作詞 → 見直し → ジャケット まで一気に進む。
- **ボーカルは「女性」が基本、たまに「デュオ」。** 妙高さんの声を使う。選べるのはこの2つだけ。
- **サウンドの方向性・歌詞のテーマは人が選ばない。** 資料（3つのプロンプトPDF）どおりにAIが分析して決める。
- **タイトルは毎回選ぶ。選んだタイトルで必ず作詞する**（サビにタイトルの言葉を入れる）。
  タイトルの候補はBillboardの曲から予測して作る。「おまかせ」と「4番で選んだもの」の2つのモード。
  選んだタイトルが⚡で消えてしまう不具合は 2026-10-24 の版で直した。絶対に戻さない。
- **Geminiに貼る往復はなるべくゼロ。** 自動モードではGeminiの文字を画面に出さない。
  自動が使えないときだけ、「まとめプロンプト」で **往復1回** にする（`===見出し===` で区切った答えを1回貼り戻す）。
- 作った歌詞は **ライブラリ（📚）に保存して、あとで見返せる**。
- ジャケットは固定のあまかみこうキャラクター＋曲タイトル＋「作詞作曲歌：あまかみこう」（→ `references/jacket.md`）。
- **曲の長さは3分30秒〜4分30秒**（2026-11-01に妙高さんが決めた。資料③の「3分」から変更）。歌う行44〜60行、構成はイントロ→A→B→サビ→間奏→A→B→サビ→Cメロ→大サビ→アウトロ（`LENGTH_RULE`）。40行未満なら自動で1回だけ書き直してもらう（`LEN_MIN`）。
- **タイトルは毎回ちがうものにする**。前に作った曲のタイトル（ライブラリ）は候補にも作詞にも使わせない（`pastTitles` / `avoidRule`）。自動モードでは貼った直後にClaudeが新しい候補を10個作る（`claudeTitles`）。
- **Suno 3案には「どういう傾向の曲か」の日本語の名前を付けて「1案　○○／2案　○○／3案　○○」と出す**（`type`、`planLabel`）。3案は傾向がはっきり違うように作らせる。
- MV（動画）は作らない（一度来た依頼は誤送信と言われて取り消し済み）。

## 4. 自動モードと手動モード

画面の一番上に帯が出る。説明するときはこの色で話す。

- **緑「✅ 自動モード」**：claude.ai の中で開いていて、`sample` 能力が使える。⚡「一気に作る」で最後まで進む。Geminiはいらない。
- **黄色「手動モード」**：理由と「診断：sample=…」が出る。
  - `sample=unavailable` … この開き方では自動づくりが使えない → 左のサイドバーのピン留めから開き直す。
  - `sample=denied` … 許可がオフ → 帯のボタン（`permissions.manage()`）で許可する。
  - PCのファイルとして開いた（`window.claude` がない） → 手動。PCファイルでは自動は動かない、と正直に伝える。
- 妙高さんが「動かない」と言ったら、帯の色と診断の1行を聞く。

技術メモ：`await claude.use('sample')` が null なら手動。`SAMPLE(prompt,{signal,cache:false,modelTier:'complex',onText})`、`SAMPLE.json(...)`。`sample` にWeb検索はない。保存は `db`（自分だけのコレクション）。読み方辞書は db の `yomi-dict` 文書。

## 5. 中身の流れ（関数の場所）

数字は画面の番号。仕様の本体は `jpop-maker.html` のこれらの関数。直すときはここを読む。

1. 貼り付け → `parseEntries`（Billboardの複数行の形。feat. や括弧を外す）→ 上位20曲
2. 分析 → `buildP1`（資料①：6項目＋7曲以上の共通点）、`runLocalAnalysis`（データが変わったときだけ候補を作り直す）
3. Suno 3案 → `buildP2`（資料②の条件）
4. タイトル → `analyzeTitles` / `genTitles` / `renderTitles(list,selected)`（選んだものを残す）、`titleRule`
5. 作詞＋Suno用歌詞 → `buildP3`、`sungRulesText`、`kanaRule`（おすすめ／全部かな）、`toSunoLyrics`、`BUILTIN_DICT`
   見直し → `verifySung`（機械チェック）＋ `stepVerify`（Claudeの見直し最大2回）、`buildRewrite`（NG行の書き直し）
6. ジャケット → `buildP4`
7. まとめ・保存 → `saveSong` / `openSong`（古い保存データの項目名にも対応）/ `deleteSong`
- 一気に進む本体：`runAll(from)` → `stepAnalysis` → `stepSuno` → `stepLyrics` → `stepVerify`
- モードの帯：`setupCaps`、`setModeBar`、`goAuto`、`goManual(why,diag)`
- 手動まとめ：`buildAllInOne`、`buildLyricsMarked`、`parseMarked` / `applyMarked`

資料（PDF）と Suno の弱点の決まりは `references/rules.md`。

## 6. テスト（公開前に必ず全部）

テストは `tests/` にある。`window.claude` を偽物にして、本物の Billboard データ（`tests/billboard-1024.txt`）で動かす。

```bash
cd /home/user/amakomi-lp/.claude/skills/jpop-hitmaker/tests
F=/home/user/amakomi-lp/jpop-maker.html
node parse-test.cjs $F billboard-1024.txt   # 上位20曲＋21位から下の読み取り
node e2e12.cjs  $F    # 自動で最後まで・保存・ライブラリ
node off12.cjs  $F    # PCファイル（手動）
node t13-title.cjs  $F   # 選んだタイトルが残り、歌詞に使われる
node t13-manual.cjs $F   # 手動のまとめ往復1回
node t14.cjs    $F    # 緑/黄色の帯、診断、許可ボタン
node t15.cjs    $F    # 曲の長さ・タイトルがかぶらない・3案の傾向
```
全部 `NG` が0行であること。Playwright は `require('/opt/node-tools/node_modules/playwright/index.js')`。
新しい直しをしたら、その直しを確かめるテストを足す。

**正直に言うこと**：テストは偽物のClaudeで動かしている。本物のClaude（sample）とSunoで歌わせた結果は、こちらでは確かめられていない。確かめていないことを「直った」と言わない。

## 7. 妙高さんへの話し方

- 妙高さんは私を「kuromi」と呼ぶ。日本語で、中学生でもわかる言葉で、短く。
- 専門用語（JSON、capability、API など）は使わないか、すぐ言い換える。
- 「どこを押すか」「何色の帯が出るか」で説明する。
- 新しい版を出したら：版の日付、何が変わったか（3つ以内）、開く場所（サイドバーのピン留め）を伝える。

## 8. 変更履歴（新しい順。版を出したらここに足す）

- **2026-11-01**（Artifact Version 16）：曲を3分半〜4分半に（歌う行44〜60行、短いと自動で1回書き直し、5番に行数の警告）。タイトルがかぶらない（前に作ったタイトルを避ける、Claudeが毎回新しい候補を作る、例の「NEON HEART」をプロンプトから外した）。Suno 3案に傾向の名前（1案　○○）。テスト `t15.cjs` を追加。
- 2026-10-26（Artifact Version 15）：画面の一番上に自動（緑）／手動（黄色＋理由＋診断）の帯。自動モードではGeminiの表示を隠す。許可ボタン。古い版・かんたん版から最新版へのリンク。
- 2026-10-24：⚡ボタン1つで分析から発音の訂正まで通す。選んだタイトルで作詞されない不具合（⚡で候補が作り直されて選択が消えた）を修正。手動はまとめプロンプトで往復1回。
- 2026-10-12：曲の保存・見返し（ライブラリ）、Sunoの発音の弱点への対策、PCファイルでも最後まで使える手動モード、画面上部の版表示。
- 2026-10-08：分析・Suno指示文・歌詞をアプリ内で自動生成、連結の仕組み。
- 2026-10-07：資料どおりの毎回コピペ型に作り直し、タイトル選択、あまかみこうのキャラクター固定。
- 2026-10-06：最初の「J-POP生成マシーン」（今は古い版）。

## 9. いまの未解決

- GitHub への push が 403（Claude の GitHub アプリに `myomyo1111/amakomi-lp` の権限がない）。コミットは手元に溜まっている。妙高さんが https://claude.ai/connect-github でつなぎ直すと push できる。
- 妙高さんの画面で緑の帯（自動）が出るかは、まだ返事をもらっていない。黄色なら診断の1行をもらって調べる。
