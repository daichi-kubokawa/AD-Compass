# 05 Specification

## 目的

画面遷移・状態管理・工程ガイドなど、開発に必要な詳細仕様を定義する。

要件定義（04）までで「何を作るか」は決まっているが、この工程では**「どう動くか」**を、Figma Makeへの投入と実装に耐える粒度まで具体化した。

## 使用したAI

- Claude

## Input

- Requirement Definition（`docs/03_requirements.md`〜`06_acceptance.md`）

## Output

すべて `docs/` 配下に正本として直接書き出している。

| 成果物 | 出力先 |
|---|---|
| 画面ID単位のUI遷移図 | `docs/10_screen_transition.mmd` |
| 開発詳細仕様書（内部状態・イベント・状態更新規則・エッジケース） | `docs/11_detailed_spec.md` |
| 工程別ガイドコンテンツ・振り返り固定設問 | `docs/12_stage_content.md` |

## このディレクトリにファイルがない理由

本工程はAIとの対話ではなく**リポジトリ内のファイルを直接読み書きする形式**で実施したため、「入力プロンプトと出力テキストの対」という形の記録が残っていない。成果物はすべて `docs/` に直接反映されている。

この工程で何を判断したかは、`docs/11_detailed_spec.md` の**9章「意思決定ログ」**（Version1時点の決定11件）に記録されている。あわせて、実際のやり取りの記録は次工程 [`../06_ClaudeReview/`](../06_ClaudeReview/) に残っている。

## 次工程

[`../06_ClaudeReview/`](../06_ClaudeReview/)
