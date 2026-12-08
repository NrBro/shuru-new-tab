/*
 * Shuru New Tab 3.0 - Modern Google Bar (Gmail, Images, 9-Dot Launcher, Account Avatar)
 * Features full-color vector icons, "Your favorites" card, customizable pins & avatar,
 * bilingual English/Bangla support, and Zen Mode / Dark Mode integration.
 * Licensed under GNU General Public License v3.0 (GPL-3.0)
 */

(() => {
    "use strict";

    const FAV_KEY = "shuruGoogleFavs";
    const AVATAR_KEY = "shuruGoogleAvatar";
    const ENABLED_KEY = "shuruGoogleBarOn";

    const DEFAULT_FAVS = ["account", "drive", "gmail", "youtube", "gemini", "maps", "search", "calendar", "news"];
    const AVATAR_COLORS = ["#8e24aa", "#1a73e8", "#0f7a63", "#e53935", "#f57c00", "#00897b", "#d81b60", "#3949ab"];

    const STR = {
        en: {
            gmail: "Gmail", images: "Images", apps: "Google apps", account: "Google Account",
            favorites: "Your favorites", edit: "Edit favorites", done: "Done", reset: "Reset",
            avatarLabel: "Profile badge", initialPh: "B",
            hintEdit: "Click any app to pin or unpin from favorites"
        },
        bn: {
            gmail: "জিমেইল", images: "ছবি", apps: "গুগল অ্যাপস", account: "গুগল অ্যাকাউন্ট",
            favorites: "আপনার পছন্দের অ্যাপ", edit: "এডিট", done: "সম্পন্ন", reset: "রিসেট",
            avatarLabel: "প্রোফাইল ব্যাজ", initialPh: "B",
            hintEdit: "পছন্দের তালিকায় যোগ বা বাদ দিতে যেকোনো অ্যাপে ক্লিক করুন"
        }
    };

    const lang = () => (typeof currentLanguage !== "undefined" && currentLanguage === "bn") ? "bn" : "en";
    const t = () => STR[lang()];

    const $ = (sel, root = document) => root.querySelector(sel);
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

    function getAvatar() {
        try {
            const raw = localStorage.getItem(AVATAR_KEY);
            if (raw) {
                const a = JSON.parse(raw);
                if (a && a.letter) return { letter: String(a.letter).slice(0, 2).toUpperCase(), color: a.color || AVATAR_COLORS[0] };
            }
        } catch { /* ignore */ }
        // Derive default initial from saved userText if personalized, else "S"
        const savedName = (localStorage.getItem("userText") || "").trim();
        const isDefaultPrompt = !savedName || /click here|এডিট করতে/i.test(savedName);
        const letter = isDefaultPrompt ? "S" : savedName[0].toUpperCase();
        return { letter, color: AVATAR_COLORS[0] };
    }

    function setAvatar(patch, skipEditRebuild = false) {
        const next = { ...getAvatar(), ...patch };
        try { localStorage.setItem(AVATAR_KEY, JSON.stringify(next)); } catch { /* ignore */ }
        syncBar();
        if (skipEditRebuild) {
            document.querySelectorAll(".shuruGAvatarTile").forEach(tile => {
                tile.textContent = next.letter;
                tile.style.background = next.color;
            });
            document.querySelectorAll(".shuruGColorDot").forEach(dot => {
                dot.classList.toggle("active", dot.getAttribute("aria-label") === next.color);
            });
        } else {
            renderLauncher();
        }
    }

    function getFavs() {
        try {
            const raw = localStorage.getItem(FAV_KEY);
            if (raw) {
                const arr = JSON.parse(raw);
                if (Array.isArray(arr) && arr.length) return arr;
            }
        } catch { /* ignore */ }
        return [...DEFAULT_FAVS];
    }

    function setFavs(arr) {
        try { localStorage.setItem(FAV_KEY, JSON.stringify(arr)); } catch { /* ignore */ }
        renderLauncher();
    }

    function isEnabled() {
        const raw = localStorage.getItem(ENABLED_KEY);
        return raw === null ? true : raw === "on";
    }

    function setEnabled(on) {
        try { localStorage.setItem(ENABLED_KEY, on ? "on" : "off"); } catch { /* ignore */ }
        applyVisibility();
    }

    const todayDay = () => String(new Date().getDate());

    /* ------------------------------------------------------------------ */
    /* Crisp Full-Color Google Brand SVGs (100% offline, zero external img)*/
    /* ------------------------------------------------------------------ */
    function iconMarkup(id) {
        switch (id) {
            case "drive":
                return `<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M17 6h14l14 24H31z"/><path fill="#1976D2" d="M10 42l7-12h28l-7 12z"/><path fill="#4CAF50" d="M3 30L17 6l7 12-14 24z"/></svg>`;
            case "gmail":
                return `<svg viewBox="0 0 48 48"><path fill="#4285F4" d="M6 14v24a3 3 0 0 0 3 3h5V23.5L6 17.5z"/><path fill="#34A853" d="M42 14v24a3 3 0 0 1-3 3h-5V23.5l8-6z"/><path fill="#FBBC04" d="M34 11.5v12l8-6v-4a4.5 4.5 0 0 0-7.2-3.6z"/><path fill="#EA4335" d="M14 23.5v-12l10 7.5 10-7.5v12L24 31z"/><path fill="#C5221F" d="M6 13.5v4l8 6v-12l-.8-.6A4.5 4.5 0 0 0 6 13.5z"/></svg>`;
            case "youtube":
                return `<svg viewBox="0 0 48 48"><path fill="#FF0000" d="M43.2 14.5a5 5 0 0 0-3.5-3.5C36.6 10.2 24 10.2 24 10.2s-12.6 0-15.7.8a5 5 0 0 0-3.5 3.5C4 17.6 4 24 4 24s0 6.4.8 9.5a5 5 0 0 0 3.5 3.5c3.1.8 15.7.8 15.7.8s12.6 0 15.7-.8a5 5 0 0 0 3.5-3.5C44 30.4 44 24 44 24s0-6.4-.8-9.5z"/><path fill="#FFF" d="M20 30V18l10.5 6z"/></svg>`;
            case "gemini":
                return `<svg viewBox="0 0 48 48"><defs><linearGradient id="sg-gem" x1="10%" y1="10%" x2="90%" y2="90%"><stop offset="0%" stop-color="#FBBC04"/><stop offset="35%" stop-color="#EA4335"/><stop offset="68%" stop-color="#4285F4"/><stop offset="100%" stop-color="#34A853"/></linearGradient></defs><path fill="url(#sg-gem)" d="M24 4c1.8 10.2 9.8 18.2 20 20-10.2 1.8-18.2 9.8-20 20-1.8-10.2-9.8-18.2-20-20 10.2-1.8 18.2-9.8 20-20z"/></svg>`;
            case "maps":
                return `<svg viewBox="0 0 48 48"><path fill="#1A73E8" d="M24 4c-7.7 0-14 6.2-14 14 0 3.2 1.1 6.2 3 8.6l11-12.2 7.8-7.8A13.9 13.9 0 0 0 24 4z"/><path fill="#EA4335" d="M24 4a14 14 0 0 0-11 5.4l7.8 6.5 8-9.6A13.9 13.9 0 0 0 24 4z"/><path fill="#FBBC04" d="M13 26.6c2.6 3.5 6.8 8.3 9.2 13.8l11.5-13.7-12.7-10.6z"/><path fill="#34A853" d="M35 26.6A13.9 13.9 0 0 0 38 18c0-4.3-2-8.2-5-10.7L22.2 20.1l-.4 20.3c.6 1.5 1.4 3.6 2.2 3.6.9 0 1.6-2 2.2-3.5 2.4-5.5 6.2-10.4 8.8-13.9z"/><circle cx="24" cy="18" r="5.5" fill="#FFF"/></svg>`;
            case "search":
                return `<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.7 1.2 9.2 3.6l6.8-6.8C35.9 2.5 30.5 0 24 0 14.6 0 6.5 5.4 2.6 13.2l8 6.2C12.5 13.7 17.8 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.2-.4-4.7H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.4 5.7c4.3-4 7.2-9.9 7.2-17.2z"/><path fill="#FBBC05" d="M10.6 28.6A14.5 14.5 0 0 1 9.8 24c0-1.6.3-3.1.8-4.6l-8-6.2A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l8-6.2z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.9 2.3-8.5 2.3-6.2 0-11.5-4.2-13.4-9.8l-8 6.2C6.5 42.6 14.6 48 24 48z"/></svg>`;
            case "calendar":
                return `<svg viewBox="0 0 48 48"><rect x="6" y="7" width="36" height="35" rx="8" fill="#4285F4"/><rect x="11" y="13" width="26" height="24" rx="4" fill="#FFF"/><path fill="#1967D2" d="M6 14a7 7 0 0 1 7-7h22a7 7 0 0 1 7 7v2H6z"/><text x="24" y="31" text-anchor="middle" font-size="16" font-weight="800" fill="#1967D2" font-family="Plus Jakarta Sans, Arial, sans-serif">${todayDay()}</text></svg>`;
            case "news":
                return `<svg viewBox="0 0 48 48"><rect x="7" y="8" width="34" height="26" rx="4" fill="#34A853"/><rect x="4" y="14" width="40" height="26" rx="4" fill="#4285F4"/><rect x="10" y="18" width="28" height="18" rx="2" fill="#FFF"/><path fill="#EA4335" d="M14 22h8v8h-8z"/><path fill="#FBBC04" d="M25 22h9v3h-9z"/><path fill="#4285F4" d="M25 27h9v3h-9z"/></svg>`;
            case "photos":
                return `<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 24V6a9 9 0 0 0-9 9v9z"/><path fill="#FBBC04" d="M24 24H6a9 9 0 0 0 9 9h9z"/><path fill="#34A853" d="M24 24v18a9 9 0 0 0 9-9v-9z"/><path fill="#4285F4" d="M24 24h18a9 9 0 0 0-9-9h-9z"/></svg>`;
            case "meet":
                return `<svg viewBox="0 0 48 48"><rect x="6" y="12" width="26" height="24" rx="5" fill="#FBBC04"/><path fill="#34A853" d="M32 20l10-7v22l-10-7z"/><path fill="#EA4335" d="M6 17a5 5 0 0 1 5-5h6v9H6z"/><path fill="#4285F4" d="M6 31a5 5 0 0 0 5 5h6v-9H6z"/></svg>`;
            case "translate":
                return `<svg viewBox="0 0 48 48"><rect x="18" y="14" width="24" height="28" rx="4" fill="#E0E0E0"/><rect x="6" y="6" width="24" height="28" rx="4" fill="#4285F4"/><text x="18" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#FFF" font-family="Arial, sans-serif">G</text><text x="31" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#5F6368" font-family="Arial, sans-serif">文</text></svg>`;
            case "ytmusic":
                return `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#FF0000"/><circle cx="24" cy="24" r="12" fill="none" stroke="#FFF" stroke-width="2.2"/><path fill="#FFF" d="M21 18.5L30.5 24 21 29.5z"/></svg>`;
            case "sheets":
                return `<svg viewBox="0 0 48 48"><path fill="#0F9D58" d="M10 6h18l10 10v26a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z"/><path fill="#87CEAC" d="M28 6l10 10H28z"/><path fill="#FFF" d="M14 23h20v14H14zm3 3v3h5v-3zm8 0v3h6v-3zm-8 5v3h5v-3zm8 0v3h6v-3z"/></svg>`;
            case "docs":
                return `<svg viewBox="0 0 48 48"><path fill="#4285F4" d="M10 6h18l10 10v26a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z"/><path fill="#A1C2FA" d="M28 6l10 10H28z"/><path fill="#FFF" d="M14 24h20v2.5H14zm0 5h20v2.5H14zm0 5h13v2.5H14z"/></svg>`;
            case "slides":
                return `<svg viewBox="0 0 48 48"><path fill="#F4B400" d="M10 6h18l10 10v26a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z"/><path fill="#FDE293" d="M28 6l10 10H28z"/><rect x="14" y="23" width="20" height="12" rx="1.5" fill="#FFF"/></svg>`;
            case "forms":
                return `<svg viewBox="0 0 48 48"><path fill="#7248B9" d="M10 6h18l10 10v26a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3z"/><path fill="#C5A9F0" d="M28 6l10 10H28z"/><circle cx="16" cy="25" r="1.8" fill="#FFF"/><rect x="20" y="23.8" width="14" height="2.4" rx="1" fill="#FFF"/><circle cx="16" cy="31" r="1.8" fill="#FFF"/><rect x="20" y="29.8" width="14" height="2.4" rx="1" fill="#FFF"/><circle cx="16" cy="37" r="1.8" fill="#FFF"/><rect x="20" y="35.8" width="10" height="2.4" rx="1" fill="#FFF"/></svg>`;
            case "keep":
                return `<svg viewBox="0 0 48 48"><rect x="7" y="6" width="34" height="36" rx="6" fill="#FBBC04"/><path fill="#FFF" d="M24 14a8 8 0 0 0-4.5 14.6V32h9v-3.4A8 8 0 0 0 24 14zm-3.5 20h7v2.5h-7z"/></svg>`;
            case "play":
                return `<svg viewBox="0 0 48 48"><path fill="#00C853" d="M9 7l21 17L9 41z"/><path fill="#2979FF" d="M9 7c-.6.6-1 1.5-1 2.6v28.8c0 1.1.4 2 1 2.6l16.5-17z"/><path fill="#FFD600" d="M30 24l9.5-5.5c1.8 1 1.8 10 0 11L30 24z"/><path fill="#FF3D00" d="M9 41l21-17 6 5.5L12.2 42c-1.3.7-2.5.3-3.2-1z"/></svg>`;
            case "classroom":
                return `<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="5" fill="#FBBC04"/><rect x="9" y="13" width="30" height="22" rx="2" fill="#0F9D58"/><circle cx="24" cy="21" r="3.5" fill="#FFF"/><path fill="#FFF" d="M18 30c0-3 2.7-4.5 6-4.5s6 1.5 6 4.5z"/></svg>`;
            case "chat":
                return `<svg viewBox="0 0 48 48"><rect x="6" y="8" width="36" height="26" rx="6" fill="#00AC47"/><path fill="#00832D" d="M14 34v8l9-8z"/><path fill="#FFF" d="M15 19h18v3H15zm0 6h12v3H15z"/></svg>`;
            case "contacts":
                return `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#1A73E8"/><circle cx="24" cy="18" r="6" fill="#FFF"/><path fill="#FFF" d="M13 35c1.5-5.5 5.8-8 11-8s9.5 2.5 11 8a17 17 0 0 1-22 0z"/></svg>`;
            case "finance":
                return `<svg viewBox="0 0 48 48"><rect x="6" y="6" width="36" height="36" rx="8" fill="#137333"/><path fill="none" stroke="#81C995" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" d="M13 31l7-8 6 5 9-11"/><path fill="#FFF" d="M31 15h6v6h-2.5v-3.5H31z"/></svg>`;
            case "books":
                return `<svg viewBox="0 0 48 48"><rect x="9" y="6" width="30" height="36" rx="4" fill="#1A73E8"/><path fill="#8AB4F8" d="M14 6h5v36h-5z"/><path fill="#FFF" d="M27 6h7v14l-3.5-2.8L27 20z"/></svg>`;
            case "earth":
                return `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#1A73E8"/><path fill="#8AB4F8" d="M10 14c7-3 18-1 26 6-5 3-13 2-20-1s-7-3-6-5zm-2 11c9 1 20 5 29 10-7 5-19 5-27-2-2-3-3-5-2-8z"/></svg>`;
            case "passwords":
                return `<svg viewBox="0 0 48 48"><circle cx="17" cy="24" r="9" fill="none" stroke="#4285F4" stroke-width="5"/><path fill="#34A853" d="M25 21.5h17v5H25z"/><path fill="#FBBC04" d="M33 26.5h4v6h-4z"/><path fill="#EA4335" d="M38.5 26.5h3.5v4.5h-3.5z"/></svg>`;
            case "webstore":
                return `<svg viewBox="0 0 48 48"><rect x="6" y="10" width="36" height="32" rx="6" fill="#E8F0FE"/><path fill="#EA4335" d="M16 10h16v4H16z"/><circle cx="24" cy="27" r="9" fill="#4285F4"/><circle cx="24" cy="27" r="4.5" fill="#FFF"/></svg>`;
            default:
                return `<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="18" fill="#4285F4"/></svg>`;
        }
    }

    const APPS = [
        { id: "account", en: "Account", bn: "অ্যাকাউন্ট", url: "https://myaccount.google.com/" },
        { id: "drive", en: "Drive", bn: "ড্রাইভ", url: "https://drive.google.com/" },
        { id: "gmail", en: "Gmail", bn: "জিমেইল", url: "https://mail.google.com/" },
        { id: "youtube", en: "YouTube", bn: "ইউটিউব", url: "https://www.youtube.com/" },
        { id: "gemini", en: "Gemini", bn: "জেমিনি", url: "https://gemini.google.com/app" },
        { id: "maps", en: "Maps", bn: "ম্যাপস", url: "https://maps.google.com/" },
        { id: "search", en: "Search", bn: "সার্চ", url: "https://www.google.com/" },
        { id: "calendar", en: "Calendar", bn: "ক্যালেন্ডার", url: "https://calendar.google.com/" },
        { id: "news", en: "News", bn: "নিউজ", url: "https://news.google.com/" },
        { id: "photos", en: "Photos", bn: "ফটোজ", url: "https://photos.google.com/" },
        { id: "meet", en: "Meet", bn: "মিট", url: "https://meet.google.com/" },
        { id: "translate", en: "Translate", bn: "ট্রান্সলেট", url: "https://translate.google.com/" },
        { id: "ytmusic", en: "YT Music", bn: "ওয়াইটি মিউজিক", url: "https://music.youtube.com/" },
        { id: "sheets", en: "Sheets", bn: "শিটস", url: "https://docs.google.com/spreadsheets/" },
        { id: "docs", en: "Docs", bn: "ডকস", url: "https://docs.google.com/document/" },
        { id: "slides", en: "Slides", bn: "স্লাইডস", url: "https://docs.google.com/presentation/" },
        { id: "forms", en: "Forms", bn: "ফর্মস", url: "https://docs.google.com/forms/" },
        { id: "keep", en: "Keep", bn: "কিপ", url: "https://keep.google.com/" },
        { id: "play", en: "Play", bn: "প্লে", url: "https://play.google.com/" },
        { id: "classroom", en: "Classroom", bn: "ক্লাসরুম", url: "https://classroom.google.com/" },
        { id: "chat", en: "Chat", bn: "চ্যাট", url: "https://chat.google.com/" },
        { id: "contacts", en: "Contacts", bn: "কন্টাক্টস", url: "https://contacts.google.com/" },
        { id: "finance", en: "Finance", bn: "ফিন্যান্স", url: "https://www.google.com/finance/" },
        { id: "books", en: "Books", bn: "বুকস", url: "https://books.google.com/" },
        { id: "earth", en: "Earth", bn: "আর্থ", url: "https://earth.google.com/" },
        { id: "passwords", en: "Passwords", bn: "পাসওয়ার্ড", url: "https://passwords.google.com/" },
        { id: "webstore", en: "Web Store", bn: "ওয়েব স্টোর", url: "https://chromewebstore.google.com/" }
    ];

    let editMode = false;

    function buildAppTile(app, isFav) {
        const av = getAvatar();
        const label = app[lang()] || app.en;

        const iconWrap = el("span", { class: "shuruGIcon" });
        if (app.id === "account") {
            iconWrap.append(el("span", {
                class: "shuruGAvatar shuruGAvatarTile",
                style: `background:${av.color}`,
                text: av.letter
            }));
        } else {
            iconWrap.innerHTML = iconMarkup(app.id);
        }

        if (editMode) {
            return el("button", {
                class: "shuruGItem editing" + (isFav ? " is-fav" : ""),
                type: "button",
                title: label,
                onclick: () => {
                    const favs = getFavs();
                    if (isFav) {
                        if (favs.length <= 1) return;
                        setFavs(favs.filter(x => x !== app.id));
                    } else {
                        setFavs([...favs, app.id]);
                    }
                }
            }, [
                el("span", { class: "shuruGPinBadge", text: isFav ? "−" : "+" }),
                iconWrap,
                el("span", { class: "shuruGLabel", text: label })
            ]);
        }

        return el("a", {
            class: "shuruGItem",
            href: app.url,
            title: label
        }, [
            iconWrap,
            el("span", { class: "shuruGLabel", text: label })
        ]);
    }

    function renderLauncher() {
        const panel = $("#shuruGAppsPanel");
        if (!panel) return;
        const s = t();
        const favIds = getFavs();
        const favApps = favIds.map(id => APPS.find(a => a.id === id)).filter(Boolean);
        const moreApps = APPS.filter(a => !favIds.includes(a.id));

        const favHead = $(".shuruGFavTitle", panel);
        if (favHead) favHead.textContent = s.favorites;

        const editBtn = $(".shuruGEditBtn", panel);
        if (editBtn) {
            editBtn.classList.toggle("active", editMode);
            editBtn.title = editMode ? s.done : s.edit;
            editBtn.setAttribute("aria-label", editMode ? s.done : s.edit);
            editBtn.innerHTML = editMode
                ? `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M9 16.2L4.8 12l-1.4 1.4L9 19L21 7l-1.4-1.4z"/></svg>`
                : `<svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83l3.75 3.75z"/></svg>`;
        }

        const editBar = $(".shuruGEditBar", panel);
        if (editBar) {
            editBar.hidden = !editMode;
            if (editMode) {
                const av = getAvatar();
                editBar.replaceChildren();
                const letterInp = el("input", {
                    class: "shuruGAvatarInput", type: "text", maxlength: "2",
                    value: av.letter, placeholder: s.initialPh, "aria-label": s.avatarLabel
                });
                letterInp.addEventListener("keydown", e => e.stopPropagation());
                letterInp.addEventListener("input", () => {
                    const v = letterInp.value.trim();
                    if (v) setAvatar({ letter: v.slice(0, 2).toUpperCase() }, true);
                });
                const swatches = el("div", { class: "shuruGColorRow" },
                    AVATAR_COLORS.map(c => el("button", {
                        class: "shuruGColorDot" + (av.color === c ? " active" : ""),
                        type: "button",
                        style: `background:${c}`,
                        "aria-label": c,
                        onclick: () => setAvatar({ color: c }, true)
                    }))
                );
                const resetBtn = el("button", {
                    class: "shuruGResetBtn", type: "button",
                    onclick: () => setFavs([...DEFAULT_FAVS])
                }, s.reset);
                editBar.append(
                    el("div", { class: "shuruGEditRow" }, [
                        el("span", { class: "shuruGEditLbl", text: s.avatarLabel }),
                        letterInp,
                        resetBtn
                    ]),
                    swatches,
                    el("div", { class: "shuruGEditHint", text: s.hintEdit })
                );
            }
        }

        const favGrid = $(".shuruGFavGrid", panel);
        favGrid.replaceChildren(...favApps.map(a => buildAppTile(a, true)));

        const moreGrid = $(".shuruGMoreGrid", panel);
        moreGrid.replaceChildren(...moreApps.map(a => buildAppTile(a, false)));
    }

    function toggleLauncher(force) {
        const panel = $("#shuruGAppsPanel");
        const btn = $("#shuruGAppsBtn");
        if (!panel || !btn) return;
        const open = force === undefined ? panel.hidden : force;
        panel.hidden = !open;
        btn.setAttribute("aria-expanded", String(open));
        btn.classList.toggle("active", open);
        if (open) renderLauncher();
        else editMode = false;
    }

    function syncBar() {
        const bar = $("#shuruGoogleBar");
        if (!bar) return;
        const s = t();
        const av = getAvatar();
        $("#shuruLinkGmail", bar).textContent = s.gmail;
        $("#shuruLinkImages", bar).textContent = s.images;
        const appsBtn = $("#shuruGAppsBtn", bar);
        appsBtn.title = s.apps;
        appsBtn.setAttribute("aria-label", s.apps);
        const avBtn = $("#shuruGAvatarBtn", bar);
        avBtn.style.background = av.color;
        avBtn.textContent = av.letter;
        avBtn.title = s.account;
        avBtn.setAttribute("aria-label", s.account);
    }

    function applyVisibility() {
        const on = isEnabled();
        document.documentElement.classList.toggle("shuru-google-bar-on", on);
        const bar = $("#shuruGoogleBar");
        if (bar) bar.hidden = !on;
        if (!on) toggleLauncher(false);
    }

    function buildUI() {
        $("#shuruGoogleBar")?.remove();
        $("#shuruGAppsPanel")?.remove();

        const dotsSvg = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M6 8c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m6 12c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m-6 0c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m0-6c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m6 0c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m4-8c0 1.1.9 2 2 2s2-.9 2-2s-.9-2-2-2s-2 .9-2 2m-4 2c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m6 6c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2m0 6c1.1 0 2-.9 2-2s-.9-2-2-2s-2 .9-2 2s.9 2 2 2"/></svg>`;

        const appsBtn = el("button", {
            id: "shuruGAppsBtn", class: "shuruGAppsBtn", type: "button",
            "aria-haspopup": "true", "aria-expanded": "false",
            onclick: e => { e.stopPropagation(); toggleLauncher(); }
        });
        appsBtn.innerHTML = dotsSvg;

        const bar = el("header", { id: "shuruGoogleBar", class: "shuruGoogleBar", "aria-label": "Google" }, [
            el("a", { id: "shuruLinkGmail", class: "shuruGTextLink", href: "https://mail.google.com/" }, "Gmail"),
            el("a", { id: "shuruLinkImages", class: "shuruGTextLink", href: "https://www.google.com/imghp" }, "Images"),
            appsBtn,
            el("a", { id: "shuruGAvatarBtn", class: "shuruGAvatar", href: "https://myaccount.google.com/" }, "S")
        ]);

        const panel = el("section", {
            id: "shuruGAppsPanel", class: "shuruGAppsPanel", hidden: true,
            "aria-label": t().apps,
            onclick: e => e.stopPropagation()
        }, [
            el("div", { class: "shuruGFavCard" }, [
                el("div", { class: "shuruGFavHeader" }, [
                    el("h3", { class: "shuruGFavTitle", text: t().favorites }),
                    el("button", {
                        class: "shuruGEditBtn", type: "button",
                        onclick: () => { editMode = !editMode; renderLauncher(); }
                    })
                ]),
                el("div", { class: "shuruGEditBar", hidden: true }),
                el("div", { class: "shuruGGrid shuruGFavGrid" })
            ]),
            el("div", { class: "shuruGGrid shuruGMoreGrid" })
        ]);

        document.body.append(bar, panel);
        syncBar();
        applyVisibility();
    }

    document.addEventListener("click", e => {
        const panel = $("#shuruGAppsPanel");
        const bar = $("#shuruGoogleBar");
        const path = e.composedPath ? e.composedPath() : [];
        if (panel && !panel.hidden && !path.includes(panel) && !path.includes(bar)) {
            toggleLauncher(false);
        }
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            const panel = $("#shuruGAppsPanel");
            if (panel && !panel.hidden) {
                e.preventDefault();
                toggleLauncher(false);
            }
        }
    });

    globalThis.chrome?.runtime?.onMessage?.addListener(message => {
        if (message?.action !== "toggle-google-apps" || !isEnabled()) return;
        chrome.tabs?.getCurrent?.(tab => {
            if (tab?.id === message.tabId) toggleLauncher();
        });
    });

    function boot() {
        buildUI();
        $("#languageSelector")?.addEventListener("change", () => setTimeout(() => {
            syncBar();
            if (!$("#shuruGAppsPanel")?.hidden) renderLauncher();
        }, 60));
    }

    window.ShuruGoogleBar = {
        isEnabled,
        setEnabled,
        toggleLauncher,
        syncBar
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();
