# Artifacts — 制作過程の記録

このディレクトリには、AD-Compassを**どう作ったか**の記録を工程番号順に保存しています。

## `docs/` との違い

| | `docs/` | `artifacts/`（本ディレクトリ） |
|---|---|---|
| 位置づけ | **正本** | **過程の記録** |
| 内容 | 確定した要件・仕様 | AIへの入力／出力、レビュー記録、生成物 |
| 更新 | 仕様が変わるたびに最新化 | 原則として追記のみ。過去の記録は書き換えない |
| 参照する場面 | 実装・プロトタイプ生成・テスト設計 | 「なぜこの仕様になったか」を辿るとき |

**仕様を知りたい場合は `docs/` を、判断の経緯を知りたい場合は本ディレクトリを参照してください。** 両者が食い違う場合は `docs/` が正です。

---

## 工程マップ

| # | ディレクトリ | 工程 | 使用ツール | 主なOutput | `docs/`への反映先 |
|---|---|---|---|---|---|
| 01 | [`01_UXResearch/`](01_UXResearch/) | UXリサーチ | NotebookLM / FigJam | インタビュー要約、課題定義、As-Is/To-Be | `01_context.md` |
| 02 | [`02_AIContext/`](02_AIContext/) | AIコンテキスト構築 | Gemini | AI Context Document | `01_context.md` |
| 03 | [`03_PRD/`](03_PRD/) | PRD作成 | Gemini | PRD v1 / v2 | `02_prd.md` |
| 04 | [`04_RequirementDefinition/`](04_RequirementDefinition/) | 要件定義 | Gemini | 要件定義・User Story・AC・画面仕様 | `03`〜`06` |
| 05 | [`05_Specification/`](05_Specification/) | 詳細仕様化 | Claude | 詳細仕様・Mermaid図・工程コンテンツ | `10`〜`12` |
| 06 | [`06_ClaudeReview/`](06_ClaudeReview/) | 整合性レビュー | Claude | レビュー結果と修正（Version 1.0確定） | `docs/` 全般 |
| 07 | [`07_FigmaMake/`](07_FigmaMake/) | プロトタイプ生成 | Figma Make | プロトタイプ V1 / V2、スクリーンショット | — |
| 08 | [`08_UserTest/`](08_UserTest/) | ユーザーテスト設計 | Claude | 計画書・アンケート・フォーム生成スクリプト | — |
| 09 | [`09_Iteration/`](09_Iteration/) | 改善サイクル | Claude | V1レビュー統合、Requirement Gap Review、V2計画 | `v2_planning.md` ほか |
| 99 | [`99_archive/`](99_archive/) | 保管 | — | 不採用案・旧バージョン | — |

工程01〜09は**時系列**です。09は07以降を繰り返す改善ループの受け皿にあたり、Version2の変更はすべて09の判断を経て `docs/` に反映されています。

---

## READMEの読み方

各工程ディレクトリのREADMEは、原則として次の共通フォーマットで書かれています。

```text
## 目的        この工程で何を明らかにするか
## 使用したAI  どのツールを使ったか
## Input       何を入力したか
## Output      何が出力されたか
## 次工程       どこへ続くか
```

工程08（UserTest）と09（Iteration）は扱う情報量が多いため、上記に加えて設計判断・ステータス・読む順番を記載した詳細なREADMEになっています。

`01_input.md` / `01_output.md` のような連番ファイルは、**その工程でAIと行ったやり取りの順序**を表します。番号が若いほど早い段階のプロンプトです。

---

## 現在のステータス

| 工程 | 状態 |
|---|---|
| 01〜06 | 完了（Version 1.0 として確定） |
| 07 Figma Make | Version1 / Version2 ともに生成・レビュー完了 |
| 08 User Test | 資料整備完了（Version 2.4）／**実施は未着手** |
| 09 Iteration | V1レビューとRequirement Gap Reviewを反映済み。UserTest結果の記録欄は空 |
| 99 Archive | 現在は空（不採用案が出た時点で格納） |
