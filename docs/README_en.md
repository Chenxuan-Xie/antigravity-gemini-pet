<div align="center">

# 🐾 Antigravity Gemini-chan Desktop Pet v4.0

**Standalone Pink-Gold Heterochromia Anime Companion for Google Antigravity 2.0**  
**106 Native 720p 24fps VP9-Alpha Animations · Live 6-State AI Sync · Zero `app.asar` Modification**

<p>
  <a href="https://github.com/Chenxuan-Xie/antigravity-gemini-pet/actions/workflows/verify.yml"><img src="https://img.shields.io/github/actions/workflow/status/Chenxuan-Xie/antigravity-gemini-pet/verify.yml?branch=main&label=CI&style=flat-square" alt="CI" /></a>
  <img src="https://img.shields.io/badge/version-v4.0.0-8b5cf6?style=flat-square" alt="Version v4.0.0" />
  <img src="https://img.shields.io/badge/animations-106%20HD%20WebM%20(18%20Core%20Bundled)-ec4899?style=flat-square" alt="106 HD WebMs" />
  <img src="https://img.shields.io/badge/video-720p%2024fps%20VP9--Alpha-06b6d4?style=flat-square" alt="720p 24fps VP9-Alpha" />
  <img src="https://img.shields.io/badge/app.asar-Zero--Patch-10b981?style=flat-square" alt="Zero app.asar Patch" />
  <img src="https://img.shields.io/badge/Windows-10%2F11-0078d4?style=flat-square" alt="Windows 10/11" />
  <img src="https://img.shields.io/badge/macOS-12%2B%20Beta-1f2937?style=flat-square&logo=apple" alt="macOS 12+ Beta" />
  <img src="https://img.shields.io/badge/node-%3E%3D22-339933?style=flat-square" alt="Node.js 22+" />
  <a href="../LICENSE"><img src="https://img.shields.io/badge/license-MIT-f59e0b?style=flat-square" alt="MIT License" /></a>
</p>

<p>
  <a href="../README.md">简体中文</a> · <b>English</b> · <a href="#-quick-start">Quick Start</a> · <a href="#-unlock-the-full-106-action-hd-pack">106-Action Pack</a> · <a href="#-live-animated-demos">Live Demos</a> · <a href="#-full-106-action-catalog">Catalog</a>
</p>

<img src="assets/demo-dual-theme.gif" alt="Gemini-chan Desktop Pet v4.0 live dual-theme showcase" width="960" />

<p><sub>▲ Live capture across Light & Dark themes (native VP9-Alpha transparency · flicker-free A/B double buffering · zero-clip composer docking)</sub></p>

</div>

> 💡 **This is the official standalone repository for the Gemini-chan Desktop Pet module from [antigravity-enhancement-suite](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite).**  
> Use this repo if you only want the desktop companion. If you also want the **Claude Light/Dark theme, 3,059-entry Chinese localization, multi-account hot-switching, custom API proxy, and exact Token telemetry**, check out the full 19-module suite (both share the same local API and safely coexist).

---

## ✨ Highlights

