# 03 Product Requirement Document

## 目的

プロダクトの目的・対象ユーザー・MVPを整理する。

## 使用したAI

- Gemini

## Input

- AI Context（`docs/01_context.md`）

## Output

- PRD Version 1
- PRD Version 2 → `docs/02_prd.md` として正本化

## 格納ファイル

| ファイル | 内容 |
|---|---|
| `Gemini/01_input.md` | PRD生成プロンプト |
| `Gemini/PRD_v1.md` | 初版PRD |
| `Gemini/02_input.md` | 改訂プロンプト。スコープの絞り込みとゴールの再定義 |
| `Gemini/PRD_v2.md` | 改訂版PRD。`docs/02_prd.md` の原型 |

## v1 / v2 と `docs/02_prd.md` の関係

`PRD_v1.md` と `PRD_v2.md` は、**Geminiが出力した生の記録**として保持しているものであり、更新はしない。実際に参照すべきPRDは `docs/02_prd.md`（正本）である。

v1→v2で変わったのは主にスコープの絞り込みであり、**課題設定そのものは変わっていない**。2つのファイルを残しているのは、MVPをどこまで削ったかの判断過程を追えるようにするため。

## 次工程

[`../04_RequirementDefinition/`](../04_RequirementDefinition/)
