# AD-Compass Docs — 確定した要件・仕様（正本）

**ドキュメント一式 Version 2.0**

このディレクトリには、AD-Compassプロジェクトの要件・設計・詳細仕様に関するドキュメント一式を格納しています。ここが**唯一の正本**であり、実装・プロトタイプ生成・ユーザーテスト設計はすべてこのディレクトリを参照します。制作過程の記録（AIへの入出力やレビュー記録）は [`../artifacts/`](../artifacts/) にあります。

**Version 2.0** は、Version2プロトタイプで実装された内容（完了案件の閲覧、工程Stepperによる切替、工程メモ等）をドキュメント側へ同期済みであることを意味します。ユーザーテスト資料は別採番（Version 2.4）で管理されています。詳細は [ルートREADMEの「バージョンの考え方」](../README.md#バージョンの考え方) を参照してください。

---

## 各ドキュメントの役割

### 要件定義レイヤー（01〜06）

- `01_context.md`: UXリサーチ（インタビュー）から抽出した背景・ユーザー像・As-Is/To-Be・インサイトなどのビジネスコンテキスト。
- `02_prd.md`: PRD（Product Requirements Document）。ゴール、スコープ、リスク等を定義。
- `03_requirements.md`: 業務要件・機能要件・非機能要件・制約・対象外の定義。
- `04_user_story.md`: Epic・User Story・MVP優先順位（Must/Could）。
- `05_screen_spec.md`: 画面ごとの目的・表示情報・操作・遷移の定義。
- `06_acceptance.md`: User StoryごとのAcceptance Criteria（Given/When/Then）。

### 図（Mermaid）

- `07_flow.mmd`: プロダクトを通じた業務フロー図（画面ID対応・分岐条件を明記）。
- `08_state.mmd`: 展示会案件の標準的な状態遷移図（各遷移の意味をnoteで補足）。
- `10_screen_transition.mmd`: 画面ID（S01〜S04）単位のUI遷移図（イベント・条件付き）。

> `.mmd` ファイルはGitHub上でそのまま図として描画されます。ローカルで編集する場合は [Mermaid Live Editor](https://mermaid.live) などを利用してください。

### 詳細仕様レイヤー（09〜12）

- `09_figma_make_prompt.md`: Figma Makeへ入力する専用プロンプト。**Version1生成時の入力の歴史的記録として凍結**しており、以後は編集しません。Version2の生成入力は `11_detailed_spec.md` と `12_stage_content.md` が担っています。
- `11_detailed_spec.md`: 開発詳細仕様書。画面遷移ロジック、内部状態・データモデル、画面ごとのイベント・状態更新規則、エッジケース、変更点と改善理由を定義。9章はVersion1時点の意思決定ログ、10章はVersion2の変更履歴および「未確定・要確認事項」。
- `12_stage_content.md`: 工程別の判断事項・確認事項・相談ガイドのサンプルコンテンツ（**ドラフト・要検証**）と振り返り固定設問。

### レビュー・計画

- `v1_review_claude.md`: Version1プロトタイプのレビュー（Claude視点）。
- `v1_review_gemini.md`: Version1プロトタイプのレビュー（Gemini視点）。
- `v1_review_product_owner.md`: Version1プロトタイプのレビュー（プロダクトオーナー視点）。
- `v1_review_summary.md`: 上記3レビューの統合サマリ。良かった点と共通Issueを High / Medium / Low に分類。**Version2で何を直すかの根拠となる文書**。
- `v2_planning.md`: Version2で対応するIssueのスコープ計画。Requirement Gap Reviewによる決定の反映、および計画からの変更事項とその理由を含む。

> Version1レビュー後の改善プロセスの記録（要件漏れの整理など）は [`../artifacts/09_Iteration/`](../artifacts/09_Iteration/) 配下、とくに `requirement_gap_review.md` を参照してください。

---

## 作成順

プロジェクトのドキュメントは以下の順序で作成・洗練されました。

1. **AI Context Document**（`01_context.md`）: ユーザーインタビューの事実抽出
2. **PRD**（`02_prd.md`）〜**Requirements**（`03_requirements.md`）: 課題とMVPの定義
3. **Epic / User Story / Acceptance Criteria**（`04_user_story.md` / `06_acceptance.md`）: 体験と受入条件の定義
4. **Screen Specification**（`05_screen_spec.md`）: 画面仕様の定義
5. **Detailed Specification**（`10`〜`12`）: 画面遷移ロジック・内部状態・状態更新規則・工程別コンテンツを具体化し、開発およびFigma Make投入に耐える粒度まで詳細化した最新レイヤー
6. **Figma Make Prompt**（`09_figma_make_prompt.md`）: 上記すべてを踏まえてUIを生成するための入力プロンプト
7. **V1 Review → V2 Planning**（`v1_review_*.md` / `v2_planning.md`）: プロトタイプを評価し、次バージョンのスコープを決定

---

## AI活用フロー

本プロジェクトは以下のAIツールを活用したワークフローで進行しています。

1. **NotebookLM**: ユーザーインタビューの音声・文字起こしデータから「事実」を抽出し、AI Context Documentを作成。
2. **Gemini**: AI Context Documentに基づき、PRD〜要件定義書を生成・構造化。
3. **Claude**: 生成されたMarkdownドキュメント群（本フォルダの内容）を読み込み、要件の整合性レビュー、画面遷移・内部状態・状態更新規則などの詳細仕様具体化を実施。
4. **Figma Make**: `09_figma_make_prompt.md`（および `11_detailed_spec.md`・`12_stage_content.md`）を入力とし、プロトタイプのUIを生成。
5. **ユーザーテスト**: Figmaプロトタイプを用いて対象ユーザーにテストを実施し、改善サイクルを回す（[`../artifacts/08_UserTest/`](../artifacts/08_UserTest/)）。

各工程の実際の入出力は [`../artifacts/`](../artifacts/) に工程番号順で保存しています。
