# AD Compass

**展示会案件を担当する新人アートディレクターが、一人で抱え込まずに「判断」と「相談」を進められるよう支援するプロセスガイド・プロダクト。**

UXリサーチ（デプスインタビュー）から要件定義・詳細仕様・プロトタイプ生成・ユーザーテスト設計までを、生成AIを組み込んだワークフローで一貫して進めたMVPプロジェクトのリポジトリです。

| | |
|---|---|
| **現在地** | Version2 プロトタイプ完成 / ユーザーテスト実施待ち |
| **ドキュメント一式** | Version 2.0（`docs/`） |
| **成果物** | 要件・仕様ドキュメント、Mermaid図、Figmaプロトタイプ、非同期ユーザーテスト資料一式 |
| **本リポジトリに含まれないもの** | プロダクトの実装コード（プロトタイプはFigma Make上で生成・保持） |

---

## プロトタイプ（Version2）

| ダッシュボード (S01) | 案件詳細 (S02) |
|---|---|
| ![Dashboard](artifacts/07_FigmaMake/screenshots/v2/01_Dashboard.png) | ![ProjectDetail](artifacts/07_FigmaMake/screenshots/v2/02_ProjectDetail.png) |

| 相談ガイド (S03) | 振り返り (S04) |
|---|---|
| ![ConsultationGuide](artifacts/07_FigmaMake/screenshots/v2/03_ConsultationGuide.png) | ![Reflection](artifacts/07_FigmaMake/screenshots/v2/04_Reflection.png) |

全スクリーンショット（V1／V2の差分を含む）は [`artifacts/07_FigmaMake/screenshots/`](artifacts/07_FigmaMake/screenshots/) を参照してください。

---

## 解決したい課題

デザイナーからアートディレクター（AD）へ移行・兼任する段階では、体系的なOJTも明文化された判断基準も存在しません。その結果、

- 判断基準と確認タイミングが不明瞭で、「誰に・何を・いつ相談すべきか」が分からない
- そこに「相手が忙しそう」という心理的ハードルが重なる
- 結果として、案件を一人で抱え込んでしまう

という構造的な課題が生じています。AD Compassは、この課題に対して「工程ごとに、自分で決めること／他者に確認することを提示する」というアプローチで臨むMVPです。

課題の一次情報とその抽出過程は [`artifacts/01_UXResearch/`](artifacts/01_UXResearch/)、そこから整理したビジネスコンテキストは [`docs/01_context.md`](docs/01_context.md) にあります。

---

## このリポジトリの読み方

ドキュメント数が多いため、目的別の入口を用意しています。

| 読む人 | 推奨ルート |
|---|---|
| **はじめて見る方・採用担当** | 本README → [`docs/01_context.md`](docs/01_context.md)（課題の背景） → 上記スクリーンショット → [`artifacts/README.md`](artifacts/README.md)（制作プロセス全体） |
| **プロダクトマネージャー** | [`docs/02_prd.md`](docs/02_prd.md) → [`docs/03_requirements.md`](docs/03_requirements.md) → [`docs/04_user_story.md`](docs/04_user_story.md) → [`docs/v2_planning.md`](docs/v2_planning.md) → [`artifacts/09_Iteration/requirement_gap_review.md`](artifacts/09_Iteration/requirement_gap_review.md) |
| **UXデザイナー / UXリサーチャー** | [`artifacts/01_UXResearch/`](artifacts/01_UXResearch/) → [`docs/01_context.md`](docs/01_context.md) → [`artifacts/08_UserTest/README.md`](artifacts/08_UserTest/README.md)（非同期テストの設計判断） |
| **プロダクトデザイナー** | [`docs/05_screen_spec.md`](docs/05_screen_spec.md) → [`docs/10_screen_transition.mmd`](docs/10_screen_transition.mmd) → スクリーンショット → [`docs/v1_review_summary.md`](docs/v1_review_summary.md)（V1レビューと改善判断） |
| **ソフトウェアエンジニア** | [`docs/11_detailed_spec.md`](docs/11_detailed_spec.md)（内部状態・イベント・状態更新規則） → [`docs/10_screen_transition.mmd`](docs/10_screen_transition.mmd) → [`docs/08_state.mmd`](docs/08_state.mmd) → [`docs/12_stage_content.md`](docs/12_stage_content.md) |

**このプロジェクトの進め方そのものに関心がある方**は、[`artifacts/README.md`](artifacts/README.md) から読み始めてください。UXリサーチからユーザーテストまでの9工程が、使用したAIツール・入力・出力とあわせて時系列で並んでいます。

---

## リポジトリ構成

本リポジトリは、**「確定した仕様」と「そこに至る制作過程」を分けて管理**しています。

```text
AD-Compass/
├── README.md      本ファイル。プロジェクト概要と読み方の入口
├── docs/          【正本】確定した要件・仕様ドキュメント。参照するならここ
└── artifacts/     【過程】各工程のAI入出力・レビュー記録・生成物。経緯を追うならここ
```

### `docs/` — 確定した仕様（正本）

要件定義から詳細仕様までの最新かつ唯一の正本です。実装・プロトタイプ生成・ユーザーテスト設計は、すべてこのディレクトリを参照します。

