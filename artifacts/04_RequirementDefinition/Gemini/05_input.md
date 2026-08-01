現在作成済みのプロジェクト一式について、プロダクト開発・UX設計プロジェクトとしてより保守性・可読性の高い構成へリファクタリングしてください。

目的は、

・Claude Codeで仕様レビューしやすい
・Figma MakeでUI生成しやすい
・将来的にVersion2以降へ更新しやすい
・ポートフォリオとして第三者が読んでも理解しやすい

状態にすることです。

現在は requirements_v1.md に多くの情報が集約されていますが、
巨大な1ファイルではなく、責務ごとに分割してください。

====================

希望ディレクトリ構成

AD-Compass/

README.md

docs/

01_context.md
02_prd.md
03_requirements.md
04_user_story.md
05_screen_spec.md
06_acceptance.md
07_flow.mmd
08_state.mmd
09_figma_make_prompt.md

figma/

====================

各ファイルの役割

01_context.md

AI Context Documentを整理したもの

・背景
・ユーザー
・As-Is
・To-Be
・インサイト
・課題
・対象外
・前提

====================

02_prd.md

PRD Version2

・Product Overview
・Vision
・Goals
・Success Metrics
・Scope
・Risks
・Next Step

====================

03_requirements.md

要件定義書から以下のみを抜き出してください。

・業務要件
・機能要件
・非機能要件
・制約
・対象外
・リスク
・未確認事項

Requirementsとして読めるよう整理してください。

====================

04_user_story.md

Epic

User Story

MVP優先順位

のみを整理してください。

====================

05_screen_spec.md

画面仕様のみ

Screen1〜Screen4

について

画面ID
目的
表示情報
ユーザー操作
状態変化
遷移

で整理してください。

====================

06_acceptance.md

Acceptance Criteriaだけを整理してください。

User Storyとの対応関係が分かるようにしてください。

====================

07_flow.mmd

Mermaid形式で

業務フローを書いてください。

graph TD

形式でお願いします。

====================

08_state.mmd

Mermaid形式で

状態遷移を書いてください。

stateDiagram-v2

形式でお願いします。

====================

09_figma_make_prompt.md

Figma Makeへ渡す専用プロンプトを作成してください。

このファイルには

・どのファイルを読むか
・どの情報を優先するか
・UI生成時の注意事項
・Must/Couldの扱い
・対象外機能

を整理してください。

====================

README.md

READMEを作り直してください。

以下を含めてください。

# AD Compass

## プロジェクト概要

## 解決したい課題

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

各ファイルの説明

## Project Status

✅ UX Research
✅ AI Context
✅ PRD
✅ Requirement Definition
✅ User Story
✅ Screen Specification

⬜ Figma Make
⬜ User Test
⬜ Version2

====================

重要

・新しい仕様は追加しない
・既存要件だけを整理する
・推測しない
・Mermaidファイルは .mmd 前提
・MarkdownファイルはClaude Codeでそのまま読み込める品質にする
・各ファイルは独立して読めるようにする
・requirements_v1.mdの内容は失わず、責務ごとに再構成する
・最後に、上記ディレクトリ構成でダウンロード可能なファイル一式として出力してください。
