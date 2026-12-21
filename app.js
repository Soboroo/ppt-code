const LANGUAGES = [
  ["auto", "auto"],
  ["plaintext", "plaintext"],
  ["python", "Python"],
  ["javascript", "JavaScript"],
  ["typescript", "TypeScript"],
  ["java", "Java"],
  ["c", "C"],
  ["cpp", "C++"],
  ["csharp", "C#"],
  ["go", "Go"],
  ["rust", "Rust"],
  ["kotlin", "Kotlin"],
  ["swift", "Swift"],
  ["php", "PHP"],
  ["ruby", "Ruby"],
  ["sql", "SQL"],
  ["bash", "Bash"],
  ["json", "JSON"],
  ["xml", "HTML / XML"],
  ["css", "CSS"],
  ["yaml", "YAML"],
  ["markdown", "Markdown"],
  ["r", "R"],
  ["matlab", "MATLAB"],
];

const FONTS = [
  ["Consolas", "Consolas"],
  ["Menlo", "Menlo"],
  ["Courier New", "Courier New"],
  ["SF Mono", "SF Mono"],
  ["D2Coding", "D2Coding"],
];

const THEMES = {
  vscode: {
    label: "VS Code Dark",
    background: "#1e1e1e",
    foreground: "#d4d4d4",
    lineNumber: "#858585",
    tokens: {
      keyword: "#569cd6",
      built_in: "#4ec9b0",
      type: "#4ec9b0",
      literal: "#569cd6",
      number: "#b5cea8",
      string: "#ce9178",
      comment: "#6a9955",
      function: "#dcdcaa",
      title: "#dcdcaa",
      params: "#9cdcfe",
      variable: "#9cdcfe",
      attr: "#9cdcfe",
      attribute: "#9cdcfe",
      tag: "#569cd6",
      name: "#569cd6",
      meta: "#c586c0",
      symbol: "#b5cea8",
      addition: "#b5cea8",
      deletion: "#ce9178",
    },
  },
  github: {
    label: "GitHub Light",
    background: "#ffffff",
    foreground: "#24292f",
    lineNumber: "#8c959f",
    tokens: {
      keyword: "#cf222e",
      built_in: "#8250df",
      type: "#953800",
      literal: "#0550ae",
      number: "#0550ae",
      string: "#0a3069",
      comment: "#6e7781",
      function: "#8250df",
      title: "#8250df",
      params: "#24292f",
      variable: "#953800",
      attr: "#0550ae",
      attribute: "#0550ae",
      tag: "#116329",
      name: "#116329",
      meta: "#cf222e",
      symbol: "#0550ae",
      addition: "#116329",
      deletion: "#82071e",
    },
  },
  monokai: {
    label: "Monokai",
    background: "#272822",
    foreground: "#f8f8f2",
    lineNumber: "#75715e",
    tokens: {
      keyword: "#f92672",
      built_in: "#66d9ef",
      type: "#66d9ef",
      literal: "#ae81ff",
      number: "#ae81ff",
      string: "#e6db74",
      comment: "#75715e",
      function: "#a6e22e",
      title: "#a6e22e",
      params: "#fd971f",
      variable: "#f8f8f2",
      attr: "#a6e22e",
      attribute: "#a6e22e",
      tag: "#f92672",
      name: "#f92672",
      meta: "#f92672",
      symbol: "#ae81ff",
      addition: "#a6e22e",
      deletion: "#f92672",
    },
  },
  solarized: {
    label: "Solarized Light",
    background: "#fdf6e3",
    foreground: "#657b83",
    lineNumber: "#93a1a1",
    tokens: {
      keyword: "#859900",
      built_in: "#cb4b16",
      type: "#b58900",
      literal: "#2aa198",
      number: "#2aa198",
      string: "#2aa198",
      comment: "#93a1a1",
      function: "#268bd2",
      title: "#268bd2",
      params: "#657b83",
      variable: "#b58900",
      attr: "#268bd2",
      attribute: "#268bd2",
      tag: "#268bd2",
      name: "#268bd2",
      meta: "#cb4b16",
      symbol: "#2aa198",
      addition: "#859900",
      deletion: "#dc322f",
    },
  },
};

const SAMPLE = `def fibonacci(n: int) -> list[int]:
    """Return the first n Fibonacci numbers."""
    if n <= 0:
        return []
    seq = [0, 1]
    while len(seq) < n:
        seq.append(seq[-1] + seq[-2])
    return seq[:n]


print(fibonacci(8))
`;

