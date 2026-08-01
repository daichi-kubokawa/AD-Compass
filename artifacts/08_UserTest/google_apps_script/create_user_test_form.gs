/**
 * AD-Compass Version2 非同期ユーザーテスト
 * Google フォーム自動生成スクリプト（Version 2.4 / 軽量版・全29問）
 *
 * 正本: artifacts/08_UserTest/questionnaire.md
 * 本スクリプト内の質問文・質問順・回答形式・必須設定・選択肢は、
 * すべて questionnaire.md の内容をそのまま転記したものです。
 *
 * 実行する関数: createAdCompassUserTestForm
 *
 * 安全性について:
 *   このスクリプトは実行のたびに「新しいフォーム」を作成します（方式A）。
 *   既存のフォームを開いたり上書きしたりすることは一切ありません。
 *   誤って複数回実行した場合は、不要なフォームがドライブに増えるだけなので、
 *   Google ドライブから削除してください。
 */

// =============================================================
// 1. 実行前に変更する設定
// =============================================================

/** Figma プロトタイプの URL。実行前に必ず書き換えてください。 */
const FIGMA_PROTOTYPE_URL = 'ここにFigmaプロトタイプURLを入力';

// =============================================================
// 2. フォーム基本情報（questionnaire.md より転記）
// =============================================================

const FORM_TITLE = 'AD-Compass Version2 非同期ユーザーテスト';

/** フォーム説明文。URL_PLACEHOLDER は FIGMA_PROTOTYPE_URL に置換されます。 */
const URL_PLACEHOLDER = '〔ここにFigmaプロトタイプのURLを記載〕';

const FORM_DESCRIPTION_TEMPLATE = [
  '本日はご協力ありがとうございます。',
  '',
  'これは、以前インタビューで伺った内容をもとに作成した「AD-Compass」というツールのプロトタイプです。実際に触っていただき、使い方が伝わるか、迷うところがないか、実務で役立ちそうかを確認させてください。',
  '',
  '評価しているのはプロトタイプであり、〇〇さんの操作能力ではありません。迷ったこと、分からなかったこと、うまくいかなかったことは、そのまま改善のための情報になります。うまくできなかった箇所ほど、率直に書いていただけると助かります。',
  '',
  '進め方は次のとおりです。',
  '',
  '1. このフォームは、いくつかのセクションに分かれています。',
  '2. 各セクションの最初に「やっていただくこと」が書かれています。',
  '3. 先にプロトタイプで操作し、そのあとで同じセクションの質問に答えてください。',
  '4. 次のセクションには、次にやっていただくことが書かれています。先読みせず、順番どおりに進めてください。',
  '',
  '所要時間の目安は、プロトタイプの操作が15〜20分、このフォームへの回答が15〜20分、あわせて30〜40分です。一度に終える必要はありません。途中で中断しても構いません（フォームは自動保存されます）。',
  '',
  'プロトタイプのリンク：〔ここにFigmaプロトタイプのURLを記載〕'
].join('\n');

const CONFIRMATION_MESSAGE = [
  'ご回答ありがとうございました。以上でユーザーテストは終了です。',
  '',
  'いただいた内容は、今後の改善判断に活用します。追加でお時間をいただくことはありません。ご協力ありがとうございました。'
].join('\n');

// =============================================================
// 3. 回答形式の識別子
// =============================================================

const T_PARAGRAPH = 'PARAGRAPH'; // 段落          -> ParagraphTextItem
const T_TEXT      = 'TEXT';      // 記述式（短文） -> TextItem
const T_RADIO     = 'RADIO';     // ラジオボタン   -> MultipleChoiceItem
const T_GRID      = 'GRID';      // グリッド       -> GridItem

/** Q22（各タスクの達成度グリッド）の行ラベル */
const GRID_ROWS = [
  '案件一覧から状況を読み取る',
  '担当としてこれから何をするか考える',
  '確認・相談の準備をする',
  '案件を離れる前の操作をする',
  '案件を締めくくるところまで進める',
  '過去の案件を調べる'
];

/** Q22（各タスクの達成度グリッド）の列ラベル */
const GRID_COLUMNS = ['迷わずできた', 'できたが、途中で迷った', 'できなかった'];

