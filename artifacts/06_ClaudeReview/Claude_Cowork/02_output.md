mmdcが使えるので、3つのMermaidファイルの構文を検証します。All 3 Mermaid diagrams render successfully. Now writing the detailed spec and stage content docs.Now updating the Figma Make prompt to reference the new detailed spec and content docs, and the top-level README.Diagram renders cleanly and correctly. Now delivering all files to the project folder.既存の仕様（01〜09）は一切変更せず、開発・Figma Make投入レベルまで仕様を具体化し、ローカルの `AD-Compass` フォルダに反映しました。

**追加・更新したファイル**

- `docs/10_screen_transition.mmd`（新規）: S01〜S04の画面ID単位のUI遷移図（イベント・条件付き）
- `docs/11_detailed_spec.md`（新規）: 画面遷移ロジック、内部状態（Case/StageMaster/Reflectionのデータモデル）、画面ごとのイベント・ユーザー操作・状態更新規則、エッジケース・空状態、変更点と改善理由の一覧
- `docs/12_stage_content.md`（新規）: 6工程分の判断事項・確認事項・相談ガイドの具体的テキスト（ドラフト）と振り返り固定5問
- `docs/07_flow.mmd` / `docs/08_state.mmd`: 画面IDとの対応・分岐条件・注釈を追加改善（構造自体は変更なし。レンダリング確認済み）
- `docs/09_figma_make_prompt.md`: 新規追加した10/11/12を参照するよう更新し、コンテンツは推測せず`12_stage_content.md`を必ず使うよう明記
- `docs/README.md`・トップ`README.md`: 実際のファイル構成に合わせて全面更新（旧ファイル名の記載など不整合を解消）

**主な仕様具体化ポイント**（詳細は`11_detailed_spec.md`9章の表）

既存仕様に曖昧だった箇所は、新機能を追加せず既存スコープ内で一意に決定しました。たとえば、見積もり確認は独立ステージを新設せず既存工程の確認事項に統合、S01の完了案件は一覧から非表示に統一、S02に「一覧へ戻る」導線を最小限追加、相談ガイドの有無で「相談の準備をする」ボタンの表示/非表示を制御、S04は未回答でも提出可、といった判断です。それぞれの理由は文書内に明記しています。

**要確認いただきたい点**

`12_stage_content.md`の工程別コンテンツは、実際のUXリサーチ生データを参照せずに`01_context.md`の関係者・業務内容から作成したドラフトです。Figma Makeに投入する前に、実際のインタビュー内容と照らして内容の妥当性を確認・修正していただくことを強くおすすめします。また、見積もり確認を独立工程にしないという判断も、意図通りかご確認いただけると安心です。