const els = {
  source: document.getElementById("source"),
  language: document.getElementById("language"),
  theme: document.getElementById("theme"),
  font: document.getElementById("font"),
  fontSize: document.getElementById("fontSize"),
  tabSize: document.getElementById("tabSize"),
  lineNumbers: document.getElementById("lineNumbers"),
  trimLines: document.getElementById("trimLines"),
  editor: document.getElementById("editor"),
  gutter: document.getElementById("gutter"),
  highlight: document.getElementById("highlight"),
  hscroll: document.getElementById("hscroll"),
  hscrollSpacer: document.getElementById("hscrollSpacer"),
  detectLabel: document.getElementById("detectLabel"),
  status: document.getElementById("status"),
  copyPpt: document.getElementById("copyPpt"),
  copyImage: document.getElementById("copyImage"),
  downloadImage: document.getElementById("downloadImage"),
  loadSample: document.getElementById("loadSample"),
  openLicenses: document.getElementById("openLicenses"),
  closeLicenses: document.getElementById("closeLicenses"),
  licenseDialog: document.getElementById("licenseDialog"),
  uiLanguage: document.getElementById("uiLanguage"),
};

let currentUiLanguage = initialUiLanguage();
let lastStatus = null;

function t(key, vars) {
  const table = I18N[currentUiLanguage] || I18N.en;
  let text = table[key] || I18N.en[key] || key;
  if (vars) {
    Object.entries(vars).forEach(([name, value]) => {
      text = text.replaceAll(`{${name}}`, value);
    });
  }
  return text;
}

function languageLabel(value) {
  if (value === "auto" || value === "plaintext") return t(value);
  const found = LANGUAGES.find(([id]) => id === value);
  return found ? found[1] : value;
}

function fillSelect(select, entries) {
  const previous = select.value;
  select.innerHTML = entries
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join("");
  if ([...select.options].some((option) => option.value === previous)) {
    select.value = previous;
  }
}

function fillLanguageSelect() {
  fillSelect(
    els.language,
    LANGUAGES.map(([value, label]) => [value, languageLabel(value) || label])
  );
}

