# AD-Compass Docs — 確定した要件・仕様（正本）

**ドキュメント一式 Version 3.2 Final**

このディレクトリには、AD-Compassプロジェクトの要件・設計・詳細仕様に関するドキュメント一式を格納しています。ここが**唯一の正本**であり、実装・プロトタイプ生成・ユーザーテスト設計はすべてこのディレクトリを参照します。制作過程の記録（AIへの入出力やレビュー記録）は [`../artifacts/`](../artifacts/) にあります。

**Version 3.2 Final** は、Version3.2 Finalプロトタイプの内容をドキュメント側へ同期済みであることを意味します。**プロトタイプが唯一の正であり、ドキュメントはそれを記述したものです。** Version3.0・3.1時点の記述は本文からは削除し、判断の経緯のみ `11_detailed_spec.md` 12章に残しています。バージョン採番の考え方は [ルートREADMEの「バージョンの考え方」](../README.md#バージョンの考え方) を参照してください。

---

## Version3.2 Final を読むときの入口

| 知りたいこと | 見るファイル |
|---|---|
| 画面に何がどう並んでいるか | `05_screen_spec.md` |
| 何ができていれば完成か | `06_acceptance.md` |
| 画面がどうつながるか | `10_screen_transition.mmd` |
| 内部状態がどう変わるか | `11_detailed_spec.md` 1〜5章 |
| **なぜそう決めたか／何を撤回したか** | `11_detailed_spec.md` 12章、`v3_planning.md` 9章 |

---

## 各ドキュメントの役割

### 要件定義レイヤー（01〜06）

- `01_context.md`: UXリサーチ（インタビュー）から抽出した背景・ユーザー像・As-Is/To-Be・インサイトなどのビジネスコンテキスト。
- `02_prd.md`: PRD（Product Requirements Document）。ゴール、スコープ、リスク等を定義。
- `03_requirements.md`: 業務要件・機能要件（FR-01〜FR-10）・非機能要件・制約・対象外の定義。**Version3以降も新規FRは追加していません。**
- `04_user_story.md`: Epic・User Story（US-1.1〜US-3.2）・MVP優先順位（Must/Could）。**Version3以降も新規USは追加していません。**
- `05_screen_spec.md`: 画面ごとの目的・表示情報・操作・遷移の定義。**Version3.2 Finalの画面と1対1で対応します。**
- `06_acceptance.md`: User StoryごとのAcceptance Criteria（Given/When/Then）。**Version3.2 Finalの画面で判定できる粒度に更新済み。**

### 図（Mermaid）

- `07_flow.mmd`: プロダクトを通じた業務フロー図（画面ID対応・分岐条件を明記）。
- `08_state.mmd`: 展示会案件の標準的な状態遷移図（各遷移の意味をnoteで補足）。
- `10_screen_transition.mmd`: 画面ID（S01〜S04）単位のUI遷移図。Version3.2 Finalでヘッダーロゴ遷移（S04を含む全画面）、案件の再開、Teamsを開く、S04からの離脱経路を反映。

> `.mmd` ファイルはGitHub上でそのまま図として描画されます。ローカルで編集する場合は [Mermaid Live Editor](https://mermaid.live) などを利用してください。

### 詳細仕様レイヤー（09〜12）

- `09_figma_make_prompt.md`: Figma Makeへ入力する専用プロンプト。**Version1生成時の入力の歴史的記録として凍結**しており、以後は編集しません。Version3系の生成入力は [`../artifacts/07_FigmaMake/`](../artifacts/07_FigmaMake/) が担っています。
- `11_detailed_spec.md`: 開発詳細仕様書。画面遷移ロジック、内部状態・データモデル、画面ごとのイベント・状態更新規則、エッジケース、変更履歴。**9章＝Version1の意思決定ログ／10章＝Version2変更履歴／11章＝Version3変更履歴／12章＝Version3.1・3.2変更履歴と最終的な設計判断。**
- `12_stage_content.md`: 工程別の判断事項・確認事項・相談ガイドのサンプルコンテンツ（**ドラフト・要検証**）と振り返り固定設問。Version 1.1（Version3.2 Finalと一致）。

### レビュー・計画

- `v1_review_claude.md` / `v1_review_gemini.md` / `v1_review_product_owner.md`: Version1プロトタイプの3者レビュー。
- `v1_review_summary.md`: 上記3レビューの統合サマリ。Issueを High / Medium / Low に分類。
- `v2_planning.md`: Version2で対応するIssueのスコープ計画。
- `v3_planning.md`: Version3で対応するIssueのスコープ計画（F-01〜F-18）。**9章に、計画からVersion3.2 Finalまでに撤回・変更した項目を一覧化しています。**

> Version1・Version2レビュー後の改善プロセスの記録は [`../artifacts/09_Iteration/`](../artifacts/09_Iteration/) 配下（`requirement_gap_review.md` / `user_test_result.md` / `v3_design_review.md`）を参照してください。

---

## 作成順

1. **AI Context Document**（`01_context.md`）: ユーザーインタビューの事実抽出
2. **PRD**（`02_prd.md`）〜**Requirements**（`03_requirements.md`）: 課題とMVPの定義
3. **Epic / User Story / Acceptance Criteria**（`04_user_story.md` / `06_acceptance.md`）: 体験と受入条件の定義
4. **Screen Specification**（`05_screen_spec.md`）: 画面仕様の定義
5. **Detailed Specification**（`10`〜`12`）: 画面遷移ロジック・内部状態・状態更新規則・工程別コンテンツの具体化
6. **Figma Make Prompt**（`09_figma_make_prompt.md`）: V1生成用の入力プロンプト（以後凍結）
7. **V1 Review → V2 Planning**（`v1_review_*.md` / `v2_planning.md`）
8. **User Test → V3 Planning → V3.2 Final**（`v3_planning.md`）: ユーザーテスト結果と3回のレビューを経て最終版を確定

---

## AI活用フロー

1. **NotebookLM**: ユーザーインタビューから「事実」を抽出し、AI Context Documentを作成。
2. **Gemini**: AI Context Documentに基づき、PRD〜要件定義書を生成・構造化。
3. **Claude**: 要件の整合性レビュー、詳細仕様の具体化、ユーザーテストの設計と分析、Version3系のデザインレビューとドキュメント同期。
4. **Figma Make**: 詳細仕様およびUI変更指示書を入力とし、プロトタイプのUIを生成（V1 → V2 → V3 → V3.1 → V3.2 Final）。
5. **ユーザーテスト**: Figmaプロトタイプを用いて対象ユーザーにテストを実施し、改善サイクルを回す（[`../artifacts/08_UserTest/`](../artifacts/08_UserTest/)）。

各工程の実際の入出力は [`../artifacts/`](../artifacts/) に工程番号順で保存しています。
