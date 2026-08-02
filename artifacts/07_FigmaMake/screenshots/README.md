# Screenshots

Figma Makeで生成したプロトタイプの画面キャプチャ。**V1とV2を並べて差分を確認できる**ようにファイル名を揃えている。

## Version 1

| ファイル | 画面ID | 画面名 |
|---|---|---|
| `v1/01_Dashboard.png` | S01 | ダッシュボード（担当案件一覧） |
| `v1/02_ProjectDetail.png` | S02 | 案件詳細（工程Stepper・判断事項・確認事項） |
| `v1/03_ConsultationGuide.png` | S03 | 相談ガイド（ドロワー表示） |
| `v1/04_Reflection.png` | S04 | 振り返り（固定5問） |

## Version 2

| ファイル | 画面ID | 画面名 | V1からの主な変更 |
|---|---|---|---|
| `v2/01_Dashboard.png` | S01 | ダッシュボード | 「進行中案件」「完了案件」の2セクション化（Gap-01） |
| `v2/02_ProjectDetail.png` | S02 | 案件詳細 | 工程メモの追加（Gap-07）、Stepperからの工程切替（Gap-02/03）、確認事項のタイミングを項目ごとに表示（H-03）、確認事項・判断事項の背景色を整理（Gap-05）、アイコン位置の統一（Gap-04） |
| `v2/03_ConsultationGuide.png` | S03 | 相談ガイド | 相談導線の改善（H-02）、Teams誘導の注記追加、閉じるボタンの文言を「確認しました・ガイドを閉じる」へ変更 |
| `v2/04_Reflection.png` | S04 | 振り返り | ボタン文言を「案件を完了する」へ変更 |
| `v2/05_CompletedProject.png` | S02 | 案件詳細（完了案件モード） | **V2で新規**。読み取り専用。過去の工程と振り返り記録を閲覧できる（Gap-01/02） |

## 見るときの注意

- キャプチャはいずれも**MVP検証用のサンプルデータ**での表示であり、実案件のデータではない。
- 表示されている工程名・判断事項・確認事項は `docs/12_stage_content.md` に基づく**仮説**であり、確定した業務標準ではない。この妥当性そのものがユーザーテストの検証対象に含まれている。
- Issue ID（H-xx / M-xx）は `docs/v1_review_summary.md`、Gap ID（Gap-xx）は [`../../09_Iteration/requirement_gap_review.md`](../../09_Iteration/requirement_gap_review.md) に対応する。

親ディレクトリ: [`../`](../)