function applyUiLanguage(lang, persist) {
  currentUiLanguage = UI_LANGUAGES.includes(lang) ? lang : "en";
  if (persist) saveUiLanguage(currentUiLanguage);
  document.documentElement.lang = currentUiLanguage;
  document.title = t("pageTitle");
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", t("description"));
  els.uiLanguage.value = currentUiLanguage;
  els.uiLanguage.setAttribute("aria-label", t("uiLanguage"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-html]").forEach((node) => {
    node.innerHTML = t(node.getAttribute("data-i18n-html"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.setAttribute("placeholder", t(node.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    node.setAttribute("aria-label", t(node.getAttribute("data-i18n-aria")));
  });

  fillLanguageSelect();
  if (lastStatus) setStatus(lastStatus.key, lastStatus.kind, lastStatus.vars);
}

els.uiLanguage.value = currentUiLanguage;
applyUiLanguage(currentUiLanguage, false);
fillSelect(
  els.theme,
  Object.entries(THEMES).map(([value, theme]) => [value, theme.label])
);
fillSelect(els.font, FONTS);
els.language.value = "auto";
els.theme.value = "vscode";
els.font.value = "Consolas";
els.source.value = SAMPLE;

function currentTheme() {
  return THEMES[els.theme.value];
}

function fontStack() {
  return `'${els.font.value}', Consolas, Menlo, 'Courier New', monospace`;
}

function setStatus(key, kind, vars) {
  lastStatus = key ? { key, kind, vars } : null;
  els.status.textContent = key ? t(key, vars) : "";
  els.status.className = `status${kind ? ` ${kind}` : ""}`;
}

function normalizeCode(raw) {
  const tabSize = Number(els.tabSize.value);
  const spaces = " ".repeat(tabSize);
  return raw
    .replace(/\r\n/g, "\n")
    .replace(/\t/g, spaces)
    .split("\n")
    .map((line) => (els.trimLines.checked ? line.replace(/[ \t]+$/g, "") : line))
    .join("\n");
}

function tokenColor(className, theme) {
  if (!className) return theme.foreground;
  const parts = className.split(/\s+/);
  for (const part of parts) {
    const key = part.replace(/^hljs-/, "");
    if (theme.tokens[key]) return theme.tokens[key];
    if (key.includes("keyword")) return theme.tokens.keyword;
    if (key.includes("string")) return theme.tokens.string;
    if (key.includes("comment")) return theme.tokens.comment;
    if (key.includes("number")) return theme.tokens.number;
    if (key.includes("title") || key.includes("function")) return theme.tokens.function;
    if (key.includes("built_in") || key.includes("type")) return theme.tokens.type;
    if (key.includes("variable") || key.includes("attr")) return theme.tokens.variable;
    if (key.includes("tag") || key.includes("name")) return theme.tokens.tag;
    if (key.includes("meta")) return theme.tokens.meta;
  }
  return theme.foreground;
}

function highlightCode(code) {
  const language = els.language.value;
  if (language === "auto") {
    const subset = LANGUAGES.map(([value]) => value).filter(
      (value) => value !== "auto" && value !== "plaintext" && hljs.getLanguage(value)
    );
    const result = hljs.highlightAuto(code, subset);
    return {
      html: result.value,
      language: result.language || "plaintext",
      relevance: result.relevance || 0,
    };
  }
  if (language === "plaintext" || !hljs.getLanguage(language)) {
    return { html: escapeHtml(code), language: "plaintext", relevance: 0 };
  }
  const result = hljs.highlight(code, { language, ignoreIllegals: true });
  return { html: result.value, language, relevance: result.relevance || 0 };
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function flattenTokens(html, theme) {
  const root = document.createElement("div");
  root.innerHTML = html;
  const lines = [[]];

  function pushText(text, color) {
    const pieces = text.split("\n");
    pieces.forEach((piece, index) => {
      if (piece) lines[lines.length - 1].push({ text: piece, color });
      if (index < pieces.length - 1) lines.push([]);
    });
  }

  function walk(node, color) {
    if (node.nodeType === Node.TEXT_NODE) {
      pushText(node.nodeValue, color);
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const next = tokenColor(node.className, theme);
    node.childNodes.forEach((child) => walk(child, next));
  }

  walk(root, theme.foreground);
  return lines;
}

function toNbsp(text) {
  return escapeHtml(text).replace(/ /g, "&nbsp;");
}

function buildModel(raw = els.source.value, normalize = true) {
  const theme = currentTheme();
  const code = normalize ? normalizeCode(raw) : raw.replace(/\r\n/g, "\n");
  const highlighted = highlightCode(code);
  const lines = flattenTokens(highlighted.html, theme);
  return {
    theme,
    code,
    lines,
    language: highlighted.language,
    font: fontStack(),
    fontSize: Number(els.fontSize.value) || 16,
    showLineNumbers: els.lineNumbers.checked,
  };
}

function lineHtml(tokens) {
  return (
    tokens
      .map((token) => `<span style="color:${token.color}">${escapeHtml(token.text)}</span>`)
      .join("") || "&nbsp;"
  );
}

function applyEditorChrome(model) {
  const { theme, font, fontSize, showLineNumbers } = model;
  const tabSize = String(Number(els.tabSize.value) || 4);
  const shared = {
    fontFamily: font,
    fontSize: `${fontSize}px`,
    lineHeight: "1.55",
    tabSize,
  };

  els.editor.style.background = theme.background;
  els.editor.style.color = theme.foreground;
  els.hscroll.style.background = theme.background;
  els.gutter.style.display = showLineNumbers ? "block" : "none";
  els.gutter.style.color = theme.lineNumber;
  els.source.style.caretColor = theme.foreground;
  els.source.style.paddingLeft = "16px";
  let placeholderStyle = document.getElementById("placeholderStyle");
  if (!placeholderStyle) {
    placeholderStyle = document.createElement("style");
    placeholderStyle.id = "placeholderStyle";
    document.head.appendChild(placeholderStyle);
  }
  placeholderStyle.textContent = `.editor textarea::placeholder { color: ${theme.lineNumber}; }`;

  [els.gutter, els.highlight, els.source].forEach((node) => {
    Object.assign(node.style, shared);
  });
}

function renderEditor(model) {
  const { lines, showLineNumbers } = model;
  applyEditorChrome(model);
  els.highlight.innerHTML = lines
    .map((tokens) => `<div class="code-line">${lineHtml(tokens)}</div>`)
    .join("");
  els.gutter.innerHTML = showLineNumbers
    ? lines.map((_, index) => `<div>${index + 1}</div>`).join("")
    : "";

  const label = languageLabel(model.language);
  els.detectLabel.textContent =
    els.language.value === "auto" ? t("detected", { label }) : t("languageIs", { label });
  resizeEditor();
  syncScroll();
}

function resizeEditor() {
  els.highlight.style.height = "auto";
  const contentHeight = Math.max(440, Math.ceil(els.highlight.scrollHeight));
  els.editor.style.height = `${contentHeight}px`;
  els.highlight.style.height = "100%";
  els.source.style.height = "100%";
  updateHScroll();
  if (els.hscroll.classList.contains("visible")) {
    els.editor.style.height = `${contentHeight + els.hscroll.offsetHeight}px`;
  }

  if (!els.lineNumbers.checked) return;
  const codeLines = els.highlight.querySelectorAll(".code-line");
  const gutterLines = els.gutter.children;
  codeLines.forEach((line, index) => {
    if (!gutterLines[index]) return;
    gutterLines[index].style.height = `${line.getBoundingClientRect().height}px`;
    gutterLines[index].style.minHeight = "0";
  });
}

function updateHScroll() {
  const overflow = els.source.scrollWidth - els.source.clientWidth;
  const needsScroll = overflow > 1;
  els.hscroll.classList.toggle("visible", needsScroll);
  if (!needsScroll) {
    els.hscrollSpacer.style.width = "0px";
    return;
  }
  els.hscrollSpacer.style.width = `${els.hscroll.clientWidth + overflow}px`;
  els.hscroll.scrollLeft = els.source.scrollLeft;
}

function syncScroll() {
  els.highlight.scrollTop = els.source.scrollTop;
  els.highlight.scrollLeft = els.source.scrollLeft;
  els.gutter.scrollTop = els.source.scrollTop;
  els.hscroll.scrollLeft = els.source.scrollLeft;
}

function syncFromHScroll() {
  els.source.scrollLeft = els.hscroll.scrollLeft;
  els.highlight.scrollLeft = els.hscroll.scrollLeft;
}

function lineNumberAt(model, index) {
  return (model.lineStart || 1) + index;
}

function pptHtml(model) {
  const { theme, lines, font, fontSize, showLineNumbers } = model;
  const pt = Math.max(10, fontSize);
  const rows = lines
    .map((tokens, index) => {
      const spans = tokens
        .map(
          (token) =>
            `<span style="font-family:${font};font-size:${pt}pt;color:${token.color};">${toNbsp(token.text)}</span>`
        )
        .join("");
      const number = showLineNumbers
        ? `<td style="font-family:${font};font-size:${pt}pt;color:${theme.lineNumber};padding:0 10pt 0 8pt;text-align:right;white-space:nowrap;background:${theme.background};">${lineNumberAt(model, index)}</td>`
        : "";
      return `<tr>${number}<td style="font-family:${font};font-size:${pt}pt;color:${theme.foreground};padding:0 10pt 0 ${showLineNumbers ? "0" : "10pt"};white-space:pre;background:${theme.background};mso-line-height-rule:exactly;line-height:${Math.round(pt * 1.35)}pt;">${spans || "&nbsp;"}</td></tr>`;
    })
    .join("");

  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">
<head><meta charset="utf-8"></head>
<body>
<!--StartFragment-->
<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;background:${theme.background};">
${rows}
</table>
<!--EndFragment-->
</body></html>`;
}

function rtfEscape(text) {
  let out = "";
  for (const char of text) {
    const code = char.codePointAt(0);
    if (char === "\\" || char === "{" || char === "}") out += `\\${char}`;
    else if (code === 10) out += "\\line ";
    else if (code < 128) out += char;
    else {
      const signed = code > 32767 ? code - 65536 : code;
      out += `\\u${signed}?`;
    }
  }
  return out;
}

function hexToRgb(hex) {
  const value = hex.replace("#", "");
  return {
    r: parseInt(value.slice(0, 2), 16),
    g: parseInt(value.slice(2, 4), 16),
    b: parseInt(value.slice(4, 6), 16),
  };
}

function pptRtf(model) {
  const { theme, lines, fontSize, showLineNumbers } = model;
  const colors = [theme.background, theme.foreground, theme.lineNumber];
  const colorIndex = new Map(colors.map((color, index) => [color, index + 1]));

  function idx(color) {
    if (!colorIndex.has(color)) {
      colors.push(color);
      colorIndex.set(color, colors.length);
    }
    return colorIndex.get(color);
  }

  lines.forEach((tokens) => tokens.forEach((token) => idx(token.color)));

  const colorTable = colors
    .map((color) => {
      const { r, g, b } = hexToRgb(color);
      return `\\red${r}\\green${g}\\blue${b};`;
    })
    .join("");

  const fontName = els.font.value;
  const body = lines
    .map((tokens, lineIndex) => {
      const number = showLineNumbers
        ? `\\cf${idx(theme.lineNumber)} ${String(lineNumberAt(model, lineIndex)).padStart(String(lineNumberAt(model, lines.length - 1)).length, " ")}  `
        : "";
      const content = tokens
        .map((token) => `\\cf${idx(token.color)} ${rtfEscape(token.text)}`)
        .join("");
      return `\\pard\\cbpat${idx(theme.background)}\\f0\\fs${fontSize * 2} ${number}${content}\\par`;
    })
    .join("\n");

  return `{\\rtf1\\ansi\\deff0
{\\fonttbl{\\f0\\fmodern\\fcharset0 ${fontName};}}
{\\colortbl;${colorTable}}
${body}
}`;
}

function copyWithCopyEvent(plain, html, rtf) {
  const onCopy = (event) => {
    event.preventDefault();
    event.clipboardData.setData("text/plain", plain);
    event.clipboardData.setData("text/html", html);
    try {
      event.clipboardData.setData("text/rtf", rtf);
    } catch {
      // Some browsers block the RTF MIME type.
    }
  };

  document.addEventListener("copy", onCopy);
  const area = document.createElement("textarea");
  area.value = plain;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  document.removeEventListener("copy", onCopy);
  return ok;
}

async function copyWithClipboardApi(plain, html, rtf) {
  const items = {
    "text/plain": new Blob([plain], { type: "text/plain" }),
    "text/html": new Blob([html], { type: "text/html" }),
  };
  try {
    items["text/rtf"] = new Blob([rtf], { type: "text/rtf" });
    await navigator.clipboard.write([new ClipboardItem(items)]);
  } catch {
    delete items["text/rtf"];
    await navigator.clipboard.write([new ClipboardItem(items)]);
  }
}

function drawImage(model) {
  const { theme, lines, font, fontSize, showLineNumbers } = model;
  const scale = 2;
  const padX = 18;
  const padY = 16;
  const lineHeight = Math.round(fontSize * 1.55);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = `${fontSize}px ${font}`;
  const charWidth = ctx.measureText("M").width;
  const digits = String(lineNumberAt(model, lines.length - 1)).length;
  const gutter = showLineNumbers ? charWidth * (digits + 2) : 0;
  const longest = lines.reduce((max, tokens) => {
    const width = tokens.reduce((sum, token) => sum + ctx.measureText(token.text).width, 0);
    return Math.max(max, width);
  }, charWidth * 12);

  canvas.width = Math.ceil((padX * 2 + gutter + longest + 8) * scale);
  canvas.height = Math.ceil((padY * 2 + lineHeight * lines.length) * scale);
  ctx.scale(scale, scale);
  ctx.fillStyle = theme.background;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${fontSize}px ${font}`;
  ctx.textBaseline = "top";

  lines.forEach((tokens, index) => {
    const y = padY + index * lineHeight;
    if (showLineNumbers) {
      ctx.fillStyle = theme.lineNumber;
      ctx.textAlign = "right";
      ctx.fillText(String(lineNumberAt(model, index)), padX + gutter - charWidth, y);
      ctx.textAlign = "left";
    }
    let x = padX + gutter;
    tokens.forEach((token) => {
      ctx.fillStyle = token.color;
      ctx.fillText(token.text, x, y);
      x += ctx.measureText(token.text).width;
    });
  });

  return canvas;
}

function canvasBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error(t("pngFailed")))), "image/png");
  });
}