// =============================================================
// 4. セクションと設問の定義（questionnaire.md より転記）
//    先頭セクションは Google フォームの1ページ目にあたるため
//    pageBreak: false（改ページを追加しない）としています。
// =============================================================

const SECTIONS = [
  {
    title: 'セクション1：はじめに',
    // 1ページ目の説明はフォーム説明文として表示されるため、独自の説明文は設定しません。
    description: null,
    pageBreak: false,
    questions: [
      { n: 1, title: '上記の内容を確認しました。', type: T_RADIO, required: true, choices: ['確認しました'] },
      { n: 2, title: 'どの機器で操作しますか。', type: T_RADIO, required: true, choices: ['デスクトップPC', 'ノートPC', 'タブレット', 'スマートフォン', 'その他'] }
    ]
  },
  {
    title: 'セクション2：タスク1',
    description: [
  'やっていただくこと',
  '',
  'プロトタイプを開いてください。',
  '',
  '最初の画面を見て、ご自身が担当している案件だとしたら、今どういう状況だと読み取れるかを確認してください。',
  '',
  'そのあと、「名古屋機械展 展示ブース」を開いてください。'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 3, title: '最初の画面を見て、読み取れたこと・気づいたことを、思いつく順に書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 4, title: '「名古屋機械展 展示ブース」の案件は、どの段階にあると書かれていましたか。覚えている範囲でそのまま書いてください。', type: T_TEXT, required: true, choices: null }
    ]
  },
  {
    title: 'セクション3：タスク2',
    description: [
  'やっていただくこと',
  '',
  'あなたがこの案件の担当だとします。',
  '',
  'いま開いている画面を見て、今日これから何をするかを考えてください。'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 5, title: 'あなたがこの案件の担当だとしたら、今日これから何をしますか。思いつくまま書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 6, title: 'そのなかに、ご自身だけで決められることと、誰かに確認が必要なことがあれば、分けて書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 7, title: '画面に書かれていた内容のうち、「いつ」に関する記述があれば、覚えている範囲でそのまま書いてください。', type: T_TEXT, required: true, choices: null },
      { n: 8, title: 'この案件は、案件全体のなかでどのあたりまで進んでいると感じましたか。そう判断した理由も書いてください。また、前の工程までに何をしていたかを画面から確認できたかどうかも、あわせて教えてください。', type: T_PARAGRAPH, required: true, choices: null }
    ]
  },
  {
    title: 'セクション4：タスク3',
    description: [
  'やっていただくこと',
  '',
  '同じ画面で続けます。',
  '',
  'この工程を進めるうえで、誰かに確認や相談が必要だと思いますか。',
  '',
  '必要だと思う場合は、その準備を画面上でできる範囲でやってみてください。'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 9, title: '確認や相談が必要だと思いましたか。そう思った／思わなかった理由と、画面上で実際に何をしたかを書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 10, title: '画面上で、誰に相談すればよいかは示されていましたか。示されていた場合、それは誰でしたか。', type: T_TEXT, required: true, choices: null },
      { n: 11, title: 'そこで見た内容を踏まえて、実務ではこのあと具体的にどう動きますか。その際、このツールの画面だけで相談まで完結すると思いましたか。それとも別の手段が必要だと思いましたか。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 12, title: 'ここまでの3つの操作（案件一覧の確認、今日やることの整理、確認・相談の準備）のなかで、迷ったところ、分からなかったところ、期待と違ったところがあれば、どの場面だったかがわかるように書いてください。', type: T_PARAGRAPH, required: false, choices: null }
    ]
  },
  {
    title: 'セクション5：タスク4',
    description: [
  'やっていただくこと',
  '',
  'この工程でやることと相談は、ひととおり終わったとします。',
  '',
  'ここで一度この案件を離れて、別の作業に移るつもりです。',
  '',
  '離れる前に、この画面でしておきたいことがあれば操作してください。（何もしなくても構いません）'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 13, title: '離れる前に、画面上で何をしましたか。何もしなかった場合は「何もしなかった」と書き、その理由も書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 14, title: 'この画面に、後から見返したい内容を残しておける場所はありましたか。あった場合、それは画面のどのあたりでしたか。また、そこに何かを書いた場合はその内容を、書かなかった場合はその理由を教えてください。', type: T_PARAGRAPH, required: true, choices: null }
    ]
  },
  {
    title: 'セクション6：タスク5',
    description: [
  'やっていただくこと',
  '',
  '（前のタスクで案件を離れていた場合は、もう一度「名古屋機械展 展示ブース」を開いてください）',
  '',
  'そのあと作業が進み、この案件の制作物はすべて先方へ渡し終えました。',
  '',
  'ここから、この案件を締めくくるところまで画面を進めてください。'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 15, title: '締めくくるまでに、画面上でどのような操作をしましたか。順番に書いてください。また、最後に表示された画面は、何のための画面だと思いましたか。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 16, title: 'その画面で、チェックや記入をしましたか。した場合はどの程度、しなかった場合はその理由を教えてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 17, title: '締めくくったあと、その案件は一覧上でどうなっていましたか。', type: T_TEXT, required: true, choices: null }
    ]
  },
  {
    title: 'セクション7：タスク6',
    description: [
  'やっていただくこと',
  '',
  '以前担当した「札幌農業フェスティバル ブースデザイン」という案件について、当時どのように進めていたかを思い出したくなりました。',
  '',
  'この画面から調べられるか、試してみてください。',
  '',
  'そのあと、先ほど締めくくった「名古屋機械展 展示ブース」も開いて、中身を確認してください。'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 18, title: '「札幌農業フェスティバル」の案件について、どうやって調べましたか。また、当時の進め方や、当時の振り返りの結果について、何が分かりましたか。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 19, title: '「名古屋機械展 展示ブース」を開いたとき、ご自身が入力した内容は残っていましたか。残っていた場合、どこで確認できましたか。なお、前のタスクで何も入力していない場合は、「入力していない」とだけ書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 20, title: 'ここまでの3つの操作（案件を離れる前の操作、案件の締めくくり、過去の案件の確認）のなかで、迷ったところ、分からなかったところ、期待と違ったところがあれば、どの場面だったかがわかるように書いてください。', type: T_PARAGRAPH, required: false, choices: null }
    ]
  },
  {
    title: 'セクション8：全体について',
    description: [
  'ここからは、全体を通しての質問です。プロトタイプを見ながらでも、閉じたままでも構いません。'
].join('\n'),
    pageBreak: true,
    questions: [
      { n: 21, title: '全体を通して、印象に残っていることを、思い出せる順に書いてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 22, title: 'それぞれの操作は、どの程度できましたか。', type: T_GRID, required: true, rows: GRID_ROWS, columns: GRID_COLUMNS },
      { n: 23, title: '画面に出ていた6つの工程の並びは、実際のご自身の進め方と比べてどうでしたか。ずれているところはありますか。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 24, title: '表示されていた「やること」「確認すること」「相談の要点」の中で、実務では「これは違う」「これは足りない」と感じたものはありましたか。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 25, title: '実務のなかで、これは使えそうだと感じた場面はありましたか。反対に、使いにくそう、または使わなさそうだと感じた場面はありましたか。それぞれどのような場面か教えてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 26, title: 'もしこれが実際に導入されたとして、次の案件ではどのタイミングで開くと思いますか。逆に、開かなくなるとしたら、どんなときだと思いますか。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 27, title: '全体を通して、このツールを使うことで、一人で案件を抱え込んでしまう感覚に何か影響がありそうですか。具体的にどの部分でそう感じたか、または感じなかったかを教えてください。', type: T_PARAGRAPH, required: true, choices: null },
      { n: 28, title: 'その他、気づいたことや伝えておきたいことがあれば自由に書いてください。書ききれなかったこと、答えづらかった質問があれば、それも教えてください。', type: T_PARAGRAPH, required: false, choices: null },
      { n: 29, title: '最後に、プロトタイプの操作とこのフォームへの回答に、それぞれどのくらい時間がかかりましたか。また、途中で中断しましたか。', type: T_PARAGRAPH, required: true, choices: null }
    ]
  }
];
/** フォームに混入してはならない運用者向けの語句 */
const FORBIDDEN_WORDS = [
  '検証内容', '正答', '事実確認', '自己申告完了度',
  'AC US-', 'FR-', 'Gap-', 'US-1', 'US-2', 'US-3',
  'PRD', 'Version2 Review', 'フォローアップ', '詰まりの発生地点'
];

