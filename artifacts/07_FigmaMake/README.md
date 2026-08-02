# 07 Figma Make

## 目的

要件定義と詳細仕様から、クリック可能なプロトタイプを生成する。

## 使用したAI

- Figma Make

## Input

| Version | 入力ドキュメント |
|---|---|
| Version1 | `docs/09_figma_make_prompt.md`（+ `docs/11_detailed_spec.md` / `docs/12_stage_content.md`） |
| Version2 | `docs/11_detailed_spec.md` / `docs/12_stage_content.md` / `artifacts/09_Iteration/requirement_gap_review.md` |

## Output

- Figma Prototype（Version1 / Version2）
- スクリーンショット → [`screenshots/`](screenshots/)

## プロトタイプの所在

プロトタイプの実体は**Figma Make上に存在し、本リポジトリには含まれていない**（生成されたコードのエクスポートも行っていない）。リポジトリ側で参照できるのは `screenshots/` 配下の画面キャプチャのみである。

ユーザーテストでは、対象者へこのプロトタイプのURLを送付して操作してもらう。URLは公開範囲の都合で本リポジトリには記載していないため、実施時は `08_UserTest/google_apps_script/README.md` の手順に従い、フォーム生成スクリプトの `FIGMA_PROTOTYPE_URL` へ直接設定すること。

## Version1 から Version2 への変更

Version1は生成後、3者（Claude / Gemini / プロダクトオーナー）によるレビューを実施し、Issueを High / Medium / Low に分類した（`docs/v1_review_summary.md`）。

Version2では、そのうちHigh 2件・Medium 3件に加え、実装過程で判明した要件漏れ4件（Gap-01/02/03/07）を反映している。**新機能の追加は行っていない。** 変更の根拠は [`../09_Iteration/requirement_gap_review.md`](../09_Iteration/requirement_gap_review.md) と `docs/v2_planning.md` を参照。

画面数はV1の4画面（S01〜S04）から、V2では完了案件の閲覧状態が加わり5キャプチャになっている。

## 次工程

[`../08_UserTest/`](../08_UserTest/)
