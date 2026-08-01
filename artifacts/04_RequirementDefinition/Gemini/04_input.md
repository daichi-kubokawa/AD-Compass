あなたはシニアプロダクトマネージャー兼テックリードです。

ここまで作成した成果物（AI Context Document、PRD、User Story、Acceptance Criteria、Screen Specification、要件定義書Version1.0）を最終成果物として整理し、プロジェクト一式をMarkdownファイルとして生成してください。

# プロジェクト名

AD-Compass

---

# 出力するディレクトリ構成

AD-Compass/

├── docs/
│ ├── requirements_v1.md
│ ├── flow.mmd
│ ├── state.mmd
│ ├── figma_make_prompt.md
│ └── README.md
│
├── figma/
│ └── README.md
│
└── README.md

---

# 各ファイルの内容

## docs/requirements_v1.md

先ほど完成した要件定義書Version1.0をそのまま使用してください。

内容の追加・削除は禁止です。

Markdownとして整形してください。

---

## docs/flow.mmd

Mermaid形式で画面遷移図を作成してください。

対象画面

S01 案件一覧

S02 案件詳細

S03 相談ガイド

S04 振り返り

画面遷移

案件一覧
↓

案件詳細

↓

相談ガイド

↓

案件詳細

↓

次工程

↓

案件詳細

↓

（最終工程）

↓

振り返り

↓

案件一覧

Mermaid形式のみ出力してください。

---

## docs/state.mmd

Mermaid形式で状態遷移図を作成してください。

状態

案件開始

↓

デザイン制作中

↓

レビュー待ち

↓

レビュー完了

↓

初稿提出

↓

修正対応

↓

納品

↓

案件完了

↓

振り返り完了

各状態の遷移が分かるようにしてください。

Mermaid形式のみ出力してください。

---

## docs/figma_make_prompt.md

Figma Makeへ渡す最終プロンプトを作成してください。

含める内容

・プロダクト概要

・ターゲットユーザー

・目的

・画面一覧

・画面ごとの役割

・画面遷移

・Must要件

・Could要件

・非機能要件

・デザイン方針

・今回作らないもの

重要

Figma Makeは
"何を作るべきか"
を理解できるレベルまで具体的にしてください。

デザインシステムやカラーコードは指定しないでください。

---

## docs/README.md

docsフォルダの説明を書いてください。

以下を含めてください。

・各ドキュメントの役割

・作成順

・AI活用フロー

NotebookLM
↓

Gemini

↓

Claude Code

↓

Figma Make

↓

ユーザーテスト

---

## figma/README.md

Figmaフォルダの説明を書いてください。

含める内容

・このフォルダに格納するもの

・Figma Makeで生成した画面

・ユーザーテスト用プロトタイプ

・改善版デザイン

---

## README.md

GitHubのトップページを想定したREADMEを書いてください。

含める内容

# AD-Compass

概要

背景

課題

解決すること

対象ユーザー

使用したAI

NotebookLM

Gemini

Claude Code

Figma Make

開発プロセス

成果物一覧

今後の改善

---

# 出力方法

Pythonを使用し、

上記すべてのMarkdownファイルを実際に生成してください。

ディレクトリ構造も作成してください。

最後に

AD-Compass.zip

として圧縮してください。

ダウンロード可能な状態で出力してください。

Markdownをチャットへ表示するのではなく、
必ずファイルとして生成してください。
