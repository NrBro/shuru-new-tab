/* Shuru – New Tab. Main app logic. All data stays in the browser. */
"use strict";

/* ---------------- storage (chrome.storage.local, localStorage fallback) ---------------- */
const DB = {
  ext: !!(window.chrome && chrome.storage && chrome.storage.local),
  async get(key) {
    if (this.ext) { const r = await chrome.storage.local.get(key); return r[key]; }
    const raw = localStorage.getItem("shuru:" + key);
    return raw ? JSON.parse(raw) : undefined;
  },
  async set(key, val) {
    if (this.ext) { await chrome.storage.local.set({ [key]: val }); return; }
    localStorage.setItem("shuru:" + key, JSON.stringify(val));
  },
  async clear() {
    if (this.ext) { await chrome.storage.local.clear(); return; }
    Object.keys(localStorage).filter(k => k.startsWith("shuru:")).forEach(k => localStorage.removeItem(k));
  }
};

/* ---------------- defaults ---------------- */
const ENGINES = [
  { id: "google", name: "Google", url: "https://www.google.com/search?q=", icon: "https://www.google.com/s2/favicons?domain=google.com&sz=32" },
  { id: "duckduckgo", name: "DuckDuckGo", url: "https://duckduckgo.com/?q=", icon: "https://www.google.com/s2/favicons?domain=duckduckgo.com&sz=32" },
  { id: "bing", name: "Bing", url: "https://www.bing.com/search?q=", icon: "https://www.google.com/s2/favicons?domain=bing.com&sz=32" },
  { id: "brave", name: "Brave", url: "https://search.brave.com/search?q=", icon: "https://www.google.com/s2/favicons?domain=search.brave.com&sz=32" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com/results?search_query=", icon: "https://www.google.com/s2/favicons?domain=youtube.com&sz=32" },
  { id: "images", name: "Images", url: "https://www.google.com/search?tbm=isch&q=", icon: "https://www.google.com/s2/favicons?domain=images.google.com&sz=32" },
  { id: "reddit", name: "Reddit", url: "https://www.reddit.com/search/?q=", icon: "https://www.google.com/s2/favicons?domain=reddit.com&sz=32" },
  { id: "wikipedia", name: "Wikipedia", url: "https://en.wikipedia.org/wiki/Special:Search?search=", icon: "https://www.google.com/s2/favicons?domain=wikipedia.org&sz=32" },
  { id: "quora", name: "Quora", url: "https://www.quora.com/search?q=", icon: "https://www.google.com/s2/favicons?domain=quora.com&sz=32" }
];
const AI_TOOLS = [
  { name: "ChatGPT", url: "https://chat.openai.com", c: "#10a37f", l: "C" },
  { name: "Gemini", url: "https://gemini.google.com", c: "#4285f4", l: "G" },
  { name: "Copilot", url: "https://copilot.microsoft.com", c: "#0078d4", l: "Co" },
  { name: "Perplexity", url: "https://www.perplexity.ai", c: "#20808d", l: "P" },
  { name: "Claude", url: "https://claude.ai", c: "#d97757", l: "Cl" },
  { name: "DeepSeek", url: "https://chat.deepseek.com", c: "#4d6bfe", l: "D" },
  { name: "Meta AI", url: "https://www.meta.ai", c: "#0082fb", l: "M" },
  { name: "Grok", url: "https://grok.com", c: "#1d1d1f", l: "G" },
  { name: "Mistral", url: "https://chat.mistral.ai", c: "#ff7000", l: "Mi" },
  { name: "Qwen", url: "https://chat.qwen.ai", c: "#7c3aed", l: "Q" },
  { name: "DeepL", url: "https://www.deepl.com/translator", c: "#0f2b46", l: "De" },
  { name: "Hugging Face", url: "https://huggingface.co/chat", c: "#ff9d0b", l: "HF" },
  { name: "Notion AI", url: "https://www.notion.so", c: "#000000", l: "N" },
  { name: "Leonardo", url: "https://leonardo.ai", c: "#7c3aed", l: "Le" },
  { name: "Midjourney", url: "https://www.midjourney.com", c: "#111111", l: "Mj" },
  { name: "Runway", url: "https://runwayml.com", c: "#00c4b3", l: "Ru" },
  { name: "Canva", url: "https://www.canva.com", c: "#00c4cc", l: "Ca" },
  { name: "Gamma", url: "https://gamma.app", c: "#6c5ce7", l: "Ga" },
  { name: "Suno", url: "https://suno.com", c: "#000000", l: "Su" }
];
const THEMES = [
  { name: "Indigo", c: "#6750a4" }, { name: "Blue", c: "#1565c0" },
  { name: "Teal", c: "#00696d" }, { name: "Green", c: "#2e7d32" },
  { name: "Amber", c: "#8c4a03" }, { name: "Red", c: "#b3261e" },
  { name: "Pink", c: "#c2185b" }, { name: "Purple", c: "#7c4dff" }
];
const DEFAULT_SHORTCUTS = [
  { name: "BTEB Results", url: "https://btebresults.com", icon: "https://btebresults.com/favicon-96x96.png" },
  { name: "Kazi Rifat", url: "https://kazirifat.vercel.app", icon: null },
  { name: "YouTube", url: "https://www.youtube.com" },
  { name: "Gmail", url: "https://mail.google.com" },
  { name: "Facebook", url: "https://www.facebook.com" },
  { name: "GitHub", url: "https://github.com" },
  { name: "Drive", url: "https://drive.google.com", icon: "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png" }
];
const DEFAULTS = {
  lang: null, name: "", theme: "#6750a4", dark: false, clockStyle: "analog",
  hour24: false, engine: "google", city: "Dhaka", unit: "c",
  wallpaper: "daily", wallpaperData: "", lat: null, lon: null, defaultsV: 0,
  focus: "", themeMode: "system", opacity: 82
};

let S = { ...DEFAULTS };
let shortcuts = [...DEFAULT_SHORTCUTS];
let todos = [];
let editingSc = -1;

/* ---------------- helpers ---------------- */
const $ = id => document.getElementById(id);
function toast(msg) {
  const el = $("toast");
  el.textContent = msg; el.classList.remove("hidden");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.add("hidden"), 2200);
}
function hexToRgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function normUrl(u) {
  u = (u || "").trim();
  if (!u) return "";
  return /^https?:\/\//i.test(u) ? u : "https://" + u;
}
function hostOf(u) {
  try { return new URL(u).hostname; } catch (e) { return ""; }
}
async function saveAll() {
  await DB.set("settings", S);
  await DB.set("shortcuts", shortcuts);
  await DB.set("todos", todos);
}

