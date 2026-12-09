"use strict";

const data = window.VPL_DATA;
const sections = [
  ["home", "トップページ", "研究"],
  ["standard", "VS Code標準機能", "研究", "編集、設定、キーボード操作を調べます。"],
  ["agents", "Agents window", "研究", "起動経路、承認、停止、再開、差分レビューの記録です。"],
  ["git", "AI並列開発・Git", "研究", "同一フォルダー、別worktree、統合時の競合を比較します。"],
  ["cli", "CLI・PowerShell", "研究", "同じ検証を端末、Tasks、AIで実行する研究です。"],
  ["debug", "デバッグ・テスト", "研究", "意図的に誤りを含む合成サンプルで、値と実行経路を追います。"],
  ["extensions", "拡張・Skills・Plugins", "研究", "指示の適用範囲、配布、権限を製品ごとに調べます。"],
  ["comparison", "AI開発環境比較", "研究"],
  ["exhibits", "模擬展示", "記録"],
  ["results", "実験成果台帳", "記録"],
  ["education", "教材候補台帳", "記録"],
  ["roadmap", "進捗・ロードマップ", "記録"],
  ["projects", "関連プロジェクト", "記録"],
];

const labels = { measured: "実測済み", official: "公式資料確認済み", pending: "未検証", planned: "構想段階" };
const keys = new Set(sections.map(([key]) => key));
const nav = document.querySelector("#nav");
const navDetails = document.querySelector("#navigation");
const title = document.querySelector("#view-title");
const description = document.querySelector("#view-description");
const results = document.querySelector("#view");
const count = document.querySelector("#result-count");
const search = document.querySelector("#search");
const status = document.querySelector("#status");
const theme = document.querySelector("#theme");
const compact = matchMedia("(max-width: 620px)");
let current = "home";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(text, href) {
  const node = element("a", text);
  node.href = href;
  return node;
}

function pairs(rows) {
  const list = element("dl");
  for (const [label, value] of rows) {
    if (!value) continue;
    const cell = element("dd");
    cell.append(value);
    list.append(element("dt", label), cell);
  }
  return list;
}

function sourceLinks(entries) {
  const list = element("ul");
  for (const [label, href] of entries) {
    const item = element("li");
    item.append(link(label, href));
    list.append(item);
  }
  return list;
}

function commandLine(command) {
  const box = element("div", undefined, "code-line");
  const code = element("code", command);
  const button = element("button", "コピー");
  button.type = "button";
  const feedback = element("span");
  feedback.setAttribute("role", "status");
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(command);
      feedback.textContent = "コピーしました";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      feedback.textContent = "コマンドを選択しました。Ctrl+C またはブラウザーのコピーを使えます。";
    }
  });
  box.append(code, button, feedback);
  return box;
}

function articleCard(article) {
  const card = element("article", undefined, "card");
  const meta = element("div", undefined, "card-top");
  meta.append(element("span", article.id, "card-id"), element("span", labels[article.status], "badge " + article.status));
  const detail = element("details");
  detail.append(element("summary", "手順・結果・参照"), pairs([
    ["目的", article.purpose], ["対象機能", article.target], ["対象バージョン", article.version],
    ["実行環境", article.environment], ["操作手順", article.procedure], ["結果", article.result],
    ["失敗・未実施", article.failure], ["注意事項", article.caution], ["再現方法", article.reproduce],
    ["教材供給先", article.education], ["更新日", article.updated],
  ]));
  if (article.command) detail.append(commandLine(article.command));
  detail.append(sourceLinks(article.links));
  card.append(meta, element("h3", article.title), element("p", article.result), detail);
  return card;
}

function table(headers, rows, label) {
  const wrap = element("div", undefined, "table-scroll");
  wrap.tabIndex = 0;
  wrap.setAttribute("role", "region");
  wrap.setAttribute("aria-label", label);
  const node = element("table");
  const head = element("thead");
  const heading = element("tr");
  for (const header of headers) {
    const cell = element("th", header);
    cell.scope = "col";
    heading.append(cell);
  }
  head.append(heading);
  const body = element("tbody");
  for (const values of rows) {
    const row = element("tr");
    values.forEach((value, index) => {
      const cell = element(index ? "td" : "th");
      if (!index) cell.scope = "row";
      cell.append(value);
      row.append(cell);
    });
    body.append(row);
  }
  node.append(head, body);
  wrap.append(node);
  return wrap;
}

