/*
 * Shuru New Tab 3.0 - Signature Home Redesign
 * - Smart contextual greeting (replaces legacy "Click here to edit")
 * - Spotlight Searchbar Ctrl+K keycap trigger
 * - 1-click AI Direct Ask bar (Google, ChatGPT, Gemini, Perplexity, YouTube, GitHub)
 * - Crisp inline Glass Squircle Shortcuts Grid with + Add / Edit modal
 * Licensed under GNU General Public License v3.0 (GPL-3.0)
 */

(() => {
    "use strict";

    const SHORTCUTS_KEY = "shuruQuickShortcuts";
    const QUICK_GRID_FLAG = "shuruQuickGridOn";
    const ASK_BAR_FLAG = "shuruAskBarOn";

    const DEFAULT_SHORTCUTS = [
        { id: "s1", name: "YouTube", url: "https://www.youtube.com" },
        { id: "s2", name: "GitHub", url: "https://github.com" },
        { id: "s3", name: "ChatGPT", url: "https://chatgpt.com" },
        { id: "s4", name: "Gmail", url: "https://mail.google.com" },
        { id: "s5", name: "WhatsApp", url: "https://web.whatsapp.com" },
        { id: "s6", name: "LinkedIn", url: "https://www.linkedin.com" }
    ];

    const STR = {
        en: {
            smartSubtitles: [
                "Quiet hours for deep thinking",
                "A fresh start awaits today",
                "Keep your momentum flowing",
                "Wind down & wrap up strong"
            ],
            clickToName: "Click to personalize greeting",
            askHint: "Ask or jump:",
            copiedGemini: "Prompt copied — paste in Gemini!",
            addShortcut: "Add",
            modalAddTitle: "Add shortcut",
            modalEditTitle: "Edit shortcut",
            nameLabel: "Name",
            namePh: "e.g. GitHub",
            urlLabel: "Website URL",
            urlPh: "e.g. github.com",
            save: "Save",
            cancel: "Cancel",
            edit: "Edit",
            remove: "Remove",
            maxShortcuts: "Max 12 shortcuts",
            invalidUrl: "Please enter a valid name and URL"
        },
        bn: {
            smartSubtitles: [
                "নীরব রাতে গভীর মনোযোগের সময়",
                "একটি সুন্দর শুরুর অপেক্ষায়",
                "কাজের ছন্দ ধরে রাখুন",
                "দিনটা সুন্দরভাবে শেষ করুন"
            ],
            clickToName: "নিজের নাম বা বার্তা লিখতে ক্লিক করুন",
            askHint: "সরাসরি খুঁজুন:",
            copiedGemini: "প্রম্পট কপি হয়েছে — জেমিনিতে পেস্ট করুন!",
            addShortcut: "যোগ করুন",
            modalAddTitle: "নতুন শর্টকাট যোগ করুন",
            modalEditTitle: "শর্টকাট এডিট করুন",
            nameLabel: "নাম",
            namePh: "যেমন: GitHub",
            urlLabel: "ওয়েবসাইট লিংক",
            urlPh: "যেমন: github.com",
            save: "সেভ",
            cancel: "বাতিল",
            edit: "এডিট",
            remove: "মুছুন",
            maxShortcuts: "সর্বোচ্চ ১২টি শর্টকাট রাখা যাবে",
            invalidUrl: "সঠিক নাম ও ওয়েবসাইট লিংক দিন"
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

    function greetingBucket(h = new Date().getHours()) {
        if (h >= 5 && h < 12) return 1;
        if (h >= 12 && h < 17) return 2;
        if (h >= 17 && h < 22) return 3;
        return 0;
    }

    function toast(msg) {
        let box = $("#shuruToast");
        if (!box) {
            box = el("div", { id: "shuruToast", role: "status", "aria-live": "polite" });
            document.body.append(box);
        }
        box.textContent = msg;
        box.classList.remove("show");
        void box.offsetWidth;
        box.classList.add("show");
        clearTimeout(toast._t);
        toast._t = setTimeout(() => box.classList.remove("show"), 2600);
    }

    /* ------------------------------------------------------------------ */
    /* 1. Smart Dynamic Greeting (replaces legacy "Click here to edit")    */
    /* ------------------------------------------------------------------ */
    function isDefaultPlaceholder(txt) {
        const clean = String(txt || "").trim();
        if (!clean) return true;
        return /click here to edit|এডিট করতে এখানে ক্লিক করুন/i.test(clean);
    }

    function applySmartGreeting() {
        const userText = $("#userText");
        if (!userText) return;
        const saved = (localStorage.getItem("userText") || "").trim();
        const smart = t().smartSubtitles[greetingBucket()];
        userText.dataset.placeholder = smart;
        userText.title = t().clickToName;

        if (!saved || isDefaultPlaceholder(saved)) {
            if (document.activeElement !== userText) {
                userText.textContent = smart;
                userText.classList.add("shuru-smart-placeholder");
            }
        } else {
            userText.classList.remove("shuru-smart-placeholder");
        }
    }

    function bindSmartGreeting() {
        const userText = $("#userText");
        if (!userText || userText.dataset.shuruSmartBound) return;
        userText.dataset.shuruSmartBound = "1";

        userText.addEventListener("focus", () => {
            if (userText.classList.contains("shuru-smart-placeholder") || isDefaultPlaceholder(userText.textContent)) {
                userText.textContent = "";
                userText.classList.remove("shuru-smart-placeholder");
            }
        });
        userText.addEventListener("input", () => {
            const v = userText.textContent.trim();
            if (v && !isDefaultPlaceholder(v)) {
                userText.classList.remove("shuru-smart-placeholder");
                window.ShuruGoogleBar?.syncBar?.();
            }
        });
        userText.addEventListener("blur", () => {
            const v = userText.textContent.trim();
            if (!v || isDefaultPlaceholder(v)) {
                localStorage.removeItem("userText");
                applySmartGreeting();
            }
        });
        userText.addEventListener("keydown", e => {
            if (e.key === "Enter") {
                e.preventDefault();
                userText.blur();
            }
        });
        // Run right away + observe immediate language-loader text overrides so "Click here to edit" never sticks
        applySmartGreeting();
        const obs = new MutationObserver(() => {
            if (document.activeElement !== userText && isDefaultPlaceholder(userText.textContent)) {
                applySmartGreeting();
            }
        });
        obs.observe(userText, { childList: true, characterData: true, subtree: true });
        setTimeout(() => obs.disconnect(), 2500);
        setTimeout(applySmartGreeting, 60);
        setTimeout(applySmartGreeting, 300);
        window.addEventListener("load", applySmartGreeting, { once: true });
    }

    /* ------------------------------------------------------------------ */
    /* 2. Search Bar Ctrl+K Keycap Trigger                                */
    /* ------------------------------------------------------------------ */
    function mountSearchKbd() {
        const controls = $(".searchbar-content .searchControls");
        if (!controls || $("#shuruSearchKbd")) return;
        const isMacOS = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent);
        const btn = el("button", {
            id: "shuruSearchKbd",
            class: "shuruSearchKbd",
            type: "button",
            title: isMacOS ? "Command Palette (⌘K)" : "Command Palette (Ctrl+K)",
            onclick: e => {
                e.stopPropagation();
                document.dispatchEvent(new KeyboardEvent("keydown", {
                    key: "k", code: "KeyK", ctrlKey: !isMacOS, metaKey: isMacOS, bubbles: true
                }));
            }
        }, isMacOS ? "⌘K" : "Ctrl K");
        controls.prepend(btn);
    }

    /* ------------------------------------------------------------------ */
    /* 3. Sleek 1-Click AI Direct Ask Bar                                 */
    /* ------------------------------------------------------------------ */
    const ASK_ENGINES = [
        {
            id: "google", label: "Google",
            color: "#4285F4",
            svg: `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M21.35 11.1h-9.18v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27c3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10c5.35 0 9.25-3.67 9.25-9.09c0-1.15-.15-1.81-.15-1.81"/></svg>`,
            go: q => q ? `https://www.google.com/search?q=${encodeURIComponent(q)}` : "https://www.google.com"
        },
        {
            id: "chatgpt", label: "ChatGPT",
            color: "#10a37f",
            svg: `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M22.28 9.82a5.98 5.98 0 0 0-.52-4.91a6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9a6.05 6.05 0 0 0 .74 7.1a5.98 5.98 0 0 0 .51 4.91a6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21a5.99 5.99 0 0 0 4-2.9a6.06 6.06 0 0 0-.75-7.07zM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08l4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5z"/></svg>`,
            go: q => q ? `https://chatgpt.com/?q=${encodeURIComponent(q)}` : "https://chatgpt.com"
        },
        {
            id: "gemini", label: "Gemini",
            color: "#4e8df5",
            svg: `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 2c1.1 5.6 4.4 8.9 10 10c-5.6 1.1-8.9 4.4-10 10c-1.1-5.6-4.4-8.9-10-10c5.6-1.1 8.9-4.4 10-10z"/></svg>`,
            go: async q => {
                if (q && navigator.clipboard?.writeText) {
                    try { await navigator.clipboard.writeText(q); toast(t().copiedGemini); } catch { /* ignore */ }
                }
                return "https://gemini.google.com/app";
            }
        },
        {
            id: "perplexity", label: "Perplexity",
            color: "#1fb8cd",
            svg: `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 2L5 7.5V17l7 5l7-5V7.5zm0 2.5l4.5 3.5L12 11.5L7.5 8zm-5 5.4l4 3.1v6.2l-4-2.9zm10 0v6.4l-4 2.9V13z"/></svg>`,
            go: q => q ? `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` : "https://www.perplexity.ai"
        },
        {
            id: "youtube", label: "YouTube",
            color: "#ef4444",
            svg: `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8M10 15V9l5.2 3z"/></svg>`,
            go: q => q ? `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` : "https://www.youtube.com"
        },
        {
            id: "github", label: "GitHub",
            color: "#334155",
            svg: `<svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"/></svg>`,
            go: q => q ? `https://github.com/search?q=${encodeURIComponent(q)}` : "https://github.com"
        }
    ];

    function buildAskBar() {
        const bar = el("div", { id: "shuruAskBar", class: "shuruAskBar", "aria-label": "Direct Ask" });
        ASK_ENGINES.forEach(eng => {
            const icon = el("span", { class: "shuruAskIcon", style: `color:${eng.color}` });
            icon.innerHTML = eng.svg;
            const chip = el("button", {
                class: "shuruAskChip",
                type: "button",
                "data-engine": eng.id,
                onclick: async () => {
                    const q = ($("#searchQ")?.value || "").trim();
                    const target = await eng.go(q);
                    if (target) window.location.href = target;
                }
            }, [icon, el("span", { text: eng.label })]);
            bar.append(chip);
        });
        return bar;
    }

    function applyAskBarVisibility() {
        const on = localStorage.getItem(ASK_BAR_FLAG) !== "off";
        document.documentElement.classList.toggle("shuru-ask-on", on);
    }

    /* ------------------------------------------------------------------ */
    /* 4. Inline Glass Squircle Shortcuts Grid + Add/Edit Modal            */
    /* ------------------------------------------------------------------ */
    function normalizeUrl(raw) {
        const u = String(raw || "").trim();
        if (!u) return "";
        const withProto = /^https?:\/\//i.test(u) ? u : `https://${u}`;
        try {
            const parsed = new URL(withProto);
            if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return "";
            return parsed.href;
        } catch {
            return "";
        }
    }

    function getQuickShortcuts() {
        try {
            const raw = localStorage.getItem(SHORTCUTS_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed)) return parsed;
            }
        } catch { /* ignore */ }
        // Migrate from legacy MYNT shortcuts if user had configured them
        const legacyCount = parseInt(localStorage.getItem("shortcutAmount"), 10) || 0;
        if (legacyCount > 0) {
            const migrated = [];
            for (let i = 0; i < Math.min(legacyCount, 12); i++) {
                const name = localStorage.getItem(`shortcutName${i}`);
                const url = localStorage.getItem(`shortcutURL${i}`);
                if (name && url) migrated.push({ id: `m${i}`, name, url });
            }
            if (migrated.length) {
                localStorage.setItem(SHORTCUTS_KEY, JSON.stringify(migrated));
                return migrated;
            }
        }
        return [...DEFAULT_SHORTCUTS];
    }

    function saveQuickShortcuts(list) {
        try { localStorage.setItem(SHORTCUTS_KEY, JSON.stringify(list)); } catch { /* ignore */ }
        renderQuickGrid();
    }

    function faviconUrlFor(url) {
        try {
            const host = new URL(url).hostname.replace(/^web\./i, "");
            return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(host)}&sz=64`;
        } catch {
            return "";
        }
    }

    function colorFromString(str) {
        const palette = ["#0f7a63", "#2563eb", "#7c3aed", "#db2777", "#ea580c", "#0891b2", "#4f46e5", "#16a34a"];
        let h = 0;
        for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
        return palette[h % palette.length];
    }

    function openShortcutModal(editingItem = null) {
        $("#shuruScModal")?.remove();
        const s = t();
        const nameInp = el("input", {
            class: "shuruScField", type: "text", maxlength: "24",
            placeholder: s.namePh, value: editingItem?.name || ""
        });
        const urlInp = el("input", {
            class: "shuruScField", type: "text",
            placeholder: s.urlPh, value: editingItem?.url || ""
        });
        [nameInp, urlInp].forEach(inp => inp.addEventListener("keydown", e => {
            e.stopPropagation();
            if (e.key === "Enter") save();
            if (e.key === "Escape") close();
        }));

        const close = () => $("#shuruScModal")?.remove();
        const save = () => {
            const name = nameInp.value.trim();
            const url = normalizeUrl(urlInp.value);
            if (!name || !url) { toast(s.invalidUrl); return; }
            const list = getQuickShortcuts();
            if (editingItem) {
                const target = list.find(x => x.id === editingItem.id);
                if (target) { target.name = name; target.url = url; }
            } else {
                if (list.length >= 12) { toast(s.maxShortcuts); return; }
                list.push({ id: "s" + Date.now(), name, url });
            }
            saveQuickShortcuts(list);
            close();
        };

        const overlay = el("div", {
            id: "shuruScModal", class: "shuruScOverlay",
            onmousedown: e => { if (e.target === overlay) close(); }
        }, [
            el("div", { class: "shuruScDialog", role: "dialog", "aria-modal": "true" }, [
                el("h3", { text: editingItem ? s.modalEditTitle : s.modalAddTitle }),
                el("label", { class: "shuruScLbl" }, [el("span", { text: s.nameLabel }), nameInp]),
                el("label", { class: "shuruScLbl" }, [el("span", { text: s.urlLabel }), urlInp]),
                el("div", { class: "shuruScActions" }, [
                    el("button", { class: "shuruBtn", type: "button", onclick: close }, s.cancel),
                    el("button", { class: "shuruBtn primary", type: "button", onclick: save }, s.save)
                ])
            ])
        ]);

        document.body.append(overlay);
        requestAnimationFrame(() => nameInp.focus());
    }

    function renderQuickGrid() {
        const grid = $("#shuruQuickGrid");
        if (!grid) return;
        const list = getQuickShortcuts();
        const s = t();
        grid.replaceChildren();

        list.forEach((item, idx) => {
            const tileBox = el("div", { class: "shuruScTile" });
            const iconBox = el("span", { class: "shuruScIconBox" });
            const fallback = el("span", {
                class: "shuruScLetter",
                style: `background:${colorFromString(item.name)}`,
                text: (item.name[0] || "?").toUpperCase()
            });
            const img = el("img", {
                class: "shuruScFavicon",
                src: faviconUrlFor(item.url),
                alt: "",
                loading: "lazy"
            });
            img.addEventListener("error", () => { img.remove(); iconBox.append(fallback); });
            iconBox.append(img);

            const link = el("a", {
                class: "shuruScLink",
                href: item.url,
                title: idx < 9 ? `${item.name} (Alt+${idx + 1})` : item.name
            }, [
                iconBox,
                el("span", { class: "shuruScName", text: item.name })
            ]);

            const editBtn = el("button", {
                class: "shuruScMiniBtn edit", type: "button", title: s.edit, "aria-label": s.edit,
                onclick: e => { e.preventDefault(); e.stopPropagation(); openShortcutModal(item); }
            }, "✎");
            const delBtn = el("button", {
                class: "shuruScMiniBtn del", type: "button", title: s.remove, "aria-label": s.remove,
                onclick: e => {
                    e.preventDefault();
                    e.stopPropagation();
                    saveQuickShortcuts(getQuickShortcuts().filter(x => x.id !== item.id));
                }
            }, "×");

            tileBox.append(link, editBtn, delBtn);
            grid.append(tileBox);
        });

        if (list.length < 12) {
            const addBtn = el("button", {
                class: "shuruScTile shuruScAddBtn", type: "button",
                title: s.modalAddTitle, "aria-label": s.modalAddTitle,
                onclick: () => openShortcutModal(null)
            }, [
                el("span", { class: "shuruScIconBox shuruScAddIcon" }, "+"),
                el("span", { class: "shuruScName", text: s.addShortcut })
            ]);
            grid.append(addBtn);
        }
    }

    function applyQuickGridVisibility() {
        const on = localStorage.getItem(QUICK_GRID_FLAG) !== "off";
        document.documentElement.classList.toggle("shuru-quick-grid-on", on);
    }

    /* ------------------------------------------------------------------ */
    /* Boot                                                               */
    /* ------------------------------------------------------------------ */
    function boot() {
        bindSmartGreeting();
        mountSearchKbd();

        const searchbar = $("#searchbar");
        const resultBox = $("#resultBox");
        if (searchbar && !$("#shuruAskBar")) {
            (resultBox || searchbar).after(buildAskBar());
        }

        const rightDiv = $("#rightDiv");
        if (rightDiv && !$("#shuruQuickGrid")) {
            const grid = el("nav", { id: "shuruQuickGrid", class: "shuruQuickGrid", "aria-label": "Quick Shortcuts" });
            rightDiv.append(grid);
        }

        applyAskBarVisibility();
        applyQuickGridVisibility();
        renderQuickGrid();

        $("#languageSelector")?.addEventListener("change", () => setTimeout(() => {
            applySmartGreeting();
            renderQuickGrid();
        }, 65));

        setInterval(applySmartGreeting, 60000);
    }

    window.ShuruHome = {
        getQuickShortcuts,
        applySmartGreeting,
        renderQuickGrid,
        openShortcutModal,
        applyAskBarVisibility,
        applyQuickGridVisibility
    };

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();
