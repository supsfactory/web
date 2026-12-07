# 日本語ローカライズ — コンテンツ翻訳ガイド（iSupfactory）

目的: 英語コンテンツファイルを**日本語**に翻訳する。命名規則は `<base>.ja.<ext>`
（例: `what-is-sup.ja.yaml`、`drop-stitch-2-0.ja.mdx`、`air-deck-floor.ja.md`、
`faqs.ja.yaml`）。UI/製品辞書（`src/product/dictionary/ja-ui.ts`,
`ja-product.ts`）は翻訳済み。コンテンツの用語はそれらと一致させること。

## 基本ルール（すべてのファイルタイプに共通）

1. **基底は常に英語ファイル。** `x.yaml` / `x.mdx` / `x.md` を読み、*値のみ*を
   翻訳する（見出し・説明・本文・ラベル）。de/es/fr 兄弟ファイルは**構造の参考**
   としてのみ使え（クォート・書式）、翻訳源として使ってはならない。
2. **構造を変更しない:** 同じキー、同じネスト、同じ順序、同じ配列の長さ、同じ
   フロントマッターフィールド、同じテーブル列数、同じセクション数。YAML/MDX
   のパースに影響するものは一切変えない。
3. **クォート・書式は英語ファイルと同じスタイル方向に:** 英語が `'...'` なら
   `'...'`、`"..."` なら `"..."`。`body: |` のリテラルブロックは `body: |` の
   まま、インデントを維持。
4. **技術的構成要素は触らない:** コンポーネント `<...>`、HTML タグと属性
   （`<h2>`、`<p>`、`<ul>`、`<li>`、`<table>`、`<strong>`、`<a href="...">`）、
   URL・リンク先パス、画像パス、スラッグ、アンカー `#...`、メール・電話番号、
   ISO 日付（`2024-01-15`、`2026-06-18T00:00:00Z`）、規格（CE, REACH, RoHS,
   ISO 9001, ISO 14001, BSCI, TÜV, SGS, BV, Intertek, SOLAS）、単位の値
   （`12–15 PSI`、`8–10 kg`、`12,500 m²`、`11'0"×32"×6"`）。数字・小数点の
   書式は日本語用に変換しない（桁区切りもそのまま）。
5. **UTF-8、LF 改行、末尾に改行1つ、BOM なし。** 半角カナ・文字実体は禁止。
6. **翻訳しないもの:** ブランド名（iSupfactory, Vatrad, Qingdao Vatrad Group
   Co., Ltd.）、製品名・シリーズ名（Cheetah Surge, Dolphin Wave, Ocean Voyager,
   Leviathan Wake, Medusa Glow, Rheo Race, SUP Tour 12 など — カタカナにしない
   でラテン文字のまま）、ファイル名。国際的にそのまま使う業界用語: OEM, ODM,
   SUP, MOQ, QC, PSI, drop-stitch, R&D, Private Label, EVA, PVC, TPU。文脈に
   よってはラテン文字の専門語を残してよい（日本のウォータースポーツ/B2B で
   標準的な場合）。
7. **全角/半角:** 本文は自然な日本語typography（句読点「、」「。」、全角括弧
   「（）」、全角ダッシュは使わず「—」ママまたは「〜」）。ラテン文字・数字の
   前後のスペースは入れない（日本語の慣習どおり）。ただし単位付き数値
   （`12–15 PSI`）はそのまま残す。

## 言語品質

- **丁寧・専門的なビジネス日本語（です・ます調）。** 読者（バイヤー、調達
  担当者、ブランドオーナー）への丁寧語を維持。
- 慣用的で自然な日本語 — 逐語訳ではない。辞書の既訳と用語を一致させる:
  - inflatable SUP → インフラータブルSUP / エアサップ（辞書では「SUP」優先）
  - paddle board → パドルボード
  - board → ボード
  - factory → 工場
  - manufacturing → 製造
  - production line → 生産ライン
  - quality control → 品質管理
  - quality inspection → 品質検査
  - non-conforming product → 不適合製品
  - warranty → 保証
  - distributor → ディストリビューター
  - retailer → 小売業者
  - rental operator → レンタル事業者
  - customization → カスタマイズ
  - sample → サンプル
  - trial order → トライアル注文
  - mass production → 量産
  - prototype → 試作
  - lead time → リードタイム
  - proof / evidence → 証拠・実績
  - compliance → 適合/コンプライアンス
  - water sports → ウォータースポーツ
- タイトル/H1 は力強く簡潔に。事実・数値は正確に保つ（誇張も省略もしない）。
- `answer.verified` の月名は日本語に（例: `2026年9月`）。
- `readTime` の `8 min read` → `約8分` の形式。
- news `.mdx` の `category` / `tags` の値は翻訳してよい（de がそうしている）:
  例 `Technology` → `テクノロジー`。`author: Vatrad Team` はそのまま。
  `publishDate`、`image`、`entityType` は変更しない。
- technology `.md` の `category` / `tags` は小文字スラッグなので**翻訳しない**
  （`construction`、`air-deck` など、そのまま）。

## 手順

1. 英語ファイルを fully 読む。
2. 同じ構造で日本語版を書く。1ファイル書くごとに、英語版と見比べて
   キー・配列長・クォート・末尾改行が一致しているか確認する。
3. セルフチェック: CJK以外の混入（ハングル・キリル・アラビア文字）がないか、
   HTML タグ・href が保存されているか。