const EXPECTED_QUESTION_COUNT = 29;
const EXPECTED_SECTION_COUNT = 8;

// =============================================================
// 5. メイン関数
// =============================================================

/**
 * AD-Compass 非同期ユーザーテスト用の Google フォームを新規作成します。
 * この関数を Apps Script エディタから実行してください。
 */
function createAdCompassUserTestForm() {
  // --- 実行前チェック（フォームを作る前に定義側の誤りを検出する） ---
  preflightCheckDefinition_();

  if (FIGMA_PROTOTYPE_URL === 'ここにFigmaプロトタイプURLを入力' || !FIGMA_PROTOTYPE_URL) {
    throw new Error(
      'FIGMA_PROTOTYPE_URL が未設定です。スクリプト冒頭の FIGMA_PROTOTYPE_URL に ' +
      'Figma プロトタイプの URL を入力してから実行してください。'
    );
  }

  // --- フォーム作成（実行するたびに必ず新規作成する。既存フォームは変更しない） ---
  const form = FormApp.create(FORM_TITLE);
  form.setTitle(FORM_TITLE);
  form.setDescription(FORM_DESCRIPTION_TEMPLATE.replace(URL_PLACEHOLDER, FIGMA_PROTOTYPE_URL));

  applyFormSettings_(form);

  // --- セクションと設問の追加 ---
  SECTIONS.forEach(function (section) {
    if (section.pageBreak) {
      const page = form.addPageBreakItem().setTitle(section.title);
      if (section.description) {
        page.setHelpText(section.description);
      }
    }
    section.questions.forEach(function (q) {
      addQuestion_(form, q);
    });
  });

  // --- 生成結果の検証 ---
  validateGeneratedForm_(form);

  // --- ログ出力 ---
  Logger.log('==== AD-Compass ユーザーテストフォームを作成しました ====');
  Logger.log('編集用URL   : ' + form.getEditUrl());
  Logger.log('回答者用URL : ' + form.getPublishedUrl());
  Logger.log('フォームID  : ' + form.getId());
  Logger.log('質問数      : ' + countQuestionItems_(form) + ' 問');
  Logger.log('セクション数: ' + countSections_(form) + ' セクション');
  Logger.log('=========================================================');
  Logger.log('※ 下記はスクリプトから設定できないため、フォーム画面で手動設定・確認してください。');
  Logger.log('   1) 回答先スプレッドシートの作成');
  Logger.log('   2) 共有相手とアクセス権限（リンクを知っている全員 / 特定のユーザー）');
  Logger.log('   3) テーマ・配色・ヘッダー画像');
  Logger.log('   4) 組織アカウントの場合の「◯◯ のユーザーに限定する」チェックの有無');
  Logger.log('   5) メールアドレス収集の状態（組織ポリシーで強制されている場合があります）');
  Logger.log('   6) Q22（グリッド）が1行につき1つだけ選べる形になっているか');

  return form;
}

