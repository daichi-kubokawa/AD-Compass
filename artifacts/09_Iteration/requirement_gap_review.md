# Requirement Gap Review

## 目的

Version1レビューおよびVersion2検討を通して
MVPとして不足していた要件を整理する。

本ドキュメントは
新機能追加ではなく、
業務フローを成立させるための
要件漏れレビューである。

---

## Gap-01

案件完了後に
過去案件を閲覧できない

Priority

High

判断

Dashboardへ

「完了案件」

を追加する。

---

## Gap-02

完了案件は
納品工程しか閲覧できない

Priority

High

判断

完了案件では

工程Stepperから
各工程へ切り替え可能とする。

閲覧のみ。

---

## Gap-03

進行中案件で
前工程へ戻れない

Priority

High

判断

現在工程以前のみ
Stepperで遷移可能。

未来工程は禁止。

---

## Gap-04

案件詳細画面

アイコン位置が
他画面と統一されていない

Priority

High

分類

UI Bug

---

## Gap-05

「他者に確認すること」
「この工程でやること」

背景色が強すぎる

Priority

Medium

判断

背景色を削除。

余白・アイコン・罫線で
情報を整理する。

---

## Gap-06

Progress Stepper

V2で緑ライン表示崩れ

Priority

High

分類

Regression Bug

対応済み

---

## 対応しない事項

以下はMVP対象外とする。

・Teamsチャット

・通知

・コメント

・共同編集

・ワークフロー

・AI要約

理由

MVPの目的は

「判断と相談タイミングの支援」

であるため。
