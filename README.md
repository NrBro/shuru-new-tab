<p align="center">
  <img src="favicon/icon128.png" alt="Shuru logo" width="120" height="120">
</p>

<h1 align="center">Shuru New Tab</h1>

<p align="center">
  <strong>শুরু — "a new beginning."</strong><br>
  A calm emerald-and-coral new tab page for Chrome, Edge, Brave and Firefox. Search, shortcuts, weather, to-do, focus timer, quick notes, Bangla date, a command palette and your own themes, all in one start page.
</p>

<p align="center">
  <a href="https://nrbro.github.io/shuru-new-tab/"><img src="https://img.shields.io/badge/Live%20Demo-Try%20it-5B4FE0?style=for-the-badge" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/version-2.0.0-blue?style=for-the-badge" alt="Version 2.0.0">
  <img src="https://img.shields.io/badge/License-GPLv3-blue.svg?style=for-the-badge" alt="License: GPL-3.0">
  <a href="https://github.com/NrBro/shuru-new-tab/stargazers"><img src="https://img.shields.io/github/stars/NrBro/shuru-new-tab?style=for-the-badge" alt="GitHub stars"></a>
</p>

<p align="center">
  <img src="assets/screenshot-sunrise.png" alt="Shuru New Tab — Sunrise look" width="800">
</p>

<p align="center">
  <em>If you like Shuru, please ⭐ <a href="https://github.com/NrBro/shuru-new-tab/stargazers">star this repo</a> — it helps a lot.</em>
</p>

---

## Why Shuru?

Most new-tab pages are either plain or noisy. Shuru is neither — it is **calm on the surface and powerful underneath**. The home page shows only what you need: the time, the weather, a search bar and your shortcuts. Everything else — the focus timer, notes, commands — waits quietly behind one click or one keypress.

It is also made with Bangladeshi users in mind: the **Bengali calendar date (বঙ্গাব্দ)** sits right under the English date, and the whole page speaks **বাংলা** among 33 languages.

## ✨ Shuru Pro — built in

| Feature | What it does |
| --- | --- |
| ⏱ **Focus timer** | Pomodoro timer with focus and break modes, sound, tab-title countdown and a daily session count |
| 📝 **Quick notes** | A notes panel that saves by itself and stays in sync across open tabs |
| 🎯 **Daily focus** | Write one main goal for today under the date and tick it off |
| 📅 **Bangla date** | Today's বঙ্গাব্দ date and season next to the normal date |
| ⌨️ **Command palette** | Press `Ctrl + K` (`Cmd + K` on Mac) to run actions, switch looks, open a shortcut, open a URL or search the web |
| 🧘 **Zen mode** | Press `Alt + Z` for a calm screen with only the clock and your goal. `Esc` to leave |
| 🎨 **5 looks** | Sunrise, Aurora, Minimal, Bento and Paper |
| 🖼 **2 home layouts** | Classic (clock on the left) and Studio (everything centered) |

## Everyday features

- 🕐 **Clock & date** — analog clock, digital time, greeting
- 🌤 **Weather** — current conditions, feels-like temperature, humidity, high/low (WeatherAPI — works out of the box; add your own free key in Settings, see `docs/Get_WeatherAPI_Key.html`)
- 🔍 **Search** — with your default engine or Google, DuckDuckGo, Bing, Brave and more, with suggestions and voice search
- 🔗 **Shortcuts** — your favourite sites in one row, with favicons and an add/edit menu
- ⭐ **Bookmarks sidebar, to-do list, Google Apps grid** — all one click away
- 🤖 **AI tools** — ChatGPT, Gemini, Claude, DeepSeek, Copilot and more, plus your own custom tools
- 🎨 **Custom colours and your own wallpaper**
- 🌍 **33 languages** — including বাংলা, हिन्दी, العربية and more
- 💾 **Backup & restore** — export your settings as a file, restore them anywhere

## 🎨 Design

- Round clock dial with hour and minute ticks and a coral second hand
- Square green weather tile, rounded digital clock
- Emerald and coral colours, light and dark mode
- Settings "Control Center": a floating panel with section chips, labelled cards and compact switches
- Plus Jakarta Sans and Hind Siliguri fonts, so Bangla text looks right

## 📸 Screenshots

| Shuru Pro — 5 looks, Bangla date, dock | Focus timer + daily focus |
| --- | --- |
| <img src="assets/screenshot-looks.png" alt="Shuru Pro settings — looks, Bangla date, daily focus" width="400"> | <img src="assets/screenshot-focus.png" alt="Focus timer with today's focus" width="400"> |

## ⌨️ Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `Ctrl` / `Cmd` + `K` | Command palette |
| `Alt` + `B` | Bookmarks |
| `Alt` + `A` | AI tools |
| `Alt` + `T` | To-do list |
| `Alt` + `O` | Settings |
| `Alt` + `Z` | Zen mode |

## 🚀 Install

**Try it first:** https://nrbro.github.io/shuru-new-tab/ (the demo shows the page in your browser; extension features such as bookmarks need the installed extension).

**From the store:** Chrome Web Store (link coming soon).

### Chrome / Edge / Brave — load unpacked

1. Download this repository (**Code → Download ZIP**) and unzip it.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder.
4. Open a new tab — Shuru is your start page.

### Firefox

1. Download and unzip this repository.
2. Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on**.
3. Choose `manifest.json` inside the folder. (Temporary add-ons are removed when Firefox restarts; the store listing is coming soon.)

## 🗂 Project layout

- `index.html`, `style.css`: page structure and base styles
- `shuru.css`, `shuru-pro.css`: Shuru's own styles (colours, clock, weather tile, settings panel, looks, layouts)
- `scripts/shuru-pro.js`: Shuru Pro features (timer, notes, daily focus, Bangla date, command palette, zen mode, layouts)
- `scripts/`: the rest of the page logic
- `locales/`: translations

## 🔒 Privacy

No accounts, no analytics, no tracking. Your settings stay in your browser. Optional features (weather, search suggestions, bookmarks, random wallpaper, quotes) contact the services listed in the [privacy policy](privacy-policy.html) only when you turn them on or use them.

## 🙏 Credits

Shuru New Tab is a modified version of **Material You New Tab (MYNT)** by Prem (Copyright © 2024–2026 Prem, 2023–2025 XengShi) — https://github.com/prem-k-r/MaterialYouNewTab

Thank you to the original authors.

Modifications in this version: a new visual identity (clock dial, weather tile, emerald and coral colours, settings "Control Center"), the Shuru Pro feature set (looks, focus timer, quick notes, daily focus, Bangla date, zen mode, command palette, Studio layout), new icons, and rebranding. See [NOTICE](NOTICE) for the full list.

## 📄 License

Licensed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE), the same as the original project. If you distribute this, keep the source available and keep the copyright notices in `LICENSE` and `NOTICE`.

## 👤 Author

<p>
  <a href="https://github.com/NrBro"><img src="https://github.com/NrBro.png?size=80" alt="Kazi Rifat" width="80" height="80" align="left"></a>
  <strong>Kazi Rifat</strong> (<a href="https://github.com/NrBro">@NrBro</a>)<br>
  <a href="https://btebresults.com">btebresults.com</a> · <a href="https://kazirifat.vercel.app">kazirifat.vercel.app</a>
</p>