- **106 Native 720p 24fps VP9-Alpha Animations**: Every action is a crisp `1280×720 @ 24fps` transparent WebM with frame-accurate alpha matting — no static stickers or black matte borders. **18 Core animations (~55 MB)** are bundled directly in the repo; unlock all **106** with a single command.
- **Live 6-State AI Work Sync**: Automatically detects Antigravity's agent state and plays matching animations: *Thinking*, *Tooling*, *Archiving*, *Waiting for Approval*, *Success Celebration*, and *Error*.
- **Automatic Solar & Lunar Festivals**: Built-in zero-dependency `Intl` Chinese lunar calendar detects 9 seasonal themes (*Lunar New Year, Dragon Boat, Qixi, Mid-Autumn, Valentine's, Halloween, Christmas, Birthday, Late-Night Lamp*), plus manual preview anytime.
- **Full Random Pool & Zero-Bubble Mode**: Automatically includes every installed `.webm` (with anti-repeat history) — drop in your own files and they just work. Toggle **Zero-Bubble Mode** to keep all animations while hiding text bubbles.
- **Physics Drag/Throw & Smooth Scaling**: Drag softly along the composer edge, flick to toss with gravity and bounce, resize smoothly (`64–180px`) with **`Ctrl + Mouse Wheel`**, and enjoy 7 cute WAV sound effects.
- **Zero `app.asar` Patching & Persistent Preferences**: Injects cleanly over loopback CDP without modifying official application files. Saves all settings atomically to `data/pet-prefs.json` so nothing resets when Antigravity restarts on a new random port.

---

## 🎥 Live Animated Demos

> Recorded directly from Chromium rendering the real `VP9-Alpha` WebM assets in this repository.

### 1. Live 6-State AI Work Reactions (All 6 Bundled Out of the Box)

<div align="center">
  <img src="assets/demo-work-states.gif" alt="6-state AI work reactions" width="960" />
</div>

### 2. Seasonal Festivals (×21) & Food Series (×12)

<div align="center">
  <img src="assets/demo-festivals-food.gif" alt="Festivals and food animations" width="960" />
</div>

### 3. Play & Talents (×27), Daily Quirks (×20) & Click Reactions (×5)

<div align="center">
  <img src="assets/demo-play-daily.gif" alt="Play, talents and daily animations" width="960" />
</div>

### 4. Dual-Theme Panorama & Context Menu

<div align="center">
  <img src="assets/showcase-gemini-pet.png" alt="Dual-theme panorama and menu" width="960" />
</div>

---

## 🚀 Quick Start

### Requirements

- **OS**: **Windows 10 / 11** or **macOS 12+ (Apple Silicon / Intel)**
- **Host App**: Google Antigravity 2.0
- **Runtime**: [Node.js 22 LTS+](https://nodejs.org/) (zero external npm dependencies; Windows: `winget install OpenJS.NodeJS.LTS`, macOS: `brew install node@22`)

### Download by Platform ([GitHub Releases](https://github.com/Chenxuan-Xie/antigravity-gemini-pet/releases))

| Platform | Package | How to Install |
| :--- | :--- | :--- |
| **🪟 Windows 10 / 11** | `antigravity-gemini-pet-windows-v4.0.0.zip` | Unzip and double-click **`双击一键安装.cmd`** (or run `install.ps1`) |
| **🍎 macOS 12+ (Beta)** | `antigravity-gemini-pet-macos-v4.0.0.tar.gz` | Extract and run **`bash ./install.sh`** (launches via `~/Applications/Antigravity Pet.app`) |

### Or One-Line Online Install

```powershell
# Windows (PowerShell)
irm https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.ps1 | iex
```

```bash
# macOS (Terminal — zero Antigravity.app code-signature modification)
curl -fsSL https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-online.sh | bash
```

*(Append `-WithFullPack` on Windows or `--with-full-pack` on macOS to also download the 106-action HD pack during local install.)*

> **What the installer does**: Copies the standalone runtime to `~/.gemini/antigravity-gemini-pet` (preserving existing prefs & extra `.webm` files). On **Windows**, backs up and wraps `Antigravity.lnk` byte-for-byte. On **macOS**, leaves `/Applications/Antigravity.app` completely untouched (preserving Apple's code signature) and generates a standalone **`~/Applications/Antigravity Pet.app`** launcher.

---

## 📦 Unlock the Full 106-Action HD Pack

Download all **106 native 720p 24fps VP9-Alpha WebM animations** (`~356 MB`, hosted on [Release `pet-pack-v4.0`](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite/releases/tag/pet-pack-v4.0)). The script automatically detects both standalone (`~/.gemini/antigravity-gemini-pet`) and full-suite (`~/.gemini/antigravity-suite`) installs:

```powershell
# Windows (PowerShell)
irm https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-full-pack.ps1 | iex
# Offline: powershell -ExecutionPolicy Bypass -File .\install-full-pack.ps1 -ZipPath "D:\Downloads\gemini-pet-v4-106-hd-pack.zip"
```

```bash
# macOS (Terminal)
curl -fsSL https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-gemini-pet/main/install-full-pack.sh | bash
# Offline: bash ./install-full-pack.sh --zip ~/Downloads/gemini-pet-v4-106-hd-pack.zip
```

> New animations are picked up automatically within **45 seconds** without restarting Antigravity (or right-click Gemini-chan → **Rescan Assets** to refresh immediately).

---

## 🎮 Controls & Gestures

| Action | Behavior |
| :--- | :--- |
| **Left Click** | Triggers one of 5 interactive reactions (`happy`, `shy`, `tsundere`, `tickle`, `wave`) + WAV SFX and increases affinity |
| **Slow Drag** | Slides along the composer top edge or detaches into free-floating window mode |
| **Fast Flick** | Tosses Gemini-chan with damped physics, gravity, floor bounce, and friction |
| **`Ctrl + Scroll Wheel`** | Smoothly scales between **`64–180px`** (auto-saved; 4 presets also available in menu) |
| **Right Click** | Opens the categorized action launcher, random pool controls, 9 festival themes, zero-bubble toggle, volume, DND, and edge tuck |

---

## 📚 Full 106-Action Catalog

<div align="center">
  <img src="assets/gemini-pet-catalog-106.png" alt="Full 106-action catalog overview" width="960" />
</div>

| Category | Total | Bundled Core | Expansion Pack | Highlights |
| :--- | :---: | :---: | :---: | :--- |
| ✦ **Core** (`core`) | 2 | **2** | 0 | `idle`, `drag` |
| ♥ **Clicks** (`clicks`) | 5 | **5** | 0 | `click_happy`, `click_shy`, `click_tsundere`, `click_tickle`, `click_wave` |
| 🏃 **Moves** (`moves`) | 4 | **4** | 0 | `turn`, `move_crab`, `move_step`, `move_run` |
| 🔧 **AI Work States** (`work`) | 6 | **6** | 0 | `work_think`, `work_tool`, `work_result`, `work_wait`, `work_success`, `work_error` |
| 💰 **Balance** (`balance`) | 6 | 0 | 6 | `bal_full` … `bal_zero` |
| 💬 **Whispers** (`whisper`) | 3 | 0 | 3 | `whisper_wipe`, `whisper_daydream`, `whisper_screen` |
| ✨ **Daily & Easter Eggs** (`daily`) | 20 | 0 | 20 | `act_code`, `act_nap`, `act_hum`, `act_stretch`, `txt_deep_think`, `txt_what_eat` … |
| 🎮 **Play & Talents** (`play`) | 27 | 0 | 27 | `play_gemini_stars`, `play_violin`, `play_cube`, `play_bubbles`, `play_pet_cat` … |
| 🍜 **Food** (`eat`) | 12 | **1** | 11 | `eat_token` *(core)*, `eat_hotpot`, `eat_crab`, `eat_tanghulu`, `eat_noodles` … |
| 🎆 **Seasons & Festivals** (`season`) | 21 | 0 | 21 | `fireworks`, `sea_lion_dance`, `sea_hongbao`, `sea_christmas`, `sea_mooncake` … |
| **Total** | **106** | **18** | **88** | Native `1280×720 @ 24fps` VP9-Alpha `.webm` |

### Adding Custom `.webm` Animations

Drop any transparent **VP9-Alpha `.webm`** file (`[a-z0-9_-].webm`) into `~/.gemini/antigravity-gemini-pet/assets/webm/`. Matching filenames override built-in actions; new filenames are auto-discovered on rescan and preserved across upgrades.

---

## 🔒 Architecture, Security & Uninstall

- **Loopback-only HTTP server** (`core/pet-server.mjs`): Binds strictly to `127.0.0.1` (default port `19823`, automatic fallback to `19829` if occupied by another app, or safe reuse if the full suite already serves `/api/suite/pet-assets`).
- **Hardened endpoints**: Strict `Host`/`Origin` loopback check, filename regex allowlist, `realpathSync` symlink-escape protection, HTTP `206` Range streaming, sanitized preference allowlist with atomic writes, and auto-exit ~45 s after Antigravity closes.
- **Zero telemetry**: No outbound requests during runtime.

```powershell
# Windows: uninstall (keeps prefs & 106-pack assets; add -Purge to delete all)
powershell -ExecutionPolicy Bypass -File .\uninstall.ps1
```

```bash
# macOS: uninstall (removes Antigravity Pet.app; add --purge to delete all)
bash ~/.gemini/antigravity-gemini-pet/uninstall.sh
```

---

## 🤝 Credits & License

Released under the **MIT License**. Full notices and upstream license text are in [THIRD_PARTY_LICENSES.md](../THIRD_PARTY_LICENSES.md).

- **[oliverpan0755/antigravity-pet](https://github.com/oliverpan0755/antigravity-pet)** (MIT) — Original pink-gold heterochromia Gemini catgirl character inspiration, custom WAV SFX pack, and starlight trail inspiration.
- **[PC2005-cloud/dsh-pet](https://github.com/PC2005-cloud/dsh-pet)** (MIT) — 106-action taxonomy inspiration, A/B double-buffered rendering pipeline, solar/lunar festival context, and damped drag/throw physics.

> **Disclaimer**: Gemini-chan is a community fan-art character and is **not an official Google or Gemini mascot**. Assets are provided strictly for personal desktop customization and non-commercial open-source sharing.

---

## 🔥 Recommended: Pair with Antigravity Enhancement Suite!

While this repo works great standalone if you only want the desktop companion, **for the best overall Google Antigravity 2.0 experience we strongly recommend using our full modular suite: [Antigravity Enhancement Suite](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite)!**

<p align="center">
  <a href="https://github.com/Chenxuan-Xie/antigravity-enhancement-suite">
    <img src="https://img.shields.io/badge/Recommended-Antigravity%20Enhancement%20Suite%20(19%20Modules)-D97757?style=for-the-badge&logo=github" alt="Antigravity Enhancement Suite" />
  </a>
</p>

### Why use Gemini-chan inside the full suite?

1. **Same Gemini-chan v4.0 Built Right In** — Includes the exact same pet runtime & 106-action pack with one-click live toggle in the Control Center (zero duplicate setup, zero `app.asar` patching).
2. **Live Account Quota Reactions** — Paired with the suite's `accounts` module, Gemini-chan's 6 balance/quota animations (`bal_full` → `bal_zero`) react to your real Google account quota instead of just random playback.
3. **Pixel-Matched Dual Themes & Full Localization** — All 106 WebMs were alpha-checked against the suite's **Claude Warm Parchment (`#FAF9F5`) & Charcoal (`#1F1E1D`)** themes, paired with **3,059+ auto-synced Chinese UI translations**.
4. **19 Modular Pick-and-Choose Features (Zero Bundling)** — Seamless multi-account hot-switching, custom API proxy routing & benchmark racing, exact Token usage telemetry (`Alt+T`, SQLite/Protobuf read-only), context health & KV cache monitor (`Alt+H`), command palette (`Alt+K`), full-text history search & Brain cleaner (`Alt+F`), universal sidebar file preview, secret-leak guard, smart notifications, and 6-way network diagnostics.

### Quick Install (Interactive 19-Module Wizard)

```powershell
& { $installer = Join-Path $env:TEMP 'agy-suite-install.ps1'; Invoke-WebRequest 'https://raw.githubusercontent.com/Chenxuan-Xie/antigravity-enhancement-suite/main/install-online.ps1' -OutFile $installer; powershell -NoProfile -ExecutionPolicy Bypass -File $installer }
```

> 👉 **Repository**: **[https://github.com/Chenxuan-Xie/antigravity-enhancement-suite](https://github.com/Chenxuan-Xie/antigravity-enhancement-suite)** — If you enjoy Gemini-chan or the suite, a ⭐ **Star** is always appreciated!