/* ---------------- theme / appearance ---------------- */
function applyTheme() {
  const root = document.documentElement.style;
  root.setProperty("--primary", S.theme);
  root.setProperty("--primary-soft", hexToRgba(S.theme, 0.14));
  root.setProperty("--card-opacity", (S.opacity ?? 82) / 100);
  const mode = S.themeMode || (S.dark ? "dark" : "light");
  const dark = mode === "dark" || (mode === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.body.classList.toggle("dark", dark);
  const cc = $("customColor"); if (cc) cc.value = S.theme;
  const tm = $("themeModeSel"); if (tm) tm.value = mode;
  const op = $("opacityRange"); if (op) op.value = S.opacity ?? 82;
  document.querySelectorAll(".theme-dot").forEach(d =>
    d.classList.toggle("active", d.dataset.color === S.theme));
  applyWallpaper();
}
function applyWallpaper() {
  const w = $("wallpaper");
  if (S.wallpaper === "daily") {
    const day = new Date().toISOString().slice(0, 10);
    w.style.backgroundImage = `url(https://picsum.photos/1920/1080?random=${day})`;
  } else if (S.wallpaper === "upload" && S.wallpaperData) {
    w.style.backgroundImage = `url(${S.wallpaperData})`;
  } else {
    w.style.backgroundImage = "";
  }
  ["wpNone", "wpDaily"].forEach((id, i) => {
    const b = $(id); if (!b) return;
    b.classList.toggle("active", (i === 0 && S.wallpaper === "none") || (i === 1 && S.wallpaper === "daily"));
  });
}
function renderThemes() {
  const row = $("themeRow");
  row.innerHTML = "";
  THEMES.forEach(th => {
    const b = document.createElement("button");
    b.className = "theme-dot"; b.style.background = th.c; b.title = th.name;
    b.dataset.color = th.c;
    b.onclick = () => { S.theme = th.c; applyTheme(); saveAll(); };
    row.appendChild(b);
  });
}

/* ---------------- clock / greeting / date / quote ---------------- */
function buildClockFace() {
  const g = $("acTicks");
  if (!g) return;
  for (let i = 0; i < 12; i++) {
    const l = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l.setAttribute("x1", "50"); l.setAttribute("y1", "4");
    l.setAttribute("x2", "50"); l.setAttribute("y2", i % 3 === 0 ? "12" : "8");
    l.setAttribute("class", "ac-tick");
    l.setAttribute("stroke-width", i % 3 === 0 ? "3" : "2");
    l.setAttribute("transform", `rotate(${i * 30} 50 50)`);
    g.appendChild(l);
  }
}
function tickClock() {
  const now = new Date();
  const locale = LANG === "bn" ? "bn-BD" : "en-US";
  let h = now.getHours();
  const ampm = h >= 12 ? "PM" : "AM";
  let dh = h;
  if (!S.hour24) { dh = h % 12 || 12; }
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  $("clockTime").textContent = S.hour24 ? `${String(h).padStart(2, "0")}:${mm}` : `${dh}:${mm}`;
  $("clockAmPm").textContent = S.hour24 ? "" : ampm;
  $("dateLine").textContent = now.toLocaleDateString(locale, { weekday: "long", month: "long", day: "numeric" });
  const showAnalog = S.clockStyle === "analog";
  $("digitalClock").classList.toggle("hidden", showAnalog);
  $("clockBlob").classList.toggle("hidden", !showAnalog);
  if (showAnalog) {
    const hDeg = ((h % 12) + now.getMinutes() / 60) * 30;
    const mDeg = (now.getMinutes() + now.getSeconds() / 60) * 6;
    const sDeg = now.getSeconds() * 6;
    $("acHour").setAttribute("transform", `rotate(${hDeg} 50 50)`);
    $("acMin").setAttribute("transform", `rotate(${mDeg} 50 50)`);
    $("acSec").setAttribute("transform", `rotate(${sDeg} 50 50)`);
  }
  let key = "goodNight";
  if (h >= 5 && h < 12) key = "goodMorning";
  else if (h >= 12 && h < 17) key = "goodAfternoon";
  else if (h >= 17 && h < 21) key = "goodEvening";
  $("greeting").textContent = t(key) + (S.name ? ", " + S.name : "");
}
function showQuote() {
  const q = t("quotes");
  if (Array.isArray(q) && q.length) {
    $("quote").textContent = "“" + q[new Date().getDate() % q.length] + "”";
  }
}

/* ---------------- today's focus ---------------- */
function renderTodayFocus() {
  const el = $("focusText");
  el.textContent = S.focus || t("focusPh");
  el.style.opacity = S.focus ? "1" : ".65";
}
function bindTodayFocus() {
  const line = $("todayFocus"), edit = $("focusEdit");
  line.onclick = () => {
    edit.value = S.focus || "";
    line.classList.add("hidden"); edit.classList.remove("hidden"); edit.focus();
  };
  const save = () => {
    S.focus = edit.value.trim();
    edit.classList.add("hidden"); line.classList.remove("hidden");
    renderTodayFocus(); saveAll();
  };
  edit.addEventListener("keydown", e => {
    if (e.key === "Enter") save();
    if (e.key === "Escape") { edit.classList.add("hidden"); line.classList.remove("hidden"); }
  });
  edit.addEventListener("blur", save);
}

/* ---------------- focus timer (pomodoro) ---------------- */
const FOCUS_DUR = { focus: 25 * 60, short: 5 * 60, long: 15 * 60 };
const RING_C = 2 * Math.PI * 26;
let focusMode = "focus", focusLeft = FOCUS_DUR.focus, focusTimer = null;
function renderFocus() {
  const m = Math.floor(focusLeft / 60), s = focusLeft % 60;
  $("focusTime").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  $("focusRingFg").style.strokeDashoffset = RING_C * (1 - focusLeft / FOCUS_DUR[focusMode]);
  document.querySelectorAll(".focus-mode").forEach(b =>
    b.classList.toggle("active", b.dataset.mode === focusMode));
  $("focusStart").querySelector("span").textContent = focusTimer ? t("pause") : t("start");
}
function stopFocus() { if (focusTimer) { clearInterval(focusTimer); focusTimer = null; } }
function setFocusMode(mode) {
  stopFocus(); focusMode = mode; focusLeft = FOCUS_DUR[mode];
  $("focusStatus").textContent = t("focusReady");
  renderFocus();
}
function tickFocus() {
  focusLeft--;
  if (focusLeft <= 0) {
    stopFocus();
    const wasFocus = focusMode === "focus";
    focusMode = wasFocus ? "short" : "focus";
    focusLeft = FOCUS_DUR[focusMode];
    $("focusStatus").textContent = t(wasFocus ? "focusDone" : "breakDone");
    toast(t(wasFocus ? "focusDone" : "breakDone"));
  }
  renderFocus();
}
function bindFocus() {
  document.querySelectorAll(".focus-mode").forEach(b =>
    b.onclick = () => setFocusMode(b.dataset.mode));
  $("focusStart").onclick = () => {
    if (focusTimer) {
      stopFocus();
      $("focusStatus").textContent = t("focusPaused");
    } else {
      focusTimer = setInterval(tickFocus, 1000);
      $("focusStatus").textContent = t(focusMode === "focus" ? "focusRunning" : "breakRunning");
    }
    renderFocus();
  };
  $("focusReset").onclick = () => {
    stopFocus(); focusLeft = FOCUS_DUR[focusMode];
    $("focusStatus").textContent = t("focusReady");
    renderFocus();
  };
}

/* ---------------- search ---------------- */
function currentEngine() {
  return ENGINES.find(e => e.id === S.engine) || ENGINES[0];
}
function renderEngineBtn() {
  const e = currentEngine();
  $("engineIcon").src = e.icon;
  $("engineName").textContent = e.name;
}
function renderEngineMenu() {
  const m = $("engineMenu");
  m.innerHTML = "";
  ENGINES.forEach(e => {
    const b = document.createElement("button");
    b.type = "button";
    b.innerHTML = `<img src="${e.icon}" alt=""><span>${e.name}</span>${e.id === S.engine ? " ✓" : ""}`;
    b.onclick = () => { selectEngine(e.id); m.classList.add("hidden"); };
    m.appendChild(b);
  });
}
function selectEngine(id) {
  S.engine = id; renderEngineBtn(); renderEngineMenu(); renderEngineSwitch(); saveAll();
}
function renderEngineSwitch() {
  const withEl = $("engineWith"), onEl = $("engineOn");
  if (!withEl || !onEl) return;
  const mk = e => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "es-pill" + (e.id === S.engine ? " active" : "");
    b.innerHTML = `<img src="${e.icon}" alt=""><span>${e.name}</span>`;
    b.onclick = () => selectEngine(e.id);
    return b;
  };
  withEl.innerHTML = ""; onEl.innerHTML = "";
  ENGINES.slice(0, 4).forEach(e => withEl.appendChild(mk(e)));
  ENGINES.slice(4).forEach(e => onEl.appendChild(mk(e)));
}
let suggestTimer = null;
async function fetchSuggestions(q) {
  try {
    const r = await fetch("https://ac.duckduckgo.com/ac/?q=" + encodeURIComponent(q) + "&type=list");
    const d = await r.json();
    return (d[1] || []).slice(0, 6);
  } catch (e) { return []; }
}
function showSuggestions(items) {
  let box = $("suggestBox");
  if (!box) {
    box = document.createElement("div");
    box.id = "suggestBox"; box.className = "suggest-box";
    $("searchForm").appendChild(box);
  }
  if (!items.length) { box.classList.add("hidden"); return; }
  box.innerHTML = "";
  items.forEach(s => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = s;
    b.onmousedown = e => { e.preventDefault(); $("searchInput").value = s; box.classList.add("hidden"); doSearch(); };
    box.appendChild(b);
  });
  box.classList.remove("hidden");
}
function doSearch() {
  const q = $("searchInput").value.trim();
  if (!q) return;
  const box = $("suggestBox"); if (box) box.classList.add("hidden");
  if (/^https?:\/\//i.test(q) || /^[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(q)) {
    location.href = normUrl(q);
  } else {
    location.href = currentEngine().url + encodeURIComponent(q);
  }
}
function setupVoice() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const btn = $("micBtn");
  if (!SR) { btn.style.display = "none"; return; }
  btn.onclick = () => {
    const rec = new SR();
    rec.lang = LANG === "bn" ? "bn-BD" : "en-US";
    rec.interimResults = false;
    btn.classList.add("listening");
    btn.title = t("listening");
    rec.onresult = ev => {
      $("searchInput").value = ev.results[0][0].transcript;
      doSearch();
    };
    rec.onend = () => { btn.classList.remove("listening"); btn.title = "Voice search"; };
    rec.onerror = () => btn.classList.remove("listening");
    try { rec.start(); } catch (e) { btn.classList.remove("listening"); }
  };
}

