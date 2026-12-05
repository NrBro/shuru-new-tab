# Shuru New Tab

**Shuru (শুরু — "a new beginning")** is a beautiful, calm new-tab start page for Chrome, Edge and Firefox — with a clock, weather, search, shortcuts, to-dos, AI tools, and a built-in focus mode. Every new tab is a fresh start.

[![Version](https://img.shields.io/badge/version-2.0.0-blue)](https://github.com/NrBro/shuru-new-tab/releases)
[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![Chrome](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)](https://github.com/NrBro/shuru-new-tab)
[![Firefox](https://img.shields.io/badge/Firefox-Add--on-FF7139?logo=firefox&logoColor=white)](https://github.com/NrBro/shuru-new-tab)

**Live demo:** https://nrbro.github.io/shuru-new-tab/

![Shuru New Tab](favicon/icon128.png)

## Features

- **Clock & date** — analog clock in a soft organic blob, digital time, greeting, and the Bengali calendar date (বঙ্গাব্দ)
- **Weather** — current conditions, feels-like temperature, humidity and high/low, powered by WeatherAPI (works out of the box; add your own free key in Settings — see `docs/Get_WeatherAPI_Key.html`)
- **Search** — 10 search engines and sites (Google, DuckDuckGo, Bing, Brave, YouTube, Images, Reddit, Wikipedia, Quora and more), with suggestions and voice search
- **Shortcuts** — your favourite sites in one row, with favicons and an add/edit menu
- **Bookmarks sidebar, to-do list, Google Apps grid** — all one click away
- **AI tools** — ChatGPT, Gemini, Claude, DeepSeek, Copilot and more, plus your own custom tools
- **33 languages** — including বাংলা, हिन्दी, العربية and more

## Shuru Pro (built in)

- **5 looks** — Sunrise, Aurora, Minimal, Bento, Paper
- **Focus timer** — Pomodoro-style focus and break sessions
- **Daily focus** — one main goal for today, shown under the date
- **Quick notes** — write anything, it saves itself
- **Zen mode** — hide everything except the clock
- **Command palette** — press `Ctrl`/`Cmd` + `K` to run a command, open a shortcut or search

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `Ctrl` / `Cmd` + `K` | Command palette |
| `Alt` + `B` | Bookmarks |
| `Alt` + `A` | AI tools |
| `Alt` + `T` | To-do list |
| `Alt` + `O` | Settings |

## Install

**Chrome / Edge (load unpacked)**

1. Download this repository (Code → Download ZIP) and unzip it.
2. Open `chrome://extensions` (or `edge://extensions`) and turn on **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder.
4. Open a new tab — Shuru is your start page.

**Firefox**

1. Download and unzip this repository.
2. Open `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on**.
3. Choose `manifest.json` inside the folder. (Temporary add-ons are removed when Firefox restarts; the store listing is coming soon.)

**Try it first:** the live demo at https://nrbro.github.io/shuru-new-tab/ shows the page in your browser (extension features such as bookmarks need the installed extension).

## Privacy

Shuru keeps your data on your own device — shortcuts, to-dos, notes, settings and focus sessions are stored locally (browser storage), never sent to us.

The page contacts only the services it needs to work:

- **WeatherAPI** — weather data (when you use the weather card)
- **Your chosen search engine** — search suggestions as you type
- **Google's favicon service** — site icons for shortcuts

See [privacy-policy.html](privacy-policy.html) for the full policy.

## Credits

Shuru New Tab is a modified version of **Material You New Tab (MYNT)** by Prem (Copyright © 2024–2026 Prem, 2023–2025 XengShi) — https://github.com/prem-k-r/MaterialYouNewTab

Modifications in this version: the Sunrise Glass style layer, the Shuru Pro feature set (looks, focus timer, quick notes, daily focus, Bangla date, zen mode, command palette), new icons, and rebranding. See [NOTICE](NOTICE) for the full list.

Licensed under the **GNU General Public License v3.0** — see [LICENSE](LICENSE).

## Author

**Kazi Rifat** ([@NrBro](https://github.com/NrBro)) — [btebresults.com](https://btebresults.com) · [kazirifat.vercel.app](https://kazirifat.vercel.app)
