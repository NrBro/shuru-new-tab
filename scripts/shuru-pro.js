/*
 * Shuru New Tab 3.0 - "Shuru Pro" Suite
 * Looks (7 presets), Home Layouts (Classic / Studio / Focus Hub),
 * Daily Focus, Bangla Date (বঙ্গাব্দ), Hijri Date & Prayer Times,
 * Focus Timer 2.0 (Pomodoro + Long Break + Presets + Sound Sync),
 * Ambient Focus Soundscapes, Daily Habits & 28-Day Activity Heatmap,
 * Multi-Note Markdown Workspace, Zen Mode + Box Breathing,
 * and Raycast-style Command Palette 2.0 (Ctrl/Cmd + K).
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
            look: "Look", lookInfo: "Pick a visual mood for the whole page",
            looks: {
                sunrise: "Sunrise", aurora: "Aurora", minimal: "Minimal",
                bento: "Bento", paper: "Paper", glass: "Prism", obsidian: "Ink"
            },
            layout: "Home layout", layoutInfo: "Classic: two columns · Studio: centered · Hub: bento dashboard",
            layouts: { classic: "Classic", studio: "Studio", hub: "Focus Hub" },
            banglaDate: "Bangla date (বঙ্গাব্দ)", banglaDateInfo: "Show today's Bengali calendar date",
            hijriDate: "Hijri date", hijriDateInfo: "Show today's Islamic Hijri calendar date",
            prayerPill: "Prayer times", prayerPillInfo: "Offline prayer schedule & next-prayer countdown",
            prayerCity: "Prayer city", prayerCityInfo: "Used for offline astronomical prayer calculation",
            prayerAsr: "Hanafi Asr", prayerAsrInfo: "Standard in Bangladesh & South Asia",
            dailyFocus: "Daily focus", dailyFocusInfo: "One main goal for today, under the date",
            dock: "Shuru dock", dockInfo: "Quick bar for commands, timer, sounds, habits, notes & zen",
            googleBar: "Google bar", googleBarInfo: "Gmail, Images, full-color Google Apps launcher & profile badge",
            askBar: "AI Direct Ask bar", askBarInfo: "One-click search & AI pills under the search bar",
            quickGrid: "Inline shortcuts", quickGridInfo: "Glass squircle shortcut tiles with + Add right on home",
            spotlight: "Ambient spotlight", spotlightInfo: "Subtle cursor light glow on glass cards",
            timerLen: "Focus timer", timerLenInfo: "Focus, short break & long break in minutes",
            focusPlaceholder: "What is your main focus today?",
            focusDone: "Done. Great job!", focusEdit: "Change", focusClear: "Remove",
            focusLabel: "Today's focus",
            focusingOn: "Focusing on",
            timer: "Focus timer", focus: "Focus", brk: "Break", longBrk: "Long",
            start: "Start", pause: "Pause", reset: "Reset", skip: "Skip",
            sessions: n => `${n} focus session${n === 1 ? "" : "s"} today`,
            minsToday: m => `${m}m focused today`,
            timeUpFocus: "Focus session done! Take a well-earned break.",
            timeUpBreak: "Break is over. Ready to dive back in!",
            autoSound: "Auto-play soundscape",
            sounds: "Focus soundscapes",
            soundOn: "Playing", soundOff: "Paused",
            masterVol: "Master",
            presets: { monsoon: "Monsoon", deepWork: "Deep Work", nightStudy: "Night Study", oceanCalm: "Ocean" },
            channels: {
                rain: "Rain", brown: "Warm Noise", ocean: "Ocean Waves",
                wind: "Forest Wind", cafe: "Café", binaural: "40Hz Focus"
            },
            habits: "Habits & Streak",
            streak: n => `${n}d streak`,
            habitsDone: (d, t) => `${d}/${t} today`,
            addHabitPh: "Add habit...",
            add: "Add",
            heatmapTitle: "Last 28 days",
            heatmapSub: "Pomodoros, habits & daily goals",
            notes: "Workspace notes",
            newNote: "New note",
            untitledNote: "Note",
            defaultNoteTitle: "Scratchpad",
            notesPlaceholder: "Write in plain text or Markdown (- [ ] for checklist)...",
            write: "Write", preview: "Preview",
            copy: "Copy", copied: "Copied", exportMd: "Export", clear: "Clear", saved: "Saved",
            wordsChars: (w, c) => `${w}w · ${c}c`,
            clearConfirm: "Clear this note?",
            deleteNoteConfirm: "Delete this note?",
            prayerTitle: "Prayer times",
            nextIn: (name, cd) => `${name} in ${cd}`,
            zen: "Zen mode", zenExit: "Exit zen (Esc)",
            breathe: "Breathe", breatheStop: "Stop breathing",
            breathePhases: ["Inhale", "Hold", "Exhale", "Hold"],
            palette: "Command Palette",
            palettePlaceholder: "Command, math (=15% of 8400), #hex, !yt, todo, focus...",
            paletteHint: "↑↓ move · Enter run · Try =25*4, #0f7a63, !yt lofi, todo ..., timer 45",
            searchFor: q => `Search the web for "${q}"`, openUrl: u => `Open ${u}`,
            calcResult: "Instant calculation · Enter to copy",
            colorApply: "Apply as Shuru accent color",
            quickTodo: txt => `Add to-do: "${txt}"`,
            quickFocus: txt => `Set today's focus: "${txt}"`,
            quickTimer: m => `Start ${m}-minute focus timer`,
            quickNote: txt => `Append to active note: "${txt}"`,
            bangSearch: (site, q) => `Search ${site} for "${q}"`,
            groups: {
                instant: "Instant", quick: "Quick Action", actions: "Actions",
                looks: "Looks & Layouts", sounds: "Soundscapes",
                shortcuts: "Shortcuts", notes: "Notes", todos: "To-Do", search: "Web"
            },
            cmd: {
                settings: "Open settings", timer: "Focus timer", timerToggle: "Start / pause focus timer",
                sounds: "Focus soundscapes", soundsToggle: "Play / pause ambient sound",
                habits: "Habits & 28-day heatmap", notes: "Workspace notes",
                prayer: "Prayer times", zen: "Zen mode on / off", breathe: "Zen breathing exercise",
                todo: "Open to-do list", bookmarks: "Open bookmarks", googleApps: "Open Google Apps",
                light: "Light mode", dark: "Dark mode", system: "System theme",
                backup: "Back up settings", focus: "Set today's focus",
                look: n => `Look: ${n}`, layout: n => `Layout: ${n}`, preset: n => `Sound preset: ${n}`
            },
            hub: {
                focusReady: "Start Focus", focusRunning: "Focusing",
                soundIdle: "Soundscapes", soundPlaying: "Playing",
                habitsLabel: "Habits", notesLabel: "Notes"
            },
            greet: ["Good night", "Good morning", "Good afternoon", "Good evening"],
            weatherToggle: "Show weather details",
            menuSub: "Control Center", close: "Close",
            welcome: "Welcome to Shuru 3.0! Press Ctrl + K for commands, calculator & more"
        },
        bn: {
            section: "শুরু প্রো",
            look: "লুক", lookInfo: "পুরো পেজের জন্য একটি স্টাইল বেছে নিন",
            looks: {
                sunrise: "সূর্যোদয়", aurora: "অরোরা", minimal: "মিনিমাল",
                bento: "বেন্টো", paper: "পেপার", glass: "প্রিজম", obsidian: "রাত"
            },
            layout: "হোম লেআউট", layoutInfo: "ক্লাসিক: দুই কলাম · স্টুডিও: মাঝখানে · হাব: বেন্টো ড্যাশবোর্ড",
            layouts: { classic: "ক্লাসিক", studio: "স্টুডিও", hub: "ফোকাস হাব" },
            banglaDate: "বাংলা তারিখ (বঙ্গাব্দ)", banglaDateInfo: "আজকের বাংলা ক্যালেন্ডারের তারিখ দেখান",
            hijriDate: "হিজরি তারিখ", hijriDateInfo: "আজকের আরবি হিজরি তারিখ দেখান",
            prayerPill: "নামাজের সময়", prayerPillInfo: "অফলাইন নামাজের সময়সূচি ও পরবর্তী ওয়াক্তের কাউন্টডাউন",
            prayerCity: "শহর (নামাজের সময়)", prayerCityInfo: "অফলাইন জ্যোতির্বিজ্ঞান গণনার জন্য শহর",
            prayerAsr: "হানাফি আসর", prayerAsrInfo: "বাংলাদেশ ও দক্ষিণ এশিয়ার প্রচলিত নিয়ম",
            dailyFocus: "আজকের লক্ষ্য", dailyFocusInfo: "তারিখের নিচে আজকের একটি মূল লক্ষ্য",
            dock: "শুরু ডক", dockInfo: "কমান্ড, টাইমার, সাউন্ড, হ্যাবিট, নোট ও জেন বাটন",
            googleBar: "গুগল বার", googleBarInfo: "জিমেইল, ছবি, রঙিন গুগল অ্যাপস লঞ্চার ও প্রোফাইল ব্যাজ",
            askBar: "AI ডাইরেক্ট সার্চ বার", askBarInfo: "সার্চ বারের নিচে এক-ক্লিক Google, ChatGPT, Gemini ও YouTube",
            quickGrid: "হোম শর্টকাট গ্রিড", quickGridInfo: "হোম পেজেই গ্লাস শর্টকাট ও + Add বাটন",
            spotlight: "অ্যাম্বিয়েন্ট স্পটলাইট", spotlightInfo: "কার্সারের সাথে কার্ডে মৃদু আলোর আভা",
            timerLen: "ফোকাস টাইমার", timerLenInfo: "ফোকাস, ছোট বিরতি ও বড় বিরতি (মিনিটে)",
            focusPlaceholder: "আজ আপনার মূল লক্ষ্য কী?",
            focusDone: "দারুণ হয়েছে!", focusEdit: "বদলান", focusClear: "মুছুন",
            focusLabel: "আজকের লক্ষ্য",
            focusingOn: "বর্তমান লক্ষ্য",
            timer: "ফোকাস টাইমার", focus: "ফোকাস", brk: "বিরতি", longBrk: "বড় বিরতি",
            start: "শুরু", pause: "থামান", reset: "রিসেট", skip: "পরেরটা",
            sessions: n => `আজ ${toBnDigits(n)}টি ফোকাস সেশন`,
            minsToday: m => `আজ ${toBnDigits(m)} মিনিট ফোকাস`,
            timeUpFocus: "ফোকাস সেশন শেষ! একটু বিশ্রাম নিন।",
            timeUpBreak: "বিরতি শেষ। আবার শুরু করুন!",
            autoSound: "ফোকাসে সাউন্ড চালু",
            sounds: "ফোকাস সাউন্ডস্কেপ",
            soundOn: "চলছে", soundOff: "বন্ধ",
            masterVol: "ভলিউম",
            presets: { monsoon: "বর্ষা", deepWork: "গভীর কাজ", nightStudy: "রাতের পড়া", oceanCalm: "সমুদ্র" },
            channels: {
                rain: "বৃষ্টি", brown: "ওয়ার্ম নয়েজ", ocean: "সমুদ্রের ঢেউ",
                wind: "বাতাস", cafe: "ক্যাফে", binaural: "৪০Hz ফোকাস"
            },
            habits: "হ্যাবিট ও স্ট্রিক",
            streak: n => `${toBnDigits(n)} দিন স্ট্রিক`,
            habitsDone: (d, t) => `আজ ${toBnDigits(d)}/${toBnDigits(t)}`,
            addHabitPh: "নতুন অভ্যাস...",
            add: "যোগ",
            heatmapTitle: "গত ২৮ দিন",
            heatmapSub: "পোমোডোরো, হ্যাবিট ও দৈনিক লক্ষ্য",
            notes: "নোট ওয়ার্কস্পেস",
            newNote: "নতুন নোট",
            untitledNote: "নোট",
            defaultNoteTitle: "স্ক্র্যাচপ্যাড",
            notesPlaceholder: "সাধারণ টেক্সট বা মার্কডাউন লিখুন (চেকলিস্টের জন্য - [ ])...",
            write: "লিখুন", preview: "প্রিভিউ",
            copy: "কপি", copied: "কপি হয়েছে", exportMd: "এক্সপোর্ট", clear: "মুছুন", saved: "সেভ হয়েছে",
            wordsChars: (w, c) => `${toBnDigits(w)} শব্দ · ${toBnDigits(c)} অক্ষর`,
            clearConfirm: "এই নোটটি মুছে ফেলবেন?",
            deleteNoteConfirm: "এই নোট ট্যাবটি ডিলিট করবেন?",
            prayerTitle: "নামাজের সময়সূচি",
            nextIn: (name, cd) => `${name} · ${cd} বাকি`,
            zen: "জেন মোড", zenExit: "জেন বন্ধ (Esc)",
            breathe: "শ্বাস-প্রশ্বাস", breatheStop: "বন্ধ করুন",
            breathePhases: ["শ্বাস নিন", "ধরে রাখুন", "শ্বাস ছাড়ুন", "ধরে রাখুন"],
            palette: "কমান্ড প্যালেট",
            palettePlaceholder: "কমান্ড, হিসাব (=১৫% of ৮৪০০), #hex, !yt, todo, focus...",
            paletteHint: "↑↓ বাছাই · Enter চালান · চেষ্টা করুন =25*4, #0f7a63, !yt lofi, todo ..., timer 45",
            searchFor: q => `ওয়েবে খুঁজুন: "${q}"`, openUrl: u => `খুলুন: ${u}`,
            calcResult: "তাৎক্ষণিক হিসাব · Enter চাপলে কপি হবে",
            colorApply: "শুরু থিম রঙ হিসেবে প্রয়োগ করুন",
            quickTodo: txt => `টু-ডু যোগ করুন: "${txt}"`,
            quickFocus: txt => `আজকের লক্ষ্য ঠিক করুন: "${txt}"`,
            quickTimer: m => `${toBnDigits(m)} মিনিটের ফোকাস টাইমার শুরু করুন`,
            quickNote: txt => `নোটে যোগ করুন: "${txt}"`,
            bangSearch: (site, q) => `${site}-এ খুঁজুন: "${q}"`,
            groups: {
                instant: "তাৎক্ষণিক", quick: "দ্রুত কাজ", actions: "কমান্ড",
                looks: "লুক ও লেআউট", sounds: "সাউন্ডস্কেপ",
                shortcuts: "শর্টকাট", notes: "নোট", todos: "টু-ডু", search: "ওয়েব"
            },
            cmd: {
                settings: "সেটিংস খুলুন", timer: "ফোকাস টাইমার", timerToggle: "টাইমার শুরু / থামান",
                sounds: "ফোকাস সাউন্ডস্কেপ", soundsToggle: "সাউন্ড চালু / বন্ধ",
                habits: "হ্যাবিট ও ২৮ দিনের হিটম্যাপ", notes: "নোট ওয়ার্কস্পেস",
                prayer: "নামাজের সময়সূচি", zen: "জেন মোড চালু / বন্ধ", breathe: "জেন শ্বাস-প্রশ্বাস ব্যায়াম",
                todo: "টু-ডু লিস্ট খুলুন", bookmarks: "বুকমার্ক খুলুন", googleApps: "গুগল অ্যাপস খুলুন",
                light: "লাইট মোড", dark: "ডার্ক মোড", system: "সিস্টেম থিম",
                backup: "সেটিংস ব্যাকআপ", focus: "আজকের লক্ষ্য ঠিক করুন",
                look: n => `লুক: ${n}`, layout: n => `লেআউট: ${n}`, preset: n => `সাউন্ড প্রিসেট: ${n}`
            },
            hub: {
                focusReady: "ফোকাস শুরু", focusRunning: "ফোকাস চলছে",
                soundIdle: "সাউন্ডস্কেপ", soundPlaying: "চলছে",
                habitsLabel: "হ্যাবিট", notesLabel: "নোট"
            },
            greet: ["শুভ রাত্রি", "শুভ সকাল", "শুভ দুপুর", "শুভ সন্ধ্যা"],
            weatherToggle: "আবহাওয়ার বিস্তারিত দেখান",
            menuSub: "কন্ট্রোল সেন্টার", close: "বন্ধ করুন",
            welcome: "শুরু ৩.০-এ স্বাগতম! কমান্ড, ক্যালকুলেটর ও দ্রুত কাজের জন্য Ctrl + K চাপুন"
        }
    };

    const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
    function toBnDigits(v) { return String(v).replace(/[0-9]/g, d => BN_DIGITS[d]); }
    function toAsciiDigits(v) { return String(v).replace(/[০-৯]/g, d => String(BN_DIGITS.indexOf(d))); }

    const lang = () => (typeof currentLanguage !== "undefined" && currentLanguage === "bn") ? "bn" : "en";
    const t = () => STR[lang()];
    const num = v => lang() === "bn" ? toBnDigits(v) : String(v);

    /* ------------------------------------------------------------------ */
    /* Helpers                                                            */
    /* ------------------------------------------------------------------ */
    const $ = (sel, root = document) => root.querySelector(sel);
    const store = {
        get(key, fallback) {
            try {
                const raw = localStorage.getItem(key);
                return raw === null ? fallback : JSON.parse(raw);
            } catch { return fallback; }
        },
        set(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
        },
        flag(key, fallback = true) {
            const raw = localStorage.getItem(key);
            return raw === null ? fallback : raw === "on";
        },
        setFlag(key, on) {
            try { localStorage.setItem(key, on ? "on" : "off"); } catch { /* ignore */ }
        }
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

    function svgIcon(path, size = 20) {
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
        sound: "M12 3a9 9 0 0 0-9 9v7c0 1.1.9 2 2 2h4v-8H5v-1a7 7 0 0 1 14 0v1h-4v8h4c1.1 0 2-.9 2-2v-7a9 9 0 0 0-9-9",
        habits: "M13.5.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73c-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67M11.71 19c-1.78 0-3.22-1.4-3.22-3.14c0-1.62 1.05-2.76 2.81-3.12c1.77-.36 3.6-1.21 4.62-2.58c.39 1.29.59 2.65.59 4.04c0 2.65-2.15 4.8-4.8 4.8",
        notes: "M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8zm2 16H8v-2h8zm0-4H8v-2h8zm-3-5V3.5L18.5 9z",
        zen: "M12 22q-2.075 0-3.9-.788t-3.175-2.137T2.788 15.9T2 12t.788-3.9t2.137-3.175T8.1 2.788T12 2q.35 0 .688.025t.662.075q-1.05 1-1.687 2.338T11 7.4q0 2.775 1.938 4.713T17.6 14.05q1.575 0 2.938-.637T22.85 11.7q.05.325.075.663T22.95 13q0 2.075-.787 3.9t-2.138 3.175t-3.175 2.137T12 22",
        prayer: "M12 2c-.6 1.8-2 3-3.5 4.2C6.4 7.8 5 9.6 5 12v8h14v-8c0-2.4-1.4-4.2-3.5-5.8C14 5 12.6 3.8 12 2m0 3.2c.6.8 1.4 1.5 2.2 2.2C15.9 8.7 17 10 17 12v6h-2.5v-4a2.5 2.5 0 0 0-5 0v4H7v-6c0-2 1.1-3.3 2.8-4.6c.8-.7 1.6-1.4 2.2-2.2",
        close: "M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12z",
        search: "M9.5 3A6.5 6.5 0 0 1 16 9.5c0 1.61-.59 3.09-1.56 4.23l.27.27h.79l5 5l-1.5 1.5l-5-5v-.79l-.27-.27A6.52 6.52 0 0 1 9.5 16A6.5 6.5 0 0 1 3 9.5A6.5 6.5 0 0 1 9.5 3m0 2C7 5 5 7 5 9.5S7 14 9.5 14S14 12 14 9.5S12 5 9.5 5",
        link: "M10.59 13.41c.41.39.41 1.03 0 1.42c-.39.39-1.03.39-1.42 0a5.003 5.003 0 0 1 0-7.07l3.54-3.54a5.003 5.003 0 0 1 7.07 0a5.003 5.003 0 0 1 0 7.07l-1.49 1.49c.01-.82-.12-1.64-.4-2.42l.47-.48a2.98 2.98 0 0 0 0-4.24a2.98 2.98 0 0 0-4.24 0l-3.53 3.53a2.98 2.98 0 0 0 0 4.24m2.82-4.24c.39-.39 1.03-.39 1.42 0a5.003 5.003 0 0 1 0 7.07l-3.54 3.54a5.003 5.003 0 0 1-7.07 0a5.003 5.003 0 0 1 0-7.07l1.49-1.49c-.01.82.12 1.64.4 2.43l-.47.47a2.98 2.98 0 0 0 0 4.24a2.98 2.98 0 0 0 4.24 0l3.53-3.53a2.98 2.98 0 0 0 0-4.24a.973.973 0 0 1 0-1.42",
        bolt: "M11 15H6l7-14v8h5l-7 14z",
        calc: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2m0 2v4h10V4zm0 6v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2zm-8 4v2h2v-2zm4 0v2h2v-2zm4 0v6h2v-6zm-8 4v2h2v-2zm4 0v2h2v-2z",
        palette: "M12 22A10 10 0 0 1 2 12A10 10 0 0 1 12 2c5.5 0 10 4 10 9a6 6 0 0 1-6 6h-1.8c-.3 0-.5.2-.5.5c0 .1.1.2.1.3c.4.5.6 1.1.6 1.7c.1 1.4-1 2.5-2.4 2.5m0-18a8 8 0 0 0-8 8a8 8 0 0 0 8 8c.3 0 .5-.2.5-.5c0-.2-.1-.3-.1-.4c-.4-.5-.6-1-.6-1.6c0-1.4 1.1-2.5 2.5-2.5H16a4 4 0 0 0 4-4c0-3.9-3.6-7-8-7m-5.5 6c.8 0 1.5.7 1.5 1.5S7.3 13 6.5 13S5 12.3 5 11.5S5.7 10 6.5 10m3-4c.8 0 1.5.7 1.5 1.5S10.3 9 9.5 9S8 8.3 8 7.5S8.7 6 9.5 6m5 0c.8 0 1.5.7 1.5 1.5S15.3 9 14.5 9S13 8.3 13 7.5S13.7 6 14.5 6m3 4c.8 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5s-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5",
        breathe: "M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 16a6 6 0 1 1 6-6a6 6 0 0 1-6 6m0-9a3 3 0 1 0 3 3a3 3 0 0 0-3-3",
        plus: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",
        play: "M8 5v14l11-7z",
        pause: "M6 19h4V5H6zm8-14v14h4V5z",
        trash: "M6 19a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z",
        download: "M5 20h14v-2H5zm7-16v9.17l3.59-3.58L17 11l-5 5l-5-5l1.41-1.41L11 13.17V4z"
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

    function copyText(text) {
        if (navigator.clipboard?.writeText) {
            return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
        }
        return Promise.resolve(fallbackCopy(text));
    }
    function fallbackCopy(text) {
        const ta = el("textarea", { style: "position:fixed;opacity:0" });
        ta.value = text;
        document.body.append(ta);
        ta.select();
        try { document.execCommand("copy"); } catch { /* ignore */ }
        ta.remove();
    }

    const dateKeyOf = (d = new Date()) =>
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const todayKey = () => dateKeyOf(new Date());

    /* ------------------------------------------------------------------ */
    /* Activity Log (shared by Timer, Habits & Daily Focus -> Heatmap)     */
    /* ------------------------------------------------------------------ */
    const ACTIVITY_KEY = "shuruActivityLog";

    function getActivityLog() {
        return store.get(ACTIVITY_KEY, {});
    }

    function recordActivity(type, amount = 1) {
        const log = getActivityLog();
        const k = todayKey();
        const entry = log[k] || { sessions: 0, mins: 0, habits: 0, focusDone: 0 };
        if (type === "session") { entry.sessions += 1; entry.mins += amount; }
        else if (type === "habits") { entry.habits = amount; }
        else if (type === "focusDone") { entry.focusDone = amount ? 1 : 0; }
        log[k] = entry;
        // Prune older than 90 days
        const keys = Object.keys(log).sort();
        while (keys.length > 90) delete log[keys.shift()];
        store.set(ACTIVITY_KEY, log);
        renderHabitsPanel();
        renderHubStrip();
    }

    function computeStreak() {
        const log = getActivityLog();
        let streak = 0;
        const d = new Date();
        const scoreOf = key => {
            const e = log[key];
            return e ? (e.sessions || 0) + (e.habits || 0) + (e.focusDone || 0) : 0;
        };
        if (scoreOf(dateKeyOf(d)) === 0) d.setDate(d.getDate() - 1);
        for (let i = 0; i < 90; i++) {
            if (scoreOf(dateKeyOf(d)) > 0) {
                streak++;
                d.setDate(d.getDate() - 1);
            } else break;
        }
        return streak;
    }

    /* ------------------------------------------------------------------ */
    /* 1. Looks (7 presets) & Home Layouts (3 presets)                     */
    /* ------------------------------------------------------------------ */
    const LOOKS = ["sunrise", "aurora", "minimal", "bento", "paper", "glass", "obsidian"];
    const LOOK_KEY = "shuruLook";

    function applyLook(look) {
        if (!LOOKS.includes(look)) look = "sunrise";
        document.documentElement.dataset.look = look;
        localStorage.setItem(LOOK_KEY, look);
        document.querySelectorAll(".shuruLookCard").forEach(c => {
            c.setAttribute("aria-checked", String(c.dataset.look === look));
        });
    }
    applyLook(localStorage.getItem(LOOK_KEY) || "sunrise");

    const LAYOUTS = ["classic", "studio", "hub"];
    const LAYOUT_KEY = "shuruLayout";

    function applyLayout(layout) {
        if (!LAYOUTS.includes(layout)) layout = "hub";
        document.documentElement.dataset.layout = layout;
        localStorage.setItem(LAYOUT_KEY, layout);
        document.querySelectorAll(".shuruLayoutCard").forEach(c => {
            c.setAttribute("aria-checked", String(c.dataset.layout === layout));
        });
        renderHubStrip();
    }
    applyLayout(localStorage.getItem(LAYOUT_KEY) || "hub");

    /* ------------------------------------------------------------------ */
    /* 2. Bangla Date (বঙ্গাব্দ), Hijri Date & Prayer Times Chip           */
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
        const febYear = startYear + 1;
        const leap = (febYear % 4 === 0 && febYear % 100 !== 0) || febYear % 400 === 0;
        const lengths = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, leap ? 30 : 29, 30];
        let m = 0;
        while (m < 11 && offset >= lengths[m]) { offset -= lengths[m]; m++; }
        return {
            day: offset + 1, month: BN_MONTHS[m], year: startYear - 593,
            weekday: BN_DAYS[date.getDay()], season: BN_SEASONS[m]
        };
    }

    function renderBanglaDate() {
        const box = $("#shuruBanglaDate");
        if (!box) return;
        const bnOn = store.flag("shuruBanglaDate", true);
        const hijriOn = store.flag("shuruHijriDate", false);
        box.hidden = !bnOn && !hijriOn;
        if (box.hidden) return;
        const parts = [];
        if (bnOn) {
            const b = banglaDate();
            parts.push(`${toBnDigits(b.day)} ${b.month} ${toBnDigits(b.year)} বঙ্গাব্দ · ${b.season}কাল`);
            box.title = `${b.weekday}, ${toBnDigits(b.day)} ${b.month} ${toBnDigits(b.year)}`;
        }
        if (hijriOn && window.ShuruPrayer) {
            const h = window.ShuruPrayer.hijriDate(new Date(), lang() === "bn");
            if (h) parts.push(h);
        }
        box.textContent = parts.join("  •  ");
    }

    function renderPrayerChipAndPanel() {
        const P = window.ShuruPrayer;
        if (!P) return;
        const enabled = store.flag("shuruPrayerOn", false);
        const chip = $("#shuruPrayerChip");
        const isBn = lang() === "bn";
        const h12 = localStorage.getItem("hourformat") !== "false";
        const next = P.getNextPrayer(new Date());
        const labels = P.PRAYER_LABELS[isBn ? "bn" : "en"];

        if (chip) {
            chip.hidden = !enabled;
            if (enabled && next) {
                const cd = P.formatCountdown(next.diffMs, isBn);
                $(".shuruPrayerChipText", chip).textContent = t().nextIn(labels[next.key], cd);
            }
        }

        const panel = $("#shuruPrayerPanel");
        if (!panel) return;
        const cfg = P.getConfig();
        const cityLabel = P.CITIES[cfg.city]?.[isBn ? "bn" : "en"] || "Dhaka";
        $(".shuruPrayerCityLabel", panel).textContent = cityLabel;

        const list = $(".shuruPrayerList", panel);
        if (!list) return;
        list.replaceChildren();
        ["fajr", "sunrise", "dhuhr", "asr", "maghrib", "isha"].forEach(k => {
            const dt = next.all.times[k];
            const isNext = next.key === k;
            list.append(el("div", { class: "shuruPrayerRow" + (isNext ? " next" : "") }, [
                el("span", { class: "shuruPrayerName", text: labels[k] }),
                el("span", { class: "shuruPrayerTime", text: P.formatTime(dt, isBn, h12) })
            ]));
        });
    }

    function buildPrayerPanel() {
        const s = t();
        const P = window.ShuruPrayer;
        const cfg = P ? P.getConfig() : { city: "dhaka", asr: "hanafi" };
        const isBn = lang() === "bn";

        const citySel = el("select", { class: "shuruMiniSelect", "aria-label": s.prayerCity });
        if (P) {
            Object.entries(P.CITIES).forEach(([k, v]) => {
                const opt = el("option", { value: k, text: v[isBn ? "bn" : "en"] });
                if (k === cfg.city) opt.selected = true;
                citySel.append(opt);
            });
            citySel.addEventListener("change", () => {
                P.setConfig({ city: citySel.value });
                renderPrayerChipAndPanel();
                syncSettings();
            });
        }

        return el("section", { class: "shuruPanel", id: "shuruPrayerPanel", "aria-label": s.prayerTitle, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("div", { class: "shuruHeadStack" }, [
                    el("h2", { text: s.prayerTitle }),
                    el("span", { class: "shuruPrayerCityLabel shuruHeadSub" })
                ]),
                el("button", { class: "shuruIconBtn", type: "button", "aria-label": s.close, onclick: () => togglePanel("prayer", false) }, svgIcon(ICONS.close, 18))
            ]),
            el("div", { class: "shuruPrayerList" }),
            el("footer", { class: "shuruPrayerFoot" }, [
                citySel,
                el("button", {
                    class: "shuruBtn", type: "button",
                    onclick: () => {
                        if (!P) return;
                        const cur = P.getConfig();
                        const nextAsr = cur.asr === "hanafi" ? "standard" : "hanafi";
                        P.setConfig({ asr: nextAsr });
                        renderPrayerChipAndPanel();
                        toast(nextAsr === "hanafi" ? (isBn ? "হানাফি আসর চালু" : "Hanafi Asr") : (isBn ? "শাফিঈ/স্ট্যান্ডার্ড আসর" : "Standard Asr"));
                    }
                }, cfg.asr === "hanafi" ? "Hanafi" : "Standard")
            ])
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* 3. Daily Focus                                                      */
    /* ------------------------------------------------------------------ */
    const FOCUS_KEY = "shuruDailyFocus";

    function getTodayFocus() {
        const data = store.get(FOCUS_KEY, null);
        return (data && data.date === todayKey()) ? data : null;
    }

    function setTodayFocus(text) {
        const clean = String(text || "").trim();
        if (!clean) return;
        store.set(FOCUS_KEY, { date: todayKey(), text: clean, done: false });
        store.setFlag("shuruDailyFocusOn", true);
        renderFocus();
        renderTimer();
    }

    function renderFocus(editing = false) {
        const box = $("#shuruFocus");
        if (!box) return;
        const on = store.flag("shuruDailyFocusOn", true);
        box.hidden = !on;
        box.replaceChildren();
        if (!on) return;

        const data = getTodayFocus();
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
                    setTodayFocus(input.value.trim());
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
                recordActivity("focusDone", data.done);
                renderFocus();
                if (data.done) { celebrate(); toast(s.focusDone); }
            }
        });
        const label = el("span", { class: "shuruFocusText", text: data.text });
        const edit = el("button", { class: "shuruFocusAction", type: "button", title: s.focusEdit, "aria-label": s.focusEdit, onclick: () => renderFocus(true) }, "✎");
        const clear = el("button", {
            class: "shuruFocusAction", type: "button", title: s.focusClear, "aria-label": s.focusClear,
            onclick: () => { localStorage.removeItem(FOCUS_KEY); recordActivity("focusDone", 0); renderFocus(); renderTimer(); }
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
        for (let i = 0; i < 40; i++) {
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
    /* 4. Focus Timer 2.0 (Pomodoro + Long Break + Presets + Sound Sync)   */
    /* ------------------------------------------------------------------ */
    const TIMER_KEY = "shuruTimer";
    const TIMER_CFG_KEY = "shuruTimerConfig";
    const TIMER_STATS_KEY = "shuruTimerStats";
    const RING = 2 * Math.PI * 52;

    const timerCfg = () => {
        const c = store.get(TIMER_CFG_KEY, {});
        return {
            focus: Math.min(180, Math.max(1, parseInt(c.focus) || 25)),
            brk: Math.min(60, Math.max(1, parseInt(c.brk) || 5)),
            longBrk: Math.min(90, Math.max(1, parseInt(c.longBrk) || 15))
        };
    };
    const modeLength = mode => {
        const c = timerCfg();
        if (mode === "break") return c.brk * 60000;
        if (mode === "long") return c.longBrk * 60000;
        return c.focus * 60000;
    };

    function timerState() {
        const s = store.get(TIMER_KEY, null);
        if (s && ["focus", "break", "long"].includes(s.mode)) return s;
        return { mode: "focus", running: false, endsAt: null, remaining: modeLength("focus"), totalMs: modeLength("focus") };
    }
    const remainingOf = s => Math.max(0, s.running ? s.endsAt - Date.now() : s.remaining);

    function fmt(ms) {
        const total = Math.ceil(ms / 1000);
        const m = Math.floor(total / 60), sec = total % 60;
        return num(`${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`);
    }

    function syncAudioWithTimer(running, mode) {
        const A = window.ShuruAudio;
        if (!A) return;
        const st = A.getState();
        if (!st.autoWithTimer) return;
        if (running && mode === "focus") A.play();
        else if (!running || mode !== "focus") A.pause();
    }

    function setTimer(s) {
        store.set(TIMER_KEY, s);
        syncAudioWithTimer(s.running, s.mode);
        renderTimer();
        renderHubStrip();
    }

    function timerToggleRun() {
        const s = timerState();
        if (s.running) setTimer({ ...s, running: false, remaining: remainingOf(s), endsAt: null });
        else setTimer({ ...s, running: true, endsAt: Date.now() + remainingOf(s) });
    }

    function timerReset(mode, customMinutes) {
        const m = mode || timerState().mode;
        const len = customMinutes ? Math.min(180, Math.max(1, customMinutes)) * 60000 : modeLength(m);
        setTimer({ mode: m, running: false, endsAt: null, remaining: len, totalMs: len });
    }

    function startQuickTimer(mins) {
        const len = Math.min(180, Math.max(1, mins)) * 60000;
        togglePanel("timer", true);
        setTimer({ mode: "focus", running: true, endsAt: Date.now() + len, remaining: len, totalMs: len });
    }

    function beep() {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                const at = i * 0.18;
                const o = ctx.createOscillator(), g = ctx.createGain();
                o.type = "sine";
                o.frequency.value = freq;
                g.gain.setValueAtTime(0.0001, ctx.currentTime + at);
                g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + at + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.35);
                o.connect(g).connect(ctx.destination);
                o.start(ctx.currentTime + at);
                o.stop(ctx.currentTime + at + 0.4);
            });
            setTimeout(() => ctx.close(), 1500);
        } catch { /* audio not available */ }
    }

    function finishTimer(s) {
        const s2 = t();
        let count = 0;
        if (s.mode === "focus") {
            const stats = store.get(TIMER_STATS_KEY, {});
            count = (stats.date === todayKey() ? stats.count : 0) + 1;
            const mins = Math.max(1, Math.round((s.totalMs || modeLength("focus")) / 60000));
            const totalMins = (stats.date === todayKey() ? (stats.mins || 0) : 0) + mins;
            store.set(TIMER_STATS_KEY, { date: todayKey(), count, mins: totalMins });
            recordActivity("session", mins);
        }
        const next = s.mode === "focus" ? (count > 0 && count % 4 === 0 ? "long" : "break") : "focus";
        const claim = `${s.mode}:${s.endsAt}`;
        const already = localStorage.getItem("shuruTimerDone") === claim;
        localStorage.setItem("shuruTimerDone", claim);
        store.set(TIMER_KEY, { mode: next, running: false, endsAt: null, remaining: modeLength(next), totalMs: modeLength(next) });
        syncAudioWithTimer(false, next);
        if (!already && document.visibilityState === "visible") {
            beep();
            if (s.mode === "focus") celebrate();
            toast(s.mode === "focus" ? s2.timeUpFocus : s2.timeUpBreak);
        }
    }

    let baseTitle = null;
    function renderTimer() {
        const panel = $("#shuruTimerPanel");
        const s = timerState();
        if (s.running && s.endsAt <= Date.now()) { finishTimer(s); return renderTimer(); }
        const left = remainingOf(s);
        const total = s.totalMs || modeLength(s.mode);
        const str = t();

        if (s.running) {
            if (baseTitle === null) baseTitle = document.title;
            const label = s.mode === "focus" ? str.focus : (s.mode === "long" ? str.longBrk : str.brk);
            document.title = `${fmt(left)} · ${label}`;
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
        $(".shuruRingFg", panel).style.strokeDashoffset = String(RING * (1 - Math.min(1, left / Math.max(1, total))));
        $(".shuruTimerRun", panel).textContent = s.running ? str.pause : str.start;
        panel.querySelectorAll(".shuruChip[data-mode]").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.mode === s.mode)));

        const goalPill = $(".shuruTimerGoal", panel);
        const goal = getTodayFocus();
        if (goalPill) {
            goalPill.hidden = !goal || goal.done;
            if (goal && !goal.done) {
                goalPill.textContent = `${str.focusingOn}: ${goal.text}`;
            }
        }

        const stats = store.get(TIMER_STATS_KEY, {});
        const sc = stats.date === todayKey() ? stats.count : 0;
        const sm = stats.date === todayKey() ? (stats.mins || 0) : 0;
        $(".shuruTimerStats", panel).textContent = sm > 0 ? `${str.sessions(sc)} · ${str.minsToday(sm)}` : str.sessions(sc);

        const autoChk = $("#shuruTimerAutoSound", panel);
        if (autoChk && window.ShuruAudio) autoChk.checked = window.ShuruAudio.getState().autoWithTimer;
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

        const presets = [15, 25, 45, 60].map(m => el("button", {
            class: "shuruPresetPill", type: "button",
            onclick: () => {
                const cfg = store.get(TIMER_CFG_KEY, {});
                cfg.focus = m;
                store.set(TIMER_CFG_KEY, cfg);
                timerReset("focus", m);
                syncSettings();
            }
        }, `${num(m)}m`));

        const autoSound = el("input", { id: "shuruTimerAutoSound", type: "checkbox" });
        autoSound.addEventListener("change", () => {
            window.ShuruAudio?.setAutoWithTimer(autoSound.checked);
            if (autoSound.checked && timerState().running && timerState().mode === "focus") window.ShuruAudio?.play();
        });

        return el("section", { class: "shuruPanel", id: "shuruTimerPanel", "aria-label": s.timer, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("h2", { text: s.timer }),
                el("button", { class: "shuruIconBtn", type: "button", "aria-label": s.close, onclick: () => togglePanel("timer", false) }, svgIcon(ICONS.close, 18))
            ]),
            el("div", { class: "shuruChips" }, [chip("focus", s.focus), chip("break", s.brk), chip("long", s.longBrk)]),
            el("div", { class: "shuruTimerGoal", hidden: true }),
            el("div", { class: "shuruRingWrap" }, [ring, el("div", { class: "shuruTimerTime", "aria-live": "off" }, "25:00")]),
            el("div", { class: "shuruPresetRow" }, presets),
            el("div", { class: "shuruTimerBtns" }, [
                el("button", { class: "shuruBtn primary shuruTimerRun", type: "button", onclick: timerToggleRun }, s.start),
                el("button", { class: "shuruBtn", type: "button", onclick: () => timerReset() }, s.reset),
                el("button", {
                    class: "shuruBtn", type: "button",
                    onclick: () => { const st = timerState(); timerReset(st.mode === "focus" ? "break" : "focus"); }
                }, s.skip)
            ]),
            el("label", { class: "shuruMiniSwitchRow" }, [
                el("span", { text: s.autoSound }),
                el("span", { class: "switch shuruMiniSwitch" }, [autoSound, el("span", { class: "toggle" })])
            ]),
            el("p", { class: "shuruTimerStats" })
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* 5. Ambient Focus Soundscapes Panel                                  */
    /* ------------------------------------------------------------------ */
    function renderSoundPanel() {
        const A = window.ShuruAudio;
        if (!A) return;
        const st = A.getState();
        const s = t();

        const dockBtn = $("#shuruDockSound");
        if (dockBtn) dockBtn.classList.toggle("playing", st.playing);

        const zenSound = $("#shuruZenSound");
        if (zenSound) zenSound.classList.toggle("active", st.playing);

        renderHubStrip();

        const panel = $("#shuruSoundPanel");
        if (!panel) return;
        const playBtn = $(".shuruSoundMasterBtn", panel);
        if (playBtn) {
            playBtn.replaceChildren(svgIcon(st.playing ? ICONS.pause : ICONS.play, 16), document.createTextNode(st.playing ? s.pause : s.start));
            playBtn.classList.toggle("primary", !st.playing);
        }
        const statusEl = $(".shuruSoundStatus", panel);
        if (statusEl) statusEl.textContent = st.playing ? s.soundOn : s.soundOff;

        const mSlider = $(".shuruMasterRange", panel);
        if (mSlider) mSlider.value = String(Math.round(st.master * 100));

        A.CHANNELS.forEach(ch => {
            const inp = $(`.shuruSoundRange[data-ch="${ch}"]`, panel);
            const val = $(`.shuruSoundVal[data-ch="${ch}"]`, panel);
            const pct = Math.round((st.levels[ch] || 0) * 100);
            if (inp) inp.value = String(pct);
            if (val) val.textContent = `${num(pct)}%`;
        });
    }

    function buildSoundPanel() {
        const s = t();
        const A = window.ShuruAudio;
        const st = A ? A.getState() : { playing: false, master: 0.7, levels: {} };

        const presetBtns = (A ? Object.keys(A.PRESETS) : []).map(key => el("button", {
            class: "shuruChip", type: "button",
            onclick: () => A.applyPreset(key, true)
        }, s.presets[key] || key));

        const channelRows = (A ? A.CHANNELS : []).map(ch => {
            const pct = Math.round((st.levels[ch] || 0) * 100);
            const range = el("input", {
                class: "shuruSoundRange", type: "range", min: "0", max: "100",
                value: String(pct), "data-ch": ch, "aria-label": s.channels[ch]
            });
            range.addEventListener("input", () => A.setChannel(ch, Number(range.value) / 100));
            return el("div", { class: "shuruSoundRow" }, [
                el("div", { class: "shuruSoundLabelRow" }, [
                    el("span", { class: "shuruSoundName", text: s.channels[ch] }),
                    el("span", { class: "shuruSoundVal", "data-ch": ch, text: `${num(pct)}%` })
                ]),
                range
            ]);
        });

        const masterRange = el("input", {
            class: "shuruMasterRange shuruSoundRange", type: "range", min: "0", max: "100",
            value: String(Math.round(st.master * 100)), "aria-label": s.masterVol
        });
        masterRange.addEventListener("input", () => A?.setMaster(Number(masterRange.value) / 100));

        return el("section", { class: "shuruPanel", id: "shuruSoundPanel", "aria-label": s.sounds, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("div", { class: "shuruHeadStack" }, [
                    el("h2", { text: s.sounds }),
                    el("span", { class: "shuruSoundStatus shuruHeadSub", text: st.playing ? s.soundOn : s.soundOff })
                ]),
                el("button", { class: "shuruIconBtn", type: "button", "aria-label": s.close, onclick: () => togglePanel("sound", false) }, svgIcon(ICONS.close, 18))
            ]),
            el("div", { class: "shuruSoundTop" }, [
                el("button", {
                    class: "shuruBtn primary shuruSoundMasterBtn", type: "button",
                    onclick: () => A?.toggle()
                }, [svgIcon(ICONS.play, 16), s.start]),
                el("div", { class: "shuruMasterWrap" }, [
                    el("span", { class: "shuruHeadSub", text: s.masterVol }),
                    masterRange
                ])
            ]),
            el("div", { class: "shuruPresetGrid" }, presetBtns),
            el("div", { class: "shuruSoundChannels" }, channelRows)
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* 6. Daily Habits & 28-Day Focus Heatmap                              */
    /* ------------------------------------------------------------------ */
    const HABITS_KEY = "shuruHabits";
    const HABIT_EMOJIS = ["📖", "💧", "💻", "🏃", "🧘", "✍️", "🎯", "🌱"];

    function getHabitsData() {
        const def = {
            items: [
                { id: "h1", emoji: "📖", title: lang() === "bn" ? "২০ মিনিট পড়া" : "Read 20 mins" },
                { id: "h2", emoji: "💧", title: lang() === "bn" ? "পর্যাপ্ত পানি পান" : "Drink water" },
                { id: "h3", emoji: "💻", title: lang() === "bn" ? "ডিপ ওয়ার্ক ১ ঘণ্টা" : "1h deep work" }
            ],
            doneByDate: {}
        };
        const saved = store.get(HABITS_KEY, null);
        if (!saved || !Array.isArray(saved.items)) return def;
        return saved;
    }

    function saveHabitsData(data) {
        const k = todayKey();
        const doneCount = (data.doneByDate[k] || []).filter(id => data.items.some(i => i.id === id)).length;
        // Prune doneByDate > 45 days
        const keys = Object.keys(data.doneByDate).sort();
        while (keys.length > 45) delete data.doneByDate[keys.shift()];
        store.set(HABITS_KEY, data);
        recordActivity("habits", doneCount);
    }

    function renderHabitsPanel() {
        const panel = $("#shuruHabitsPanel");
        const data = getHabitsData();
        const k = todayKey();
        const doneSet = new Set(data.doneByDate[k] || []);
        const doneCount = data.items.filter(i => doneSet.has(i.id)).length;
        const total = data.items.length;
        const streak = computeStreak();

        const dockBtn = $("#shuruDockHabits");
        if (dockBtn) {
            dockBtn.classList.toggle("has-streak", streak > 0);
            dockBtn.dataset.badge = total > 0 && doneCount === total ? "✓" : (streak > 0 ? num(streak) : "");
        }

        if (!panel) return;
        const s = t();
        $(".shuruStreakVal", panel).textContent = `🔥 ${s.streak(streak)}`;
        $(".shuruHabitsCount", panel).textContent = s.habitsDone(doneCount, total);

        const list = $(".shuruHabitsList", panel);
        list.replaceChildren();
        data.items.forEach(item => {
            const checked = doneSet.has(item.id);
            const row = el("div", { class: "shuruHabitRow" + (checked ? " done" : "") }, [
                el("button", {
                    class: "shuruHabitCheck", type: "button", role: "checkbox", "aria-checked": String(checked),
                    onclick: () => {
                        const cur = new Set(data.doneByDate[k] || []);
                        if (cur.has(item.id)) cur.delete(item.id);
                        else { cur.add(item.id); if (cur.size === data.items.length) celebrate(); }
                        data.doneByDate[k] = [...cur];
                        saveHabitsData(data);
                    }
                }, item.emoji),
                el("span", { class: "shuruHabitTitle", text: item.title }),
                el("button", {
                    class: "shuruHabitDel", type: "button", "aria-label": s.clear,
                    onclick: () => {
                        data.items = data.items.filter(x => x.id !== item.id);
                        saveHabitsData(data);
                    }
                }, svgIcon(ICONS.close, 14))
            ]);
            list.append(row);
        });

        // 28-Day Heatmap
        const grid = $(".shuruHeatmap", panel);
        grid.replaceChildren();
        const log = getActivityLog();
        const today = new Date();
        for (let i = 27; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(today.getDate() - i);
            const dk = dateKeyOf(d);
            const e = log[dk] || { sessions: 0, mins: 0, habits: 0, focusDone: 0 };
            const pts = (e.sessions || 0) * 2 + (e.habits || 0) + (e.focusDone || 0) * 2;
            const lvl = pts === 0 ? 0 : pts <= 2 ? 1 : pts <= 4 ? 2 : pts <= 7 ? 3 : 4;
            const tip = `${dk}: ${num(e.sessions || 0)} focus, ${num(e.habits || 0)} habits`;
            grid.append(el("span", {
                class: `shuruHeatCell lvl-${lvl}` + (i === 0 ? " today" : ""),
                title: tip, "aria-label": tip
            }));
        }
    }

    function buildHabitsPanel() {
        const s = t();
        let chosenEmoji = HABIT_EMOJIS[0];
        const emojiBtn = el("button", {
            class: "shuruEmojiPick", type: "button", title: "Emoji",
            onclick: () => {
                const idx = (HABIT_EMOJIS.indexOf(chosenEmoji) + 1) % HABIT_EMOJIS.length;
                chosenEmoji = HABIT_EMOJIS[idx];
                emojiBtn.textContent = chosenEmoji;
            }
        }, chosenEmoji);
        const inp = el("input", { class: "shuruHabitInput", type: "text", maxlength: "40", placeholder: s.addHabitPh });
        const addHabit = () => {
            const title = inp.value.trim();
            if (!title) return;
            const data = getHabitsData();
            if (data.items.length >= 8) { toast(lang() === "bn" ? "সর্বোচ্চ ৮টি হ্যাবিট রাখা যাবে" : "Max 8 habits"); return; }
            data.items.push({ id: "h" + Date.now(), emoji: chosenEmoji, title });
            inp.value = "";
            saveHabitsData(data);
        };
        inp.addEventListener("keydown", e => { e.stopPropagation(); if (e.key === "Enter") addHabit(); });

        return el("section", { class: "shuruPanel", id: "shuruHabitsPanel", "aria-label": s.habits, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("div", { class: "shuruHeadStack" }, [
                    el("h2", { text: s.habits }),
                    el("div", { class: "shuruHabitBadges" }, [
                        el("span", { class: "shuruStreakVal" }),
                        el("span", { class: "shuruHabitsCount" })
                    ])
                ]),
                el("button", { class: "shuruIconBtn", type: "button", "aria-label": s.close, onclick: () => togglePanel("habits", false) }, svgIcon(ICONS.close, 18))
            ]),
            el("div", { class: "shuruHabitsList" }),
            el("div", { class: "shuruHabitAdd" }, [
                emojiBtn, inp,
                el("button", { class: "shuruBtn primary", type: "button", onclick: addHabit }, s.add)
            ]),
            el("div", { class: "shuruHeatmapWrap" }, [
                el("div", { class: "shuruHeatmapHead" }, [
                    el("span", { text: s.heatmapTitle }),
                    el("span", { class: "shuruHeadSub", text: s.heatmapSub })
                ]),
                el("div", { class: "shuruHeatmap" })
            ])
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* 7. Multi-Note Markdown Workspace                                    */
    /* ------------------------------------------------------------------ */
    const NOTES_KEY = "shuruNotes";
    const NOTES_V3_KEY = "shuruNotesWorkspace";
    let notesPreviewMode = false;

    function getNotesWorkspace() {
        const ws = store.get(NOTES_V3_KEY, null);
        if (ws && Array.isArray(ws.notes) && ws.notes.length) return ws;
        const legacy = localStorage.getItem(NOTES_KEY) || "";
        const initial = {
            activeId: "n1",
            notes: [{ id: "n1", title: t().defaultNoteTitle, content: legacy, updated: Date.now() }]
        };
        store.set(NOTES_V3_KEY, initial);
        return initial;
    }

    function saveNotesWorkspace(ws) {
        store.set(NOTES_V3_KEY, ws);
        // Mirror first note to legacy key for backwards compatibility
        if (ws.notes[0]) localStorage.setItem(NOTES_KEY, ws.notes[0].content || "");
    }

    function getActiveNote(ws) {
        return ws.notes.find(n => n.id === ws.activeId) || ws.notes[0];
    }

    function appendQuickNote(line) {
        const ws = getNotesWorkspace();
        const note = getActiveNote(ws);
        note.content = (note.content ? note.content + "\n" : "") + `- ${line}`;
        note.updated = Date.now();
        saveNotesWorkspace(ws);
        syncNotesUI();
        toast(t().saved);
    }

    // Safe lightweight Markdown -> DOM renderer (no innerHTML injection)
    function renderMarkdownInto(container, md, onToggleCheck) {
        container.replaceChildren();
        const lines = String(md || "").split("\n");
        let checkIdx = 0;

        const appendInline = (parent, text) => {
            const tokenRe = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\(https?:\/\/[^\s)]+\))/g;
            let last = 0, m;
            while ((m = tokenRe.exec(text)) !== null) {
                if (m.index > last) parent.append(document.createTextNode(text.slice(last, m.index)));
                const tok = m[0];
                if (tok.startsWith("**")) parent.append(el("strong", { text: tok.slice(2, -2) }));
                else if (tok.startsWith("*")) parent.append(el("em", { text: tok.slice(1, -1) }));
                else if (tok.startsWith("`")) parent.append(el("code", { text: tok.slice(1, -1) }));
                else if (tok.startsWith("[")) {
                    const lm = tok.match(/^\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)$/);
                    if (lm) parent.append(el("a", { href: lm[2], target: "_blank", rel: "noopener noreferrer", text: lm[1] }));
                }
                last = m.index + tok.length;
            }
            if (last < text.length) parent.append(document.createTextNode(text.slice(last)));
        };

        lines.forEach((line, lineNo) => {
            const trimmed = line.trim();
            if (!trimmed) { container.append(el("div", { class: "shuruMdGap" })); return; }
            const hMatch = trimmed.match(/^(#{1,3})\s+(.+)$/);
            if (hMatch) {
                const h = el(`h${hMatch[1].length + 2}`, { class: "shuruMdH" });
                appendInline(h, hMatch[2]);
                container.append(h);
                return;
            }
            const chkMatch = trimmed.match(/^[-*]\s+\[([ xX])\]\s*(.*)$/);
            if (chkMatch) {
                const checked = chkMatch[1].toLowerCase() === "x";
                const idx = checkIdx++;
                const cb = el("input", { type: "checkbox", checked });
                cb.addEventListener("change", () => onToggleCheck(lineNo, cb.checked));
                const span = el("span");
                appendInline(span, chkMatch[2]);
                container.append(el("label", { class: "shuruMdCheck" + (checked ? " done" : "") }, [cb, span]));
                return;
            }
            const liMatch = trimmed.match(/^[-*]\s+(.+)$/);
            if (liMatch) {
                const p = el("div", { class: "shuruMdLi" });
                p.append(el("span", { class: "shuruMdDot", text: "•" }));
                const span = el("span");
                appendInline(span, liMatch[1]);
                p.append(span);
                container.append(p);
                return;
            }
            const p = el("p", { class: "shuruMdP" });
            appendInline(p, line);
            container.append(p);
        });
    }

    function syncNotesUI(savedNow = false) {
        const panel = $("#shuruNotesPanel");
        if (!panel) return;
        const ws = getNotesWorkspace();
        const active = getActiveNote(ws);
        const s = t();

        const tabs = $(".shuruNoteTabs", panel);
        tabs.replaceChildren();
        ws.notes.forEach(n => {
            const isAct = n.id === active.id;
            tabs.append(el("button", {
                class: "shuruNoteTab", type: "button", "aria-selected": String(isAct),
                onclick: () => { ws.activeId = n.id; saveNotesWorkspace(ws); syncNotesUI(); }
            }, n.title || s.untitledNote));
        });
        if (ws.notes.length < 6) {
            tabs.append(el("button", {
                class: "shuruNoteTabAdd", type: "button", title: s.newNote, "aria-label": s.newNote,
                onclick: () => {
                    const id = "n" + Date.now();
                    ws.notes.push({ id, title: `${s.untitledNote} ${num(ws.notes.length + 1)}`, content: "", updated: Date.now() });
                    ws.activeId = id;
                    saveNotesWorkspace(ws);
                    notesPreviewMode = false;
                    syncNotesUI();
                    requestAnimationFrame(() => $(".shuruNoteTitleInput", panel)?.select());
                }
            }, svgIcon(ICONS.plus, 14)));
        }

        const titleInp = $(".shuruNoteTitleInput", panel);
        if (document.activeElement !== titleInp) titleInp.value = active.title || "";

        const area = $(".shuruNotesArea", panel);
        if (document.activeElement !== area) area.value = active.content || "";

        const preview = $(".shuruNotesPreview", panel);
        const modeBtn = $(".shuruNoteModeBtn", panel);
        area.hidden = notesPreviewMode;
        preview.hidden = !notesPreviewMode;
        modeBtn.textContent = notesPreviewMode ? s.write : s.preview;

        if (notesPreviewMode) {
            renderMarkdownInto(preview, active.content, (lineNo, isChecked) => {
                const lines = (active.content || "").split("\n");
                if (lines[lineNo] !== undefined) {
                    lines[lineNo] = lines[lineNo].replace(/^(\s*[-*]\s+\[)[ xX](\])/, `$1${isChecked ? "x" : " "}$2`);
                    active.content = lines.join("\n");
                    active.updated = Date.now();
                    saveNotesWorkspace(ws);
                    syncNotesUI(true);
                }
            });
        }

        const delBtn = $(".shuruNoteDelBtn", panel);
        if (delBtn) delBtn.hidden = ws.notes.length <= 1;

        const words = (active.content || "").trim() ? (active.content || "").trim().split(/\s+/).length : 0;
        const chars = (active.content || "").length;
        const meta = $(".shuruNotesMeta", panel);
        meta.textContent = savedNow ? `${s.saved} · ${s.wordsChars(words, chars)}` : s.wordsChars(words, chars);
    }

    function buildNotesPanel() {
        const s = t();
        let saveTmr;

        const titleInp = el("input", { class: "shuruNoteTitleInput", type: "text", maxlength: "28", placeholder: s.untitledNote });
        titleInp.addEventListener("keydown", e => e.stopPropagation());
        titleInp.addEventListener("input", () => {
            clearTimeout(saveTmr);
            saveTmr = setTimeout(() => {
                const ws = getNotesWorkspace();
                const active = getActiveNote(ws);
                active.title = titleInp.value.trim() || s.untitledNote;
                active.updated = Date.now();
                saveNotesWorkspace(ws);
                syncNotesUI(true);
            }, 300);
        });

        const area = el("textarea", { class: "shuruNotesArea", placeholder: s.notesPlaceholder, spellcheck: "true", "aria-label": s.notes });
        area.addEventListener("keydown", e => e.stopPropagation());
        area.addEventListener("input", () => {
            clearTimeout(saveTmr);
            saveTmr = setTimeout(() => {
                const ws = getNotesWorkspace();
                const active = getActiveNote(ws);
                active.content = area.value;
                active.updated = Date.now();
                saveNotesWorkspace(ws);
                syncNotesUI(true);
            }, 280);
        });

        const preview = el("div", { class: "shuruNotesPreview", hidden: true });

        const panel = el("section", { class: "shuruPanel shuruPanelWide", id: "shuruNotesPanel", "aria-label": s.notes, hidden: true }, [
            el("header", { class: "shuruPanelHead" }, [
                el("h2", { text: s.notes }),
                el("div", { class: "shuruHeadActions" }, [
                    el("button", {
                        class: "shuruChip shuruNoteModeBtn", type: "button",
                        onclick: () => { notesPreviewMode = !notesPreviewMode; syncNotesUI(); }
                    }, s.preview),
                    el("button", { class: "shuruIconBtn", type: "button", "aria-label": s.close, onclick: () => togglePanel("notes", false) }, svgIcon(ICONS.close, 18))
                ])
            ]),
            el("div", { class: "shuruNoteTabs", role: "tablist" }),
            el("div", { class: "shuruNoteTitleRow" }, [
                titleInp,
                el("button", {
                    class: "shuruIconBtn shuruNoteDelBtn", type: "button", title: s.clear,
                    onclick: () => {
                        const ws = getNotesWorkspace();
                        if (ws.notes.length <= 1) return;
                        if (!confirm(s.deleteNoteConfirm)) return;
                        ws.notes = ws.notes.filter(n => n.id !== ws.activeId);
                        ws.activeId = ws.notes[0].id;
                        saveNotesWorkspace(ws);
                        syncNotesUI();
                    }
                }, svgIcon(ICONS.trash, 15))
            ]),
            area,
            preview,
            el("footer", { class: "shuruNotesFoot" }, [
                el("span", { class: "shuruNotesMeta" }),
                el("div", { class: "shuruNotesBtns" }, [
                    el("button", {
                        class: "shuruBtn", type: "button",
                        onclick: async (e) => {
                            const ws = getNotesWorkspace();
                            await copyText(getActiveNote(ws).content || "");
                            e.target.textContent = s.copied;
                            setTimeout(() => { e.target.textContent = s.copy; }, 1400);
                        }
                    }, s.copy),
                    el("button", {
                        class: "shuruIconBtn", type: "button", title: s.exportMd, "aria-label": s.exportMd,
                        onclick: () => {
                            const ws = getNotesWorkspace();
                            const n = getActiveNote(ws);
                            const blob = new Blob([`# ${n.title}\n\n${n.content || ""}`], { type: "text/markdown" });
                            const a = el("a", { href: URL.createObjectURL(blob), download: `${(n.title || "note").replace(/[^a-z0-9-_]/gi, "_")}.md` });
                            a.click();
                            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
                        }
                    }, svgIcon(ICONS.download, 16)),
                    el("button", {
                        class: "shuruBtn", type: "button",
                        onclick: () => {
                            const ws = getNotesWorkspace();
                            const active = getActiveNote(ws);
                            if (!active.content || confirm(s.clearConfirm)) {
                                active.content = "";
                                saveNotesWorkspace(ws);
                                syncNotesUI();
                            }
                        }
                    }, s.clear)
                ])
            ])
        ]);

        requestAnimationFrame(() => syncNotesUI());
        return panel;
    }

    /* ------------------------------------------------------------------ */
    /* Panels + Dock                                                       */
    /* ------------------------------------------------------------------ */
    const PANELS = {
        timer: "#shuruTimerPanel",
        sound: "#shuruSoundPanel",
        habits: "#shuruHabitsPanel",
        notes: "#shuruNotesPanel",
        prayer: "#shuruPrayerPanel"
    };

    function togglePanel(name, force) {
        const panel = $(PANELS[name]);
        if (!panel) return;
        const open = force === undefined ? panel.hidden : force;
        Object.entries(PANELS).forEach(([n, sel]) => {
            const p = $(sel);
            if (p && n !== name && open) p.hidden = true;
        });
        panel.hidden = !open;
        localStorage.setItem("shuruOpenPanel", open ? name : "");
        document.querySelectorAll(".shuruDockBtn[data-panel]").forEach(b => {
            const target = $(PANELS[b.dataset.panel]);
            b.setAttribute("aria-pressed", String(target ? !target.hidden : false));
        });
        if (open && name === "notes") { syncNotesUI(); requestAnimationFrame(() => $(".shuruNotesArea", panel)?.focus()); }
        if (open && name === "timer") renderTimer();
        if (open && name === "sound") renderSoundPanel();
        if (open && name === "habits") renderHabitsPanel();
        if (open && name === "prayer") renderPrayerChipAndPanel();
    }

    function buildDock() {
        const s = t();
        const btn = (id, icon, label, onclick, extra = {}) => el("button", {
            class: "shuruDockBtn", id, type: "button", title: label, "aria-label": label, onclick, ...extra
        }, svgIcon(icon, 19));

        const soundBtn = el("button", {
            class: "shuruDockBtn", id: "shuruDockSound", type: "button", title: s.sounds, "aria-label": s.sounds,
            "data-panel": "sound", "aria-pressed": "false", onclick: () => togglePanel("sound")
        }, [
            svgIcon(ICONS.sound, 19),
            el("span", { class: "shuruEqBars", "aria-hidden": "true" }, [el("i"), el("i"), el("i")])
        ]);

        return el("nav", { class: "shuruDock", id: "shuruDock", "aria-label": "Shuru" }, [
            btn("shuruDockPalette", ICONS.command, `${s.palette} (Ctrl + K)`, () => openPalette()),
            btn("shuruDockTimer", ICONS.timer, s.timer, () => togglePanel("timer"), { "data-panel": "timer", "aria-pressed": "false" }),
            soundBtn,
            btn("shuruDockHabits", ICONS.habits, s.habits, () => togglePanel("habits"), { "data-panel": "habits", "aria-pressed": "false" }),
            btn("shuruDockNotes", ICONS.notes, s.notes, () => togglePanel("notes"), { "data-panel": "notes", "aria-pressed": "false" }),
            btn("shuruDockZen", ICONS.zen, `${s.zen} (Alt + Z)`, () => setZen(!document.documentElement.classList.contains("shuru-zen")))
        ]);
    }

    function applyDockVisibility() {
        const on = store.flag("shuruDockOn", true);
        document.documentElement.classList.toggle("shuru-no-dock", !on);
    }

    /* ------------------------------------------------------------------ */
    /* 8. Zen Mode 2.0 + 4-4-4-4 Box Breathing                            */
    /* ------------------------------------------------------------------ */
    let breatheInterval = null;
    let breathePhase = 0;

    function setBreathing(on) {
        document.documentElement.classList.toggle("shuru-breathing", on);
        const btn = $("#shuruZenBreathe");
        const cue = $("#shuruBreatheCue");
        const s = t();
        clearInterval(breatheInterval);
        if (btn) {
            btn.classList.toggle("active", on);
            btn.lastChild.textContent = on ? s.breatheStop : s.breathe;
        }
        if (!on) {
            if (cue) cue.hidden = true;
            return;
        }
        breathePhase = 0;
        const step = () => {
            const phases = t().breathePhases;
            if (cue) {
                cue.hidden = false;
                cue.textContent = phases[breathePhase];
                cue.dataset.phase = String(breathePhase);
            }
            document.documentElement.dataset.breathePhase = String(breathePhase);
            breathePhase = (breathePhase + 1) % 4;
        };
        step();
        breatheInterval = setInterval(step, 4000);
    }

    function setZen(on) {
        document.documentElement.classList.toggle("shuru-zen", on);
        store.setFlag("shuruZen", on);
        const bar = $("#shuruZenBar");
        if (bar) bar.hidden = !on;
        if (!on) setBreathing(false);
        if (on) Object.keys(PANELS).forEach(n => { const p = $(PANELS[n]); if (p) p.hidden = true; });
    }

    function buildZenBar() {
        const s = t();
        return el("div", { id: "shuruZenBar", class: "shuruZenBar", hidden: true }, [
            el("button", {
                id: "shuruZenBreathe", class: "shuruZenBtn", type: "button",
                onclick: () => setBreathing(!document.documentElement.classList.contains("shuru-breathing"))
            }, [svgIcon(ICONS.breathe, 15), document.createTextNode(s.breathe)]),
            el("button", {
                id: "shuruZenSound", class: "shuruZenBtn", type: "button",
                onclick: () => window.ShuruAudio?.toggle()
            }, [svgIcon(ICONS.sound, 15), document.createTextNode(s.sounds)]),
            el("button", {
                id: "shuruZenExit", class: "shuruZenBtn", type: "button",
                onclick: () => setZen(false)
            }, [svgIcon(ICONS.zen, 15), document.createTextNode(s.zenExit)])
        ]);
    }

    /* ------------------------------------------------------------------ */
    /* 9. Command Palette 2.0 (Safe Math, Colors, Bangs, Quick Actions)    */
    /* ------------------------------------------------------------------ */
    let paletteItems = [];
    let paletteIndex = 0;

    // CSP-safe recursive-descent math evaluator (supports +, -, *, /, %, ^, parens, "X% of Y")
    function evaluateMath(raw) {
        let expr = toAsciiDigits(String(raw || "").trim());
        const explicit = expr.startsWith("=");
        if (explicit) expr = expr.slice(1).trim();
        if (!expr) return null;

        // Handle "15% of 8400"
        expr = expr.replace(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/gi, "(($1/100)*$2)");

        // Must contain at least one operator unless explicit '='
        if (!explicit && !/[+\-*/^%]/.test(expr)) return null;
        // Strict whitelist of math characters
        if (!/^[\d\s.+\-*/^()%]+$/.test(expr)) return null;
        if (!/\d/.test(expr)) return null;

        // Tokenize
        const tokens = [];
        let i = 0;
        while (i < expr.length) {
            const ch = expr[i];
            if (/\s/.test(ch)) { i++; continue; }
            if (/\d|\./.test(ch)) {
                let s = "";
                while (i < expr.length && /[\d.]/.test(expr[i])) s += expr[i++];
                const n = Number(s);
                if (!Number.isFinite(n)) return null;
                tokens.push({ t: "num", v: n });
                continue;
            }
            if ("+-*/^()%".includes(ch)) { tokens.push({ t: "op", v: ch }); i++; continue; }
            return null;
        }
        if (!tokens.length) return null;

        let pos = 0;
        const peek = () => tokens[pos];
        const next = () => tokens[pos++];

        function parseExpr() {
            let left = parseTerm();
            while (peek()?.t === "op" && (peek().v === "+" || peek().v === "-")) {
                const op = next().v;
                const right = parseTerm();
                left = op === "+" ? left + right : left - right;
            }
            return left;
        }
        function parseTerm() {
            let left = parsePower();
            while (peek()?.t === "op" && (peek().v === "*" || peek().v === "/" || peek().v === "%")) {
                const op = next().v;
                const right = parsePower();
                if (op === "*") left *= right;
                else if (op === "/") left = right === 0 ? NaN : left / right;
                else left = right === 0 ? NaN : left % right;
            }
            return left;
        }
        function parsePower() {
            let base = parseUnary();
            if (peek()?.t === "op" && peek().v === "^") {
                next();
                base = Math.pow(base, parsePower());
            }
            return base;
        }
        function parseUnary() {
            if (peek()?.t === "op" && peek().v === "-") { next(); return -parseUnary(); }
            if (peek()?.t === "op" && peek().v === "+") { next(); return parseUnary(); }
            return parsePrimary();
        }
        function parsePrimary() {
            const tok = next();
            if (!tok) return NaN;
            if (tok.t === "num") return tok.v;
            if (tok.t === "op" && tok.v === "(") {
                const val = parseExpr();
                if (next()?.v !== ")") return NaN;
                return val;
            }
            return NaN;
        }

        const result = parseExpr();
        if (pos !== tokens.length || !Number.isFinite(result)) return null;
        return Math.round(result * 1e8) / 1e8;
    }

    function parseHexColor(q) {
        const m = q.match(/^#?([0-9a-f]{6}|[0-9a-f]{3})$/i);
        if (!m || !q.startsWith("#")) return null;
        let hex = m[1];
        if (hex.length === 3) hex = hex.split("").map(c => c + c).join("");
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        return { hex: "#" + hex.toUpperCase(), rgb: `rgb(${r}, ${g}, ${b})` };
    }

    const BANGS = {
        "!yt": { name: "YouTube", url: q => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` },
        "!gh": { name: "GitHub", url: q => `https://github.com/search?q=${encodeURIComponent(q)}` },
        "!w": { name: "Wikipedia", url: q => `https://${lang()}.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(q)}` },
        "!gpt": { name: "ChatGPT", url: q => `https://chatgpt.com/?q=${encodeURIComponent(q)}` },
        "!r": { name: "Reddit", url: q => `https://www.reddit.com/search/?q=${encodeURIComponent(q)}` },
        "!g": { name: "Google", url: q => `https://www.google.com/search?q=${encodeURIComponent(q)}` }
    };

    function clickIf(selector) {
        const target = typeof selector === "string" ? $(selector) : selector;
        if (target && target.offsetParent !== null) { target.click(); return true; }
        return false;
    }

    function quickAddTodo(text) {
        const todoInput = $("#todoInput");
        const todoAdd = $("#todoAdd");
        if (todoInput && todoAdd) {
            todoInput.value = text;
            todoAdd.click();
            toast(lang() === "bn" ? "টু-ডু যোগ হয়েছে" : "Added to To-Do");
            return;
        }
        const list = store.get("todoList", {});
        list["t" + Date.now()] = { title: text, status: "pending", pinned: false };
        store.set("todoList", list);
        toast(lang() === "bn" ? "টু-ডু যোগ হয়েছে" : "Added to To-Do");
    }

    function staticCommands() {
        const s = t();
        const c = s.cmd;
        const list = [
            { group: "actions", icon: ICONS.timer, label: c.timer, run: () => togglePanel("timer") },
            { group: "actions", icon: ICONS.bolt, label: c.timerToggle, run: () => { togglePanel("timer", true); timerToggleRun(); } },
            { group: "actions", icon: ICONS.sound, label: c.sounds, run: () => togglePanel("sound") },
            { group: "actions", icon: ICONS.sound, label: c.soundsToggle, run: () => window.ShuruAudio?.toggle() },
            { group: "actions", icon: ICONS.habits, label: c.habits, run: () => togglePanel("habits") },
            { group: "actions", icon: ICONS.notes, label: c.notes, run: () => togglePanel("notes") },
            { group: "actions", icon: ICONS.prayer, label: c.prayer, run: () => togglePanel("prayer") },
            { group: "actions", icon: ICONS.zen, label: c.zen, kbd: "Alt+Z", run: () => setZen(!document.documentElement.classList.contains("shuru-zen")) },
            { group: "actions", icon: ICONS.breathe, label: c.breathe, run: () => { setZen(true); setBreathing(true); } },
            { group: "actions", icon: ICONS.bolt, label: c.focus, run: () => { store.setFlag("shuruDailyFocusOn", true); syncSettings(); renderFocus(true); } },
            { group: "actions", icon: ICONS.command, label: c.settings, kbd: "Alt+O", run: () => clickIf("#menuButton") },
            { group: "actions", icon: ICONS.link, label: c.googleApps, run: () => window.ShuruGoogleBar?.toggleLauncher(true), when: () => window.ShuruGoogleBar?.isEnabled() },
            { group: "actions", icon: ICONS.notes, label: c.todo, kbd: "Alt+T", run: () => clickIf("#todoListCont"), when: () => $("#todoListCheckbox")?.checked },
            { group: "actions", icon: ICONS.link, label: c.bookmarks, kbd: "Alt+B", run: () => clickIf("#bookmarkButton"), when: () => $("#bookmarksCheckbox")?.checked },
            { group: "actions", icon: ICONS.palette, label: c.light, run: () => $('.themeSegBtn[data-theme="light"]')?.click() },
            { group: "actions", icon: ICONS.palette, label: c.dark, run: () => $('.themeSegBtn[data-theme="dark"]')?.click() },
            { group: "actions", icon: ICONS.palette, label: c.system, run: () => $('.themeSegBtn[data-theme="system"]')?.click() },
            { group: "actions", icon: ICONS.bolt, label: c.backup, run: () => $("#backupBtn")?.click() }
        ];
        if (window.ShuruAudio) {
            Object.keys(window.ShuruAudio.PRESETS).forEach(pk => list.push({
                group: "sounds", icon: ICONS.sound, label: c.preset(s.presets[pk] || pk),
                run: () => { window.ShuruAudio.applyPreset(pk, true); toast(`${s.sounds}: ${s.presets[pk] || pk}`); }
            }));
        }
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
        if (window.ShuruHome?.getQuickShortcuts && document.documentElement.classList.contains("shuru-quick-grid-on")) {
            window.ShuruHome.getQuickShortcuts().forEach((item, idx) => {
                if (item.name && item.url) {
                    out.push({
                        group: "shortcuts", icon: ICONS.link, label: item.name,
                        sub: item.url.replace(/^https?:\/\/(www\.)?/, ""),
                        kbd: idx < 9 ? `Alt+${idx + 1}` : undefined,
                        run: () => { window.location.href = item.url; }
                    });
                }
            });
            if (out.length) return out;
        }
        const amount = parseInt(localStorage.getItem("shortcutAmount")) || 0;
        for (let i = 0; i < amount; i++) {
            const name = localStorage.getItem(`shortcutName${i}`);
            const url = localStorage.getItem(`shortcutURL${i}`);
            if (name && url) out.push({
                group: "shortcuts", icon: ICONS.link, label: name,
                sub: url.replace(/^https?:\/\/(www\.)?/, ""),
                kbd: i < 9 ? `Alt+${i + 1}` : undefined,
                run: () => { window.location.href = url; }
            });
        }
        if (!out.length) {
            document.querySelectorAll(".shortcutsContainer .shortcuts a[href]").forEach((a, idx) => {
                const label = a.textContent.trim() || a.hostname;
                out.push({
                    group: "shortcuts", icon: ICONS.link, label, sub: a.hostname,
                    kbd: idx < 9 ? `Alt+${idx + 1}` : undefined,
                    run: () => { window.location.href = a.href; }
                });
            });
        }
        return out;
    }

    function noteAndTodoCommands() {
        const out = [];
        const ws = getNotesWorkspace();
        ws.notes.forEach(n => {
            if (n.title || n.content) {
                out.push({
                    group: "notes", icon: ICONS.notes,
                    label: n.title || t().untitledNote,
                    sub: (n.content || "").replace(/\s+/g, " ").slice(0, 48),
                    run: () => { ws.activeId = n.id; saveNotesWorkspace(ws); togglePanel("notes", true); }
                });
            }
        });
        const todos = store.get("todoList", {});
        Object.values(todos).forEach(td => {
            if (td?.title && td.status !== "completed") {
                out.push({
                    group: "todos", icon: ICONS.bolt,
                    label: td.title,
                    sub: lang() === "bn" ? "টু-ডু" : "To-Do",
                    run: () => clickIf("#todoListCont")
                });
            }
        });
        return out;
    }

    function score(text, q) {
        text = String(text || "").toLowerCase();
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
        const special = [];

        if (q) {
            // 1. Live Calculator
            const mathVal = evaluateMath(q);
            if (mathVal !== null) {
                const formatted = Number.isInteger(mathVal) ? mathVal.toLocaleString() : String(mathVal);
                special.push({
                    group: "instant", icon: ICONS.calc,
                    label: `= ${formatted}`, sub: s.calcResult, isHighlight: true,
                    run: () => { copyText(String(mathVal)); toast(`${s.copied}: ${formatted}`); }
                });
            }

            // 2. Live Hex Color Inspector + 1-click theme apply
            const col = parseHexColor(q);
            if (col) {
                special.push({
                    group: "instant", icon: ICONS.palette, swatch: col.hex,
                    label: `${col.hex} · ${col.rgb}`, sub: s.colorApply, isHighlight: true,
                    run: () => {
                        const picker = $("#colorPicker");
                        if (picker) {
                            picker.value = col.hex;
                            picker.dispatchEvent(new Event("input", { bubbles: true }));
                        }
                        toast(`${col.hex}`);
                    }
                });
            }

            // 3. Quick Bangs (!yt, !gh, !w, !gpt, !r, !g)
            const bangMatch = q.match(/^(!\w+)\s+(.+)$/i);
            if (bangMatch && BANGS[bangMatch[1].toLowerCase()]) {
                const b = BANGS[bangMatch[1].toLowerCase()];
                const query = bangMatch[2].trim();
                special.push({
                    group: "instant", icon: ICONS.search, isHighlight: true,
                    label: s.bangSearch(b.name, query), sub: bangMatch[1].toLowerCase(),
                    run: () => { window.location.href = b.url(query); }
                });
            }

            // 4. Inline Quick Actions: todo, focus, timer, note
            const todoM = q.match(/^todo\s+(.+)$/i);
            if (todoM) special.push({ group: "quick", icon: ICONS.bolt, label: s.quickTodo(todoM[1]), run: () => quickAddTodo(todoM[1]) });

            const focusM = q.match(/^focus\s+(.+)$/i);
            if (focusM) special.push({ group: "quick", icon: ICONS.bolt, label: s.quickFocus(focusM[1]), run: () => setTodayFocus(focusM[1]) });

            const timerM = q.match(/^timer\s+(\d+)$/i);
            if (timerM) {
                const mins = Math.min(180, Math.max(1, parseInt(timerM[1], 10)));
                special.push({ group: "quick", icon: ICONS.timer, label: s.quickTimer(mins), run: () => startQuickTimer(mins) });
            }

            const noteM = q.match(/^note\s+(.+)$/i);
            if (noteM) special.push({ group: "quick", icon: ICONS.notes, label: s.quickNote(noteM[1]), run: () => appendQuickNote(noteM[1]) });
        }

        let items = [...staticCommands(), ...shortcutCommands(), ...noteAndTodoCommands()]
            .map(i => ({ ...i, score: Math.max(score(i.label, ql), i.sub ? score(i.sub, ql) * 0.8 : 0) }))
            .filter(i => i.score > 0);
        if (q) items.sort((a, b) => b.score - a.score);
        items = [...special, ...items.slice(0, q ? 8 : 14)];

        if (q) {
            if (looksLikeUrl(q)) {
                const url = /^https?:\/\//i.test(q) ? q : `https://${q}`;
                items.unshift({ group: "search", icon: ICONS.link, label: s.openUrl(q), run: () => { window.location.href = url; } });
            }
            items.push({
                group: "search", icon: ICONS.search, label: s.searchFor(q),
                run: () => {
                    if (typeof performSearch === "function") performSearch(q);
                    else window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(q);
                }
            });
        }
        paletteItems = items;
        paletteIndex = Math.min(paletteIndex, Math.max(0, items.length - 1));

        const list = $("#shuruPaletteList");
        list.replaceChildren();
        let lastGroup = null;
        items.forEach((item, i) => {
            if (item.group !== lastGroup) {
                list.append(el("div", { class: "shuruPaletteGroup", role: "presentation", text: s.groups[item.group] || item.group }));
                lastGroup = item.group;
            }
            const iconNode = item.swatch
                ? el("span", { class: "shuruPaletteSwatch", style: `background:${item.swatch}` })
                : svgIcon(item.icon, 18);
            const row = el("div", {
                class: "shuruPaletteItem" + (item.isHighlight ? " highlight" : ""), role: "option", id: `shuruOpt${i}`,
                "aria-selected": String(i === paletteIndex),
                onmousemove: () => { if (paletteIndex !== i) { paletteIndex = i; highlightPalette(); } },
                onclick: () => runPalette(i)
            }, [
                iconNode,
                el("span", { class: "shuruPaletteLabel", text: item.label }),
                item.sub ? el("span", { class: "shuruPaletteSub", text: item.sub }) : null,
                item.kbd ? el("kbd", { class: "shuruKbd", text: item.kbd }) : null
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
    /* 10. Studio & Focus Hub: Hero Clock, Meta Pill & Hub Quick Cards     */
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

    function buildHubStrip() {
        const s = t();
        const ns = "http://www.w3.org/2000/svg";
        const miniRing = document.createElementNS(ns, "svg");
        miniRing.setAttribute("viewBox", "0 0 28 28");
        miniRing.setAttribute("class", "shuruHubRing");
        miniRing.innerHTML = `<circle class="shuruHubRingBg" cx="14" cy="14" r="10"/><circle class="shuruHubRingFg" cx="14" cy="14" r="10" stroke-dasharray="62.83" stroke-dashoffset="62.83"/>`;

        return el("div", { id: "shuruHubStrip", class: "shuruHubStrip", "aria-label": "Focus Hub" }, [
            el("button", { class: "shuruHubCard", id: "shuruHubTimer", type: "button", onclick: () => togglePanel("timer") }, [
                el("span", { class: "shuruHubIconWrap" }, svgIcon(ICONS.timer, 18)),
                el("div", { class: "shuruHubMeta" }, [
                    el("strong", { class: "shuruHubVal", text: "25:00" }),
                    el("span", { class: "shuruHubSub", text: s.hub.focusReady })
                ]),
                el("span", { class: "shuruHubProg", "aria-hidden": "true" }, el("i", { class: "shuruHubProgFill" }))
            ]),
            el("button", { class: "shuruHubCard", id: "shuruHubSound", type: "button", onclick: () => togglePanel("sound") }, [
                el("span", { class: "shuruHubIconWrap" }, [
                    svgIcon(ICONS.sound, 18),
                    el("span", { class: "shuruHubEq", "aria-hidden": "true" }, [el("i"), el("i"), el("i")])
                ]),
                el("div", { class: "shuruHubMeta" }, [
                    el("strong", { class: "shuruHubVal", text: s.hub.soundIdle }),
                    el("span", { class: "shuruHubSub", text: s.soundOff })
                ])
            ]),
            el("button", { class: "shuruHubCard", id: "shuruHubHabits", type: "button", onclick: () => togglePanel("habits") }, [
                el("span", { class: "shuruHubIconWrap" }, miniRing),
                el("div", { class: "shuruHubMeta" }, [
                    el("strong", { class: "shuruHubVal", text: "0/3" }),
                    el("span", { class: "shuruHubSub", text: s.hub.habitsLabel })
                ])
            ]),
            el("button", { class: "shuruHubCard", id: "shuruHubNotes", type: "button", onclick: () => togglePanel("notes") }, [
                el("span", { class: "shuruHubIconWrap" }, svgIcon(ICONS.notes, 18)),
                el("div", { class: "shuruHubMeta" }, [
                    el("strong", { class: "shuruHubVal", text: s.hub.notesLabel }),
                    el("span", { class: "shuruHubSub", text: "Markdown" })
                ])
            ])
        ]);
    }

    function renderHubStrip() {
        const strip = $("#shuruHubStrip");
        if (!strip) return;
        const s = t();

        const ts = timerState();
        const tCard = $("#shuruHubTimer", strip);
        if (tCard) {
            const left = remainingOf(ts);
            const total = ts.totalMs || modeLength(ts.mode);
            const pct = Math.max(0, Math.min(100, (1 - left / Math.max(1, total)) * 100));
            tCard.classList.toggle("active", ts.running);
            $(".shuruHubVal", tCard).textContent = fmt(left);
            $(".shuruHubSub", tCard).textContent = ts.running ? s.hub.focusRunning : s.hub.focusReady;
            const fill = $(".shuruHubProgFill", tCard);
            if (fill) fill.style.width = `${ts.running || pct > 0.5 ? pct : 0}%`;
        }

        const aSt = window.ShuruAudio?.getState();
        const sCard = $("#shuruHubSound", strip);
        if (sCard && aSt) {
            sCard.classList.toggle("active", aSt.playing);
            $(".shuruHubVal", sCard).textContent = aSt.playing ? s.hub.soundPlaying : s.hub.soundIdle;
            $(".shuruHubSub", sCard).textContent = aSt.playing ? `${num(Math.round(aSt.master * 100))}%` : s.soundOff;
        }

        const hData = getHabitsData();
        const doneSet = new Set(hData.doneByDate[todayKey()] || []);
        const doneCount = hData.items.filter(i => doneSet.has(i.id)).length;
        const hCard = $("#shuruHubHabits", strip);
        if (hCard) {
            const streak = computeStreak();
            const ratio = hData.items.length ? doneCount / hData.items.length : 0;
            $(".shuruHubVal", hCard).textContent = `${num(doneCount)}/${num(hData.items.length)}`;
            $(".shuruHubSub", hCard).textContent = streak > 0 ? `🔥 ${s.streak(streak)}` : s.hub.habitsLabel;
            const fg = $(".shuruHubRingFg", hCard);
            if (fg) fg.style.strokeDashoffset = String(62.83 * (1 - ratio));
        }

        const ws = getNotesWorkspace();
        const nCard = $("#shuruHubNotes", strip);
        if (nCard) {
            const active = getActiveNote(ws);
            const cnt = ws.notes.length;
            $(".shuruHubVal", nCard).textContent = active?.title || s.hub.notesLabel;
            $(".shuruHubSub", nCard).textContent = lang() === "bn"
                ? `${num(cnt)}টি নোট`
                : `${cnt} note${cnt === 1 ? "" : "s"}`;
        }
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
        if (!$("#shuruBreatheCue")) {
            leftDiv.append(el("div", { id: "shuruBreatheCue", class: "shuruBreatheCue", hidden: true }));
        }

        const date = $("#date"), bdate = $("#shuruBanglaDate");
        if (date && bdate && !$("#shuruMeta")) {
            const meta = el("div", { id: "shuruMeta", class: "shuruMeta" });
            date.before(meta);
            const prayerChip = el("button", {
                id: "shuruPrayerChip", class: "shuruPrayerChip", type: "button", hidden: true,
                onclick: () => togglePanel("prayer")
            }, [svgIcon(ICONS.prayer, 15), el("span", { class: "shuruPrayerChipText" })]);
            meta.append(date, bdate, buildWeatherChip(), prayerChip);
        }

        const focusBox = $("#shuruFocus");
        if (focusBox && !$("#shuruHubStrip")) {
            focusBox.after(buildHubStrip());
        }

        renderHero();
        renderHubStrip();
        document.getElementById("hideClock")?.addEventListener("change", () => setTimeout(renderHero, 0));
        document.getElementById("12hourcheckbox")?.addEventListener("change", () => setTimeout(() => { renderHero(); renderPrayerChipAndPanel(); }, 0));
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
    /* 11. Subtle Cursor Spotlight Effect                                  */
    /* ------------------------------------------------------------------ */
    function initSpotlight() {
        const apply = () => {
            const on = store.flag("shuruSpotlightOn", true);
            document.documentElement.classList.toggle("shuru-spotlight", on);
        };
        apply();
        initSpotlight.apply = apply;

        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let raf = 0;
        document.addEventListener("pointermove", e => {
            if (!document.documentElement.classList.contains("shuru-spotlight") || raf) return;
            raf = requestAnimationFrame(() => {
                document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
                document.documentElement.style.setProperty("--my", `${e.clientY}px`);
                raf = 0;
            });
        }, { passive: true });
    }

    /* ------------------------------------------------------------------ */
    /* Settings Panel Chrome + Shuru Pro Settings                          */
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
            const version = globalThis.chrome?.runtime?.getManifest?.().version || "3.0.0";
            h1.append(el("span", { class: "shuruMenuSub", text: `${s.menuSub} · v${num(version)}` }));
        }
        top.prepend(el("img", { class: "shuruMenuLogo", src: "favicon/icon128.png", alt: "", "aria-hidden": "true" }));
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

        const chips = [...nav.children];
        const titled = sections.filter(sec => sec.querySelector(".sectionTitle")?.textContent.trim());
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

    function syncSettings() {
        const map = {
            shuruBanglaDateCheckbox: store.flag("shuruBanglaDate", true),
            shuruHijriDateCheckbox: store.flag("shuruHijriDate", false),
            shuruPrayerCheckbox: store.flag("shuruPrayerOn", false),
            shuruDailyFocusCheckbox: store.flag("shuruDailyFocusOn", true),
            shuruDockCheckbox: store.flag("shuruDockOn", true),
            shuruGoogleBarCheckbox: store.flag("shuruGoogleBarOn", true),
            shuruAskBarCheckbox: store.flag("shuruAskBarOn", true),
            shuruQuickGridCheckbox: store.flag("shuruQuickGridOn", true),
            shuruSpotlightCheckbox: store.flag("shuruSpotlightOn", true)
        };
        Object.entries(map).forEach(([id, v]) => { const c = document.getElementById(id); if (c) c.checked = v; });
        const cfg = timerCfg();
        const f = $("#shuruFocusMin"), b = $("#shuruBreakMin"), lb = $("#shuruLongBreakMin");
        if (f) f.value = cfg.focus;
        if (b) b.value = cfg.brk;
        if (lb) lb.value = cfg.longBrk;
        const pCity = $("#shuruPrayerCitySelect");
        if (pCity && window.ShuruPrayer) pCity.value = window.ShuruPrayer.getConfig().city;
        applyLook(document.documentElement.dataset.look);
        applyLayout(document.documentElement.dataset.layout);
    }

    function buildSettings() {
        const host = $("#shuruProSettings");
        if (!host) return;
        const s = t();
        const isBn = lang() === "bn";

        const title = $("#shuruProSectionTitle");
        if (title) title.textContent = s.section;

        const lookGrid = el("div", { class: "shuruLookGrid", role: "radiogroup", "aria-label": s.look },
            LOOKS.map(look => el("button", {
                class: "shuruLookCard", type: "button", role: "radio", "data-look": look, "aria-checked": "false",
                onclick: () => applyLook(look)
            }, [el("span", { class: `shuruLookSwatch sw-${look}`, "aria-hidden": "true" }), el("span", { text: s.looks[look] })]))
        );

        const layoutGrid = el("div", { class: "shuruLayoutGrid", role: "radiogroup", "aria-label": s.layout },
            LAYOUTS.map(layout => el("button", {
                class: "shuruLayoutCard", type: "button", role: "radio", "data-layout": layout, "aria-checked": "false",
                onclick: () => applyLayout(layout)
            }, [el("span", { class: `shuruLayoutThumb lt-${layout}`, "aria-hidden": "true" }, [el("i"), el("i"), el("i"), el("i")]), el("span", { text: s.layouts[layout] })]))
        );

        const toggleRow = (id, key, label, info, after) => {
            const input = el("input", { id, type: "checkbox" });
            input.addEventListener("change", () => { store.setFlag(key, input.checked); after(); });
            return el("div", { class: "ttcont" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: label }), el("div", { class: "infoText", text: info })]),
                el("label", { class: "switch" }, [input, el("span", { class: "toggle" })])
            ]);
        };

        const minInput = (id, max, key, fallback) => {
            const input = el("input", { id, type: "number", min: "1", max: String(max), class: "shuruMinInput", inputmode: "numeric" });
            input.addEventListener("change", () => {
                const cfg = store.get(TIMER_CFG_KEY, {});
                cfg[key] = Math.min(max, Math.max(1, parseInt(input.value) || fallback));
                store.set(TIMER_CFG_KEY, cfg);
                input.value = cfg[key];
                const st = timerState();
                if (!st.running) timerReset(st.mode);
            });
            input.addEventListener("keydown", e => e.stopPropagation());
            return input;
        };

        const citySel = el("select", { id: "shuruPrayerCitySelect", class: "shuruMiniSelect" });
        if (window.ShuruPrayer) {
            Object.entries(window.ShuruPrayer.CITIES).forEach(([k, v]) => {
                citySel.append(el("option", { value: k, text: v[isBn ? "bn" : "en"] }));
            });
            citySel.addEventListener("change", () => {
                window.ShuruPrayer.setConfig({ city: citySel.value });
                renderPrayerChipAndPanel();
            });
        }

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
            toggleRow("shuruHijriDateCheckbox", "shuruHijriDate", s.hijriDate, s.hijriDateInfo, renderBanglaDate),
            toggleRow("shuruPrayerCheckbox", "shuruPrayerOn", s.prayerPill, s.prayerPillInfo, renderPrayerChipAndPanel),
            el("div", { class: "ttcont" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: s.prayerCity }), el("div", { class: "infoText", text: s.prayerCityInfo })]),
                citySel
            ]),
            toggleRow("shuruDailyFocusCheckbox", "shuruDailyFocusOn", s.dailyFocus, s.dailyFocusInfo, () => renderFocus()),
            toggleRow("shuruDockCheckbox", "shuruDockOn", s.dock, s.dockInfo, applyDockVisibility),
            toggleRow("shuruGoogleBarCheckbox", "shuruGoogleBarOn", s.googleBar, s.googleBarInfo, () => window.ShuruGoogleBar?.setEnabled(store.flag("shuruGoogleBarOn", true))),
            toggleRow("shuruAskBarCheckbox", "shuruAskBarOn", s.askBar, s.askBarInfo, () => window.ShuruHome?.applyAskBarVisibility?.()),
            toggleRow("shuruQuickGridCheckbox", "shuruQuickGridOn", s.quickGrid, s.quickGridInfo, () => window.ShuruHome?.applyQuickGridVisibility?.()),
            toggleRow("shuruSpotlightCheckbox", "shuruSpotlightOn", s.spotlight, s.spotlightInfo, () => initSpotlight.apply?.()),
            el("div", { class: "ttcont" }, [
                el("div", { class: "texts" }, [el("div", { class: "bigText", text: s.timerLen }), el("div", { class: "infoText", text: s.timerLenInfo })]),
                el("div", { class: "shuruMinPair" }, [
                    el("label", {}, [minInput("shuruFocusMin", 180, "focus", 25), el("span", { text: s.focus })]),
                    el("label", {}, [minInput("shuruBreakMin", 60, "brk", 5), el("span", { text: s.brk })]),
                    el("label", {}, [minInput("shuruLongBreakMin", 90, "longBrk", 15), el("span", { text: s.longBrk })])
                ])
            ])
        );
        syncSettings();
    }

    /* ------------------------------------------------------------------ */
    /* Keyboard, Alt+1..9 Shortcut Launcher & Extension Commands           */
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
        if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === "KeyZ" && !isTyping(e.target)) {
            e.preventDefault();
            setZen(!document.documentElement.classList.contains("shuru-zen"));
            return;
        }
        // Alt + 1..9 quick shortcut launch
        if (e.altKey && !e.ctrlKey && !e.metaKey && /^Digit[1-9]$/.test(e.code) && !isTyping(e.target)) {
            const idx = parseInt(e.code.slice(5), 10) - 1;
            const list = shortcutCommands();
            if (list[idx]) {
                e.preventDefault();
                list[idx].run();
            }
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
        if (!["shuru-zen", "shuru-palette", "shuru-soundscape", "shuru-habits"].includes(message?.action)) return;
        chrome.tabs?.getCurrent?.(tab => {
            if (tab?.id !== message.tabId) return;
            if (message.action === "shuru-zen") setZen(!document.documentElement.classList.contains("shuru-zen"));
            else if (message.action === "shuru-palette") openPalette();
            else if (message.action === "shuru-soundscape") togglePanel("sound");
            else if (message.action === "shuru-habits") togglePanel("habits");
        });
    });

    // Single unified cross-tab storage sync listener (never duplicated on language switch)
    window.addEventListener("storage", e => {
        if (e.key === NOTES_V3_KEY || e.key === NOTES_KEY) syncNotesUI();
        if (e.key === TIMER_KEY || e.key === TIMER_STATS_KEY) { renderTimer(); renderHubStrip(); }
        if (e.key === HABITS_KEY || e.key === ACTIVITY_KEY) { renderHabitsPanel(); renderHubStrip(); }
        if (e.key === FOCUS_KEY) { renderFocus(); renderTimer(); }
    });

    /* ------------------------------------------------------------------ */
    /* Boot                                                               */
    /* ------------------------------------------------------------------ */
    function mountPanels() {
        ["#shuruDock", "#shuruTimerPanel", "#shuruSoundPanel", "#shuruHabitsPanel", "#shuruNotesPanel", "#shuruPrayerPanel", "#shuruPalette", "#shuruZenBar"]
            .forEach(sel => $(sel)?.remove());
        document.body.append(
            buildDock(),
            buildTimerPanel(),
            buildSoundPanel(),
            buildHabitsPanel(),
            buildNotesPanel(),
            buildPrayerPanel(),
            buildPalette(),
            buildZenBar()
        );
    }

    function boot() {
        const dateEl = $("#date");
        if (dateEl && !$("#shuruBanglaDate")) {
            dateEl.after(
                el("div", { id: "shuruBanglaDate", lang: "bn" }),
                el("div", { id: "shuruFocus" })
            );
        }

        mountPanels();
        buildHero();
        buildSettings();
        buildMenuChrome();
        applyDockVisibility();
        initSpotlight();

        renderBanglaDate();
        renderPrayerChipAndPanel();
        renderFocus();
        renderTimer();
        renderSoundPanel();
        renderHabitsPanel();
        renderHubStrip();

        window.ShuruAudio?.onChange(renderSoundPanel);

        setZen(store.flag("shuruZen", false));
        const lastPanel = localStorage.getItem("shuruOpenPanel");
        if (lastPanel && PANELS[lastPanel] && !document.documentElement.classList.contains("shuru-zen")) {
            togglePanel(lastPanel, true);
        }

        setInterval(() => { renderTimer(); renderHubStrip(); }, 500);
        setInterval(renderHero, 1000);
        setInterval(renderPrayerChipAndPanel, 30000);

        let day = todayKey();
        setInterval(() => {
            if (todayKey() !== day) {
                day = todayKey();
                renderBanglaDate();
                renderPrayerChipAndPanel();
                renderFocus();
                renderHabitsPanel();
            }
        }, 30000);

        $("#languageSelector")?.addEventListener("change", () => setTimeout(() => {
            buildSettings();
            buildMenuChrome();
            mountPanels();
            $("#shuruHubStrip")?.replaceWith(buildHubStrip());
            renderBanglaDate();
            renderPrayerChipAndPanel();
            renderFocus();
            renderTimer();
            renderSoundPanel();
            renderHabitsPanel();
            renderHero();
            renderHubStrip();
            setZen(document.documentElement.classList.contains("shuru-zen"));
        }, 50));

        if (!localStorage.getItem("shuruWelcomedV3")) {
            localStorage.setItem("shuruWelcomedV3", "1");
            setTimeout(() => toast(t().welcome), 1200);
        }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();