/* ---------------- shortcuts ---------------- */
function renderShortcuts() {
  const grid = $("shortcutGrid");
  grid.innerHTML = "";
  shortcuts.forEach((sc, i) => {
    const a = document.createElement("a");
    a.className = "shortcut"; a.href = sc.url; a.target = "_blank"; a.rel = "noopener";
    a.title = sc.name;
    const letter = (sc.name || "?").trim().charAt(0).toUpperCase();
    const h = hostOf(sc.url);
    // icon: a URL overrides the favicon service; null means letter badge only.
    const iconSrc = sc.icon === null ? "" : (sc.icon || `https://www.google.com/s2/favicons?domain=${encodeURIComponent(h)}&sz=64`);
    a.innerHTML = `<span class="sc-ico">${iconSrc ? `<img src="${iconSrc}" alt="" onerror="this.remove()">` : ""}${letter}</span><span class="sc-name"></span><button class="sc-edit" title="Edit">✎</button>`;
    a.querySelector(".sc-name").textContent = sc.name;
    a.querySelector(".sc-edit").onclick = e => { e.preventDefault(); e.stopPropagation(); openShortcutModal(i); };
    grid.appendChild(a);
  });
  const add = document.createElement("button");
  add.className = "shortcut add"; add.type = "button";
  add.innerHTML = `<span class="sc-ico">＋</span><span class="sc-name"></span>`;
  add.querySelector(".sc-name").textContent = t("addShortcut");
  add.onclick = () => openShortcutModal(-1);
  grid.appendChild(add);
}
function openShortcutModal(i) {
  editingSc = i;
  $("scModalTitle").textContent = t(i < 0 ? "addShortcut" : "editShortcut");
  $("scName").value = i < 0 ? "" : shortcuts[i].name;
  $("scUrl").value = i < 0 ? "" : shortcuts[i].url;
  $("scDelete").classList.toggle("hidden", i < 0);
  $("shortcutModal").classList.remove("hidden");
  $("scName").focus();
}