function refresh() {
  renderEditor(buildModel(els.source.value, false));
}

function insertTab(event) {
  if (event.key !== "Tab") return;
  event.preventDefault();
  const start = els.source.selectionStart;
  const end = els.source.selectionEnd;
  const spaces = " ".repeat(Number(els.tabSize.value) || 4);
  els.source.setRangeText(spaces, start, end, "end");
  refresh();
}

function lineOffset(text, index) {
  return index - text.lastIndexOf("\n", index - 1) - 1;
}

function clipTokens(tokens, from, to) {
  let pos = 0;
  const out = [];
  tokens.forEach((token) => {
    const next = pos + token.text.length;
    const start = Math.max(from, pos);
    const end = Math.min(to, next);
    if (start < end) {
      out.push({
        text: token.text.slice(start - pos, end - pos),
        color: token.color,
      });
    }
    pos = next;
  });
  return out;
}

function expandTabs(tokens, tabSize) {
  const spaces = " ".repeat(tabSize);
  return tokens.map((token) => ({
    text: token.text.replace(/\t/g, spaces),
    color: token.color,
  }));
}

function selectionModel() {
  const start = els.source.selectionStart;
  const end = els.source.selectionEnd;
  if (start === end) return null;

  const raw = els.source.value.replace(/\r\n/g, "\n");
  const full = buildModel(raw, false);
  const selected = raw.slice(start, end);
  const startLine = raw.slice(0, start).split("\n").length - 1;
  const tabSize = Number(els.tabSize.value) || 4;
  const selectedLines = selected.split("\n");

  const lines = selectedLines.map((lineText, index) => {
    const sourceLine = full.lines[startLine + index] || [];
    const from = index === 0 ? lineOffset(raw, start) : 0;
    const clipped = clipTokens(sourceLine, from, from + lineText.length);
    const joined = clipped.map((token) => token.text).join("");
    const tokens =
      joined === lineText
        ? clipped
        : [{ text: lineText, color: full.theme.foreground }];
    return expandTabs(tokens, tabSize);
  });

  return {
    ...full,
    code: lines.map((tokens) => tokens.map((token) => token.text).join("")).join("\n"),
    lines,
    lineStart: startLine + 1,
  };
}

