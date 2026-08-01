# AD-Compass Docs

**Version 2.0**

このディレクトリには、AD-Compassプロジェクトの要件・設計・詳細仕様に関するドキュメント一式を格納しています。

## 各ドキュメントの役割

- `01_context.md`: UXリサーチ（インタビュー）から抽出した背景・ユーザー像・As-Is/To-Be・インサイトなどのビジネスコンテキスト。
- `02_prd.md`: PRD（Product Requirements Document）。ゴール、スコープ、リスク等を定義。
- `03_requirements.md`: 業務要件・機能要件・非機能要件・制約・対象外の定義。
- `04_user_story.md`: Epic・User Story・MVP優先順位（Must/Could）。
- `05_screen_spec.md`: 画面ごとの目的・表示情報・操作・遷移の定義。
- `06_acceptance.md`: User StoryごとのAcceptance Criteria（Given/When/Then）。
- `07_flow.mmd`: Mermaid形式。プロダクトを通じた業務フロー図（画面ID対応・分岐条件を明記）。
- `08_state.mmd`: Mermaid形式。展示会案件の標準的な状態遷移図（各遷移の意味をnoteで補足）。
- `09_figma_make_prompt.md`: Figma Makeへ入力する専用プロンプト。
- `10_screen_transition.mmd`: Mermaid形式。画面ID（S01〜S04）単位のUI遷移図（イベント・条件付き）。
- `11_detailed_spec.md`: 開発詳細仕様書。画面遷移ロジック、内部状態・データモデル、画面ごとのイベント・状態更新規則、エッジケース、変更点と改善理由を定義。Version2よりVersion2プロトタイプの実装内容（完了案件閲覧、工程メモ等）を反映。
- `12_stage_content.md`: 工程別の判断事項・確認事項・相談ガイドのサンプルコンテンツ（ドラフト・要検証）と振り返り固定設問。
- `v2_planning.md`: Version2で対応するIssueのスコープ計画。Requirement Gap Reviewによる決定の反映も含む。

このほか、Version1レビューおよびVersion2以降の改善プロセスの記録は `artifacts/09_Iteration/` 配下（`requirement_gap_review.md`等）を参照してください。

## 作成順

プロジェクトのドキュメントは以下の順序で作成・洗練されました。

1. **AI Context Document**（`01_context.md`）: ユーザーインタビューの事実抽出
2. **PRD**（`02_prd.md`）〜**Requirements**（`03_requirements.md`）: 課題とMVPの定義
3. **Epic / User Story / Acceptance Criteria**（`04_user_story.md` / `06_acceptance.md`）: 体験と受入条件の定義
4. **Screen Specification**（`05_screen_spec.md`）: 画面仕様の定義
5. **Detailed Specification**（`10`〜`12`）: 画面遷移ロジック・内部状態・状態更新規則・工程別コンテンツを具体化し、開発およびFigma Make投入に耐える粒度まで詳細化した最新レイヤー
6. **Figma Make Prompt**（`09_figma_make_prompt.md`）: 上記すべてを踏まえてUIを生成するための入力プロンプト

## AI活用フロー

本プロジェクトは以下のAIツールを活用したワークフローで進行しています。

1. **NotebookLM**: ユーザーインタビューの音声・文字起こしデータから「事実」を抽出し、AI Context Documentを作成。
2. **Gemini**: AI Context Documentに基づき、PRD〜要件定義書を生成・構造化。
3. **Claude Code**: 生成されたMarkdownドキュメント群（本フォルダの内容）を読み込み、要件の整合性レビュー、画面遷移・内部状態・状態更新規則などの詳細仕様具体化を実施。
4. **Figma Make**: `09_figma_make_prompt.md`（および`11_detailed_spec.md`・`12_stage_content.md`）を入力とし、プロトタイプのUIを生成。
5. **ユーザーテスト**: Figmaプロトタイプを用いて対象ユーザーにテストを実施し、改善サイクルを回す。
