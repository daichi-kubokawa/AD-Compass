# 02 AI Context

## 目的

UXリサーチの結果をもとに、AIがプロジェクト全体を理解できるContextを構築する。

以降のPRD・要件定義はすべてこのContextを前提に生成されるため、**ここでの事実と解釈の切り分けが後続工程の精度を決める**工程にあたる。

## 使用したAI

- Gemini

## Input

- UX Research成果物（`../01_UXResearch/notebooklm/02_interview_summary.md` ほか）

## Output

- AI Context Document → `docs/01_context.md` として正本化

## 格納ファイル

| ファイル | 内容 |
|---|---|
| `Gemini/01_input.md` | 初回プロンプト。インタビュー要約からコンテキストを構築する指示 |
| `Gemini/01_output.md` | 初回出力 |
| `Gemini/02_input.md` | 修正プロンプト。粒度・構成の調整指示 |
| `Gemini/02_output.md` | 修正後の出力。`docs/01_context.md` の原型 |

## 次工程

[`../03_PRD/`](../03_PRD/)