function exhibitCard(exhibit) {
  const card = element("article", undefined, "card simulation");
  const meta = element("span", "模擬展示", "card-id");
  const output = element("div", exhibit.initial, "output");
  output.setAttribute("role", "status");
  const actions = element("div", undefined, "controls");
  for (const [label, result] of exhibit.options) {
    const button = element("button", label);
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => {
      for (const action of actions.children) action.setAttribute("aria-pressed", String(action === button));
      output.textContent = result;
    });
    actions.append(button);
  }
  card.append(meta, element("h3", exhibit.title), element("p", exhibit.prompt), actions, output);
  return card;
}

function agentExhibit() {
  const card = element("article", undefined, "card simulation");
  const transitions = {
    idle: { "開始": ["review", "承認待ち。コマンド実行前に内容を確認します。"] },
    review: {
      "承認": ["running", "実行中。模擬コマンドが開始されました。"],
      "拒否": ["stopped", "停止。承認対象は実行されず、再開を選べます。"],
    },
    running: {
      "停止": ["stopped", "停止。作業領域の差分を確認してください。"],
      "完了": ["completed", "完了。模擬差分を確認できる状態です。"],
    },
    stopped: { "再開": ["review", "承認待ち。再開後の操作をあらためて確認します。"] },
    completed: {},
  };
  const initial = "未開始。開始を選ぶと承認待ちに進みます。";
  const output = element("div", initial, "output");
  output.setAttribute("role", "status");
  const actions = element("div", undefined, "controls");
  const buttons = ["開始", "承認", "拒否", "停止", "再開", "完了", "リセット"].map((label) => {
    const button = element("button", label);
    button.type = "button";
    actions.append(button);
    return [label, button];
  });
  let state = "idle";
  function update(message) {
    output.textContent = message;
    for (const [label, button] of buttons) button.disabled = label !== "リセット" && !transitions[state][label];
  }
  for (const [label, button] of buttons) {
    button.addEventListener("click", () => {
      const [next, message] = label === "リセット" ? ["idle", initial] : transitions[state][label];
      state = next;
      update(message);
      buttons.find(([, candidate]) => !candidate.disabled)?.[1].focus();
    });
  }
  update(initial);
  card.append(element("span", "模擬展示", "card-id"), element("h3", "Agentsセッションの状態遷移"),
    element("p", "操作を選ぶと、承認待ち、実行中、停止、完了の間を移ります。"), actions, output);
  return card;
}

function normalize(text) {
  return text.normalize("NFKC").toLocaleLowerCase("ja");
}

function showArticles() {
  const query = normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const matches = data.articles.filter((article) => {
    const visibleSection = current === "home" || current === "results" || article.sections.includes(current);
    const haystack = normalize(Object.values(article).flat(2).join(" "));
    return visibleSection && (!status.value || article.status === status.value) && query.every((term) => haystack.includes(term));
  });
  count.textContent = matches.length + " 件";
  if (!matches.length) {
    results.replaceChildren(element("p", "該当する研究記事がありません。検索語や検証状態を変更してください。", "card"));
    return;
  }
  const cards = element("div", undefined, "cards");
  cards.append(...matches.map(articleCard));
  results.replaceChildren(cards);
}