// =============================================================
// 6. 補助関数
// =============================================================

/**
 * フォーム全体の設定を適用します。
 * Forms サービスに該当メソッドが存在しない環境でも実行が止まらないよう、
 * バージョン差のある設定のみ個別に保護しています。
 */
function applyFormSettings_(form) {
  form.setIsQuiz(false);               // クイズ形式にしない
  form.setAcceptingResponses(true);    // 回答を受け付ける
  form.setAllowResponseEdits(false);   // 送信後の回答編集を無効にする
  form.setShuffleQuestions(false);     // 質問の順序をシャッフルしない
  form.setProgressBar(true);           // 進捗バーを表示する
  form.setLimitOneResponsePerUser(false); // 1ユーザー1回答の制限をかけない
  form.setShowLinkToRespondAgain(false);  // 送信後に「別の回答を送信」リンクを出さない
  form.setPublishingSummary(false);       // 回答者に結果の概要を表示しない
  form.setConfirmationMessage(CONFIRMATION_MESSAGE); // 送信後メッセージ

  // メールアドレスを収集しない。
  // Google Workspace の一部環境では新しい API（setEmailCollectionType）のみが
  // 利用可能なため、両方を試し、いずれも使えない場合は手動設定を促します。
  let emailSettingApplied = false;
  try {
    form.setCollectEmail(false);
    emailSettingApplied = true;
  } catch (e1) {
    try {
      form.setEmailCollectionType(FormApp.EmailCollectionType.DO_NOT_COLLECT);
      emailSettingApplied = true;
    } catch (e2) {
      emailSettingApplied = false;
    }
  }
  if (!emailSettingApplied) {
    Logger.log(
      '【要手動設定】メールアドレス収集の設定をスクリプトから変更できませんでした。' +
      'Googleフォーム画面の「設定」タブで、メールアドレスを収集しない状態になっているか確認してください。'
    );
  }

  // 【要手動設定】以下は Forms サービスに設定用メソッドが存在しません。
  //   - 回答先スプレッドシートの作成
  //   - 共有相手・アクセス権限
  //   - テーマ・配色・ヘッダー画像
  //   - 組織アカウントでの回答者制限
  // なお「前のセクションへ戻る」は Google フォームの標準動作で常に有効なため、
  // 設定項目そのものが存在しません（対応不要）。
  // 回答の下書き自動保存も、Google アカウントにログインした回答者に対して
  // 自動的に有効になる仕様で、設定項目はありません（対応不要）。
}