/* ---------------- AI tools ---------------- */
function renderAiTools() {
  const row = $("aiToolsRow");
  row.innerHTML = "";
  AI_TOOLS.forEach(tool => {
    const a = document.createElement("a");
    a.className = "ai-chip"; a.href = tool.url; a.target = "_blank"; a.rel = "noopener";
    a.innerHTML = `<span class="ai-dot" style="background:${tool.c}">${tool.l}</span><span></span>`;
    a.querySelector("span:last-child").textContent = tool.name;
    row.appendChild(a);
  });
}

/* ---------------- to-do ---------------- */
function midnightCleanup() {
  const today = new Date().toDateString();
  if (S.lastTodoDay === today) return;
  S.lastTodoDay = today;
  todos = todos.filter(td => !(td.done && !td.pinned));
  todos.forEach(td => { if (td.pinned) td.done = false; });
}
function renderTodos() {
  const ul = $("todoList");
  ul.innerHTML = "";
  const open = todos.filter(td => !td.done).length;
  const badge = $("todoCount");
  badge.textContent = open;
  badge.classList.toggle("hidden", open === 0);
  todos.forEach((td, i) => {
    const li = document.createElement("li");
    if (td.done) li.classList.add("done");
    li.innerHTML = `<input type="checkbox" ${td.done ? "checked" : ""} aria-label="done">
      <span class="t"></span>
      <button title="Pin">${td.pinned ? "📌" : "📍"}</button>
      <button title="Delete">✕</button>`;
    li.querySelector(".t").textContent = td.text;
    li.querySelector("input").onchange = e => { td.done = e.target.checked; saveAll(); renderTodos(); };
    li.querySelectorAll("button")[0].onclick = () => { td.pinned = !td.pinned; saveAll(); renderTodos(); };
    li.querySelectorAll("button")[1].onclick = () => { todos.splice(i, 1); saveAll(); renderTodos(); };
    ul.appendChild(li);
  });
}