function writeFormattedClipboard(event, model) {
  if (!event.clipboardData) return false;
  event.preventDefault();
  event.clipboardData.setData("text/plain", model.code);
  event.clipboardData.setData("text/html", pptHtml(model));
  try {
    event.clipboardData.setData("text/rtf", pptRtf(model));
  } catch {
    // Some browsers block the RTF MIME type.
  }
  return true;
}

function onEditorCopy(event) {
  const model = selectionModel();
  if (!model) return;
  if (!writeFormattedClipboard(event, model)) return;
  setStatus("copiedSelection", "ok");
}

function onEditorCut(event) {
  const model = selectionModel();
  if (!model) return;
  if (!writeFormattedClipboard(event, model)) return;
  const start = els.source.selectionStart;
  const end = els.source.selectionEnd;
  els.source.setRangeText("", start, end, "start");
  refresh();
  setStatus("cutSelection", "ok");
}

async function copyForPowerPoint() {
  const model = buildModel();
  const html = pptHtml(model);
  const rtf = pptRtf(model);
  try {
    if (!copyWithCopyEvent(model.code, html, rtf)) {
      await copyWithClipboardApi(model.code, html, rtf);
    }
    setStatus("copiedPpt", "ok");
  } catch (error) {
    setStatus("copyFailed", "err", { error: error.message });
  }
}

