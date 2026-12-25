/* 综合英语复习题库 · 单页应用（无依赖，可离线运行） */
(function () {
  "use strict";

  const BANK = window.QUESTION_BANK;
  const QUESTIONS = BANK.questions;
  const BY_ID = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
  const TYPE_ORDER = ["listening", "cloze", "replace", "pattern"];
  const LETTERS = ["A", "B", "C", "D"];
  const STORE_KEY = "integrated_english_review_v1";
  const app = document.getElementById("app");
  let timerHandle = null;

  const defaultSettings = { examCount: 36, examMinutes: 36, ttsRate: 1 };
  const baseState = () => ({
    settings: { ...defaultSettings },
    progress: {},
    history: [],
    activity: {},
    session: null,
    last: null,
    browseFilter: "all",
    browseUnit: "all",
    browseShow: false,
    browseQuery: ""
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return baseState();
      const saved = JSON.parse(raw);
      return { ...baseState(), ...saved, settings: { ...defaultSettings, ...(saved.settings || {}) } };
    } catch (e) {
      return baseState();
    }
  }

  let state = loadState();

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* 无痕模式或存储已满时继续运行 */ }
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;", "'": "&#39;" }[ch]));
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function shuffle(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function randomizePracticeIds(ids) {
    const byUnit = new Map();
    ids.forEach(id => {
      const unit = BY_ID[id]?.unit;
      if (!unit) return;
      if (!byUnit.has(unit)) byUnit.set(unit, []);
      byUnit.get(unit).push(id);
    });
    return shuffle([...byUnit.keys()]).flatMap(unit => shuffle(byUnit.get(unit)));
  }

  function clock(seconds) {
    const s = Math.max(0, Math.floor(seconds));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}` : `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  function durationText(seconds) {
    const s = Math.max(0, Math.round(seconds || 0));
    if (s < 60) return `${s} 秒`;
    const m = Math.floor(s / 60);
    const r = s % 60;
    return r ? `${m} 分 ${r} 秒` : `${m} 分钟`;
  }

  function dateKey(ts = Date.now()) {
    const d = new Date(ts);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function dateText(ts) {
    const d = new Date(ts);
    const now = new Date();
    const sameYear = d.getFullYear() === now.getFullYear();
    const day = `${d.getMonth() + 1}月${d.getDate()}日`;
    const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
    return `${sameYear ? day : d.getFullYear() + "年" + day} ${time}`;
  }

  const ICONS = {
    arrowLeft: '<path d="M19 12H5m7-7-7 7 7 7"/>',
    settings: '<path d="M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M6 14v6"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11v17H6.5A2.5 2.5 0 0 0 4 22V5.5Zm16 0A2.5 2.5 0 0 0 17.5 3H13v17h4.5A2.5 2.5 0 0 1 20 22V5.5Z"/>',
    headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2m-16 0a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2v-3Zm16 0h-3v7h1a2 2 0 0 0 2-2v-5Z"/>',
    pen: '<path d="m4 20 4.2-1 10.6-10.6-3.2-3.2L5 15.8 4 20Zm10.8-14L18 2.2 21.8 6 18.6 9.2"/>',
    repeat: '<path d="m17 2 4 4-4 4M3 11V8a2 2 0 0 1 2-2h16M7 22l-4-4 4-4m14-1v3a2 2 0 0 1-2 2H3"/>',
    quote: '<path d="M9 11H5a3 3 0 0 1 3-3v11M20 11h-4a3 3 0 0 1 3-3v11"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Zm-8 9 8 4 8-4M4 15l8 4 8-4M4 19l8 4 8-4"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    chart: '<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    refresh: '<path d="M20 6v5h-5M4 18v-5h5M6 9a7 7 0 0 1 11.5-2.6L20 9M4 15l2.5 2.6A7 7 0 0 0 18 15"/>',
    trash: '<path d="M4 7h16m-10 4v6m4-6v6M9 7V4h6v3m3 0-1 14H7L6 7"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
    upload: '<path d="M12 16V4m-5 5 5-5 5 5M4 21h16"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    play: '<path d="m8 5 11 7-11 7V5Z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4.5 4.5"/>',
    volume: '<path d="M5 10v4h4l5 4V6l-5 4H5Zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>',
    flag: '<path d="M5 22V3m0 1h12l-2 4 2 4H5"/>',
    spark: '<path d="m12 2 1.6 5.1L19 9l-5.4 1.9L12 16l-1.6-5.1L5 9l5.4-1.9L12 2Zm7 13 .8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z"/>',
    home: '<path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/>'
  };

  function icon(name, cls = "") {
    return `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;
  }

  function normalizeExact(value) {
    return String(value ?? "").normalize("NFKC").toLowerCase()
      .replace(/[’‘`]/g, "'").replace(/[“”]/g, '"')
      .replace(/[‐‑‒–—]/g, "-")
      .replace(/[.,!?;:()\[\]{}"“”]/g, " ")
      .replace(/\s+/g, " ").trim();
  }

  function normalizeLoose(value) {
    return normalizeExact(value).replace(/-/g, " ").replace(/\s+/g, " ").trim();
  }

  function arrayAnswer(value, count) {
    if (Array.isArray(value)) return Array.from({ length: count }, (_, i) => String(value[i] ?? ""));
    if (count === 1 && typeof value === "string") return [value];
    return Array.from({ length: count }, () => "");
  }

  function gradeBlank(q, bi, value) {
    const candidate = normalizeExact(value);
    if (!candidate) return false;
    if (q.checks && q.checks[bi]) {
      const loose = normalizeLoose(value);
      if (q.startsWith && bi === 0 && !q.startsWith.some(word => loose.startsWith(normalizeLoose(word)))) return false;
      return q.checks[bi].every(group => group.some(term => loose.includes(normalizeLoose(term))));
    }
    return (q.answers?.[bi] || []).some(ans => normalizeExact(ans) === candidate);
  }

  function gradeQuestion(q, answer) {
    if (q.type === "listening") {
      const correct = String(answer || "").toUpperCase() === q.answer;
      return { correct, blanks: [] };
    }
    const count = q.answers.length;
    const values = arrayAnswer(answer, count);
    const blanks = values.map((value, i) => ({
      value, expected: q.answers[i][0], correct: gradeBlank(q, i, value)
    }));
    return { correct: blanks.every(b => b.correct), blanks };
  }

  function primaryAnswer(q) {
    if (q.type === "listening") return q.answer;
    return q.answers.map(a => a[0]);
  }

  function renderSourceUnderline(text) {
    return String(text || "").split(/\[\[(.+?)\]\]/).map((part, index) =>
      index % 2 ? `<span class="source-underline">${esc(part)}</span>` : esc(part)
    ).join("");
  }

  function displayAnswer(q, compact = false) {
    if (q.type === "listening") {
      const text = q.options[LETTERS.indexOf(q.answer)];
      return compact ? `${q.answer}. ${text}` : `${q.answer}`;
    }
    return q.answers.map(a => a[0]).join(" / ");
  }

  function answerText(q, answer) {
    if (answer == null || answer === "" || (Array.isArray(answer) && !answer.some(Boolean))) return "未作答";
    if (q.type === "listening") {
      const i = LETTERS.indexOf(answer);
      return i >= 0 ? `${answer}. ${q.options[i]}` : answer;
    }
    const vals = arrayAnswer(answer, q.answers.length);
    return vals.map((v, i) => v ? (q.answers.length > 1 ? `第 ${i + 1} 空：${v}` : v) : (q.answers.length > 1 ? `第 ${i + 1} 空：未填` : "未作答")).join("；");
  }

  function isQuestionAnswered(q, answer) {
    return q.type === "listening" ? Boolean(answer) : arrayAnswer(answer, q.answers.length).some(v => String(v).trim());
  }

  function answeredCount(session) {
    return session.ids.filter(id => isQuestionAnswered(BY_ID[id], session.answers[id])).length;
  }

  function getWrongIds() {
    return Object.keys(state.progress).filter(id => BY_ID[id] && state.progress[id].lastCorrect === false);
  }

  function accuracyFor(ids) {
    let attempts = 0, correct = 0;
    ids.forEach(id => {
      const p = state.progress[id];
      if (p) { attempts += p.attempts || 0; correct += p.correct || 0; }
    });
    return { attempts, correct, percent: attempts ? Math.round(correct / attempts * 100) : 0 };
  }

  function typeQuestions(type, unit = null) {
    return QUESTIONS.filter(q => q.type === type && (!unit || q.unit === unit));
  }

  function unitFor(q) { return BANK.units[q.unit]; }

  function computeStreak() {
    let streak = 0;
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    for (let i = 0; i < 3660; i++) {
      const key = dateKey(cursor.getTime());
      if (state.activity[key]?.attempts > 0) streak++;
      else if (i > 0) break;
      cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
  }

  function go(path) {
    if (location.hash === `#${path}`) render(); else location.hash = `#${path}`;
  }

  function toast(message) {
    const el = document.getElementById("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function topbar({ back = "/home", title = "", sub = "", right = "" }) {
    return `<header class="topbar">
      <button class="iconbtn" data-action="go" data-path="${back}" aria-label="返回">${icon("arrowLeft")}</button>
      <div class="bartitle"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div>
      ${right}
    </header>`;
  }

  function renderHome() {
    const total = QUESTIONS.length;
    const attempted = Object.keys(state.progress).filter(id => BY_ID[id]).length;
    const acc = accuracyFor(QUESTIONS.map(q => q.id));
    const wrong = getWrongIds().length;
    const streak = computeStreak();
    const active = state.session;
    const planned = mockQuotas(Math.min(QUESTIONS.length, Math.max(10, Number(state.settings.examCount) || 36)));
    const plannedText = TYPE_ORDER.map(t => `${BANK.typeMeta[t].short} ${planned[t]}`).join(" · ");

    const modeTiles = [
      { type: "listening", icon: "headphones", n: typeQuestions("listening").length, sub: "视听说 1 · 前四单元 28 题", tone: "blue" },
      { type: "cloze", icon: "pen", n: typeQuestions("cloze").length, sub: "1.1 · 词形变化与固定搭配", tone: "amber" },
      { type: "replace", icon: "repeat", n: typeQuestions("replace").length, sub: "1.2 · 同义替换与改写", tone: "sage" },
      { type: "pattern", icon: "quote", n: typeQuestions("pattern").length, sub: "Sentence Patterns · 中译英", tone: "rose" }
    ];

    app.innerHTML = `
      <header class="home-head">
        <div class="brandmark">${icon("book")}</div>
        <div class="brandcopy"><b>大学英语 <i>综合复习</i></b><small>视听说 1 前四课 · 语言练习｜本地题库</small></div>
        <button class="iconbtn round" data-action="go" data-path="/settings" aria-label="设置">${icon("settings")}</button>
      </header>

      <section class="hero">
        <div class="kicker"><span></span> YOUR STUDY DESK</div>
        <h1>把这一册，<em>练成自己的。</em></h1>
        <p>${total} 道题，按题型和单元反复练。自动判分，错题单独收好。</p>
      </section>

      ${active ? `<button class="resume-strip" data-action="resume">
        <span class="resume-ico">${icon("play")}</span>
        <span class="resume-copy"><small>上次还没交卷</small><b>${esc(active.title)}</b></span>
        <span class="resume-meta">${answeredCount(active)} / ${active.ids.length}<small>继续作答 →</small></span>
      </button>` : ""}

      <section class="run-card" data-action="mock" role="button" tabindex="0" aria-label="开始综合模拟">
        <div class="run-top"><span class="run-ico">${icon("spark")}</span><span class="run-tag">${state.settings.examCount} 题 · ${state.settings.examMinutes} 分钟</span></div>
        <h2>开始综合模拟</h2>
        <p>按四种题型比例随机组卷，交卷后逐题核对答案。</p>
        <div class="run-foot"><span>${plannedText}</span><span class="run-go">开考 ${icon("chevron")}</span></div>
      </section>

      <section class="ordered-card" aria-label="四部分顺序练习">
        <span class="ordered-head"><span class="ordered-kicker">${icon("layers")} ORDERED PRACTICE</span><span class="ordered-badge">${total} 题 · 不限时</span></span>
        <span class="ordered-main"><b>四部分顺序练习</b><small>四个部分可以一路依次练完，也可以点任一阶段单独练。每部分内部保持教材顺序，不随机打乱。</small></span>
        <div class="ordered-flow">
          <button class="ordered-step" data-action="sequence-part" data-type="listening"><i>01</i><b>听力选择</b><small>${typeQuestions("listening").length} 题</small><span class="ordered-step-go">单独练 ${icon("chevron")}</span></button>
          <button class="ordered-step" data-action="sequence-part" data-type="cloze"><i>02</i><b>1.1 选词填空</b><small>${typeQuestions("cloze").length} 题</small><span class="ordered-step-go">单独练 ${icon("chevron")}</span></button>
          <button class="ordered-step" data-action="sequence-part" data-type="replace"><i>03</i><b>1.2 同义替换</b><small>${typeQuestions("replace").length} 题</small><span class="ordered-step-go">单独练 ${icon("chevron")}</span></button>
          <button class="ordered-step" data-action="sequence-part" data-type="pattern"><i>04</i><b>Sentence Patterns</b><small>${typeQuestions("pattern").length} 题</small><span class="ordered-step-go">单独练 ${icon("chevron")}</span></button>
        </div>
        <span class="ordered-foot"><span>${icon("check")} 每部分顺序固定 · 进度自动保存</span><button class="ordered-go" data-action="sequence">按顺序练全部 ${total} 题 ${icon("chevron")}</button></span>
      </section>

      <div class="sectionline"><span>专项练习</span><small>随机题目顺序 · 可按单元或整套练</small></div>
      <section class="mode-grid">
        ${modeTiles.map(t => `<button class="mode-card tone-${t.tone}" data-action="picker" data-type="${t.type}">
          <span class="mode-head"><span class="mode-ico">${icon(t.icon)}</span><span class="mode-count">${String(t.n).padStart(2, "0")} 题</span></span>
          <b>${esc(BANK.typeMeta[t.type].label)}</b>
          <small>${esc(t.sub)}</small>
        </button>`).join("")}
      </section>

      <section class="quick-row">
        <button class="quick-card" data-action="go" data-path="/mistakes">
          <span class="quick-ico">${icon("target")}</span><span><b>错题本</b><small>${wrong ? `还有 ${wrong} 题待攻克` : "答错会自动收录"}</small></span><span class="quick-count">${String(wrong).padStart(2, "0")}</span>
        </button>
        <button class="quick-card" data-action="go" data-path="/browse">
          <span class="quick-ico">${icon("layers")}</span><span><b>题库浏览</b><small>检索题目，随时看答案</small></span>${icon("chevron", "quick-arrow")}
        </button>
      </section>

      <button class="stats-card" data-action="go" data-path="/stats">
        <span class="stats-top"><span>${icon("chart")} 学习进度</span><span class="stats-link">查看统计 ${icon("chevron")}</span></span>
        <span class="stats-grid">
          <span><b>${attempted}<small>/${total}</small></b><small>已练题目</small></span>
          <span><b>${acc.attempts ? acc.percent + "%" : "—"}</b><small>累计正确率</small></span>
          <span><b>${wrong}</b><small>当前错题</small></span>
          <span><b>${streak}<small>天</small></b><small>连续学习</small></span>
        </span>
        <span class="progress-track"><i style="width:${Math.round(attempted / total * 100)}%"></i></span>
      </button>

      <footer class="home-foot"><span>听力：视听说教程 1（第二版）Unit 1–4 · 共 126 题</span><span>数据只存本机</span></footer>`;
  }

  function renderPicker(type) {
    const meta = BANK.typeMeta[type];
    if (!meta) return go("/home");
    const all = typeQuestions(type);
    const uKeys = [...new Set(all.map(q => q.unit))];
    const acc = accuracyFor(all.map(q => q.id));
    app.innerHTML = `
      ${topbar({ title: meta.label, sub: meta.en })}
      <section class="pagehead"><span class="eyebrow">${type === "pattern" ? "PART 03" : type === "listening" ? "PART V" : "LANGUAGE IN CONTEXT"}</span><h1>${esc(meta.label)}</h1><p>${esc(meta.description)} 专项练习每次进入都会随机打乱题目顺序。</p></section>
      <button class="all-practice" data-action="start-practice" data-type="${type}">
        <span class="all-num">${String(all.length).padStart(2, "0")}</span>
        <span><b>整套练习</b><small>随机顺序 · ${esc(meta.how)}</small></span>
        <span class="round-go">${icon("play")}</span>
      </button>
      <div class="inline-stats"><span><b>${all.length}</b><small>题目</small></span><span><b>${uKeys.length}</b><small>单元</small></span><span><b>${acc.attempts ? acc.percent + "%" : "—"}</b><small>历史正确率</small></span></div>
      <div class="sectionline"><span>按单元练习</span><small>每次进入随机打乱题目</small></div>
      <section class="unit-list">
        ${uKeys.map((key, idx) => {
          const u = BANK.units[key];
          const qs = all.filter(q => q.unit === key);
          const ua = accuracyFor(qs.map(q => q.id));
          return `<button class="unit-row" data-action="start-practice" data-type="${type}" data-unit="${key}">
            <span class="unit-index">${String(idx + 1).padStart(2, "0")}</span>
            <span class="unit-copy"><small>${esc(u.name)} · ${esc(u.page)}</small><b>${esc(u.title)}</b><span>${esc(ua.attempts ? `历史正确率 ${ua.percent}%` : u.subtitle)}</span></span>
            <span class="unit-count">${qs.length} 题 ${icon("chevron")}</span>
          </button>`;
        }).join("")}
      </section>`;
  }

  function mockQuotas(count) {
    const total = QUESTIONS.length;
    const raw = TYPE_ORDER.map(type => ({ type, exact: count * typeQuestions(type).length / total }));
    const quotas = Object.fromEntries(raw.map(x => [x.type, Math.floor(x.exact)]));
    let left = count - Object.values(quotas).reduce((a, b) => a + b, 0);
    raw.sort((a, b) => (b.exact - Math.floor(b.exact)) - (a.exact - Math.floor(a.exact)));
    for (let i = 0; left > 0; i++, left--) quotas[raw[i % raw.length].type]++;
    TYPE_ORDER.forEach(type => { quotas[type] = Math.min(quotas[type], typeQuestions(type).length); });
    return quotas;
  }

  function makeMockIds(count) {
    const quotas = mockQuotas(Math.min(count, QUESTIONS.length));
    const chosen = [];
    TYPE_ORDER.forEach(type => {
      const pool = typeQuestions(type).map(q => q.id);
      chosen.push(...shuffle(pool).slice(0, quotas[type]));
    });
    return chosen.sort((a, b) => QUESTIONS.findIndex(q => q.id === a) - QUESTIONS.findIndex(q => q.id === b));
  }

  function confirmReplaceActive() {
    if (!state.session) return true;
    return window.confirm("还有一份练习没有交卷。开始新的练习会覆盖它的作答进度，确定继续吗？");
  }

  function startSession(mode, ids, title, durationSec = 0) {
    if (!ids.length) { toast("当前没有可练的题目"); return; }
    state.session = {
      id: uid("sess"), mode, title, ids: [...ids], answers: {},
      startedAt: Date.now(), durationSec, endsAt: durationSec ? Date.now() + durationSec * 1000 : 0
    };
    saveState();
    go("/exam");
  }

  function startMode(action, type = null, unit = null) {
    if (!confirmReplaceActive()) return;
    if (action === "mock") {
      const n = Math.max(10, Math.min(126, Number(state.settings.examCount) || 36));
      startSession("mock", makeMockIds(n), `综合模拟 · ${n} 题`, Number(state.settings.examMinutes) * 60);
      return;
    }
    if (action === "sequence") {
      startSession("sequence", QUESTIONS.map(q => q.id), `四部分顺序练习 · ${QUESTIONS.length} 题`);
      return;
    }
    if (action === "sequence-part" && BANK.typeMeta[type]) {
      const qs = typeQuestions(type);
      startSession("sequence", qs.map(q => q.id), `顺序练习 · ${BANK.typeMeta[type].label} · ${qs.length} 题`);
      return;
    }
    if (action === "mistakes") {
      const ids = shuffle(getWrongIds());
      startSession("mistakes", ids, `错题重练 · ${ids.length} 题`);
      return;
    }
    if (action === "practice" && BANK.typeMeta[type]) {
      const qs = typeQuestions(type, unit);
      const u = unit ? ` · ${BANK.units[unit].title}` : " · 整套";
      startSession(type, randomizePracticeIds(qs.map(q => q.id)), `${BANK.typeMeta[type].label}${u}`);
    }
  }

  function questionTextExam(q, session) {
    if (q.type === "listening") return "听问题，选择最佳答案";
    if (q.type === "replace") {
      const value = arrayAnswer(session.answers[q.id], 1)[0] || "";
      return `<span class="source-sentence">${renderSourceUnderline(q.text)}</span> <span class="bracket-answer">( <input class="blank-input bracket-input" type="text" data-blank="1" data-qid="${q.id}" data-bi="0" value="${esc(value)}" aria-label="括号内填写替换答案" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="填写答案"> )</span>`;
    }
    const value = session.answers[q.id];
    const vals = q.type === "pattern" && typeof value === "string" && q.answers.length === 1 ? [value] : arrayAnswer(value, q.answers.length);
    return q.text.split(/(\{\{\d+\}\})/).map(part => {
      const m = part.match(/^\{\{(\d+)\}\}$/);
      if (!m) return esc(part);
      const i = Number(m[1]) - 1;
      return `<input class="blank-input ${q.type === "pattern" ? "long" : ""}" type="text" data-blank="1" data-qid="${q.id}" data-bi="${i}" value="${esc(vals[i] || "")}" aria-label="第 ${i + 1} 空" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="${q.type === "pattern" ? "写出英文" : "填写答案"}">`;
    }).join("");
  }

  function renderChoiceExam(q, session) {
    const selected = session.answers[q.id] || "";
    return `<div class="options" role="radiogroup" aria-label="第 ${q.no} 题选项">
      ${q.options.map((text, i) => {
        const key = LETTERS[i];
        return `<label class="option ${selected === key ? "selected" : ""}">
          <input type="radio" name="opt-${q.id}" value="${key}" data-choice="${q.id}" ${selected === key ? "checked" : ""}>
          <span class="opt-key">${key}</span><span class="opt-text">${esc(text)}</span>
        </label>`;
      }).join("")}
    </div>`;
  }

  function renderQuestionCard(q, index, session) {
    const u = unitFor(q);
    const isEn = q.type === "listening";
    return `<article class="qcard ${isEn ? "listening-card" : ""}" id="q-${q.id}" data-qid="${q.id}">
      <header class="qhead">
        <span class="qnum">${String(index + 1).padStart(2, "0")}</span>
        <span class="qmeta"><b>${esc(u.name)} · ${esc(u.title)}</b><small>${esc(q.section)}${!isEn && !q.text.includes("→") ? ` · 第 ${q.no} 题` : ""}</small></span>
        ${isEn ? `<button class="speak-btn" type="button" data-action="speak" data-qid="${q.id}" aria-label="朗读本题选项">${icon("volume")} 朗读选项</button>` : `<span class="qtype-tag">${esc(BANK.typeMeta[q.type].short)}</span>`}
      </header>
      ${q.zh ? `<p class="zh-prompt"><span>中文提示</span>${esc(q.zh)}</p>` : ""}
      <div class="stem ${isEn ? "listen-stem" : "fill-stem"}">${questionTextExam(q, session)}</div>
      ${isEn ? renderChoiceExam(q, session) : ""}
      ${q.tip && !isEn ? `<p class="tip-line">${icon("spark")} ${esc(q.tip)}</p>` : ""}
    </article>`;
  }

  function wordBankFor(q, session) {
    const seen = new Set();
    const answerWords = session.ids
      .map(id => BY_ID[id])
      .filter(item => item && item.type === q.type && item.unit === q.unit && item.bankWord)
      .map(item => item.bankWord)
      .filter(word => !seen.has(word) && seen.add(word));
    const answerSet = new Set(answerWords);
    const remainingWords = (BANK.wordBanks[q.unit]?.[q.type] || []).filter(word => !answerSet.has(word));
    return [...answerWords, ...remainingWords];
  }

  function renderGroupHead(q, session) {
    const u = unitFor(q);
    if (q.type === "listening") {
      const isPassage = q.section.includes("Passage");
      return `<section class="group-head listening-head">
        <div class="group-kicker"><span>${icon("headphones")} LISTENING</span><small>${esc(u.name)} · ${esc(u.page)}</small></div>
        <h2>${esc(u.title)} <span>/ ${esc(u.subtitle)}</span></h2>
        <p class="section-name">${esc(q.section)}</p>
        <p class="directions">${esc(isPassage ? BANK.directions.passage : BANK.directions.conversation)}</p>
        <p class="source-hint">本题组取自《全新版大学进阶英语·视听说教程 1（第二版）》${esc(u.name)} · ${esc(u.title)}（${esc(u.page)}）。照片未附原声音频；可用“朗读选项”听浏览器合成英文，答案依据教材照片中的手写标记整理。</p>
      </section>`;
    }
    if (q.type === "cloze" || q.type === "replace") {
      const bank = wordBankFor(q, session);
      return `<section class="group-head text-head">
        <div class="group-kicker"><span>${q.type === "cloze" ? "1.1" : "1.2"} · FOCUSING ON LANGUAGE</span><small>${esc(u.name)} · ${esc(u.page)}</small></div>
        <h2>${esc(u.title)} <span>/ ${esc(u.subtitle)}</span></h2>
        <p class="section-name">${q.type === "cloze" ? "Fill in the blanks with words or phrases from the box. Change the form where necessary." : "Replace the underlined part with a word or phrase from the box. Make changes or additions where necessary."}</p>
        ${bank.length ? `<details class="wordbank"><summary>${icon("book")} 查看本单元词库 <small>${bank.length} 个词 / 短语 · 点击看中文</small></summary><div class="word-chips">${bank.map(w => `<button type="button" class="word-chip" data-action="gloss" data-word="${esc(w)}" aria-expanded="false"><span>${esc(w)}</span></button>`).join("")}</div><div class="word-gloss" hidden aria-live="polite"></div></details>` : ""}
      </section>`;
    }
    return `<section class="group-head pattern-head">
      <div class="group-kicker"><span>3 · SENTENCE PATTERNS</span><small>${esc(u.name)} · ${esc(u.page)}</small></div>
      <h2>${esc(u.title)} <span>/ ${esc(u.subtitle)}</span></h2>
      <p class="section-name">根据中文提示补全英文句子，并使用下面框中的句型。</p>
      <div class="pattern-box">${(BANK.patternBoxes[q.unit] || []).map((p, i) => `<span><i>${i + 1}</i>${esc(p)}</span>`).join("")}</div>
    </section>`;
  }

  function sequencePartStats(session) {
    return TYPE_ORDER.map(type => {
      const ids = session.ids.filter(id => BY_ID[id]?.type === type);
      const done = ids.filter(id => isQuestionAnswered(BY_ID[id], session.answers[id])).length;
      return { type, total: ids.length, done };
    });
  }

  function renderSequenceOverview(session) {
    if (session.mode !== "sequence") return "";
    const stats = sequencePartStats(session).filter(s => s.total > 0);
    const activeType = stats.find(s => s.done < s.total)?.type || "";
    const single = stats.length === 1;
    return `<section class="sequence-overview ${single ? "single" : ""}" id="sequenceOverview" aria-label="顺序练习进度">
      <div class="sequence-title"><span>${icon("layers")} ${single ? `${esc(BANK.typeMeta[stats[0].type].label)} · 顺序练习` : "四部分顺序练习"}</span><small>${single ? `本部分 ${stats[0].total} 题 · 按教材顺序作答` : "按 01 → 04 依次完成，不随机打乱"}</small></div>
      <div class="sequence-steps ${single ? "single" : ""}">
        ${stats.map(s => `<div class="sequence-step ${s.done === s.total && s.total ? "done" : ""} ${s.type === activeType ? "active" : ""}" data-seq-type="${s.type}">
          <span class="seq-no">${String(TYPE_ORDER.indexOf(s.type) + 1).padStart(2, "0")}</span>
          <span class="seq-copy"><b>${esc(BANK.typeMeta[s.type].label)}</b><small><span data-seq-count>${s.done}</span> / ${s.total} 题</small></span>
          <span class="seq-state">${s.done === s.total && s.total ? "已完成" : s.type === activeType ? "进行中" : "待开始"}</span>
        </div>`).join("")}
      </div>
    </section>`;
  }

  function updateSequenceOverview(session) {
    const overview = document.getElementById("sequenceOverview");
    if (!overview || !session || session.mode !== "sequence") return;
    const stats = sequencePartStats(session).filter(s => s.total > 0);
    const activeType = stats.find(s => s.done < s.total)?.type || "";
    stats.forEach(s => {
      const el = overview.querySelector(`[data-seq-type="${s.type}"]`);
      if (!el) return;
      el.classList.toggle("done", s.done === s.total && s.total > 0);
      el.classList.toggle("active", s.type === activeType);
      const count = el.querySelector("[data-seq-count]");
      const state = el.querySelector(".seq-state");
      if (count) count.textContent = s.done;
      if (state) state.textContent = s.done === s.total && s.total ? "已完成" : s.type === activeType ? "进行中" : "待开始";
    });
  }

  function renderExam() {
    const session = state.session;
    if (!session) return go("/home");
    const answered = answeredCount(session);
    let lastGroup = "";
    const body = session.ids.map((id, index) => {
      const q = BY_ID[id];
      const group = `${q.type}|${q.unit}|${q.section}`;
      let prefix = "";
      if (group !== lastGroup) { prefix = renderGroupHead(q, session); lastGroup = group; }
      return prefix + renderQuestionCard(q, index, session);
    }).join("");

    app.innerHTML = `
      <div class="exam-top">
        ${topbar({ title: session.title, sub: `${session.ids.length} 题${session.durationSec ? " · 限时" : " · 不限时"}`, right: `<span class="answered-pill" id="answeredPill">${answered} / ${session.ids.length}</span>` })}
        <div class="exam-progress"><i id="examProgress" style="width:${answered / session.ids.length * 100}%"></i></div>
        <div class="exam-status"><span id="saveHint">${icon("check")} 作答自动保存在本机</span><span class="key-hint"><kbd>Enter</kbd> 下一题 <i>·</i> <kbd>Ctrl</kbd> + <kbd>Enter</kbd> 交卷</span>${session.durationSec ? `<span class="timer" id="timer">${icon("clock")} <b>${clock(Math.max(0, (session.endsAt - Date.now()) / 1000))}</b></span>` : `<span class="untimed">练习题 · 不限时</span>`}</div>
      </div>
      <main class="exam-body">${renderSequenceOverview(session)}${body}</main>
      <section class="submit-card">
        <div><b id="submitTitle">${answered === session.ids.length ? "已经全部作答" : `还有 ${session.ids.length - answered} 题未作答`}</b><small>交卷后自动判分，错题会进入错题本。</small></div>
        <button class="btn dark" data-action="submit-exam">${icon("check")} 交卷并查看解析</button>
      </section>`;
    if (session.durationSec) startTimer();
  }

  function startTimer() {
    clearInterval(timerHandle);
    timerHandle = setInterval(() => {
      if (!state.session || location.hash !== "#/exam") { clearInterval(timerHandle); return; }
      const left = Math.max(0, (state.session.endsAt - Date.now()) / 1000);
      const el = document.getElementById("timer");
      if (el) {
        el.querySelector("b").textContent = clock(left);
        el.classList.toggle("warn", left <= 300);
      }
      if (left <= 0) { clearInterval(timerHandle); submitSession(true); }
    }, 500);
  }

  function updateExamStatus() {
    const session = state.session;
    if (!session) return;
    const answered = answeredCount(session);
    const total = session.ids.length;
    const p = document.getElementById("examProgress");
    const pill = document.getElementById("answeredPill");
    const title = document.getElementById("submitTitle");
    if (p) p.style.width = `${answered / total * 100}%`;
    if (pill) pill.textContent = `${answered} / ${total}`;
    if (title) title.textContent = answered === total ? "已经全部作答" : `还有 ${total - answered} 题未作答`;
  }

  function saveBlankInput(el) {
    const session = state.session;
    const q = BY_ID[el.dataset.qid];
    if (!session || !q) return;
    const bi = Number(el.dataset.bi);
    const vals = arrayAnswer(session.answers[q.id], q.answers.length);
    vals[bi] = el.value;
    session.answers[q.id] = vals;
    saveState();
    updateExamStatus();
    updateSequenceOverview(session);
  }

  function saveChoice(el) {
    const session = state.session;
    if (!session) return;
    session.answers[el.dataset.choice] = el.value;
    el.closest(".options")?.querySelectorAll(".option").forEach(label => label.classList.toggle("selected", label.querySelector("input")?.checked));
    saveState();
    updateExamStatus();
    updateSequenceOverview(session);
  }

  function submitSession(auto = false) {
    const session = state.session;
    if (!session) return;
    const left = session.ids.length - answeredCount(session);
    if (!auto && left > 0 && !window.confirm(`还有 ${left} 题未作答。现在交卷吗？空白题会按错误计入本次记录。`)) return;
    clearInterval(timerHandle);
    const now = Date.now();
    session.submittedAt = now;
    session.durationUsed = Math.min(session.durationSec || Infinity, Math.max(1, Math.round((now - session.startedAt) / 1000)));

    const typeBuckets = Object.fromEntries(TYPE_ORDER.map(t => [t, { correct: 0, total: 0 }]));
    let correctAll = 0;
    session.ids.forEach(id => {
      const q = BY_ID[id];
      const result = gradeQuestion(q, session.answers[id]);
      typeBuckets[q.type].total++;
      if (result.correct) { correctAll++; typeBuckets[q.type].correct++; }
      const prev = state.progress[id] || { attempts: 0, correct: 0 };
      state.progress[id] = {
        attempts: prev.attempts + 1,
        correct: prev.correct + (result.correct ? 1 : 0),
        lastCorrect: result.correct,
        lastAnswer: session.answers[id] ?? null,
        lastAt: now
      };
    });
    const key = dateKey(now);
    const act = state.activity[key] || { attempts: 0, correct: 0 };
    act.attempts += session.ids.length;
    act.correct += correctAll;
    state.activity[key] = act;

    const summary = {
      id: session.id, date: now, mode: session.mode, title: session.title,
      score: correctAll, total: session.ids.length, percent: Math.round(correctAll / session.ids.length * 100),
      durationUsed: session.durationUsed, typeStats: typeBuckets
    };
    state.history.unshift(summary);
    state.history = state.history.slice(0, 60);
    state.last = session;
    state.session = null;
    state.resultFilter = null;
    saveState();
    if (auto) toast("时间到，已自动交卷");
    go("/result");
  }

  function textWithAnswers(q) {
    if (q.type === "replace") {
      return `<span class="source-sentence">${renderSourceUnderline(q.text)}</span> <span class="bracket-answer reference-bracket">( <mark class="inline-answer">${esc(q.answers[0][0])}</mark> )</span>`;
    }
    return q.text.split(/(\{\{\d+\}\})/).map(part => {
      const m = part.match(/^\{\{(\d+)\}\}$/);
      return m ? `<mark class="inline-answer">${esc(q.answers[Number(m[1]) - 1][0])}</mark>` : esc(part);
    }).join("");
  }

  function renderGradedCard(q, session, index) {
    const result = gradeQuestion(q, session.answers[q.id]);
    const u = unitFor(q);
    const user = answerText(q, session.answers[q.id]);
    if (q.type === "listening") {
      return `<article class="graded-card ${result.correct ? "is-correct" : "is-wrong"}">
        <header class="graded-head"><span class="graded-mark">${result.correct ? icon("check") : icon("x")}</span><span><b>第 ${index + 1} 题 · ${esc(u.title)}</b><small>${esc(q.section)} · 第 ${q.no} 题</small></span><span class="verdict">${result.correct ? "正确" : "待复习"}</span></header>
        <div class="graded-options">
          ${q.options.map((text, i) => {
            const key = LETTERS[i];
            const cls = key === q.answer ? "right-answer" : (session.answers[q.id] === key && key !== q.answer ? "your-wrong" : "");
            return `<div class="graded-option ${cls}"><span>${key}</span><p>${esc(text)}</p>${key === q.answer ? `<small>正确答案</small>` : (session.answers[q.id] === key ? `<small>你的选择</small>` : "")}</div>`;
          }).join("")}
        </div>
        ${result.correct ? "" : `<p class="your-line"><span>你的答案</span>${esc(user)}</p>`}
        ${q.answerNote ? `<p class="note-line">${esc(q.answerNote)}</p>` : ""}
      </article>`;
    }
    return `<article class="graded-card ${result.correct ? "is-correct" : "is-wrong"}">
      <header class="graded-head"><span class="graded-mark">${result.correct ? icon("check") : icon("x")}</span><span><b>${esc(BANK.typeMeta[q.type].label)} · ${esc(u.title)}</b><small>${esc(q.section)} · 第 ${q.no} 题</small></span><span class="verdict">${result.correct ? "正确" : "待订正"}</span></header>
      ${q.zh ? `<p class="zh-prompt compact"><span>中文提示</span>${esc(q.zh)}</p>` : ""}
      <div class="graded-text">${textWithAnswers(q)}</div>
      <div class="answer-compare">
        ${result.blanks.map((b, i) => `<div class="answer-row ${b.correct ? "ok" : "miss"}"><span class="row-no">${q.answers.length > 1 ? `第 ${i + 1} 空` : "你的作答"}</span><span class="row-user">${esc(b.value || "未作答")}</span>${b.correct ? `<span class="row-icon">${icon("check")}</span>` : `<span class="row-ref">参考：<b>${esc(b.expected)}</b></span>`}</div>`).join("")}
      </div>
      ${q.tip ? `<p class="note-line">${icon("spark")} ${esc(q.tip)}</p>` : ""}
    </article>`;
  }

  function renderResult() {
    const session = state.last;
    if (!session) return go("/home");
    const results = session.ids.map(id => ({ q: BY_ID[id], r: gradeQuestion(BY_ID[id], session.answers[id]) }));
    const wrongCount = results.filter(x => !x.r.correct).length;
    const correct = results.length - wrongCount;
    const percent = Math.round(correct / results.length * 100);
    const filter = state.resultFilter || (wrongCount ? "wrong" : "all");
    const visible = results.map((x, i) => ({ ...x, index: i })).filter(x => filter === "all" || !x.r.correct);
    const typeStats = TYPE_ORDER.map(type => {
      const group = results.filter(x => x.q.type === type);
      return { type, total: group.length, correct: group.filter(x => x.r.correct).length };
    }).filter(x => x.total);

    app.innerHTML = `
      ${topbar({ title: "成绩单", sub: session.title, right: `<button class="iconbtn round" data-action="go" data-path="/home" aria-label="回首页">${icon("home")}</button>` })}
      <section class="result-hero">
        <div class="score-ring" style="--p:${percent}"><span><b>${correct}</b><small>/ ${results.length}</small></span></div>
        <div class="result-copy"><span class="eyebrow light">SESSION COMPLETE</span><h1>${wrongCount === 0 ? "这份卷子全对了。" : percent >= 80 ? "整体很稳，收尾这几题。" : percent >= 60 ? "基础已经在了，继续订正。" : "先把错题吃透，再来一组。"}</h1><p>${esc(session.title)} · 正确率 ${percent}%</p><div class="result-pills"><span>${icon("clock")} ${durationText(session.durationUsed)}</span><span>${icon("target")} 错 ${wrongCount} 题</span><span>${icon("check")} 对 ${correct} 题</span></div></div>
      </section>

      <section class="breakdown-card">
        <div class="card-title"><h2>分项表现</h2><small>本次作答</small></div>
        ${typeStats.map(s => { const p = Math.round(s.correct / s.total * 100); return `<div class="breakdown-row"><span class="bd-label">${esc(BANK.typeMeta[s.type].label)}</span><span class="bd-bar"><i style="width:${p}%"></i></span><span class="bd-score"><b>${p}%</b><small>${s.correct}/${s.total}</small></span></div>`; }).join("")}
      </section>

      <div class="result-actions">
        <button class="btn dark" data-action="retry">${icon("refresh")} 再练一次</button>
        ${wrongCount ? `<button class="btn accent" data-action="practice-wrong">${icon("target")} 只练本次错题</button>` : `<button class="btn soft" data-action="go" data-path="/browse">${icon("layers")} 去题库浏览</button>`}
        <button class="btn ghost" data-action="go" data-path="/home">回首页</button>
      </div>

      <div class="result-section-head"><div><h2>${filter === "wrong" ? "错题与订正" : "逐题解析"}</h2><p>${filter === "wrong" ? "红框是本次答错或空白的题，正确写法已直接标出。" : "对照你的作答、参考答案和句型说明。"}</p></div>
        <div class="segment"><button class="${filter === "wrong" ? "active" : ""}" data-action="result-filter" data-filter="wrong" ${wrongCount ? "" : "disabled"}>错题 ${wrongCount}</button><button class="${filter === "all" ? "active" : ""}" data-action="result-filter" data-filter="all">全部 ${results.length}</button></div>
      </div>
      <section class="graded-list">
        ${visible.length ? visible.map(x => renderGradedCard(x.q, session, x.index)).join("") : `<div class="empty-state"><span>${icon("spark")}</span><h3>本次没有错题</h3><p>可以切到“全部”回看每题解析，或再随机练一组。</p></div>`}
      </section>`;
  }

  function questionPreview(q, withOptions = true) {
    if (q.type === "listening") {
      if (!withOptions) return " Listening question · 选择最佳答案";
      return `<div class="browse-options">${q.options.map((o, i) => `<span><i>${LETTERS[i]}</i>${esc(o)}</span>`).join("")}</div>`;
    }
    if (q.type === "replace") return `<p class="browse-text">${renderSourceUnderline(q.text)}</p>`;
    return `<p class="browse-text">${esc(q.text.replace(/\{\{(\d+)\}\}/g, "______"))}</p>${q.zh ? `<p class="browse-zh">${esc(q.zh)}</p>` : ""}`;
  }

  function renderBrowse() {
    const filters = [{ key: "all", label: "全部" }, ...TYPE_ORDER.map(t => ({ key: t, label: BANK.typeMeta[t].label }))];
    const unitKeys = [...new Set(QUESTIONS.filter(q => state.browseFilter === "all" || q.type === state.browseFilter).map(q => q.unit))];
    if (state.browseUnit !== "all" && !unitKeys.includes(state.browseUnit)) state.browseUnit = "all";
    const list = QUESTIONS.filter(q =>
      (state.browseFilter === "all" || q.type === state.browseFilter) &&
      (state.browseUnit === "all" || q.unit === state.browseUnit)
    );
    app.innerHTML = `
      ${topbar({ title: "题库浏览", sub: "126 道题 · 可检索、可看答案" })}
      <section class="pagehead browse-head"><span class="eyebrow">QUESTION ARCHIVE</span><h1>把题目摊开来看。</h1><p>切换题型或单元，搜索英文题干、答案或中文提示。</p></section>
      <div class="browse-controls">
        <div class="searchbox">${icon("search")}<input id="browseSearch" type="search" placeholder="搜索题干、答案或关键词…" value="${esc(state.browseQuery)}" autocomplete="off" aria-label="搜索题库"></div>
        <div class="filter-row">${filters.map(f => `<button class="chip ${state.browseFilter === f.key ? "active" : ""}" data-action="browse-filter" data-filter="${f.key}">${esc(f.label)}</button>`).join("")}</div>
        <div class="browse-meta-row">
          <label class="select-wrap">${icon("book")}<select id="browseUnit" aria-label="筛选单元"><option value="all">全部单元</option>${unitKeys.map(k => `<option value="${k}" ${state.browseUnit === k ? "selected" : ""}>${esc(BANK.units[k].name)} · ${esc(BANK.units[k].title)}</option>`).join("")}</select></label>
          <button class="btn small ${state.browseShow ? "soft" : "ghost"}" data-action="toggle-answers">${icon("eye")} ${state.browseShow ? "隐藏答案" : "显示答案"}</button>
        </div>
      </div>
      <div class="browse-count"><b id="browseCount">${list.length}</b> 道题 <span id="browseQueryNote">${state.browseQuery ? `· 正在搜索“${esc(state.browseQuery)}”` : ""}</span></div>
      <section class="browse-list" id="browseList">
        ${list.map(q => {
          const u = unitFor(q);
          const search = `${q.id} ${q.text || ""} ${q.zh || ""} ${q.options?.join(" ") || ""} ${q.answers?.flat().join(" ") || ""} ${u.title} ${u.subtitle}`.toLowerCase();
          return `<article class="browse-card" data-search="${esc(search)}">
            <header><span class="browse-tag">${esc(BANK.typeMeta[q.type].short)}</span><span>${esc(u.name)} · ${esc(u.title)}</span><small>${esc(q.section)} · ${q.type === "listening" ? `Q${q.no}` : `第 ${q.no} 题`}</small></header>
            ${questionPreview(q)}
            ${state.browseShow ? `<div class="browse-answer"><span>参考答案</span><b>${esc(displayAnswer(q, true))}</b>${q.tip ? `<small>${esc(q.tip)}</small>` : ""}</div>` : ""}
          </article>`;
        }).join("")}
        <div class="empty-state" id="browseEmpty" hidden><span>${icon("search")}</span><h3>没有匹配的题目</h3><p>试试更短的关键词，或切回“全部”。</p></div>
      </section>`;
    filterBrowseDOM();
  }

  function filterBrowseDOM() {
    const input = document.getElementById("browseSearch");
    if (!input) return;
    const query = input.value.trim().toLowerCase();
    let count = 0;
    document.querySelectorAll("#browseList .browse-card").forEach(card => {
      const hit = !query || card.dataset.search.includes(query);
      card.hidden = !hit;
      if (hit) count++;
    });
    const c = document.getElementById("browseCount");
    const note = document.getElementById("browseQueryNote");
    const empty = document.getElementById("browseEmpty");
    if (c) c.textContent = count;
    if (note) note.textContent = query ? `· 正在搜索“${input.value.trim()}”` : "";
    if (empty) empty.hidden = count > 0;
  }

  function renderMistakes() {
    const ids = getWrongIds();
    app.innerHTML = `
      ${topbar({ title: "错题本", sub: "答对后会从待攻克中移除" })}
      <section class="pagehead mistake-head"><span class="eyebrow">REVIEW & RETRY</span><h1>${ids.length ? `还有 ${ids.length} 题，等你回来。` : "错题本现在是空的。"}</h1><p>${ids.length ? "这是最近一次仍判错的题；重练答对后会自动划掉。" : "练习里答错或空白的题会自动出现在这里，重练正确后自动移除。"}</p></section>
      ${ids.length ? `<button class="all-practice mistake-start" data-action="start-mistakes"><span class="all-num">${String(ids.length).padStart(2, "0")}</span><span><b>重练全部错题</b><small>打乱顺序 · 不限时 · 提交后自动更新错题本</small></span><span class="round-go">${icon("play")}</span></button>` : ""}
      <section class="mistake-list">
        ${ids.length ? ids.map(id => {
          const q = BY_ID[id], u = unitFor(q), p = state.progress[id];
          return `<article class="mistake-card">
            <header><span class="browse-tag">${esc(BANK.typeMeta[q.type].short)}</span><span>${esc(u.name)} · ${esc(u.title)}</span><small>${p.attempts || 1} 次练习</small></header>
            ${questionPreview(q)}
            <div class="mistake-compare"><span><small>上次作答</small><b>${esc(answerText(q, p.lastAnswer))}</b></span><span><small>参考答案</small><b>${esc(displayAnswer(q, true))}</b></span></div>
            ${q.tip ? `<p class="note-line">${icon("spark")} ${esc(q.tip)}</p>` : ""}
          </article>`;
        }).join("") : `<div class="empty-state roomy"><span>${icon("flag")}</span><h3>暂时没有错题</h3><p>做完一组练习后，答错或空白的题会自动收进这里。</p><button class="btn dark" data-action="go" data-path="/home">去选一种练习</button></div>`}
      </section>`;
  }

  function renderStats() {
    const attempted = Object.keys(state.progress).filter(id => BY_ID[id]);
    const totalAttempts = QUESTIONS.reduce((n, q) => n + (state.progress[q.id]?.attempts || 0), 0);
    const totalCorrect = QUESTIONS.reduce((n, q) => n + (state.progress[q.id]?.correct || 0), 0);
    const accuracy = totalAttempts ? Math.round(totalCorrect / totalAttempts * 100) : 0;
    const mastered = attempted.filter(id => state.progress[id].lastCorrect).length;
    const wrong = getWrongIds().length;
    const streak = computeStreak();
    const recent = [...state.history].slice(0, 14).reverse();
    const maxScore = 100;
    app.innerHTML = `
      ${topbar({ title: "学习统计", sub: "所有记录只保存在这台设备" })}
      <section class="pagehead stats-head"><span class="eyebrow">YOUR PROGRESS</span><h1>每一次作答，都算数。</h1><p>从题目掌握度、正确率和最近成绩三个角度看复习进度。</p></section>
      <section class="overview-grid">
        <div class="overview-main"><small>题库覆盖</small><b>${attempted.length}<span>/${QUESTIONS.length}</span></b><div class="progress-track big"><i style="width:${Math.round(attempted.length / QUESTIONS.length * 100)}%"></i></div><p>已练过 ${Math.round(attempted.length / QUESTIONS.length * 100)}%，最近一次保持正确的题 ${mastered} 道。</p></div>
        <div class="overview-mini"><span><small>累计正确率</small><b>${totalAttempts ? accuracy + "%" : "—"}</b></span><span><small>连续学习</small><b>${streak}<i>天</i></b></span><span><small>当前错题</small><b>${wrong}</b></span><span><small>累计作答</small><b>${totalAttempts}<i>次</i></b></span></div>
      </section>

      <section class="stats-panel">
        <div class="card-title"><div><h2>分题型掌握度</h2><p>按历史所有作答计算，不只是最近一次。</p></div></div>
        <div class="mastery-list">
          ${TYPE_ORDER.map(type => {
            const qs = typeQuestions(type), a = accuracyFor(qs.map(q => q.id));
            const seen = qs.filter(q => state.progress[q.id]).length;
            return `<div class="mastery-row"><span class="mastery-ico">${icon(type === "listening" ? "headphones" : type === "cloze" ? "pen" : type === "replace" ? "repeat" : "quote")}</span><span class="mastery-copy"><b>${esc(BANK.typeMeta[type].label)}</b><small>已练 ${seen}/${qs.length} 题 · 作答 ${a.attempts} 次</small><span><i style="width:${a.attempts ? a.percent : 0}%"></i></span></span><span class="mastery-num"><b>${a.attempts ? a.percent + "%" : "—"}</b><small>${a.attempts ? `${a.correct}/${a.attempts}` : "尚未作答"}</small></span></div>`;
          }).join("")}
        </div>
      </section>

      <section class="stats-panel">
        <div class="card-title"><div><h2>最近成绩</h2><p>${state.history.length ? `最近 ${recent.length} 次作答正确率` : "完成第一组练习后，这里会出现走势。"}</p></div></div>
        ${recent.length ? `<div class="score-chart" aria-label="最近成绩正确率">${recent.map(h => `<div class="chart-col" title="${esc(h.title)} · ${h.percent}%"><span class="chart-val">${h.percent}</span><i style="height:${Math.max(8, h.percent)}%"></i></div>`).join("")}</div>
        <div class="history-list">${[...state.history].slice(0, 8).map(h => `<div class="history-row"><span class="history-dot ${h.percent >= 80 ? "good" : h.percent >= 60 ? "mid" : "low"}"></span><span class="history-copy"><b>${esc(h.title)}</b><small>${dateText(h.date)} · ${durationText(h.durationUsed)}</small></span><span class="history-score"><b>${h.percent}%</b><small>${h.score}/${h.total}</small></span></div>`).join("")}</div>` : `<div class="empty-state compact"><span>${icon("chart")}</span><h3>还没有成绩记录</h3><p>完成一次综合模拟或专项练习并交卷，就会生成第一根成绩柱。</p></div>`}
      </section>`;
  }

  function renderSettings() {
    const counts = TYPE_ORDER.map(t => ({ type: t, n: typeQuestions(t).length }));
    app.innerHTML = `
      ${topbar({ title: "设置", sub: "组卷、朗读与本地数据" })}
      <section class="pagehead"><span class="eyebrow">PREFERENCES</span><h1>把练习调成顺手的样子。</h1><p>修改后只影响之后的综合模拟；正在作答的练习不会改变。</p></section>
      <form class="setting-card" id="settingsForm">
        <div class="setting-title"><span>${icon("spark")}</span><div><h2>综合模拟</h2><p>按题库四种题型的数量比例随机抽取。</p></div></div>
        <label class="field"><span>每次题目数量 <small>建议 25–50 题</small></span><span class="numfield"><input id="setCount" type="number" min="10" max="126" step="1" value="${state.settings.examCount}" inputmode="numeric"><i>题</i></span></label>
        <label class="field"><span>限时 <small>交卷或倒计时结束后自动记录</small></span><span class="numfield"><input id="setMinutes" type="number" min="5" max="180" step="1" value="${state.settings.examMinutes}" inputmode="numeric"><i>分钟</i></span></label>
        <button class="btn dark" type="submit">${icon("check")} 保存模拟设置</button>
      </form>

      <section class="setting-card">
        <div class="setting-title"><span>${icon("volume")}</span><div><h2>听力题干朗读</h2><p>原书录音文件不在照片中，使用浏览器自带英文语音朗读选项，便于辨认词组。</p></div></div>
        <label class="field"><span>朗读速度 <small>仅影响“朗读选项”按钮</small></span><select id="setRate" class="select-control"><option value="0.8" ${state.settings.ttsRate === 0.8 ? "selected" : ""}>慢速 · 0.8×</option><option value="1" ${state.settings.ttsRate === 1 ? "selected" : ""}>标准 · 1.0×</option><option value="1.2" ${state.settings.ttsRate === 1.2 ? "selected" : ""}>稍快 · 1.2×</option></select></label>
      </section>

      <section class="setting-card">
        <div class="setting-title"><span>${icon("layers")}</span><div><h2>本地数据</h2><p>换设备或清理浏览器前，先导出记录。导入会替换当前的进度、错题和成绩。</p></div></div>
        <div class="data-actions"><button class="btn soft" data-action="export">${icon("download")} 导出记录</button><button class="btn soft" data-action="import">${icon("upload")} 导入记录</button><input type="file" id="importFile" accept=".json,application/json" hidden></div>
        <button class="text-danger" data-action="reset-all">${icon("trash")} 清空全部本地记录</button>
      </section>

      <section class="about-card">
        <div class="card-title"><div><h2>题库说明</h2><p>内容范围与答案来源</p></div><span class="version">V1.10</span></div>
        <div class="about-counts">${counts.map(x => `<span><b>${x.n}</b><small>${esc(BANK.typeMeta[x.type].label)}</small></span>`).join("")}<span><b>${QUESTIONS.length}</b><small>总计</small></span></div>
        <ul><li><b>听力范围：</b>《全新版大学进阶英语·视听说教程 1（第二版）》前四课——Unit 1 Identity、Unit 2 Sports、Unit 3 The Night、Unit 4 Fashion；对应教材 PART V TEST YOUR LISTENING。</li><li>听力答案为上述教材照片中的手写勾选整理；原声音频未随照片提供，网站朗读不能替代原声听辨。</li><li><b>语言练习范围：</b>Unit 1–4 的 1.1、1.2 与第 3 部分 Sentence Patterns。</li><li>1.1、1.2 与 Sentence Patterns 的参考答案已按最新一组蓝色手写照片逐项校正；判分同时兼容少量合理的拼写与语法变体，参考答案以照片写法为先。</li><li><b>词库：</b>保留教材原词库的全部词条，点击任一词条可看中文含义；当前练习会用到的答案词按答案顺序排在最前面，多余选项排在后面。随机练习时，这份试卷抽到的答案词排在前面并保持该试卷顺序。</li><li>所有作答与设置保存在浏览器本机，不上传服务器。</li></ul>
      </section>`;
  }

  function speakQuestion(id) {
    const q = BY_ID[id];
    if (!q || q.type !== "listening") return;
    if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) {
      toast("当前浏览器不支持语音朗读，请使用 Edge、Chrome 或 Safari 打开");
      return;
    }
    window.speechSynthesis.cancel();
    const script = `Question ${q.no}. ` + q.options.map((text, i) => `${LETTERS[i]}. ${text}`).join(" ");
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.lang = "en-US";
    utterance.rate = Number(state.settings.ttsRate) || 1;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => /^en[-_]US/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
    toast("正在朗读印刷选项（系统合成语音）");
  }

  function handleExport() {
    const payload = { app: "integrated-english-review", version: 1, exportedAt: new Date().toISOString(), state };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `综合英语复习记录_${dateKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast("学习记录已导出");
  }

  function handleImport(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const incoming = parsed.state || parsed;
        if (!incoming || typeof incoming !== "object" || typeof incoming.progress !== "object") throw new Error("bad format");
        if (!window.confirm("导入会替换当前的学习进度、错题和成绩记录。确定继续吗？")) return;
        state = { ...baseState(), ...incoming, settings: { ...defaultSettings, ...(incoming.settings || {}) } };
        saveState();
        toast("记录已导入");
        render();
      } catch (e) {
        toast("导入失败：请选择由本网站导出的 JSON 记录文件");
      }
    };
    reader.readAsText(file, "utf-8");
  }

  function saveSettings() {
    const countEl = document.getElementById("setCount");
    const minEl = document.getElementById("setMinutes");
    const rateEl = document.getElementById("setRate");
    const count = Math.max(10, Math.min(126, Math.round(Number(countEl?.value) || defaultSettings.examCount)));
    const minutes = Math.max(5, Math.min(180, Math.round(Number(minEl?.value) || defaultSettings.examMinutes)));
    state.settings.examCount = count;
    state.settings.examMinutes = minutes;
    state.settings.ttsRate = [0.8, 1, 1.2].includes(Number(rateEl?.value)) ? Number(rateEl.value) : 1;
    saveState();
    toast(`已保存：综合模拟 ${count} 题 / ${minutes} 分钟`);
  }

  function resetAll() {
    if (!window.confirm("确定清空全部学习记录吗？错题本、成绩、进度和设置都会恢复初始状态。此操作无法撤销。")) return;
    try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    state = baseState();
    saveState();
    toast("全部本地记录已清空");
    go("/home");
  }

  function completeTextQuestion(q, session) {
    const vals = arrayAnswer(session.answers[q.id], q.answers.length);
    return vals.every(v => v.trim());
  }

  function handleEnterToNext(event) {
    const target = event.target;
    const card = target.closest?.(".qcard");
    const session = state.session;
    if (!card || !session || location.hash !== "#/exam") return false;
    const q = BY_ID[card.dataset.qid];
    if (!q) return false;

    if (target.matches("[data-blank]") && q.answers.length > 1) {
      if (!completeTextQuestion(q, session)) {
        const blanks = [...card.querySelectorAll("[data-blank]")];
        const current = blanks.indexOf(target);
        const nextEmpty = blanks.slice(current + 1).find(el => !el.value.trim()) || blanks.find(el => !el.value.trim());
        if (nextEmpty) {
          nextEmpty.focus();
          toast(`还有空未填，已定位到下一空`);
        }
        return true;
      }
    }

    if (!isQuestionAnswered(q, session.answers[q.id])) {
      toast("先完成本题，再按 Enter 进入下一题");
      return true;
    }

    const cards = [...document.querySelectorAll(".exam-body .qcard")];
    const next = cards[cards.indexOf(card) + 1];
    if (!next) {
      toast("已经是最后一题，按 Ctrl + Enter 交卷");
      return true;
    }

    document.querySelectorAll(".qcard.enter-target").forEach(el => el.classList.remove("enter-target"));
    next.classList.add("enter-target");
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    next.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    const focusTarget = next.querySelector("input[data-blank], input[data-choice]:checked, input[data-choice]");
    if (focusTarget) {
      window.setTimeout(() => focusTarget.focus({ preventScroll: true }), reduceMotion ? 0 : 280);
    }
    window.setTimeout(() => next.classList.remove("enter-target"), 1800);
    return true;
  }

  function render(preserveScroll = false) {
    clearInterval(timerHandle);
    const y = window.scrollY;
    const raw = (location.hash || "#/home").replace(/^#/, "");
    const [path, param] = raw.split("/").filter(Boolean);
    const page = path || "home";
    if (page === "home") { renderHome(); document.title = "大学英语 · 综合复习题库"; }
    else if (page === "picker") { renderPicker(param); document.title = `${BANK.typeMeta[param]?.label || "专项练习"} · 大学英语复习题库`; }
    else if (page === "exam") { renderExam(); document.title = `${state.session?.title || "练习"} · 大学英语复习题库`; }
    else if (page === "result") { renderResult(); document.title = "成绩单 · 大学英语复习题库"; }
    else if (page === "browse") { renderBrowse(); document.title = "题库浏览 · 大学英语复习题库"; }
    else if (page === "mistakes") { renderMistakes(); document.title = "错题本 · 大学英语复习题库"; }
    else if (page === "stats") { renderStats(); document.title = "学习统计 · 大学英语复习题库"; }
    else if (page === "settings") { renderSettings(); document.title = "设置 · 大学英语复习题库"; }
    else { location.hash = "#/home"; return; }
    if (preserveScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
  }

  document.addEventListener("click", event => {
    const el = event.target.closest("[data-action]");
    if (!el) return;
    const action = el.dataset.action;
    if (action === "go") { go(el.dataset.path); return; }
    if (action === "mock") { startMode("mock"); return; }
    if (action === "sequence") { startMode("sequence"); return; }
    if (action === "sequence-part") { startMode("sequence-part", el.dataset.type); return; }
    if (action === "resume") { if (state.session) go("/exam"); return; }
    if (action === "picker") { go(`/picker/${el.dataset.type}`); return; }
    if (action === "start-practice") { startMode("practice", el.dataset.type, el.dataset.unit || null); return; }
    if (action === "start-mistakes") { startMode("mistakes"); return; }
    if (action === "submit-exam") { submitSession(false); return; }
    if (action === "speak") { speakQuestion(el.dataset.qid); return; }
    if (action === "gloss") {
      const word = el.dataset.word;
      const meaning = BANK.glosses?.[word] || "暂无释义";
      const bank = el.closest(".wordbank");
      bank?.querySelectorAll(".word-chip").forEach(btn => {
        const active = btn === el;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-expanded", active ? "true" : "false");
      });
      const panel = bank?.querySelector(".word-gloss");
      if (panel) {
        panel.hidden = false;
        panel.innerHTML = `<span>中文含义</span><b>${esc(word)}</b><p>${esc(meaning)}</p>`;
      }
      return;
    }
    if (action === "result-filter") { state.resultFilter = el.dataset.filter; render(true); return; }
    if (action === "retry") {
      const last = state.last;
      if (!last) return;
      if (last.mode === "mock") startMode("mock");
      else if (last.mode === "sequence") startSession("sequence", [...last.ids], last.title);
      else if (BANK.typeMeta[last.mode]) startSession(last.mode, randomizePracticeIds(last.ids), last.title);
      else startSession("mistakes", shuffle(last.ids), `错题重练 · ${last.ids.length} 题`);
      return;
    }
    if (action === "practice-wrong") {
      const last = state.last;
      const ids = last ? last.ids.filter(id => !gradeQuestion(BY_ID[id], last.answers[id]).correct) : [];
      if (ids.length) startSession("mistakes", shuffle(ids), `本次错题重练 · ${ids.length} 题`);
      return;
    }
    if (action === "browse-filter") { state.browseFilter = el.dataset.filter; state.browseUnit = "all"; render(); return; }
    if (action === "toggle-answers") { state.browseShow = !state.browseShow; render(true); return; }
    if (action === "export") { handleExport(); return; }
    if (action === "import") { document.getElementById("importFile")?.click(); return; }
    if (action === "reset-all") { resetAll(); return; }
  });

  document.addEventListener("input", event => {
    const target = event.target;
    if (target.matches?.("[data-blank]")) { saveBlankInput(target); return; }
    if (target.id === "browseSearch") {
      state.browseQuery = target.value;
      filterBrowseDOM();
    }
  });

  document.addEventListener("change", event => {
    const target = event.target;
    if (target.matches?.("input[data-choice]")) { saveChoice(target); return; }
    if (target.id === "browseUnit") { state.browseUnit = target.value; state.browseQuery = ""; render(); return; }
    if (target.id === "importFile") { handleImport(target.files?.[0]); target.value = ""; return; }
    if (target.id === "setRate") { saveSettings(); }
  });

  document.addEventListener("submit", event => {
    if (event.target.id === "settingsForm") { event.preventDefault(); saveSettings(); }
  });

  document.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches?.(".run-card[role=button]")) {
      event.preventDefault();
      startMode("mock");
    }
    if (event.key === "Escape" && location.hash === "#/exam" && state.session) {
      if (window.confirm("暂时离开练习吗？已填答案会保留，可以从首页继续；限时卷的倒计时不会暂停。")) go("/home");
    }
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && location.hash === "#/exam") submitSession(false);
    else if (event.key === "Enter" && !event.shiftKey && !event.altKey && !event.isComposing && event.keyCode !== 229 && event.target.matches?.("[data-blank], input[data-choice]")) {
      if (event.repeat) { event.preventDefault(); return; }
      if (handleEnterToNext(event)) event.preventDefault();
    }
  });

  window.addEventListener("hashchange", () => render());
  window.addEventListener("beforeunload", saveState);
  window.addEventListener("load", () => {
    if ("speechSynthesis" in window) window.speechSynthesis.getVoices();
  });

  render();
})();