/* ---------------- bookmarks ---------------- */
async function renderBookmarks() {
  const list = $("bookmarkList");
  const empty = $("bookmarkEmpty");
  list.innerHTML = "";
  if (!(window.chrome && chrome.bookmarks)) {
    $("bookmarkBtn").style.display = "none";
    return;
  }
  try {
    const tree = await chrome.bookmarks.getTree();
    const items = [];
    (function walk(nodes) {
      nodes.forEach(n => {
        if (n.url) items.push(n);
        if (n.children) walk(n.children);
      });
    })(tree);
    if (!items.length) { empty.classList.remove("hidden"); return; }
    empty.classList.add("hidden");
    items.slice(0, 40).forEach(b => {
      const a = document.createElement("a");
      a.href = b.url; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = `<img src="https://www.google.com/s2/favicons?domain=${encodeURIComponent(hostOf(b.url))}&sz=32" alt="" onerror="this.remove()"><span></span>`;
      a.querySelector("span").textContent = b.title || b.url;
      list.appendChild(a);
    });
  } catch (e) {
    empty.classList.remove("hidden");
  }
}

/* ---------------- weather ---------------- */
async function refreshWeather() {
  const r = await fetchWeather(S.city, S.unit, S.lat, S.lon);
  if (r) { S.city = r.city; S.lat = r.lat; S.lon = r.lon; saveAll(); }
}

