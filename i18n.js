const UI_LANGUAGES = ["ko", "en", "ja"];
const UI_LANGUAGE_KEY = "ppt-code-ui-lang";

const I18N = {
  ko: {
    pageTitle: "슬라이드코드 — PowerPoint용 코드 서식",
    description:
      "코드를 붙여 넣으면 문법 강조, 고정폭 글꼴, 들여쓰기를 적용해 PowerPoint에 서식 그대로 붙일 수 있게 복사합니다.",
    brand: "슬라이드코드",
    uiLanguage: "표시 언어",
    licenses: "라이선스",
    lede: "코드를 붙여 넣으면 같은 화면에서 색과 고정폭 글꼴이 바로 입혀집니다. 에디터에서 긁어 복사하거나 <strong>PowerPoint용 복사</strong>를 누른 뒤 슬라이드에 붙여 넣으면 서식이 유지됩니다.",
    toolbarAria: "서식 옵션",
    codeLanguage: "언어",
    theme: "테마",
    font: "글꼴",
    size: "크기",
    tab: "탭",
    tab2: "2칸",
    tab4: "4칸",
    lineNumbers: "줄 번호",
    trimLines: "복사할 때 줄 끝 공백 제거",
    code: "코드",
    detectHint: "언어를 자동으로 감지합니다.",
    loadSample: "예시 넣기",
    placeholder: "여기에 코드를 붙여 넣으세요.",
    copyPpt: "PowerPoint용 복사",
    copyImage: "이미지로 복사",
    downloadImage: "PNG 저장",
    guideTitle: "붙여 넣는 방법",
    guide1:
      "코드를 드래그해 복사하거나 <strong>PowerPoint용 복사</strong>를 누릅니다. 일부만 골라도 그 부분의 서식이 유지됩니다.",
    guide2:
      "PowerPoint에서 텍스트 상자를 만들고 붙여 넣습니다. Mac은 <kbd>⌘</kbd>+<kbd>V</kbd>, Windows는 <kbd>Ctrl</kbd>+<kbd>V</kbd>입니다.",
    guide3: "붙여 넣기 옵션이 보이면 <strong>원본 서식 유지</strong>를 고릅니다.",
    guide4: "어두운 테마를 썼다면 텍스트 상자 채우기를 코드 화면과 같은 배경색으로 맞춥니다.",
    guideNote:
      "일부 PowerPoint 버전은 HTML 붙여 넣기에서 배경색을 빼먹습니다. 그때는 <strong>이미지로 복사</strong>를 쓰면 슬라이드에 그대로 올라갑니다.",
    licenseTitle: "오픈소스 라이선스",
    close: "닫기",
    licenseLede:
      "이 사이트는 아래 오픈소스를 사용합니다. 각 프로젝트의 저작권 고지와 라이선스 전문을 함께 표시합니다.",
    hljsDesc:
      "문법 강조와 언어 자동 감지에 사용합니다. MATLAB 문법 파일도 highlight.js 배포본에 포함되어 같은 라이선스를 따릅니다.",
    licenseName: "라이선스",
    plexDesc: "화면 글꼴로 사용합니다. Google Fonts를 통해 불러옵니다.",
    auto: "자동 감지",
    plaintext: "일반 텍스트",
    detected: "감지된 언어: {label}",
    languageIs: "언어: {label}",
    copiedSelection: "선택한 코드를 서식과 함께 복사했습니다. PowerPoint에 붙여 넣으세요.",
    cutSelection: "선택한 코드를 서식과 함께 잘라냈습니다.",
    copiedPpt: "복사했습니다. PowerPoint 텍스트 상자에 붙여 넣고 원본 서식 유지를 선택하세요.",
    copyFailed: "복사에 실패했습니다. 브라우저 권한을 확인해 주세요. ({error})",
    copiedImage: "코드 이미지를 복사했습니다. PowerPoint에 바로 붙여 넣을 수 있습니다.",
    imageFailed: "이미지 복사에 실패했습니다. PNG 저장을 이용해 주세요. ({error})",
    savedPng: "PNG 파일로 저장했습니다.",
    pngFailed: "PNG 생성 실패",
    trademark: "PowerPoint는 Microsoft Corporation의 등록 상표입니다.",
    affiliation:
      "이 사이트는 Microsoft와 제휴하거나 Microsoft의 보증을 받지 않습니다.",
    privacy:
      "붙여 넣은 코드는 브라우저 안에서만 처리되며 이 사이트 서버로 전송되지 않습니다. 화면 글꼴은 Google Fonts에서 불러오므로, 방문 시 IP 주소 등이 Google로 전달될 수 있습니다. 표시 언어 선택은 이 기기의 브라우저에만 저장됩니다.",
  },
  en: {
    pageTitle: "SlideCode — Code formatting for PowerPoint",
    description:
      "Paste code to apply syntax highlighting, a monospace font, and indentation, then copy it into PowerPoint with the formatting intact.",
    brand: "SlideCode",
    uiLanguage: "Display language",
    licenses: "Licenses",
    lede: "Paste code and highlighting plus a monospace font appear on the same screen. Copy from the editor or click <strong>Copy for PowerPoint</strong>, then paste into a slide to keep the formatting.",
    toolbarAria: "Formatting options",
    codeLanguage: "Language",
    theme: "Theme",
    font: "Font",
    size: "Size",
    tab: "Tab",
    tab2: "2 spaces",
    tab4: "4 spaces",
    lineNumbers: "Line numbers",
    trimLines: "Trim trailing spaces when copying",
    code: "Code",
    detectHint: "Detecting the language automatically.",
    loadSample: "Insert sample",
    placeholder: "Paste your code here.",
    copyPpt: "Copy for PowerPoint",
    copyImage: "Copy as image",
    downloadImage: "Save PNG",
    guideTitle: "How to paste",
    guide1:
      "Drag to copy the code, or click <strong>Copy for PowerPoint</strong>. A partial selection keeps that part of the formatting.",
    guide2:
      "In PowerPoint, create a text box and paste. On Mac use <kbd>⌘</kbd>+<kbd>V</kbd>, on Windows use <kbd>Ctrl</kbd>+<kbd>V</kbd>.",
    guide3: "If paste options appear, choose <strong>Keep Source Formatting</strong>.",
    guide4: "If you used a dark theme, set the text box fill to the same background color as the code view.",
    guideNote:
      "Some PowerPoint versions drop the background when pasting HTML. In that case, use <strong>Copy as image</strong> to place it on the slide as shown.",
    licenseTitle: "Open-source licenses",
    close: "Close",
    licenseLede:
      "This site uses the open-source projects below. Copyright notices and full license texts are shown together.",
    hljsDesc:
      "Used for syntax highlighting and automatic language detection. The MATLAB grammar file is included in the highlight.js distribution and uses the same license.",
    licenseName: "License",
    plexDesc: "Used as the interface font. Loaded through Google Fonts.",
    auto: "Auto detect",
    plaintext: "Plain text",
    detected: "Detected language: {label}",
    languageIs: "Language: {label}",
    copiedSelection: "Copied the selected code with formatting. Paste it into PowerPoint.",
    cutSelection: "Cut the selected code with formatting.",
    copiedPpt: "Copied. Paste into a PowerPoint text box and choose Keep Source Formatting.",
    copyFailed: "Copy failed. Check the browser permission. ({error})",
    copiedImage: "Copied the code image. You can paste it directly into PowerPoint.",
    imageFailed: "Image copy failed. Use Save PNG. ({error})",
    savedPng: "Saved a PNG file.",
    pngFailed: "PNG creation failed",
    trademark: "PowerPoint is a registered trademark of Microsoft Corporation.",
    affiliation:
      "This site is not affiliated with Microsoft and is not endorsed by Microsoft.",
    privacy:
      "Pasted code is processed only in your browser and is not sent to this site's server. Interface fonts are loaded from Google Fonts, so your IP address and similar request data may be sent to Google. The display language choice is stored only in this browser.",
  },
  ja: {
    pageTitle: "スライドコード — PowerPoint向けコード書式",
    description:
      "コードを貼り付けるとシンタックスハイライト、等幅フォント、インデントを適用し、書式を保ったまま PowerPoint にコピーできます。",
    brand: "スライドコード",
    uiLanguage: "表示言語",
    licenses: "ライセンス",
    lede: "コードを貼り付けると、同じ画面で色と等幅フォントがすぐに適用されます。エディターからコピーするか、<strong>PowerPoint用にコピー</strong>を押してスライドに貼り付けると書式が維持されます。",
    toolbarAria: "書式オプション",
    codeLanguage: "言語",
    theme: "テーマ",
    font: "フォント",
    size: "サイズ",
    tab: "タブ",
    tab2: "2スペース",
    tab4: "4スペース",
    lineNumbers: "行番号",
    trimLines: "コピー時に行末の空白を削除",
    code: "コード",
    detectHint: "言語を自動検出します。",
    loadSample: "サンプルを入れる",
    placeholder: "ここにコードを貼り付けてください。",
    copyPpt: "PowerPoint用にコピー",
    copyImage: "画像としてコピー",
    downloadImage: "PNGを保存",
    guideTitle: "貼り付け方法",
    guide1:
      "コードをドラッグしてコピーするか、<strong>PowerPoint用にコピー</strong>を押します。一部だけ選んでも、その部分の書式が維持されます。",
    guide2:
      "PowerPointでテキストボックスを作り、貼り付けます。Macは <kbd>⌘</kbd>+<kbd>V</kbd>、Windowsは <kbd>Ctrl</kbd>+<kbd>V</kbd> です。",
    guide3: "貼り付けオプションが表示されたら、<strong>「元の書式を保持」</strong>を選びます。",
    guide4: "暗いテーマを使った場合は、テキストボックスの塗りつぶしをコード画面と同じ背景色に合わせます。",
    guideNote:
      "一部の PowerPoint では、HTML の貼り付けで背景色が抜けることがあります。そのときは <strong>画像としてコピー</strong>を使うと、スライドにそのまま載ります。",
    licenseTitle: "オープンソースライセンス",
    close: "閉じる",
    licenseLede:
      "このサイトは以下のオープンソースを使用しています。各プロジェクトの著作権表示とライセンス全文をあわせて表示します。",
    hljsDesc:
      "シンタックスハイライトと言語の自動検出に使用します。MATLAB の文法ファイルも highlight.js の配布物に含まれ、同じライセンスです。",
    licenseName: "ライセンス",
    plexDesc: "画面のフォントとして使用します。Google Fonts 経由で読み込みます。",
    auto: "自動検出",
    plaintext: "プレーンテキスト",
    detected: "検出した言語: {label}",
    languageIs: "言語: {label}",
    copiedSelection: "選択したコードを書式付きでコピーしました。PowerPoint に貼り付けてください。",
    cutSelection: "選択したコードを書式付きで切り取りました。",
    copiedPpt: "コピーしました。PowerPoint のテキストボックスに貼り付け、「元の書式を保持」を選んでください。",
    copyFailed: "コピーに失敗しました。ブラウザの権限を確認してください。({error})",
    copiedImage: "コード画像をコピーしました。PowerPoint にそのまま貼り付けできます。",
    imageFailed: "画像のコピーに失敗しました。PNG保存を使ってください。({error})",
    savedPng: "PNGファイルを保存しました。",
    pngFailed: "PNGの生成に失敗しました",
    trademark: "PowerPoint は Microsoft Corporation の登録商標です。",
    affiliation:
      "このサイトは Microsoft と提携しておらず、Microsoft の保証も受けていません。",
    privacy:
      "貼り付けたコードはブラウザ内だけで処理され、このサイトのサーバーには送信されません。画面のフォントは Google Fonts から読み込むため、アクセス時に IP アドレスなどが Google に送信されることがあります。表示言語の選択はこの端末のブラウザにのみ保存されます。",
  },
};

function normalizeUiLanguage(value) {
  const lang = String(value || "").toLowerCase();
  if (lang === "ko" || lang.startsWith("ko-")) return "ko";
  if (lang === "ja" || lang.startsWith("ja-")) return "ja";
  return "";
}

function detectOsLanguage() {
  const primary = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  return normalizeUiLanguage(primary) || "en";
}

function readSavedUiLanguage() {
  try {
    const saved = localStorage.getItem(UI_LANGUAGE_KEY);
    return UI_LANGUAGES.includes(saved) ? saved : "";
  } catch {
    return "";
  }
}

function saveUiLanguage(lang) {
  try {
    localStorage.setItem(UI_LANGUAGE_KEY, lang);
  } catch {
    // Ignore storage failures in private mode.
  }
}

function initialUiLanguage() {
  return readSavedUiLanguage() || detectOsLanguage();
}
