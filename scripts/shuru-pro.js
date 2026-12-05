/*
 * Shuru New Tab - "Shuru Pro" features
 * Looks (style presets), Daily Focus, Bangla date (বঙ্গাব্দ), Focus timer,
 * Quick notes, Zen mode and a Command palette (Ctrl/Cmd + K).
 *
 * Based on "Material You New Tab" (MYNT)
 * Copyright (c) 2024-2026 Prem, 2023-2025 XengShi
 * Modifications (c) 2026 Shuru New Tab contributors
 * Licensed under the GNU General Public License v3.0 (GPL-3.0)
 */

(() => {
    "use strict";

    /* ------------------------------------------------------------------ */
    /* Strings (Bangla when the UI language is বাংলা, English otherwise)   */
    /* ------------------------------------------------------------------ */
    const STR = {
        en: {
            section: "Shuru Pro",
            look: "Look", lookInfo: "Pick a style for the whole page",
            looks: { sunrise: "Sunrise", aurora: "Aurora", minimal: "Minimal", bento: "Bento", paper: "Paper" },
            banglaDate: "Bangla date (বঙ্গাব্দ)", banglaDateInfo: "Show today's Bengali calendar date",
            dailyFocus: "Daily focus", dailyFocusInfo: "One main goal for today, under the date",
            dock: "Shuru dock", dockInfo: "Quick buttons for timer, notes, zen and commands",
            timerLen: "Focus timer", timerLenInfo: "Focus and break length in minutes",
            focusPlaceholder: "What is your main focus today?",
            focusDone: "Done. Nice work!", focusEdit: "Change", focusClear: "Remove",
            focusLabel: "Today's focus",
            timer: "Focus timer", focus: "Focus", brk: "Break", start: "Start", pause: "Pause",
            reset: "Reset", skip: "Skip", sessions: n => `${n} focus session${n === 1 ? "" : "s"} today`,
            timeUpFocus: "Focus session done. Take a break.", timeUpBreak: "Break is over. Back to it!",
            notes: "Quick notes", notesPlaceholder: "Write anything. It saves by itself.",
            copy: "Copy", copied: "Copied", clear: "Clear", saved: "Saved", chars: n => `${n} characters`,
            clearConfirm: "Clear all notes?",
            zen: "Zen mode", zenExit: "Exit zen (Esc)",
            palette: "Commands", palettePlaceholder: "Type a command, a shortcut or a search...",
            paletteHint: "↑↓ to move · Enter to run · Esc to close",
            searchFor: q => `Search the web for "${q}"`, openUrl: u => `Open ${u}`,
            groups: { actions: "Actions", looks: "Looks", shortcuts: "Shortcuts", search: "Search" },
            cmd: {
                settings: "Open settings", timer: "Show / hide focus timer", timerToggle: "Start / pause timer",
                notes: "Show / hide quick notes", zen: "Zen mode on / off", todo: "Open to-do list",
                bookmarks: "Open bookmarks", light: "Light mode", dark: "Dark mode", system: "System theme",
                backup: "Back up settings", focus: "Set today's focus", look: n => `Look: ${n}`, layout: n => `Layout: ${n}`
            },
            min: "min",
            layout: "Home layout", layoutInfo: "Classic: clock on the left. Studio: everything centered",
            layouts: { studio: "Studio", classic: "Classic" },
            greet: ["Good night", "Good morning", "Good afternoon", "Good evening"],
            weatherToggle: "Show weather details",
            menuSub: "Settings", close: "Close"
        },
        bn: {
            section: "শুরু প্রো",
            look: "লুক", lookInfo: "পুরো পেজের জন্য একটি স্টাইল বেছে নিন",
            looks: { sunrise: "সূর্যোদয়", aurora: "অরোরা", minimal: "মিনিমাল", bento: "বেন্টো", paper: "পেপার" },
            banglaDate: "বাংলা তারিখ (বঙ্গাব্দ)", banglaDateInfo: "আজকের বাংলা ক্যালেন্ডারের তারিখ দেখান",
            dailyFocus: "আজকের লক্ষ্য", dailyFocusInfo: "তারিখের নিচে আজকের একটি মূল লক্ষ্য",
            dock: "শুরু ডক", dockInfo: "টাইমার, নোট, জেন ও কমান্ডের দ্রুত বাটন",
            timerLen: "ফোকাস টাইমার", timerLenInfo: "ফোকাস ও বিরতির সময় (মিনিটে)",
            focusPlaceholder: "আজ আপনার মূল লক্ষ্য কী?",
            focusDone: "হয়ে গেছে। দারুণ!", focusEdit: "বদলান", focusClear: "মুছুন",
            focusLabel: "আজকের লক্ষ্য",
            timer: "ফোকাস টাইমার", focus: "ফোকাস", brk: "বিরতি", start: "শুরু", pause: "থামান",
            reset: "রিসেট", skip: "পরেরটা", sessions: n => `আজ ${toBnDigits(n)}টি ফোকাস সেশন`,
            timeUpFocus: "ফোকাস সেশন শেষ। একটু বিরতি নিন।", timeUpBreak: "বিরতি শেষ। আবার শুরু করুন!",
            notes: "দ্রুত নোট", notesPlaceholder: "যা খুশি লিখুন। নিজে থেকেই সেভ হবে।",
            copy: "কপি", copied: "কপি হয়েছে", clear: "মুছুন", saved: "সেভ হয়েছে", chars: n => `${toBnDigits(n)} অক্ষর`,
            clearConfirm: "সব নোট মুছে ফেলবেন?",
            zen: "জেন মোড", zenExit: "জেন থেকে বের হন (Esc)",
            palette: "কমান্ড", palettePlaceholder: "কমান্ড, শর্টকাট বা সার্চ লিখুন...",
            paletteHint: "↑↓ বাছাই · Enter চালান · Esc বন্ধ",
            searchFor: q => `ওয়েবে খুঁজুন: "${q}"`, openUrl: u => `খুলুন: ${u}`,
            groups: { actions: "কাজ", looks: "লুক", shortcuts: "শর্টকাট", search: "সার্চ" },
            cmd: {
                settings: "সেটিংস খুলুন", timer: "ফোকাস টাইমার দেখান / লুকান", timerToggle: "টাইমার শুরু / থামান",
                notes: "দ্রুত নোট দেখান / লুকান", zen: "জেন মোড চালু / বন্ধ", todo: "টু-ডু লিস্ট খুলুন",
                bookmarks: "বুকমার্ক খুলুন", light: "লাইট মোড", dark: "ডার্ক মোড", system: "সিস্টেম থিম",
                backup: "সেটিংস ব্যাকআপ", focus: "আজকের লক্ষ্য ঠিক করুন", look: n => `লুক: ${n}`, layout: n => `লেআউট: ${n}`
            },
            min: "মিনিট",
            layout: "হোম লেআউট", layoutInfo: "ক্লাসিক: বাঁয়ে ঘড়ি। স্টুডিও: সব মাঝখানে",
            layouts: { studio: "স্টুডিও", classic: "ক্লাসিক" },
            greet: ["শুভ রাত্রি", "শুভ সকাল", "শুভ দুপুর", "শুভ সন্ধ্যা"],
            weatherToggle: "আবহাওয়ার বিস্তারিত দেখান",
            menuSub: "সেটিংস", close: "বন্ধ করুন"
        }
    };

    const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
    function toBnDigits(v) { return String(v).replace(/[0-9]/g, d => BN_DIGITS[d]); }

    const lang = () => (typeof currentLanguage !== "undefined" && currentLanguage === "bn") ? "bn" : "en";
    const t = () => STR[lang()];
    const num = v => lang() === "bn" ? toBnDigits(v) : String(v);

    /* ------------------------------------------------------------------ */
    /* Small helpers                                                      */
    /* ------------------------------------------------------------------ */
    const $ = (sel, root = document) => root.querySelector(sel);
    const store = {
        get(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch { return fallback; }
        },
        set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
        flag(key, fallback = true) {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : raw === "on";
        },
        setFlag(key, on) { localStorage.setItem(key, on ? "on" : "off"); }
    };

    function el(tag, attrs = {}, children = []) {
        const node = document.createElement(tag);
        for (const [k, v] of Object.entries(attrs)) {
            if (v === null || v === undefined || v === false) continue;
            if (k === "class") node.className = v;
            else if (k === "text") node.textContent = v;
            else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
            else node.setAttribute(k, v === true ? "" : v);
        }
        (Array.isArray(children) ? children : [children]).forEach(c => {
            if (c === null || c === undefined) return;
            node.append(c instanceof Node ? c : document.createTextNode(String(c)));
        });
        return node;
    }

    function svgIcon(path, size = 22) {
        const ns = "http://www.w3.org/2000/svg";
        const s = document.createElementNS(ns, "svg");
        s.setAttribute("viewBox", "0 0 24 24");
        s.setAttribute("width", size);
        s.setAttribute("height", size);
        s.setAttribute("aria-hidden", "true");
        const p = document.createElementNS(ns, "path");
        p.setAttribute("d", path);
        s.append(p);
        return s;
    }

    const ICONS = {
        command: "M6.5 21A3.5 3.5 0 0 1 3 17.5A3.5 3.5 0 0 1 6.5 14H8v-4H6.5A3.5 3.5 0 0 1 3 6.5A3.5 3.5 0 0 1 6.5 3A3.5 3.5 0 0 1 10 6.5V8h4V6.5A3.5 3.5 0 0 1 17.5 3A3.5 3.5 0 0 1 21 6.5a3.5 3.5 0 0 1-3.5 3.5H16v4h1.5a3.5 3.5 0 0 1 3.5 3.5a3.5 3.5 0 0 1-3.5 3.5a3.5 3.5 0 0 1-3.5-3.5V16h-4v1.5A3.5 3.5 0 0 1 6.5 21m0-2A1.5 1.5 0 0 0 8 17.5V16H6.5A1.5 1.5 0 0 0 5 17.5A1.5 1.5 0 0 0 6.5 19m11 0a1.5 1.5 0 0 0 1.5-1.5a1.5 1.5 0 0 0-1.5-1.5H16v1.5a1.5 1.5 0 0 0 1.5 1.5M10 14h4v-4h-4zm-3.5-6H8V6.5A1.5 1.5 0 0 0 6.5 5A1.5 1.5 0 0 0 5 6.5A1.5 1.5 0 0 0 6.5 8m9.5 0h1.5A1.5 1.5 0 0 0 19 6.5A1.5 1.5 0 0 0 17.5 5A1.5 1.5 0 0 0 16 6.5z",
        timer: "M15 1H9v2h6zm-4 13h2V8h-2zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42A8.96 8.96 0 0 0 12 4a9 9 0 0 0-9 9c0 4.97 4.02 9 9 9a8.994 8.994 0 0 0 7.03-14.61M12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7s7 3.13 7 7s-3.13 7-7 7",
        notes: "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8zm2 16H8v-2h8zm0-4H8v-2h8zm-3-5V3.5L18.5 9z",
        zen: "M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2q.35 0 .688.025t.662.075q-1.05 1-1.687 2.338T11 7.4q0 2.775 1.938 4.713T17.6 14.05q1.575 0 2.938-.637T22.85 11.7q.05.325.075.663T22.95 13q0 2.075-.787 3.9t-2.138 3.175t-3.175 2.137T12 22",
        close: "M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z",
        search: "M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16A6.5 6.5 0 0 1 3 9.5A6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14S14 12 14 9.5S12 5 9.5 5",
        link: "M10.59 13.41c.41.39.41 1.03 0 1.42c-.39.39-1.03.39-1.42 0a5.003 5.003 0 0 1 0-7.07l3.54-3.54a5.003 5.003 0 0 1 7.07 0a5.003 5.003 0 0 1 0 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a2.98 2.98 0 0 0 0-4.24a2.98 2.98 0 0 0-4.24 0l-3.53 3.53a2.98 2.98 0 0 0 0 4.24m2.82-4.24c.39-.39 1.03-.39 1.42 0a5.003 5.003 0 0 1 0 7.07l-3.54 3.54a5.003 5.003 0 0 1-7.07 0a5.003 5.003 0 0 1 0-7.07l1.49-1.49c-.01.82.12 1.64.4 2.43l-.47.47a2.98 2.98 0 0 0 0 4.24a2.98 2.98 0 0 0 4.24 0l3.53-3.53a2.98 2.98 0 0 0 0-4.24a.973.973 0 0 1 0-1.42",
        bolt: "M11 15H6l7-14v8h5l-7 14z",
        palette: "M12 22A10 10 0 0 1 2 12A10 10 0 0 1 12 2c5.5 0 10 4 10 9a6 6 0 0 1-6 6h-1.8c-.3 0-.5.2-.5.5c0 .1.1.2.1.3c.4.5.6 1.1.6 1.7c.1 1.4-1 2.5-2.4 2.5m0-18a8 8 0 0 0-8 8a8 8 0 0 0 8 8c.3 0 .5-.2.5-.5c0-.2-.1-.3-.1-.4c-.4-.5-.6-1-.6-1.6c0-1.4 1.1-2.5 2.5-2.5H16a4 4 0 0 0 4-4c0-3.9-3.6-7-8-7m-5.5 6c.8 0 1.5.7 1.5 1.5S7.3 13 6.5 13S5 12.3 5 11.5S5.7 10 6.5 10m3-4c.8 0 1.5.7 1.5 1.5S10.3 9 9.5 9S8 8.3 8 7.5S8.7 6 9.5 6m5 0c.8 0 1.5.7 1.5 1.5S15.3 9 14.5 9S13 8.3 13 7.5S13.7 6 14.5 6m3 4c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5"
    };

    function toast(message) {
        let box = $("#shuruToast");
        if (!box) {
            box = el("div", { id: "shuruToast", role: "status", "aria-live": "polite" });
            document.body.append(box);
        }
        box.textContent = message;
        box.classList.remove("show");
        void box.offsetWidth;
        box.classList.add("show");
        clearTimeout(toast._t);
        toast._t = setTimeout(() => box.classList.remove("show"), 2600);
    }

    const todayKey = () => {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    };

    /* ------------------------------------------------------------------ */
    /* 1. Looks (style presets)                                           */
    /* ------------------------------------------------------------------ */
    const LOOKS = ["sunrise", "aurora", "minimal", "bento", "paper"];
    const LOOK_KEY = "shuruLook";

    function applyLook(look) {
        if (!LOOKS.includes(look)) look = "sunrise";
        document.documentElement.dataset.look = look;
        localStorage.setItem(LOOK_KEY, look);
        document.querySelectorAll(".shuruLookCard").forEach(c => {
            c.setAttribute("aria-checked", String(c.dataset.look === look));
        });
    }
    // Apply as early as possible to avoid a flash
    applyLook(localStorage.getItem(LOOK_KEY) || "sunrise");

    /* ------------------------------------------------------------------ */
    /* 1b. Home layout: "studio" (new, centered) or "classic" (original)    */
    /* ------------------------------------------------------------------ */
    const LAYOUTS = ["classic", "studio"];
    const LAYOUT_KEY = "shuruLayout";
    function applyLayout(layout) {
        if (!LAYOUTS.includes(layout)) layout = "classic";
        document.documentElement.dataset.layout = layout;
        localStorage.setItem(LAYOUT_KEY, layout);
        document.querySelectorAll(".shuruLayoutCard").forEach(c => c.setAttribute("aria-checked", String(c.dataset.layout === layout)));
    }
    applyLayout(localStorage.getItem(LAYOUT_KEY) || "classic");

    /* ------------------------------------------------------------------ */
    /* 2. Bangla date (Bangladesh revised calendar, 1 Boishakh = 14 April)  */
    /* ------------------------------------------------------------------ */
    const BN_MONTHS = ["বৈশাখ", "জ্যৈষ্ঠ", "আষাঢ়", "শ্রাবণ", "ভাদ্র", "আশ্বিন", "কার্তিক", "অগ্রহায়ণ", "পৌষ", "মাঘ", "ফাল্গুন", "চৈত্র"];
    const BN_DAYS = ["রবিবার", "সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার"];
    const BN_SEASONS = ["গ্রীষ্ম", "গ্রীষ্ম", "বর্ষা", "বর্ষা", "শরৎ", "শরৎ", "হেমন্ত", "হেমন্ত", "শীত", "শীত", "বসন্ত", "বসন্ত"];

    function banglaDate(date = new Date()) {
        const y = date.getFullYear();
        const today = Date.UTC(y, date.getMonth(), date.getDate());
        let startYear = y;
        if (today < Date.UTC(y, 3, 14)) startYear = y - 1;
        const start = Date.UTC(startYear, 3, 14);
        let offset = Math.round((today - start) / 86400000);
        // Falgun gets 30 days when the February that falls in it is in a leap year
        const febYear = startYear + 1;
        const leap = (febYear % 4 === 0 && febYear % 100 !== 0) || febYear % 400 === 0;
        const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
        let m = 0;
        while (m < 11 && offset >= lengths[m]) { offset -= lengths[m]; m++; }
        return {
            day: offset + 1,
            month: BN_MONTHS[m],
            year: startYear - 593,
            weekday: BN_DAYS[date.getDay()],
            season: BN_SEASONS[m]
        };
    }

    function renderBanglaDate() {
        const box = $("#shuruBanglaDate");
        if (!box) return;
        const on = store.flag("shuruBanglaDate", true);
        box.hidden = !on;
        if (!on) return;
        const b = banglaDate();
        box.textContent = `${toBnDigits(b.day)} ${b.month} ${toBnDigits(b.year)} বঙ্গাব্দ · ${b.season}কাল`;
        box.title = `${b.weekday}, ${toBnDigits(b.day)} ${b.month} ${toBnDigits(b.year)}`;
    }

    /* ------------------------------------------------------------------ */
    /* 3. Daily focus                                                      */
    /* ------------------------------------------------------------------ */
    const FOCUS_KEY = "shuruDailyFocus";

    function renderFocus(editing = false) {
        const box = $("#shuruFocus");
        if (!box) return;
        const on = store.flag("shuruDailyFocusOn", true);
        box.hidden = !on;
        box.replaceChildren();
        if (!on) return;

        let data = store.get(FOCUS_KEY, null);
        if (data && data.date !== todayKey()) data = null;
        const s = t();

        if (!data || editing) {
            const input = el("input", {
                class: "shuruFocusInput", type: "text", maxlength: "120",
                placeholder: s.focusPlaceholder, "aria-label": s.focusLabel,
                value: data?.text || ""
            });
            input.addEventListener("keydown", e => {
                e.stopPropagation();
                if (e.key === "Enter" && input.value.trim()) {
                    store.set(FOCUS_KEY, { date: todayKey(), text: input.value.trim(), done: false });
                    renderFocus();
                } else if (e.key === "Escape" && data) {
                    renderFocus();
                }
            });
            box.append(input);
            if (editing) requestAnimationFrame(() => input.focus());
            return;
        }

        const check = el("button", {
            class: "shuruFocusCheck", type: "button", role: "checkbox",
            "aria-checked": String(!!data.done), "aria-label": s.focusLabel,
            onclick: () => {
                data.done = !data.done;
                store.set(FOCUS_KEY, data);
                renderFocus();
                if (data.done) { celebrate(); toast(s.focusDone); }
            }
        });
        const label = el("span", { class: "shuruFocusText", text: data.text });
        const edit = el("button", { class: "shuruFocusAction", type: "button", title: s.focusEdit, "aria-label": s.focusEdit, onclick: () => renderFocus(true) }, "✎");
        const clear = el("button", {
            class: "shuruFocusAction", type: "button", title: s.focusClear, "aria-label": s.focusClear,
            onclick: () => { localStorage.removeItem(FOCUS_KEY); renderFocus(); }
        }, svgIcon(ICONS.close, 16));
        box.append(el("div", { class: "shuruFocusRow" + (data.done ? " done" : "") }, [
            el("span", { class: "shuruFocusEyebrow", text: s.focusLabel }),
            el("div", { class: "shuruFocusLine" }, [check, label, edit, clear])
        ]));
    }

    function celebrate() {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const layer = el("div", { class: "shuruConfetti", "aria-hidden": "true" });
        const colors = ["var(--darkColor-blue)", "#ffb36b", "#ff8fa3", "#5ad1b3", "#ffd166"];
        for (let i = 0; i < 36; i++) {
            const p = el("i");
            p.style.setProperty("--x", `${(Math.random() * 2 - 1) * 46}vw`);
            p.style.setProperty("--y", `${-20 - Math.random() * 45}vh`);
            p.style.setProperty("--r", `${Math.random() * 720 - 360}deg`);
            p.style.setProperty("--d", `${0.9 + Math.random() * 0.7}s`);
            p.style.background = colors[i % colors.length];
            layer.append(p);
        }
        document.body.append(layer);
        setTimeout(() => layer.remove(), 1900);
    }

    /* ------------------------------------------------------------------ */
    /* 4. Focus timer (Pomodoro)                                           */
    /* ------------------------------------------------------------------ */
    const TIMER_KEY = "shuruTimer";
    const TIMER_CFG_KEY = "shuruTimerConfig";
    const TIMER_STATS_KEY = "shuruTimerStats";
    const RING = 2 * Math.PI * 52;

    const timerCfg = () => {
        const c = store.get(TIMER_CFG_KEY, {});
        return {
            focus: Math.min(180, Math.max(1, parseInt(c.focus) || 25)),
            brk: Math.min(60, Math.max(1, parseInt(c.brk) || 5))
        };
    };
    const modeLength = mode => (mode === "break" ? timerCfg().brk : timerCfg().focus) * 60000;

    function timerState() {
        const s = store.get(TIMER_KEY, null);
        if (s && (s.mode === "focus" || s.mode === "break")) return s;
        return { mode: "focus", running: false, endsAt: null, remaining: modeLength("focus") };
    }
    const remainingOf = s => Math.max(0, s.running ? s.endsAt - Date.now() : s.remaining);

    function fmt(ms) {
        const total = Math.ceil(ms / 1000);
        const m = Math.floor(total / 60), sec = total % 60;
        return num(`${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`);
    }

    function setTimer(s) { store.set(TIMER_KEY, s); renderTimer(); }

    function timerToggleRun() {
        const s = timerState();
        if (s.running) setTimer({ ...s, running: false, remaining: remainingOf(s), endsAt: null });
        else setTimer({ ...s, running: true, endsAt: Date.now() + remainingOf(s) });
    }
    function timerReset(mode) {
        const m = mode || timerState().mode;
        setTimer({ mode: m, running: false, endsAt: null, remaining: modeLength(m) });
    }

    function beep() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            [0, 0.28, 0.56].forEach((at, i) => {
                const o = ctx.createOscillator(), g = ctx.createGain();
                o.type = "sine";
                o.frequency.value = i === 2 ? 1046 : 784;
                g.gain.setValueAtTime(0.0001, ctx.currentTime + at);
                g.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + at + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.25);
                o.connect(g).connect(ctx.destination);
                o.start(ctx.currentTime + at);
                o.stop(ctx.currentTime + at + 0.3);
            });
            setTimeout(() => ctx.close(), 1200);
        } catch { /* audio not available */ }
    }

    function finishTimer(s) {
        const s2 = t();
        if (s.mode === "focus") {
            const stats = store.get(TIMER_STATS_KEY, {});
            const count = (stats.date === todayKey() ? stats.count : 0) + 1;
            store.set(TIMER_STATS_KEY, { date: todayKey(), count });
        }
        const next = s.mode === "focus" ? "break" : "focus";
        // Only one open tab should announce the end
        const claim = `${s.mode}:${s.endsAt}`;
        const already = localStorage.getItem("shuruTimerDone") === claim;
        localStorage.setItem("shuruTimerDone", claim);
        store.set(TIMER_KEY, { mode: next, running: false, endsAt: null, remaining: modeLength(next) });
        if (!already && document.visibilityState === "visible") {
            beep();
            toast(s.mode === "focus" ? s2.timeUpFocus : s2.timeUpBreak);
        }
    }

    let baseTitle = null;
    function renderTimer() {
        const panel = $("#shuruTimerPanel");
        const s = timerState();
        if (s.running && s.endsAt <= Date.now()) { finishTimer(s); return renderTimer(); }
        const left = remainingOf(s);
        const total = modeLength(s.mode);
        const str = t();

        // Show the countdown in the tab title only while running, then restore it
        if (s.running) {
            if (baseTitle === null) baseTitle = document.title;
            document.title = `${fmt(left)} · ${s.mode === "focus" ? str.focus : str.brk}`;
        } else if (baseTitle !== null) {
            document.title = baseTitle;
            baseTitle = null;
        }

        const dockBtn = $("#shuruDockTimer");
        if (dockBtn) {
            dockBtn.classList.toggle("running", s.running);
            dockBtn.dataset.badge = s.running ? num(Math.ceil(left / 60000)) : "";
        }
        if (!panel) return;
        panel.dataset.mode = s.mode;
        $(".shuruTimerTime", panel).textContent = fmt(left);
        $(".shuruRingFg", panel).style.strokeDashoffset = String(RING * (1 - Math.min(1, left / total)));
        $(".shuruTimerRun", panel).textContent = s.running ? str.pause : str.start;
        panel.querySelectorAll(".shuruChip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.mode === s.mode)));
        const stats = store.get(TIMER_STATS_KEY, {});
        $(".shuruTimerStats", panel).textContent = str.sessions(stats.date === todayKey() ? stats.count : 0);
    }

    function buildTimerPanel() {
        const s = t();
        const ns = "http://www.w3.org/2000/svg";
        const ring = document.createElementNS(ns, "svg");
        ring.setAttribute("viewBox", "0 0 120 120");
        ring.setAttribute("class", "shuruRing");
        ring.innerHTML = `<circle class="shuruRingBg" cx="60" cy="60" r="52"/><circle class="shuruRingFg" cx="60" cy="60" r="52" stroke-dasharray="${RING}" stroke-dashoffset="0"/>`;

        const chip = (mode, label) => el("button", {
            class: "shuruChip", type: "button", "data-mode": mode, "aria-pressed": "false",
            onclick: () => timerReset(mode)
        }, label);

        return el("section", { class: "shuruPanel", id: "shuruTimerPanel", "aria-label": s.timer, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("h2", { text: s.timer }),
                el("button", { class: "shuruIconBtn", type: "button", "aria-label": "Close", onclick: () => togglePanel("timer", false) }, svgIcon(ICONS.close, 18))
            ]),
            el("div", { class: "shuruChips" }, [chip("focus", s.focus), chip("break", s.brk)]),
            el("div", { class: "shuruRingWrap" }, [ring, el("div", { class: "shuruTimerTime", "aria-live": "off" }, "25:00")]),
            el("div", { class: "shuruTimerBtns" }, [
                el("button", { class: "shuruBtn primary shuruTimerRun", type: "button", onclick: timerToggleRun }, s.start),
                el("button", { class: "shuruBtn", type: "button", onclick: () => timerReset() }, s.reset),
                el("button", {
                    class: "shuruBtn", type: "button",
                    onclick: () => { const st = timerState(); timerReset(st.mode === "focus" ? "break" : "focus"); }
                }, s.skip)
            ]),
            el("p", { class: "shuruTimerStats" })
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* 5. Quick notes                                                     */
    /* ------------------------------------------------------------------ */
    const NOTES_KEY = "shuruNotes";

    function buildNotesPanel() {
        const s = t();
        const area = el("textarea", { class: "shuruNotesArea", placeholder: s.notesPlaceholder, spellcheck: "true", "aria-label": s.notes });
        area.value = localStorage.getItem(NOTES_KEY) || "";
        const meta = el("span", { class: "shuruNotesMeta" });
        const updateMeta = (savedNow) => { meta.textContent = savedNow ? `${s.saved} · ${s.chars(area.value.length)}` : s.chars(area.value.length); };
        let tmr;
        area.addEventListener("input", () => {
            clearTimeout(tmr);
            tmr = setTimeout(() => { localStorage.setItem(NOTES_KEY, area.value); updateMeta(true); }, 350);
        });
        area.addEventListener("keydown", e => e.stopPropagation());
        updateMeta(false);

        // Keep several open tabs in sync
        window.addEventListener("storage", e => {
            if (e.key === NOTES_KEY && document.activeElement !== area) { area.value = e.newValue || ""; updateMeta(false); }
            if (e.key === TIMER_KEY || e.key === TIMER_STATS_KEY) renderTimer();
        });

        return el("section", { class: "shuruPanel", id: "shuruNotesPanel", "aria-label": s.notes, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("h2", { text: s.notes }),
                el("button", { class: "shuruIconBtn", type: "button", "aria-label": "Close", onclick: () => togglePanel("notes", false) }, svgIcon(ICONS.close, 18))
            ]),
            area,
            el("footer", { class: "shuruNotesFoot" }, [
                meta,
                el("div", { class: "shuruNotesBtns" }, [
                    el("button", {
                        class: "shuruBtn", type: "button",
                        onclick: async (e) => {
                            try { await navigator.clipboard.writeText(area.value); e.target.textContent = s.copied; }
                            catch { area.select(); document.execCommand("copy"); e.target.textContent = s.copied; }
                            setTimeout(() => { e.target.textContent = s.copy; }, 1400);
                        }
                    }, s.copy),
                    el("button", {
                        class: "shuruBtn", type: "button",
                        onclick: () => {
                            if (!area.value || confirm(s.clearConfirm)) { area.value = ""; localStorage.setItem(NOTES_KEY, ""); updateMeta(false); }
                        }
                    }, s.clear)
                ])
            ])
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* Panels + dock                                                      */
    /* ------------------------------------------------------------------ */
    const PANELS = { timer: "#shuruTimerPanel", notes: "#shuruNotesPanel" };

    function togglePanel(name, force) {
        const panel = $(PANELS[name]);
        if (!panel) return;
        const open = force === undefined ? panel.hidden : force;
        // Only one floating panel at a time keeps the page calm
        Object.entries(PANELS).forEach(([n, sel]) => {
            const p = $(sel);
            if (p && n !== name && open) p.hidden = true;
        });
        panel.hidden = !open;
        localStorage.setItem("shuruOpenPanel", open ? name : "");
        document.querySelectorAll(".shuruDockBtn[data-panel]").forEach(b => {
            b.setAttribute("aria-pressed", String(!$(PANELS[b.dataset.panel]).hidden));
        });
        if (open && name === "notes") requestAnimationFrame(() => $(".shuruNotesArea").focus());
        if (open && name === "timer") renderTimer();
    }

    function buildDock() {
        const s = t();
        const btn = (id, icon, label, onclick, extra = {}) => el("button", {
            class: "shuruDockBtn", id, type: "button", title: label, "aria-label": label, onclick, ...extra
        }, svgIcon(icon, 20));
        return el("nav", { class: "shuruDock", id: "shuruDock", "aria-label": "Shuru" }, [
            btn("shuruDockPalette", ICONS.command, `${s.palette} (Ctrl + K)`, () => openPalette()),
            btn("shuruDockTimer", ICONS.timer, s.timer, () => togglePanel("timer"), { "data-panel": "timer", "aria-pressed": "false" }),
            btn("shuruDockNotes", ICONS.notes, s.notes, () => togglePanel("notes"), { "data-panel": "notes", "aria-pressed": "false" }),
            btn("shuruDockZen", ICONS.zen, `${s.zen} (Alt + Z)`, () => setZen(!document.documentElement.classList.contains("shuru-zen")))
        ]);
    }

    function applyDockVisibility() {
        const on = store.flag("shuruDockOn", true);
        document.documentElement.classList.toggle("shuru-no-dock", !on);
    }

    /* ------------------------------------------------------------------ */
    /* 6. Zen mode                                                        */
    /* ------------------------------------------------------------------ */
    function setZen(on) {
        document.documentElement.classList.toggle("shuru-zen", on);
        store.setFlag("shuruZen", on);
        const exit = $("#shuruZenExit");
        if (exit) exit.hidden = !on;
        if (on) Object.keys(PANELS).forEach(n => { const p = $(PANELS[n]); if (p) p.hidden = true; });
    }

    /* ------------------------------------------------------------------ */
    /* 7. Command palette                                                 */
    /* ------------------------------------------------------------------ */
    let paletteItems = [];
    let paletteIndex = 0;

    function clickIf(selector) {
        const target = typeof selector === "string" ? $(selector) : selector;
        if (target && target.offsetParent !== null) { target.click(); return true; }
        return false;
    }

    function staticCommands() {
        const s = t();
        const c = s.cmd;
        const list = [
            { group: "actions", icon: ICONS.timer, label: c.timer, run: () => togglePanel("timer") },
            { group: "actions", icon: ICONS.bolt, label: c.timerToggle, run: () => { togglePanel("timer", true); timerToggleRun(); } },
            { group: "actions", icon: ICONS.notes, label: c.notes, run: () => togglePanel("notes") },
            { group: "actions", icon: ICONS.zen, label: c.zen, run: () => setZen(!document.documentElement.classList.contains("shuru-zen")) },
            { group: "actions", icon: ICONS.bolt, label: c.focus, run: () => { store.setFlag("shuruDailyFocusOn", true); syncSettings(); renderFocus(true); } },
            { group: "actions", icon: ICONS.command, label: c.settings, run: () => clickIf("#menuButton") },
            { group: "actions", icon: ICONS.notes, label: c.todo, run: () => clickIf("#todoListCont"), when: () => $("#todoListCheckbox")?.checked },
            { group: "actions", icon: ICONS.link, label: c.bookmarks, run: () => clickIf("#bookmarkButton"), when: () => $("#bookmarksCheckbox")?.checked },
            { group: "actions", icon: ICONS.palette, label: c.light, run: () => clickIf('.themeSegBtn[data-theme="light"]') || $('.themeSegBtn[data-theme="light"]')?.click() },
            { group: "actions", icon: ICONS.palette, label: c.dark, run: () => $('.themeSegBtn[data-theme="dark"]')?.click() },
            { group: "actions", icon: ICONS.palette, label: c.system, run: () => $('.themeSegBtn[data-theme="system"]')?.click() },
            { group: "actions", icon: ICONS.bolt, label: c.backup, run: () => $("#backupBtn")?.click() }
        ];
        LOOKS.forEach(look => list.push({
            group: "looks", icon: ICONS.palette, label: c.look(s.looks[look]), run: () => applyLook(look)
        }));
        LAYOUTS.forEach(layout => list.push({
            group: "looks", icon: ICONS.palette, label: c.layout(s.layouts[layout]), run: () => applyLayout(layout)
        }));
        return list.filter(i => !i.when || i.when());
    }

    function shortcutCommands() {
        const out = [];
        const amount = parseInt(localStorage.getItem("shortcutAmount")) || 0;
        for (let i = 0; i < amount; i++) {
            const name = localStorage.getItem(`shortcutName${i}`);
            const url = localStorage.getItem(`shortcutURL${i}`);
            if (name && url) out.push({ group: "shortcuts", icon: ICONS.link, label: name, sub: url.replace(/^https?:\/\/(www\.)?/, ""), run: () => { window.location.href = url; } });
        }
        if (!out.length) {
            document.querySelectorAll(".shortcutsContainer .shortcuts a[href]").forEach(a => {
                const label = a.textContent.trim() || a.hostname;
                out.push({ group: "shortcuts", icon: ICONS.link, label, sub: a.hostname, run: () => { window.location.href = a.href; } });
            });
        }
        return out;
    }

    // Simple fuzzy score: all query characters must appear in order
    function score(text, q) {
        text = text.toLowerCase();
        if (!q) return 1;
        if (text.startsWith(q)) return 100 - text.length / 100;
        const idx = text.indexOf(q);
        if (idx >= 0) return 60 - idx;
        let ti = 0, gaps = 0;
        for (const ch of q) {
            const found = text.indexOf(ch, ti);
            if (found < 0) return 0;
            gaps += found - ti;
            ti = found + 1;
        }
        return Math.max(1, 30 - gaps);
    }

    function looksLikeUrl(q) {
        return /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(q) && !/\s/.test(q);
    }

    function buildPalette() {
        const s = t();
        const input = el("input", {
            class: "shuruPaletteInput", type: "text", placeholder: s.palettePlaceholder,
            "aria-label": s.palette, role: "combobox", "aria-expanded": "true", "aria-controls": "shuruPaletteList", autocomplete: "off"
        });
        const list = el("div", { class: "shuruPaletteList", id: "shuruPaletteList", role: "listbox" });
        input.addEventListener("input", () => { paletteIndex = 0; renderPalette(); });
        input.addEventListener("keydown", e => {
            e.stopPropagation();
            if (e.key === "ArrowDown") { e.preventDefault(); movePalette(1); }
            else if (e.key === "ArrowUp") { e.preventDefault(); movePalette(-1); }
            else if (e.key === "Enter") { e.preventDefault(); runPalette(paletteIndex); }
            else if (e.key === "Escape") { e.preventDefault(); closePalette(); }
        });
        const overlay = el("div", {
            class: "shuruPaletteOverlay", id: "shuruPalette", hidden: true,
            onmousedown: e => { if (e.target === overlay) closePalette(); }
        }, [
            el("div", { class: "shuruPaletteBox", role: "dialog", "aria-modal": "true", "aria-label": s.palette }, [
                el("div", { class: "shuruPaletteSearch" }, [svgIcon(ICONS.search, 20), input, el("kbd", {}, "Esc")]),
                list,
                el("div", { class: "shuruPaletteHint", text: s.paletteHint })
            ])
        ]);
        return overlay;
    }

    function renderPalette() {
        const s = t();
        const q = $(".shuruPaletteInput").value.trim();
        const ql = q.toLowerCase();
        let items = [...staticCommands(), ...shortcutCommands()]
            .map(i => ({ ...i, score: Math.max(score(i.label, ql), i.sub ? score(i.sub, ql) * 0.8 : 0) }))
            .filter(i => i.score > 0);
        if (q) items.sort((a, b) => b.score - a.score);
        items = items.slice(0, q ? 9 : 14);
        if (q) {
            if (looksLikeUrl(q)) {
                const url = /^https?:\/\//i.test(q) ? q : `https://${q}`;
                items.unshift({ group: "search", icon: ICONS.link, label: s.openUrl(q), run: () => { window.location.href = url; } });
            }
            items.push({
                group: "search", icon: ICONS.search, label: s.searchFor(q),
                run: () => { if (typeof performSearch === "function") performSearch(q); else window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(q); }
            });
        }
        paletteItems = items;
        paletteIndex = Math.min(paletteIndex, Math.max(0, items.length - 1));

        const list = $("#shuruPaletteList");
        list.replaceChildren();
        let lastGroup = null;
        items.forEach((item, i) => {
            if (item.group !== lastGroup) {
                list.append(el("div", { class: "shuruPaletteGroup", role: "presentation", text: s.groups[item.group] }));
                lastGroup = item.group;
            }
            const row = el("div", {
                class: "shuruPaletteItem", role: "option", id: `shuruOpt${i}`,
                "aria-selected": String(i === paletteIndex),
                onmousemove: () => { if (paletteIndex !== i) { paletteIndex = i; highlightPalette(); } },
                onclick: () => runPalette(i)
            }, [
                svgIcon(item.icon, 18),
                el("span", { class: "shuruPaletteLabel", text: item.label }),
                item.sub ? el("span", { class: "shuruPaletteSub", text: item.sub }) : null
            ]);
            list.append(row);
        });
        highlightPalette();
    }

    function highlightPalette() {
        document.querySelectorAll(".shuruPaletteItem").forEach((r, i) => r.setAttribute("aria-selected", String(i === paletteIndex)));
        const active = $(`#shuruOpt${paletteIndex}`);
        $(".shuruPaletteInput")?.setAttribute("aria-activedescendant", active ? active.id : "");
        active?.scrollIntoView({ block: "nearest" });
    }
    function movePalette(d) {
        if (!paletteItems.length) return;
        paletteIndex = (paletteIndex + d + paletteItems.length) % paletteItems.length;
        highlightPalette();
    }
    function runPalette(i) {
        const item = paletteItems[i];
        if (!item) return;
        closePalette();
        setTimeout(() => item.run(), 0);
    }
    let paletteReturnFocus = null;
    function openPalette() {
        const p = $("#shuruPalette");
        if (!p) return;
        paletteReturnFocus = document.activeElement;
        p.hidden = false;
        const input = $(".shuruPaletteInput");
        input.value = "";
        paletteIndex = 0;
        renderPalette();
        requestAnimationFrame(() => input.focus());
    }
    function closePalette() {
        const p = $("#shuruPalette");
        if (!p || p.hidden) return;
        p.hidden = true;
        paletteReturnFocus?.focus?.();
    }

    /* ------------------------------------------------------------------ */
    /* Studio home: hero clock, greeting, meta line and weather chip       */
    /* ------------------------------------------------------------------ */
    function greetingIndex(h) {
        if (h >= 5 && h < 12) return 1;
        if (h >= 12 && h < 17) return 2;
        if (h >= 17 && h < 22) return 3;
        return 0;
    }

    function renderHero() {
        const hero = $("#shuruHero");
        if (!hero) return;
        const now = new Date();
        const h12 = localStorage.getItem("hourformat") === "true";
        let h = now.getHours();
        let ampm = "";
        if (h12) { ampm = h < 12 ? "AM" : "PM"; h = h % 12 || 12; }
        const hh = h12 ? String(h) : String(h).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        $(".shuruHeroH", hero).textContent = num(hh);
        $(".shuruHeroM", hero).textContent = num(mm);
        $(".shuruHeroAmPm", hero).textContent = ampm && lang() === "bn" ? (ampm === "AM" ? "পূর্বাহ্ণ" : "অপরাহ্ণ") : ampm;
        $(".shuruHeroGreet", hero).textContent = t().greet[greetingIndex(now.getHours())];
        hero.hidden = localStorage.getItem("hideClockVisible") === "true";
    }

    function buildHero() {
        const leftDiv = $("#leftDiv");
        if (!leftDiv || $("#shuruHero")) return;
        const hero = el("div", { id: "shuruHero", class: "shuruHero" }, [
            el("div", { class: "shuruHeroGreet" }),
            el("div", { class: "shuruHeroTime", role: "timer", "aria-live": "off" }, [
                el("span", { class: "shuruHeroH" }),
                el("span", { class: "shuruHeroColon", "aria-hidden": "true" }, ":"),
                el("span", { class: "shuruHeroM" }),
                el("span", { class: "shuruHeroAmPm" })
            ])
        ]);
        leftDiv.prepend(hero);

        // One line under the greeting: date · Bangla date · weather
        const date = $("#date"), bdate = $("#shuruBanglaDate");
        if (date && bdate && !$("#shuruMeta")) {
            const meta = el("div", { id: "shuruMeta", class: "shuruMeta" });
            date.before(meta);
            meta.append(date, bdate, buildWeatherChip());
        }
        renderHero();
        document.getElementById("hideClock")?.addEventListener("change", () => setTimeout(renderHero, 0));
        document.getElementById("12hourcheckbox")?.addEventListener("change", () => setTimeout(renderHero, 0));
    }

    function buildWeatherChip() {
        const s = t();
        const chip = el("button", {
            id: "shuruWeatherChip", class: "shuruWeatherChip", type: "button",
            "aria-expanded": "false", title: s.weatherToggle,
            onclick: () => {
                const open = !document.documentElement.classList.contains("shuru-weather-open");
                document.documentElement.classList.toggle("shuru-weather-open", open);
                chip.setAttribute("aria-expanded", String(open));
            }
        }, [el("img", { class: "shuruWeatherIcon", alt: "" }), el("span", { class: "shuruWeatherTemp" }), el("span", { class: "shuruWeatherPlace" })]);

        const sync = () => {
            const box = $("#hideWeather");
            const temp = $("#temp")?.textContent.trim() || "";
            const icon = $("#wIcon")?.getAttribute("src") || "";
            const place = $("#location")?.textContent.trim() || "";
            const cond = $("#conditionText")?.textContent.trim() || "";
            const hidden = !box || box.classList.contains("weather-hidden") || box.style.display === "none" || !temp || temp === "?";
            chip.hidden = hidden;
            if (hidden) { document.documentElement.classList.remove("shuru-weather-open"); return; }
            $(".shuruWeatherIcon", chip).src = icon;
            $(".shuruWeatherTemp", chip).textContent = temp.replace(/\s+/g, "");
            $(".shuruWeatherPlace", chip).textContent = place;
            chip.setAttribute("aria-label", [temp, cond, place].filter(Boolean).join(", "));
        };
        const box = $("#hideWeather");
        if (box) new MutationObserver(sync).observe(box, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["src", "class", "style"] });
        setTimeout(sync, 0);
        return chip;
    }

    /* ------------------------------------------------------------------ */
    /* Settings panel header + section chips                               */
    /* ------------------------------------------------------------------ */
    function buildMenuChrome() {
        const s = t();
        const top = $("#menuCont > .topDiv");
        const opt = $("#optCont");
        if (!top || !opt) return;
        top.querySelector(".shuruMenuLogo")?.remove();
        top.querySelector(".shuruMenuClose")?.remove();
        $(".shuruMenuNav")?.remove();

        const h1 = top.querySelector("h1");
        if (h1) {
            h1.querySelector(".shuruMenuSub")?.remove();
            const version = globalThis.chrome?.runtime?.getManifest?.().version || "2.0.0";
            h1.append(el("span", { class: "shuruMenuSub", text: `${s.menuSub} · v${num(version)}` }));
        }
        top.prepend(el("span", { class: "shuruMenuLogo", "aria-hidden": "true" }));
        top.append(el("button", {
            class: "shuruMenuClose", type: "button", "aria-label": s.close, title: s.close,
            onclick: () => $("#menuCloseButton")?.click()
        }, svgIcon(ICONS.close, 18)));

        const sections = [...document.querySelectorAll("#overviewPage .section")];
        const nav = el("nav", { class: "shuruMenuNav", "aria-label": s.menuSub });
        sections.forEach(sec => {
            const title = sec.querySelector(".sectionTitle")?.textContent.trim();
            if (!title) return;
            nav.append(el("button", {
                class: "shuruMenuChip", type: "button",
                onclick: () => {
                    if (!sec.classList.contains("expanded")) sec.querySelector(".sectionHeader")?.click();
                    opt.scrollTo({ top: opt.scrollTop + sec.getBoundingClientRect().top - opt.getBoundingClientRect().top - 8, behavior: "smooth" });
                }
            }, title));
        });
        top.after(nav);

        // Highlight the chip of the section in view; hide chips on the shortcut editor page
        const chips = [...nav.children];
        const titled = sections.filter(sec => sec.querySelector(".sectionTitle")?.textContent.trim());
        // Section titles are translated after this runs, so copy them again each time
        const relabel = () => chips.forEach((c, i) => {
            const text = titled[i]?.querySelector(".sectionTitle")?.textContent.trim();
            if (text && c.textContent !== text) c.textContent = text;
        });
        if (!buildMenuChrome.bound) {
            buildMenuChrome.bound = true;
            $("#menuButton")?.addEventListener("click", () => buildMenuChrome.relabel?.());
        }
        buildMenuChrome.relabel = relabel;
        const spy = () => {
            const editing = $("#shortcutEditPage")?.style.display === "block";
            nav.hidden = editing;
            if (editing) return;
            const limit = opt.getBoundingClientRect().top + 60;
            let current = 0;
            titled.forEach((sec, i) => { if (sec.getBoundingClientRect().top <= limit) current = i; });
            chips.forEach((c, i) => {
                const on = i === current;
                if (on && c.getAttribute("aria-current") !== "true") c.scrollIntoView({ block: "nearest", inline: "nearest" });
                c.setAttribute("aria-current", String(on));
            });
        };
        opt.addEventListener("scroll", spy, { passive: true });
        new MutationObserver(spy).observe($("#shortcutEditPage"), { attributes: true, attributeFilter: ["style"] });
        spy();
    }

    /* ------------------------------------------------------------------ */
    /* Settings section                                                   */
    /* ------------------------------------------------------------------ */
    function syncSettings() {
        const map = {
            shuruBanglaDateCheckbox: store.flag("shuruBanglaDate", true),
            shuruDailyFocusCheckbox: store.flag("shuruDailyFocusOn", true),
            shuruDockCheckbox: store.flag("shuruDockOn", true)
        };
        Object.entries(map).forEach(([id, v]) => { const c = document.getElementById(id); if (c) c.checked = v; });
        const cfg = timerCfg();
        const f = $("#shuruFocusMin"), b = $("#shuruBreakMin");
        if (f) f.value = cfg.focus;
        if (b) b.value = cfg.brk;
        applyLook(document.documentElement.dataset.look);
        applyLayout(document.documentElement.dataset.layout);
    }

    function buildSettings() {
        const host = $("#shuruProSettings");
        if (!host) return;
        const s = t();

        // Section header text
        const title = $("#shuruProSectionTitle");
        if (title) title.textContent = s.section;

        const lookGrid = el("div", { class: "shuruLookGrid", role: "radiogroup", "aria-label": s.look },
            LOOKS.map(look => el("button", {
                class: "shuruLookCard", type: "button", role: "radio", "data-look": look, "aria-checked": "false",
                onclick: () => applyLook(look)
            }, [el("span", { class: `shuruLookSwatch sw-${look}`, "aria-hidden": "true" }), el("span", { text: s.looks[look] })]))
        );

        const toggleRow = (id, key, title, info, after) => {
            const input = el("input", { id, type: "checkbox" });
            input.addEventListener("change", () => { store.setFlag(key, input.checked); after(); });
            return el("div", { class: "ttcont" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: title }), el("div", { class: "infoText", text: info })]),
                el("label", { class: "switch" }, [input, el("span", { class: "toggle" })])
            ]);
        };

        const minInput = (id, max, key) => {
            const input = el("input", { id, type: "number", min: "1", max: String(max), class: "shuruMinInput", inputmode: "numeric" });
            input.addEventListener("change", () => {
                const cfg = store.get(TIMER_CFG_KEY, {});
                cfg[key] = Math.min(max, Math.max(1, parseInt(input.value) || (key === "focus" ? 25 : 5)));
                store.set(TIMER_CFG_KEY, cfg);
                input.value = cfg[key];
                const st = timerState();
                if (!st.running) timerReset(st.mode);
            });
            input.addEventListener("keydown", e => e.stopPropagation());
            return input;
        };

        const layoutGrid = el("div", { class: "shuruLayoutGrid", role: "radiogroup", "aria-label": s.layout },
            LAYOUTS.map(layout => el("button", {
                class: "shuruLayoutCard", type: "button", role: "radio", "data-layout": layout, "aria-checked": "false",
                onclick: () => applyLayout(layout)
            }, [el("span", { class: `shuruLayoutThumb lt-${layout}`, "aria-hidden": "true" }, [el("i"), el("i"), el("i")]), el("span", { text: s.layouts[layout] })]))
        );

        host.replaceChildren(
            el("div", { class: "ttcont unflex" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: s.layout }), el("div", { class: "infoText", text: s.layoutInfo })]),
                layoutGrid
            ]),
            el("div", { class: "ttcont unflex" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: s.look }), el("div", { class: "infoText", text: s.lookInfo })]),
                lookGrid
            ]),
            toggleRow("shuruBanglaDateCheckbox", "shuruBanglaDate", s.banglaDate, s.banglaDateInfo, renderBanglaDate),
            toggleRow("shuruDailyFocusCheckbox", "shuruDailyFocusOn", s.dailyFocus, s.dailyFocusInfo, () => renderFocus()),
            toggleRow("shuruDockCheckbox", "shuruDockOn", s.dock, s.dockInfo, applyDockVisibility),
            el("div", { class: "ttcont" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: s.timerLen }), el("div", { class: "infoText", text: s.timerLenInfo })]),
                el("div", { class: "shuruMinPair" }, [
                    el("label", {}, [minInput("shuruFocusMin", 180, "focus"), el("span", { text: s.focus })]),
                    el("label", {}, [minInput("shuruBreakMin", 60, "brk"), el("span", { text: s.brk })])
                ])
            ])
        );
        syncSettings();
    }

    /* ------------------------------------------------------------------ */
    /* Keyboard + extension commands                                      */
    /* ------------------------------------------------------------------ */
    function isTyping(target) {
        return target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
    }

    document.addEventListener("keydown", e => {
        const key = e.key?.toLowerCase();
        if ((e.ctrlKey || e.metaKey) && !e.altKey && key === "k") {
            e.preventDefault();
            const p = $("#shuruPalette");
            if (p && !p.hidden) closePalette(); else openPalette();
            return;
        }
        if (e.altKey && !e.ctrlKey && !e.metaKey && (e.code === "KeyZ") && !isTyping(e.target)) {
            e.preventDefault();
            setZen(!document.documentElement.classList.contains("shuru-zen"));
            return;
        }
        if (e.key === "Escape") {
            const p = $("#shuruPalette");
            if (p && !p.hidden) { closePalette(); return; }
            if (document.documentElement.classList.contains("shuru-zen") && !isTyping(e.target)) { setZen(false); return; }
            const open = Object.keys(PANELS).find(n => !$(PANELS[n])?.hidden);
            if (open && !isTyping(e.target)) togglePanel(open, false);
        }
    }, true);

    globalThis.chrome?.runtime?.onMessage?.addListener(message => {
        if (!["shuru-zen", "shuru-palette"].includes(message?.action)) return;
        chrome.tabs?.getCurrent?.(tab => {
            if (tab?.id !== message.tabId) return;
            if (message.action === "shuru-zen") setZen(!document.documentElement.classList.contains("shuru-zen"));
            else openPalette();
        });
    });

    /* ------------------------------------------------------------------ */
    /* Boot                                                               */
    /* ------------------------------------------------------------------ */
    function boot() {
        const s = t();
        const dateEl = $("#date");
        if (dateEl && !$("#shuruBanglaDate")) {
            dateEl.after(
                el("div", { id: "shuruBanglaDate", lang: "bn" }),
                el("div", { id: "shuruFocus" })
            );
        }
        document.body.append(
            buildDock(),
            buildTimerPanel(),
            buildNotesPanel(),
            buildPalette(),
            el("button", { id: "shuruZenExit", type: "button", hidden: true, onclick: () => setZen(false) }, [svgIcon(ICONS.zen, 16), s.zenExit])
        );

        buildHero();
        buildSettings();
        buildMenuChrome();
        applyDockVisibility();
        renderBanglaDate();
        renderFocus();
        renderTimer();
        setZen(store.flag("shuruZen", false));
        const lastPanel = localStorage.getItem("shuruOpenPanel");
        if (lastPanel && PANELS[lastPanel] && !document.documentElement.classList.contains("shuru-zen")) togglePanel(lastPanel, true);

        setInterval(renderTimer, 500);
        setInterval(renderHero, 1000);
        // Roll over the date-based widgets at midnight
        let day = todayKey();
        setInterval(() => {
            if (todayKey() !== day) { day = todayKey(); renderBanglaDate(); renderFocus(); }
        }, 30000);

        // Re-label when the UI language changes
        $("#languageSelector")?.addEventListener("change", () => setTimeout(() => {
            buildSettings();
            buildMenuChrome();
            ["#shuruDock", "#shuruTimerPanel", "#shuruNotesPanel", "#shuruPalette"].forEach(sel => $(sel)?.remove());
            document.body.append(buildDock(), buildTimerPanel(), buildNotesPanel(), buildPalette());
            renderFocus(); renderTimer(); renderHero();
        }, 50));

        // First-run hint
        if (!localStorage.getItem("shuruWelcomed")) {
            localStorage.setItem("shuruWelcomed", "1");
            setTimeout(() => toast(lang() === "bn" ? "স্বাগতম! কমান্ডের জন্য Ctrl + K চাপুন" : "Welcome! Press Ctrl + K for commands"), 1200);
        }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();
