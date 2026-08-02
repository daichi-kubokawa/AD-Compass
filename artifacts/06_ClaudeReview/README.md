# 06 Claude Review

## 目的

仕様の整合性・矛盾・命名・状態遷移をレビューし、Version 1.0として完成させる。

要件定義（04）と詳細仕様（05）は別々のAIが別々のタイミングで生成しているため、**ドキュメント間の食い違いを潰す**ことがこの工程の主眼にあたる。

## 使用したAI

- Claude

## Input

- Detailed Specification（`docs/10`〜`12`）および要件定義レイヤー（`docs/01`〜`09`）

## Output

- Review Result（矛盾・曖昧さの指摘）
- Updated Documents（`docs/` への修正反映）
- **Version 1.0 の確定**

## 格納ファイル

| ファイル | 内容 |
|---|---|
| `Claude_Cowork/01_input.md` / `01_output.md` | docs一式の読み込みと初回レビュー（修正は行わず指摘のみ） |
| `Claude_Cowork/02_input.md` / `02_output.md` | 指摘を踏まえた詳細仕様の具体化。Mermaid 3ファイルの構文検証を含む |
| `Claude_Cowork/03_input.md` / `03_output.md` | S03チェックリストの表現など、3点の修正反映 |
| `Claude_Cowork/04_input.md` / `04_output.md` | 最終リリースレビュー。文言の曖昧さ解消、Mermaidへのバージョン記載、READMEの更新、**Version 1.0 確定** |

## この工程での確認事項

Mermaidファイル（`07_flow.mmd` / `08_state.mmd` / `10_screen_transition.mmd`）は、**実際にレンダリングして表示を確認**したうえで確定している。構文エラーのまま放置されていないことは、この工程で担保している。

## 次工程

[`../07_FigmaMake/`](../07_FigmaMake/)