function show(route, moveFocus = false) {
  current = keys.has(route) ? route : "home";
  const [, name, , intro] = sections.find(([key]) => key === current);
  const articleView = !["comparison", "exhibits", "education", "roadmap", "projects"].includes(current);
  document.querySelector("#hero").hidden = current !== "home";
  document.querySelector("#lookup").hidden = !articleView;
  title.textContent = current === "home" ? "研究記事" : name;
  description.textContent = intro || "";
  description.hidden = !intro;
  count.textContent = "";
  document.title = current === "home" ? "VS Code Power Lab｜研究ポータル" : name + "｜VS Code Power Lab";
  for (const item of nav.querySelectorAll("a")) {
    if (item.getAttribute("href") === "#" + current) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  }

  if (articleView) showArticles();
  if (current === "comparison") {
    description.hidden = false;
    description.textContent = "公式仕様と観測範囲の比較です。モデル・料金・制限は認証経路や契約によって変わります。";
    const rows = data.comparison.map(({ name, route, auth, review, cost, observation, source }) =>
      [link(name, source), route, auth, review, cost, observation]);
    results.replaceChildren(table(["経路", "起動・実行先", "認証・モデル", "承認・差分・継続", "料金・制限", "第2次の観測"], rows, "AI開発環境比較"),
      element("h3", "実行環境の比較"), table(["環境", "ファイル・実行", "GUI・認証・端末", "継続・取得・保全", "観測"], data.environments, "実行環境の比較"));
  }
  if (current === "exhibits") {
    const cards = element("div", undefined, "cards");
    cards.append(...data.exhibits.map(exhibitCard), agentExhibit());
    results.replaceChildren(cards);
  }
  if (current === "education") {
    const cards = element("div", undefined, "cards");
    for (const row of data.education) {
      const card = element("article", undefined, "card");
      const detail = element("details");
      detail.append(element("summary", "学習目標・練習課題"), pairs([
        ["対象者", row.audience], ["前提", row.prerequisites], ["学習目標", row.objective],
        ["操作例", row.example], ["練習課題", row.exercise], ["理解チェック", row.check],
        ["検証状態", row.status], ["研究ID", row.research_id], ["教材制作先", row.destination],
      ]));
      card.append(element("span", row.id, "card-id"), element("h3", row.title), element("p", row.destination, "muted"), detail);
      cards.append(card);
    }
    count.textContent = data.education.length + " 件";
    results.replaceChildren(cards);
  }
  if (current === "roadmap") {
    const list = element("ol", undefined, "roadmap");
    for (const [name, statusLabel, text] of data.roadmap) {
      const row = element("li");
      row.append(element("strong", name), element("p", statusLabel, "muted"), element("p", text));
      list.append(row);
    }
    results.replaceChildren(list);
  }
  if (current === "projects") {
    const cards = element("div", undefined, "cards");
    for (const [name, scope, href] of data.projects) {
      const card = element("article", undefined, "card");
      const heading = element("h3");
      heading.append(href ? link(name, href) : name);
      card.append(heading, element("p", scope));
      cards.append(card);
    }
    results.replaceChildren(cards);
  }
  if (moveFocus) {
    if (compact.matches) navDetails.open = false;
    title.focus();
  }
}

function readTheme() {
  try {
    return localStorage.getItem("vpl-theme");
  } catch {
    return null;
  }
}
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(dark));
  theme.textContent = dark ? "ライト表示" : "ダーク表示";
}
theme.addEventListener("click", () => {
  const dark = theme.getAttribute("aria-pressed") === "false";
  setTheme(dark);
  try {
    localStorage.setItem("vpl-theme", dark ? "dark" : "light");
  } catch {
    // Local-file storage may be unavailable. The current page still switches themes.
  }
});

const lastTheme = readTheme();
setTheme(lastTheme ? lastTheme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
for (const [value, label] of Object.entries(labels)) status.add(new Option(label, value));
for (const group of ["研究", "記録"]) {
  const wrapper = element("div", undefined, "nav-group");
  wrapper.setAttribute("aria-label", group);
  for (const [key, label, sectionGroup] of sections) {
    if (group === sectionGroup) wrapper.append(link(label, "#" + key));
  }
  nav.append(wrapper);
}
navDetails.open = !compact.matches;
compact.addEventListener("change", () => { navDetails.open = !compact.matches; });
search.addEventListener("input", showArticles);
status.addEventListener("change", showArticles);
window.addEventListener("hashchange", () => {
  const route = location.hash.slice(1);
  if (route === "main") return;
  search.value = "";
  status.value = "";
  show(route, true);
});
show(location.hash.slice(1));
