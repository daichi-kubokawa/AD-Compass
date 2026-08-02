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
| Version3 〜 **Version3.2 Final** | [`v3_figma_make_prompt.md`](v3_figma_make_prompt.md)（完全版）／[`v3_ui_change_spec.md`](v3_ui_change_spec.md)（UI変更指示書） |

## Output

- Figma Prototype（Version1 / Version2 / Version3 / Version3.1 / **Version3.2 Final**）
- スクリーンショット → [`screenshots/`](screenshots/)

## 格納ファイル

| ファイル | 内容 |
|---|---|
| `v3_figma_make_prompt.md` | **Version3.2 Final の完全版プロンプト。** Version2から作り直す場合はこれを使う |
| `v3_ui_change_spec.md` | **Version3.2 Final のUI変更指示書。** 文言テーブルや工程別の内容を確認するための参照用 |
| `v3_1_figma_make_prompt.md` | 役目終了。Version3 → 3.1 の差分プロンプトで、内容は上記2ファイルへ統合済み |
| `screenshots/` | V1 / V2 / V3.2 Final の画面キャプチャ |

## プロトタイプの所在

プロトタイプの実体は**Figma Make上に存在し、本リポジトリには含まれていない**（生成されたコードのエクスポートも行っていない）。リポジトリ側で参照できるのは `screenshots/` 配下の画面キャプチャのみである。

ユーザーテストでは、対象者へこのプロトタイプのURLを送付して操作してもらう。URLは公開範囲の都合で本リポジトリには記載していないため、実施時は `08_UserTest/google_apps_script/README.md` の手順に従い、フォーム生成スクリプトの `FIGMA_PROTOTYPE_URL` へ直接設定すること。

## 世代ごとの変更

| 世代 | 変更の起点 | 主な内容 |
|---|---|---|
| Version1 → Version2 | `docs/v1_review_summary.md` のIssueと要件漏れ（Gap-01〜07） | 完了案件の閲覧、工程Stepperからの切替、工程メモ、確認事項のタイミング表示 |
| Version2 → Version3 | ユーザーテスト分析（`../09_Iteration/user_test_result.md`）＋ 設計レビュー（`../09_Iteration/v3_design_review.md`） | 確認タイミングの構造化、振り返りの帰属先明示、色の意味を時間へ一本化、Teamsを開く導線、案件の完了解除 |
| Version3 → Version3.1 | 実機レビュー | S01の1行要約を削除、表示中工程の文言、期限表示の見直し |
| Version3.1 → **Version3.2 Final** | リリース前レビュー | **ボタン優先度の反転**、情報アイコンの全廃、期限を「目安・日単位」へ、基準日を11月18日に固定、完了案件モードに振り返りメモを追加 |

いずれの世代でも**新機能の追加は行っていない。** 判断の経緯（採用・撤回の両方）は `docs/11_detailed_spec.md` の10〜12章、および `docs/v3_planning.md` 9章に記録している。

## 次工程

[`../08_UserTest/`](../08_UserTest/)
