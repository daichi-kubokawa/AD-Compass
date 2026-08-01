# AD Compass

**ドキュメント一式 Version 1.0（最終版）**

## プロジェクト概要

展示会案件を担当し、デザイナーからアートディレクター（AD）へと移行・兼任するユーザーが、案件進行において適切な「判断」と「相談」を行えるよう支援するプロセスガイド・プロダクトです。

## 解決したい課題

判断基準と確認タイミングが不明瞭なため、「誰に・何を・いつ相談すべきか」が分からず、さらに「相手が忙しそう」という心理的ハードルが重なり、案件を一人で抱え込んでしまう構造的な課題。

## 開発プロセス

NotebookLM
↓
Gemini
↓
Claude Code
↓
Figma Make
↓
User Test

## ディレクトリ構成

```text
AD-Compass/
├── README.md                    (本ファイル: プロジェクトの概要とステータス)
├── docs/
│   ├── README.md                (docs配下ドキュメントの役割一覧)
│   ├── 01_context.md            (背景、ユーザー像、As-Is/To-Be、インサイトなどのビジネスコンテキスト)
│   ├── 02_prd.md                (PRD Version 2: ゴール、スコープ、リスク等の定義)
│   ├── 03_requirements.md       (業務・機能・非機能要件、制約事項、対象外の定義)
│   ├── 04_user_story.md         (Epic、User Story、MVP優先順位)
│   ├── 05_screen_spec.md        (画面ごとの目的、表示情報、操作、遷移の定義)
│   ├── 06_acceptance.md         (User StoryごとのAcceptance Criteria)
│   ├── 07_flow.mmd              (Mermaid形式: プロダクトを通じた業務フロー)
│   ├── 08_state.mmd             (Mermaid形式: 案件の標準的な状態遷移)
│   ├── 09_figma_make_prompt.md  (Figma Makeへ入力する専用プロンプト)
│   ├── 10_screen_transition.mmd (Mermaid形式: 画面ID単位のUI遷移図)
│   ├── 11_detailed_spec.md      (開発詳細仕様書: 画面遷移ロジック、内部状態、イベント、状態更新規則)
│   └── 12_stage_content.md      (工程別サンプルガイドコンテンツ・振り返り固定設問)
└── figma/                       (Figmaデザインデータ、プロトタイプURLなどを格納するディレクトリ)
```

## Project Status

- [x] UX Research
- [x] AI Context
- [x] PRD
- [x] Requirement Definition
- [x] User Story
- [x] Screen Specification
- [x] Detailed Specification (画面遷移ロジック・内部状態・状態更新規則の具体化。Version 1.0として確定)
- [ ] Figma Make
- [ ] User Test
- [ ] Version2

## Project Vision

新人ADが、一人で案件を抱え込まず、
判断と相談のタイミングを理解しながら案件を進められるよう支援するツール