```text
docs/
├── README.md                  docs配下の役割一覧と作成順
├── 01_context.md              背景・ユーザー像・As-Is/To-Be・インサイト
├── 02_prd.md                  PRD（ゴール・スコープ・リスク）
├── 03_requirements.md         業務要件・機能要件・非機能要件・対象外
├── 04_user_story.md           Epic / User Story / MVP優先順位
├── 05_screen_spec.md          画面ごとの目的・表示情報・操作・遷移
├── 06_acceptance.md           User StoryごとのAcceptance Criteria
├── 07_flow.mmd                [Mermaid] 業務フロー図
├── 08_state.mmd               [Mermaid] 案件の状態遷移図
├── 09_figma_make_prompt.md    Figma Make入力プロンプト（V1生成時の記録として凍結）
├── 10_screen_transition.mmd   [Mermaid] 画面ID（S01〜S04）単位のUI遷移図
├── 11_detailed_spec.md        開発詳細仕様書（内部状態・イベント・状態更新規則・変更履歴）
├── 12_stage_content.md        工程別ガイドコンテンツ・振り返り固定設問
├── v1_review_claude.md        V1レビュー（Claude視点）
├── v1_review_gemini.md        V1レビュー（Gemini視点）
├── v1_review_product_owner.md V1レビュー（プロダクトオーナー視点）
├── v1_review_summary.md       上記3レビューの統合サマリとIssue分類
└── v2_planning.md             Version2のスコープ計画
```

### `artifacts/` — 制作過程の記録

各工程で「どのAIに何を入力し、何が出てきて、どう判断したか」を工程番号順に保存しています。詳細は [`artifacts/README.md`](artifacts/README.md)。

```text
artifacts/
├── README.md                  工程マップと各ディレクトリの役割
├── 01_UXResearch/             インタビュー記録・NotebookLM要約・FigJam構成
├── 02_AIContext/              Geminiによるコンテキスト構築の入出力
├── 03_PRD/                    PRD v1 / v2 の生成過程
├── 04_RequirementDefinition/  要件定義・User Story・画面仕様の生成過程
├── 05_Specification/          詳細仕様化の工程記録（成果物はdocs/へ）
├── 06_ClaudeReview/           仕様整合性レビューの入出力
├── 07_FigmaMake/              プロトタイプ生成とV1/V2スクリーンショット
├── 08_UserTest/               非同期ユーザーテストの計画・アンケート・フォーム生成
├── 09_Iteration/              V1レビュー後の改善プロセスとRequirement Gap Review
└── 99_archive/                不採用案・旧バージョンの保管先
```

---

## 開発プロセス

生成AIをツールごとに役割分担させ、各工程の入出力をリポジトリに残すワークフローで進めています。

```text
NotebookLM  →  Gemini  →  Claude  →  Figma Make  →  User Test
   事実抽出     要件生成   仕様具体化   UI生成       検証設計
                          整合性レビュー
```

| # | 工程 | 使用ツール | 主な成果物 |
|---|---|---|---|
| 01 | UX Research | NotebookLM / FigJam | インタビュー要約、課題定義 |
| 02 | AI Context | Gemini | AI Context Document → `docs/01_context.md` |
| 03 | PRD | Gemini | PRD → `docs/02_prd.md` |
| 04 | Requirement Definition | Gemini | 要件定義・User Story・画面仕様 → `docs/03`〜`06` |
| 05 | Specification | Claude | 詳細仕様・Mermaid図・工程コンテンツ → `docs/10`〜`12` |
| 06 | Review | Claude | 整合性レビューと修正 → Version 1.0 確定 |
| 07 | Figma Make | Figma Make | プロトタイプ V1 / V2 |
| 08 | User Test | Claude | 非同期ユーザーテスト資料一式（実施待ち） |
| 09 | Iteration | Claude | V1レビュー、Requirement Gap Review、V2計画 |

---

## バージョンの考え方

本リポジトリでは**3つの独立した採番**を使っています。混同を避けるため、ここで対応関係を明示します。

| 対象 | 現在の版 | 意味 |
|---|---|---|
| **Gitコミット** | `v2.2` | リポジトリのマイルストーン（`v1.0` 要件完成 → `v2.0` UserTest Ready → `v2.2` アンケート軽量化） |
| **ドキュメント一式（`docs/`）** | **Version 2.0** | 要件・仕様がVersion2プロトタイプの実装内容と同期済みであることを示す |
| **ユーザーテスト資料（`artifacts/08_UserTest/`）** | **Version 2.4** | テスト資料単体の改訂番号。モデレーター付き（2.1）→ 非同期＋追加IV（2.2）→ 完全非同期（2.3）→ 軽量版（2.4）という設計変更の履歴 |

「プロダクトのVersion1 / Version2」は**プロトタイプの世代**を指し、上記いずれの採番とも独立しています。

---

## Project Status

- [x] UX Research
- [x] AI Context
- [x] PRD
- [x] Requirement Definition
- [x] User Story
- [x] Screen Specification
- [x] Detailed Specification（画面遷移ロジック・内部状態・状態更新規則の具体化）
- [x] Figma Make Version1（生成・レビュー・Issue整理まで完了）
- [x] Figma Make Version2（Requirement Gap Reviewに基づく改善。ドキュメントを実装内容に同期済み）
- [x] User Test 資料整備（Version 2.4 / 完全非同期・全29問）
- [ ] **User Test 実施** ← 現在ここ
- [ ] Version3（UserTest結果を踏まえて着手判断）

ユーザーテストの結果は `artifacts/09_Iteration/user_test_result.md` に記録し、Version3へ進むかどうかは `artifacts/08_UserTest/user_test_plan.md` に事前定義した判定基準（A〜D）で判断します。

---

## 補足

- 本プロジェクトは個人による実践プロジェクトであり、登場する案件データ・工程コンテンツはすべてMVP検証用のサンプル・仮説です。特定企業の実業務フローを記述したものではありません。
- ドキュメントの記述言語は日本語です。
- 工程別ガイドコンテンツ（`docs/12_stage_content.md`）は「検証対象の仮説」であり、確定した業務標準ではありません。この前提はユーザーテストの検証項目にも含めています。