/** 1 問分の設問をフォームへ追加します。 */
function addQuestion_(form, q) {
  const title = 'Q' + q.n + '. ' + q.title;

  if (q.type === T_PARAGRAPH) {
    form.addParagraphTextItem().setTitle(title).setRequired(q.required);
    return;
  }
  if (q.type === T_TEXT) {
    form.addTextItem().setTitle(title).setRequired(q.required);
    return;
  }
  if (q.type === T_RADIO) {
    form.addMultipleChoiceItem()
      .setTitle(title)
      .setChoiceValues(q.choices)
      .setRequired(q.required);
    return;
  }
  if (q.type === T_GRID) {
    form.addGridItem()
      .setTitle(title)
      .setRows(q.rows)
      .setColumns(q.columns)
      .setRequired(q.required);
    return;
  }
  throw new Error('未知の回答形式です: Q' + q.n + ' / type=' + q.type);
}

/** 設問アイテム（改ページ以外）の数を数えます。 */
function countQuestionItems_(form) {
  return form.getItems().filter(function (item) {
    return item.getType() !== FormApp.ItemType.PAGE_BREAK;
  }).length;
}

/**
 * セクション数を数えます。
 * Google フォームの 1 ページ目は改ページアイテムを持たないため、
 * 「改ページの数 + 1」がセクション数になります。
 */
function countSections_(form) {
  const pageBreaks = form.getItems(FormApp.ItemType.PAGE_BREAK).length;
  return pageBreaks + 1;
}

// =============================================================
// 7. バリデーション
// =============================================================

/** フォームを作る前に、定義（SECTIONS）自体の整合性を検査します。 */
function preflightCheckDefinition_() {
  const errors = [];
  const numbers = [];

  SECTIONS.forEach(function (section) {
    section.questions.forEach(function (q) {
      numbers.push(q.n);
      if (q.type === T_RADIO && (!q.choices || q.choices.length === 0)) {
        errors.push('Q' + q.n + ': ラジオボタンなのに選択肢が定義されていません。');
      }
      if (q.type === T_GRID && ((!q.rows || q.rows.length === 0) || (!q.columns || q.columns.length === 0))) {
        errors.push('Q' + q.n + ': グリッドなのに行または列が定義されていません。');
      }
      if (q.type !== T_RADIO && q.choices) {
        errors.push('Q' + q.n + ': ラジオボタン以外なのに選択肢が定義されています。');
      }
    });
  });

  if (numbers.length !== EXPECTED_QUESTION_COUNT) {
    errors.push('定義されている設問数が ' + numbers.length + ' 問です（期待値: ' + EXPECTED_QUESTION_COUNT + ' 問）。');
  }
  if (SECTIONS.length !== EXPECTED_SECTION_COUNT) {
    errors.push('定義されているセクション数が ' + SECTIONS.length + ' です（期待値: ' + EXPECTED_SECTION_COUNT + '）。');
  }
  for (let i = 1; i <= EXPECTED_QUESTION_COUNT; i++) {
    const hits = numbers.filter(function (n) { return n === i; }).length;
    if (hits === 0) errors.push('Q' + i + ' が定義されていません（欠番）。');
    if (hits > 1)  errors.push('Q' + i + ' が ' + hits + ' 回定義されています（重複）。');
  }

  if (errors.length > 0) {
    throw new Error('スクリプト内の設問定義に問題があります。フォームは作成していません。\n- ' + errors.join('\n- '));
  }
}