async function copyImage() {
  try {
    const blob = await canvasBlob(drawImage(buildModel()));
    await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
    setStatus("copiedImage", "ok");
  } catch (error) {
    setStatus("imageFailed", "err", { error: error.message });
  }
}

async function downloadImage() {
  const blob = await canvasBlob(drawImage(buildModel()));
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "slide-code.png";
  link.click();
  URL.revokeObjectURL(url);
  setStatus("savedPng", "ok");
}

[
  els.source,
  els.language,
  els.theme,
  els.font,
  els.fontSize,
  els.tabSize,
  els.lineNumbers,
  els.trimLines,
].forEach((el) => el.addEventListener("input", refresh));

els.source.addEventListener("scroll", syncScroll);
els.hscroll.addEventListener("scroll", syncFromHScroll);
els.source.addEventListener("keydown", insertTab);
els.source.addEventListener("compositionend", refresh);
els.source.addEventListener("copy", onEditorCopy);
els.source.addEventListener("cut", onEditorCut);

els.copyPpt.addEventListener("click", copyForPowerPoint);
els.copyImage.addEventListener("click", copyImage);
els.downloadImage.addEventListener("click", downloadImage);
els.loadSample.addEventListener("click", () => {
  els.source.value = SAMPLE;
  els.language.value = "python";
  refresh();
  els.source.focus();
});

els.openLicenses.addEventListener("click", () => {
  els.licenseDialog.showModal();
  els.licenseDialog.querySelector(".license-panel").scrollTop = 0;
});

els.closeLicenses.addEventListener("click", () => {
  els.licenseDialog.close();
});

els.licenseDialog.addEventListener("click", (event) => {
  if (event.target === els.licenseDialog) els.licenseDialog.close();
});

els.uiLanguage.addEventListener("change", () => {
  applyUiLanguage(els.uiLanguage.value, true);
  refresh();
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
    event.preventDefault();
    copyForPowerPoint();
  }
});

window.addEventListener("resize", resizeEditor);

refresh();