/* ---------------- panels & modal ---------------- */
function closeAllPanels() {
  ["todoPanel", "bookmarkPanel"].forEach(id => $(id).classList.add("hidden"));
  ["settingsModal", "shortcutModal"].forEach(id => $(id).classList.add("hidden"));
  $("appsMenu").classList.add("hidden");
  const em = $("engineMenu"); if (em) em.classList.add("hidden");
  const sb = $("suggestBox"); if (sb) sb.classList.add("hidden");
}
function bindPanels() {
  $("todoBtn").onclick = () => { const p = $("todoPanel"); const open = p.classList.contains("hidden"); closeAllPanels(); if (open) p.classList.remove("hidden"); };
  $("bookmarkBtn").onclick = () => { const p = $("bookmarkPanel"); const open = p.classList.contains("hidden"); closeAllPanels(); if (open) { p.classList.remove("hidden"); renderBookmarks(); } };
  $("menuBtn").onclick = () => { const m = $("settingsModal"); const open = m.classList.contains("hidden"); closeAllPanels(); if (open) m.classList.remove("hidden"); };
  $("appsBtn").onclick = e => { e.stopPropagation(); $("appsMenu").classList.toggle("hidden"); };
  document.querySelectorAll(".close-panel").forEach(b =>
    b.onclick = () => $(b.dataset.close).classList.add("hidden"));
  document.querySelectorAll(".modal-overlay, .drawer-overlay").forEach(o =>
    o.addEventListener("click", e => { if (e.target === o) o.classList.add("hidden"); }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAllPanels(); });
  document.addEventListener("click", e => {
    if (!e.target.closest("#appsMenu") && !e.target.closest("#appsBtn")) $("appsMenu").classList.add("hidden");
    if (!e.target.closest("#engineMenu") && !e.target.closest("#engineBtn")) $("engineMenu").classList.add("hidden");
  });
}