/**
 * 生成されたフォームを検証します。
 * 不一致があれば、内容を列挙して例外を投げます。
 */
function validateGeneratedForm_(form) {
  const errors = [];
  const items = form.getItems();

  // 期待値のマップを作る
  const expected = {};
  SECTIONS.forEach(function (section) {
    section.questions.forEach(function (q) {
      expected[q.n] = q;
    });
  });

  const seen = [];
  let section8Reached = false;
  let firstQuestionOfSection8 = null;
  let pageBreakCount = 0;
  let lastQuestionNumber = null;

  items.forEach(function (item) {
    const type = item.getType();

    if (type === FormApp.ItemType.PAGE_BREAK) {
      pageBreakCount++;
      if (pageBreakCount === EXPECTED_SECTION_COUNT - 1) {
        section8Reached = true; // 7つ目の改ページ以降がセクション8
      }
      return;
    }

    const title = item.getTitle();
    const m = title.match(/^Q(\d+)\.\s([\s\S]+)$/);
    if (!m) {
      errors.push('質問番号の形式が不正です: 「' + title + '」');
      return;
    }
    const n = parseInt(m[1], 10);
    const body = m[2];
    seen.push(n);
    lastQuestionNumber = n;
    if (section8Reached && firstQuestionOfSection8 === null) {
      firstQuestionOfSection8 = n;
    }

    const spec = expected[n];
    if (!spec) {
      errors.push('Q' + n + ' は定義に存在しません。');
      return;
    }

    // 1) 質問文
    if (body !== spec.title) {
      errors.push('Q' + n + ' の質問文が一致しません。\n    期待: ' + spec.title + '\n    実際: ' + body);
    }

    // 2) 回答形式・必須設定・選択肢
    if (spec.type === T_PARAGRAPH) {
      if (type !== FormApp.ItemType.PARAGRAPH_TEXT) {
        errors.push('Q' + n + ' の回答形式が段落ではありません（実際: ' + type + '）。');
      } else if (item.asParagraphTextItem().isRequired() !== spec.required) {
        errors.push('Q' + n + ' の必須設定が一致しません（期待: ' + spec.required + '）。');
      }
    } else if (spec.type === T_TEXT) {
      if (type !== FormApp.ItemType.TEXT) {
        errors.push('Q' + n + ' の回答形式が記述式ではありません（実際: ' + type + '）。');
      } else if (item.asTextItem().isRequired() !== spec.required) {
        errors.push('Q' + n + ' の必須設定が一致しません（期待: ' + spec.required + '）。');
      }
    } else if (spec.type === T_RADIO) {
      if (type !== FormApp.ItemType.MULTIPLE_CHOICE) {
        errors.push('Q' + n + ' の回答形式がラジオボタンではありません（実際: ' + type + '）。');
      } else {
        const mc = item.asMultipleChoiceItem();
        if (mc.isRequired() !== spec.required) {
          errors.push('Q' + n + ' の必須設定が一致しません（期待: ' + spec.required + '）。');
        }
        const actualChoices = mc.getChoices().map(function (c) { return c.getValue(); });
        if (actualChoices.join('|') !== spec.choices.join('|')) {
          errors.push('Q' + n + ' の選択肢が一致しません。\n    期待: ' + spec.choices.join(' / ') +
                      '\n    実際: ' + actualChoices.join(' / '));
        }
      }
    } else if (spec.type === T_GRID) {
      if (type !== FormApp.ItemType.GRID) {
        errors.push('Q' + n + ' の回答形式がグリッドではありません（実際: ' + type + '）。');
      } else {
        const gi = item.asGridItem();
        if (gi.isRequired() !== spec.required) {
          errors.push('Q' + n + ' の必須設定が一致しません（期待: ' + spec.required + '）。');
        }
        if (gi.getRows().join('|') !== spec.rows.join('|')) {
          errors.push('Q' + n + ' のグリッド行が一致しません。\n    期待: ' + spec.rows.join(' / ') +
                      '\n    実際: ' + gi.getRows().join(' / '));
        }
        if (gi.getColumns().join('|') !== spec.columns.join('|')) {
          errors.push('Q' + n + ' のグリッド列が一致しません。\n    期待: ' + spec.columns.join(' / ') +
                      '\n    実際: ' + gi.getColumns().join(' / '));
        }
      }
    }
  });

  // 3) 質問数
  const questionCount = seen.length;
  if (questionCount !== EXPECTED_QUESTION_COUNT) {
    errors.push('質問数が ' + questionCount + ' 問です（期待値: ' + EXPECTED_QUESTION_COUNT + ' 問）。');
  }

  // 4) セクション数
  const sectionCount = pageBreakCount + 1;
  if (sectionCount !== EXPECTED_SECTION_COUNT) {
    errors.push('セクション数が ' + sectionCount + ' です（期待値: ' + EXPECTED_SECTION_COUNT + '）。');
  }

  // 5) 欠番・重複
  for (let i = 1; i <= EXPECTED_QUESTION_COUNT; i++) {
    const hits = seen.filter(function (n) { return n === i; }).length;
    if (hits === 0) errors.push('Q' + i + ' がフォームに存在しません（欠番）。');
    if (hits > 1)  errors.push('Q' + i + ' がフォームに ' + hits + ' 個存在します（重複）。');
  }

  // 6) 質問順（定義順どおりに並んでいるか）
  const ordered = seen.slice().sort(function (a, b) { return a - b; });
  if (seen.join(',') !== ordered.join(',')) {
    errors.push('質問の並び順が Q1〜Q' + EXPECTED_QUESTION_COUNT + ' の昇順になっていません。実際の並び: ' + seen.join(','));
  }

  // 7) Q19 の補足（工程メモを入力していない場合の回答方法）
  const q19 = findQuestionByNumber_(items, 19);
  if (!q19 || q19.getTitle().indexOf('入力していない') === -1) {
    errors.push('Q19 に「入力していない」と回答できる旨の補足が含まれていません。');
  }

  // 8) Q21 がセクション8の先頭（自由想起）
  if (firstQuestionOfSection8 !== 21) {
    errors.push('セクション8の先頭が Q21 ではありません（実際: Q' + firstQuestionOfSection8 + '）。');
  }

  // 9) Q29 が最後の質問
  if (lastQuestionNumber !== EXPECTED_QUESTION_COUNT) {
    errors.push('最後の質問が Q' + EXPECTED_QUESTION_COUNT + ' ではありません（実際: Q' + lastQuestionNumber + '）。');
  }

  // 10) 運用者向けの語句が混入していないか
  const texts = [form.getTitle(), form.getDescription(), form.getConfirmationMessage()];
  items.forEach(function (item) {
    texts.push(item.getTitle());
    try { texts.push(item.getHelpText()); } catch (e) { /* HelpText を持たない型は無視 */ }
  });
  texts.forEach(function (t) {
    if (!t) return;
    FORBIDDEN_WORDS.forEach(function (w) {
      if (t.indexOf(w) !== -1) {
        errors.push('回答者に見せてはいけない語句「' + w + '」が含まれています: 「' + t.substring(0, 40) + '…」');
      }
    });
  });

  if (errors.length > 0) {
    throw new Error(
      'フォームの検証に失敗しました。作成されたフォーム（' + form.getEditUrl() + '）は削除し、' +
      '原因を修正してから再実行してください。\n\n不一致の内容:\n- ' + errors.join('\n- ')
    );
  }

  Logger.log('検証OK: 質問数 ' + questionCount + ' 問 / セクション数 ' + sectionCount +
             ' / 欠番・重複なし / 必須設定・選択肢・グリッド一致 / 運用者向け語句の混入なし');
}

/** 指定した質問番号のアイテムを返します。 */
function findQuestionByNumber_(items, n) {
  const prefix = 'Q' + n + '. ';
  for (let i = 0; i < items.length; i++) {
    if (items[i].getType() === FormApp.ItemType.PAGE_BREAK) continue;
    if (items[i].getTitle().indexOf(prefix) === 0) return items[i];
  }
  return null;
}
