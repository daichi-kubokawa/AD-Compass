# 04 Requirement Definition

## 目的

PRDを実装可能なレベルまで具体化し、要件定義書として整理する。

## 使用したAI

- Gemini

## Input

- PRD（`docs/02_prd.md`）

## Output

- Requirement Definition → `docs/03_requirements.md`
- User Story → `docs/04_user_story.md`
- Screen Specification → `docs/05_screen_spec.md`
- Acceptance Criteria → `docs/06_acceptance.md`

## 格納ファイル

| ファイル | 内容 |
|---|---|
| `Gemini/01_input.md` / `01_output.md` | User Story・Acceptance Criteriaの生成 |
| `Gemini/02_input.md` / `02_output.md` | Screen Specificationの生成 |
| `Gemini/03_input.md` / `03_output.md` | 優先順位と修正指示を反映した**要件定義書 Version 1.0** の統合出力 |
| `Gemini/04_input.md` | 成果物一式をMarkdownプロジェクトとして出力させるプロンプト |
| `Gemini/05_input.md` | 保守性・可読性の観点でディレクトリ構成をリファクタリングさせるプロンプト |
| `AD-Compass.zip` | 上記04・05の結果としてGeminiが生成した**プロジェクト一式のスナップショット**（2026-07-31時点） |

## `AD-Compass.zip` の位置づけ

このZIPは、Geminiが「プロジェクト一式」として出力した当時のディレクトリ構造をそのまま保存したものである。**現行のリポジトリ構成とは異なる**（例: 当時存在した空の `figma/` ディレクトリを含む）。

展開して使うためのものではなく、「AIにリポジトリ構成そのものを設計させた結果、何が出てきたか」を残すための記録として保持している。**現行の正しい構成は `docs/` およびルートの README.md を参照すること。**

## 次工程

[`../05_Specification/`](../05_Specification/)