/* ---------------- settings bindings ---------------- */
function bindSettings() {
  $("themeModeSel").onchange = e => { S.themeMode = e.target.value; applyTheme(); saveAll(); };
  $("opacityRange").oninput = e => { S.opacity = +e.target.value; applyTheme(); saveAll(); };
  $("customColor").oninput = e => { S.theme = e.target.value; applyTheme(); saveAll(); };
  $("clockStyleSel").onchange = e => { S.clockStyle = e.target.value; tickClock(); saveAll(); };
  $("hour24Toggle").onchange = e => { S.hour24 = e.target.checked; tickClock(); saveAll(); };
  $("nameInput").onchange = e => { S.name = e.target.value.trim(); tickClock(); saveAll(); };
  $("cityInput").onchange = e => { S.city = e.target.value.trim() || "Dhaka"; S.lat = null; S.lon = null; refreshWeather(); saveAll(); };
  $("unitSel").onchange = e => { S.unit = e.target.value; refreshWeather(); saveAll(); };
  $("locateBtn").onclick = () => {
    if (!navigator.geolocation) { toast(t("locationFail")); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      S.lat = pos.coords.latitude; S.lon = pos.coords.longitude;
      refreshWeather(); saveAll();
    }, () => toast(t("locationFail")));
  };
  $("wpNone").onclick = () => { S.wallpaper = "none"; S.wallpaperData = ""; applyWallpaper(); saveAll(); };
  $("wpDaily").onclick = () => { S.wallpaper = "daily"; applyWallpaper(); saveAll(); };
  $("wpUpload").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { S.wallpaper = "upload"; S.wallpaperData = r.result; applyWallpaper(); saveAll(); toast(t("saved")); };
    r.readAsDataURL(f);
  };
  $("langEn").onclick = () => setLang("en");
  $("langBn").onclick = () => setLang("bn");
  $("backupBtn").onclick = async () => {
    const data = JSON.stringify({ app: "shuru-new-tab", version: "1.0.0", settings: S, shortcuts, todos }, null, 2);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([data], { type: "application/json" }));
    a.download = "shuru-backup.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  $("restoreFile").onchange = e => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = async () => {
      try {
        const d = JSON.parse(r.result);
        if (d.settings) S = { ...DEFAULTS, ...d.settings };
        if (Array.isArray(d.shortcuts)) shortcuts = d.shortcuts;
        if (Array.isArray(d.todos)) todos = d.todos;
        await saveAll();
        toast(t("restored"));
        setTimeout(() => location.reload(), 700);
      } catch (err) { toast("Invalid backup file"); }
    };
    r.readAsText(f);
  };
  $("resetBtn").onclick = async () => {
    if (!confirm(t("confirmReset"))) return;
    await DB.clear();
    location.reload();
  };
  $("weatherCard").onclick = () => refreshWeather();
}
function setLang(lang) {
  LANG = lang; S.lang = lang;
  applyI18n(); showQuote(); renderShortcuts(); renderTodayFocus(); tickClock();
  $("langEn").classList.toggle("active", lang === "en");
  $("langBn").classList.toggle("active", lang === "bn");
  saveAll();
}
function syncSettingsForm() {
  $("clockStyleSel").value = S.clockStyle;
  $("themeModeSel").value = S.themeMode || (S.dark ? "dark" : "light");
  $("opacityRange").value = S.opacity ?? 82;
  $("hour24Toggle").checked = !!S.hour24;
  $("nameInput").value = S.name || "";
  $("cityInput").value = S.city || "";
  $("unitSel").value = S.unit || "c";
  $("langEn").classList.toggle("active", LANG === "en");
  $("langBn").classList.toggle("active", LANG === "bn");
}

