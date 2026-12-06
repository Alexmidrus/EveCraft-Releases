<div align="center">
  <img src="assets/logo.png" alt="Eve Craft Logo" width="96" height="96" />
  <h1>Eve Craft</h1>
  <p><strong>Fast, cross-platform EVE Online industry, invention, reactions, LP Store, and market calculator</strong></p>

  <p>
    <a href="https://alexmidrus.github.io/EveCraft-Releases/">Website & Download</a> •
    <a href="https://github.com/Alexmidrus/EveCraft-Releases/releases">Latest Releases</a> •
    <a href="CHANGELOG.md">Changelog</a> •
    <a href="https://github.com/Alexmidrus/EveCraft-Releases/issues">Report a Bug</a> •
    <a href="README.ru.md">Русская версия</a>
  </p>

  <p>
    <img src="https://img.shields.io/github/v/release/Alexmidrus/EveCraft-Releases?include_prereleases&style=flat-square&color=383838&labelColor=202020" alt="Latest Release" />
    <img src="https://img.shields.io/badge/platforms-Windows%20%7C%20macOS%20%7C%20Linux-383838?style=flat-square&labelColor=202020" alt="Platforms" />
    <img src="https://img.shields.io/badge/updates-Velopack%20Auto--Update-22c55e?style=flat-square&labelColor=202020" alt="Auto Updates" />
  </p>
</div>

---

## Download & Install

Grab the latest build from the **[Download Page](https://alexmidrus.github.io/EveCraft-Releases/)** or **[GitHub Releases](https://github.com/Alexmidrus/EveCraft-Releases/releases)**. No separate .NET runtime or administrator privileges required.

| Platform | File | Notes |
|---|---|---|
| **Windows (x64)** | `EveCraftApp-win-Setup.exe` | Installs to user profile (`%LOCALAPPDATA%\EveCraftApp`), creates Start Menu & Desktop shortcuts, supports silent delta updates. |
| **macOS (Apple Silicon)** | `EveCraftApp-osx-Setup.pkg` | Native ARM64 build. A portable `EveCraftApp-osx-Portable.zip` bundle is also provided. |
| **Linux (x64)** | `EveCraftApp-linux.AppImage` | Run `chmod +x EveCraftApp-linux.AppImage` and launch directly. Supports in-place self-updates. |

Verify download integrity against `SHA256SUMS.txt` attached to every release.

---

## Key Features

- **Topological DAG Industry Calculator** — Calculates multi-stage T1, T2, T3, Capital, and Reaction chains with full batch aggregation, excess tracking, Build/Buy decisions, EIV, Job Fees, copying, and invention (verified 1-to-1 against the EVE Online client).
- **Production Analyzer** — High-speed parallel scanning across all 4,000+ publishable blueprints in memory, with optimal decryptor selection, 30-day market demand/liquidity scoring, and customizable columns.
- **Industry Profiles** — Configure up to 9 distinct industry work types across NPC stations and Upwell structures with official CCP SDE rig filters and public structure discovery.
- **Market & Price Profiles** — Integrated CCP ESI & Fuzzwork pricing with 11 price types (including Split Price) and per-category Price Profiles.
- **LP Store Analyzer** — Live ISK/LP calculation, 30-day liquidity and turnover analysis, spike detection, and required BPC/tag breakdown.
- **Mining, Planetary Interaction (PI), Shopping List & Convert to Ore** — Built-in linear optimizer for mineral-to-ore conversion, multibuy export, and EVE SSO character/corporation asset & blueprint trees.
- **Seamless Auto-Updates** — Powered by **Velopack**: check for updates inside Eve Craft, download compact delta packages, and restart directly into the new version without uninstalling or losing data.
- **Local-First & Bilingual** — Instant EN / RU switching, neutral dark & light themes, and all databases stored locally on your machine.

---

## First-Run Notes (Unsigned Builds)

Eve Craft is an independent community tool currently distributed without paid EV/Apple Developer code-signing certificates:

- **Windows (SmartScreen):** On the very first install, Windows Defender SmartScreen may show *"Windows protected your PC"*. Click **More info → Run anyway**. Subsequent in-app updates are applied automatically without repeating installation.
- **macOS (Gatekeeper):** If macOS warns that the developer cannot be verified, right-click the app/installer → **Open**, or allow it in **System Settings → Privacy & Security**.

---

## Where Your Data Is Stored

All user settings, characters, blueprints, industry profiles, and cached SQLite databases (`sde.sqlite`, `market.sqlite`, `user.sqlite`) are stored **outside** the application installation directory and are preserved across updates:

- **Windows:** `%LOCALAPPDATA%\EveCraft\data\`
- **macOS:** `~/Library/Application Support/EveCraft/data/`
- **Linux:** `~/.local/share/EveCraft/data/`

---

## Legal & Disclaimer

This repository hosts compiled releases, documentation, and issue tracking for **Eve Craft**. Source code is proprietary (see [LICENSE](LICENSE)).

EVE Online and the EVE logo are the registered trademarks of CCP hf. All rights are reserved worldwide. All other trademarks are the property of their respective owners. CCP hf. has granted permission to use EVE Online and all associated logos and designs for promotional and information purposes on this project, but does not endorse, and is not in any way affiliated with, Eve Craft.
