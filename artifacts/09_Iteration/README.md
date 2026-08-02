# 09 Iteration

## 目的

Version1レビュー以降の改善サイクルを管理する。設計レビュー、要件漏れの整理、Version2改善、ユーザーテスト結果の記録が対象。

**このディレクトリは、07（プロトタイプ生成）と08（ユーザーテスト）を回すたびに戻ってくる受け皿**であり、工程01〜08のように一度で終わる工程ではない。

## 使用したAI

- Claude

## Input

- Version1プロトタイプおよび3者レビュー（`docs/v1_review_claude.md` / `v1_review_gemini.md` / `v1_review_product_owner.md`）
- Version2プロトタイプの実装内容
- ユーザーテスト結果（実施後）

## Output

- Requirement Gap Review（要件漏れの整理と対応判断）
- Version2 Planning → `docs/v2_planning.md`
- ユーザーテスト結果の記録と、Version3着手判断

## 格納ファイル

| ファイル | 内容 | 状態 |
|---|---|---|
| `requirement_gap_review.md` | Gap-01〜07。Version1レビューのIssueには含まれていなかったが、実装過程でMVPとして不足が判明した要件と、その対応判断 | 記入済み |
| `v2_prototype_review.md` | Version2プロトタイプに対するレビュー記録 | **空（未記入）** |
| `user_test_result.md` | ユーザーテストの回答・タスク判定・仮説13件の判定・Version3判定（A〜D） | **空（ユーザーテスト未実施）** |

空の2ファイルは、記入先を先に確定させておくためのプレースホルダーである。ファイル名は他ドキュメントから参照されているため、削除しないこと。

## Requirement Gap Review とは

Version1レビューは「作ったものの良し悪し」を見るレビューだが、Requirement Gap Reviewは**「業務フローを成立させるために、そもそも要件から漏れていたもの」**を洗い出すレビューである。新機能の追加ではない、という線引きを各Gapの判断欄に明記している。

このレビューにより、Version2では当初「対応しない」としていたログ保持（完了案件の閲覧）を対応する方針へ変更している。変更の理由は `docs/v2_planning.md` の §4.1 に記載。

## 次工程

ユーザーテスト実施後、`user_test_result.md` の判定結果に基づき Version3 Planning への着手を判断する。判定基準は `../08_UserTest/user_test_plan.md`「Version3へ進む判定基準」に事前定義済み。