/* ---------------- init ---------------- */
async function init() {
  const savedS = await DB.get("settings");
  if (savedS) S = { ...DEFAULTS, ...savedS };
  const savedSc = await DB.get("shortcuts");
  if (Array.isArray(savedSc) && savedSc.length) shortcuts = savedSc;
  const savedTd = await DB.get("todos");
  if (Array.isArray(savedTd)) todos = savedTd;

  // v2 shortcut logos: give saved shortcuts their proper icons and drop the
  // ChatGPT shortcut (it already lives in the AI tools row).
  if ((S.defaultsV || 0) < 2) {
    const ICON_FIX = {
      "btebresults.com": "https://btebresults.com/favicon-96x96.png",
      "kazirifat.pro.bd": null,
      "kazirifat.vercel.app": null,
      "drive.google.com": "https://ssl.gstatic.com/docs/doclist/images/drive_2022q3_32dp.png"
    };
    shortcuts = shortcuts
      .filter(sc => !/chat\.openai\.com/i.test(sc.url || ""))
      .map(sc => {
        const fix = ICON_FIX[hostOf(sc.url)];
        return fix === undefined ? sc : { ...sc, icon: fix };
      });
    S.defaultsV = 2;
  }

  // v3: pro look — analog blob clock by default; portfolio links move from
  // the broken kazirifat.pro.bd domain to kazirifat.vercel.app.
  if ((S.defaultsV || 0) < 3) {
    S.clockStyle = "analog";
    shortcuts = shortcuts.map(sc => {
      if (/kazirifat\.pro\.bd/i.test(sc.url || "")) {
        return { ...sc, url: sc.url.replace(/kazirifat\.pro\.bd/i, "kazirifat.vercel.app") };
      }
      return sc;
    });
    S.defaultsV = 3;
  }

  // v4: theme mode (light/dark/system) + card opacity.
  if ((S.defaultsV || 0) < 4) {
    if (!S.themeMode) S.themeMode = S.dark ? "dark" : "light";
    if (S.opacity == null) S.opacity = 82;
    S.defaultsV = 4;
  }
  // v5: photo wallpaper is now the default (the old flat default looked bare).
  if ((S.defaultsV || 0) < 5) {
    if (S.wallpaper === "none") S.wallpaper = "daily";
    S.defaultsV = 5;
  }

  if (!S.lang) {
    S.lang = (navigator.language || "en").toLowerCase().startsWith("bn") ? "bn" : "en";
  }
  LANG = S.lang;
  midnightCleanup();
  applyI18n();
  renderThemes();
  applyTheme();
  renderEngineBtn();
  renderEngineMenu();
  renderEngineSwitch();
  renderShortcuts();
  renderAiTools();
  renderTodos();
  showQuote();
  syncSettingsForm();
  buildClockFace();
  renderTodayFocus(); bindTodayFocus();
  renderFocus(); bindFocus();
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
  tickClock();
  setInterval(tickClock, 1000);
  setInterval(refreshWeather, 30 * 60 * 1000);

  $("searchForm").addEventListener("submit", e => { e.preventDefault(); doSearch(); });
  $("searchInput").addEventListener("input", e => {
    clearTimeout(suggestTimer);
    const q = e.target.value.trim();
    if (q.length < 2) { const b = $("suggestBox"); if (b) b.classList.add("hidden"); return; }
    suggestTimer = setTimeout(async () => showSuggestions(await fetchSuggestions(q)), 250);
  });
  $("engineBtn").onclick = e => { e.stopPropagation(); $("engineMenu").classList.toggle("hidden"); };
  setupVoice();

  $("todoForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("todoInput").value.trim();
    if (!v) return;
    todos.unshift({ text: v, done: false, pinned: false });
    $("todoInput").value = "";
    saveAll(); renderTodos();
  });
  $("scSave").onclick = async () => {
    const name = $("scName").value.trim();
    const url = normUrl($("scUrl").value);
    if (!name || !url) return;
    const old = editingSc >= 0 ? shortcuts[editingSc] : null;
    const keepIcon = old && hostOf(old.url) === hostOf(url) && old.icon !== undefined ? { icon: old.icon } : {};
    if (editingSc < 0) shortcuts.push({ name, url });
    else shortcuts[editingSc] = { name, url, ...keepIcon };
    await saveAll(); renderShortcuts();
    $("shortcutModal").classList.add("hidden");
    toast(t("saved"));
  };
  $("scDelete").onclick = async () => {
    if (editingSc >= 0) shortcuts.splice(editingSc, 1);
    await saveAll(); renderShortcuts();
    $("shortcutModal").classList.add("hidden");
    toast(t("deleted"));
  };

  bindPanels();
  bindSettings();
  refreshWeather();
  await saveAll();
}
document.addEventListener("DOMContentLoaded", init);
