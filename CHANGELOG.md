# Changelog

All notable changes to **Eve Craft** are documented in this file.

## [1.0.5-alpha] - 2026-12-07

### English

#### Added
- **Character Re-authorization (EVE SSO):** Added a **Re-authorize** action in Manage Accounts to refresh tokens or grant updated ESI scopes without deleting local character data.
- **Diagnostics & File Logging:** Added structured file logging with automatic crash capture (tokens and secrets are sanitized), a **File → Open Logs Folder** menu item, and a **Diagnostics & Logging** section in Application Settings with an instant verbose debug toggle.
- **Full EN/RU Localization for Auth & Sync:** Localized the Add Character, Manage Accounts, EVE SSO callback, and ESI character sync status dialogs.

#### Improved
- **Light Theme Readability:** Improved contrast and theme-aware control styling across the light theme.
- **Industry Profiles Dropdowns:** Added full-name tooltips and prevented truncation of long structure rig names in the Industry Profile editor.

#### Fixed
- **Character ESI Sync & Caching:** Fixed ESI cache expiration and `ETag` handling bugs during character authentication and data synchronization.
- **Blueprints Tab:** Removed empty and redundant tooltips on the ME/TE inputs.

### Русский

#### Новое
- **Повторная авторизация персонажа (EVE SSO):** в окне «Управление аккаунтами» появилась кнопка **Переавторизовать** — позволяет обновить токен и выдать новые права (scopes) ESI без удаления локальных данных персонажа.
- **Логирование и диагностика:** добавлена запись структурированных логов в файл с перехватом критических сбоев (токены и секреты автоматически скрываются), пункт меню **Файл → Открыть папку логов** и переключатель подробного debug-логирования в настройках (применяется без перезапуска).
- **Полная локализация EN / RU:** переведены окна добавления персонажа, управления аккаунтами, страница завершения EVE SSO и статусы синхронизации ESI.

#### Улучшено
- **Светлая тема:** повышена контрастность и читаемость элементов интерфейса в светлой теме.
- **Профили структур:** исправлено обрезание длинных названий ригов в выпадающем списке и добавлены всплывающие подсказки с полным названием.

#### Исправлено
- **Синхронизация и кэш ESI:** исправлены ошибки обработки кэша и `ETag` при авторизации и обновлении данных персонажа.
- **Вкладка «Чертежи»:** убраны пустые и дублирующиеся всплывающие подсказки у полей ME/TE.

## [1.0.4-alpha] - 2026-12-07

### Added
- Seamless in-app automatic updates powered by **Velopack** (delta updates on Windows, macOS Apple Silicon, and Linux).
- Update notification banner in the main window, dedicated **Updates** dialog with release notes and progress bar, and **Check for Updates** menu/settings actions.
- Option to opt in/out of pre-release (Alpha/Beta) update channels in Application Settings.
- Cross-platform release packaging for **Windows x64**, **macOS (Apple Silicon)**, and **Linux x64**.

### Highlights
- Full EVE Online industry calculator (Blueprints DAG, Manufacturing Analyzer, Invention, Reactions, Copying, T2/T3 & Faction BPCs).
- Industry Profiles with 9 work types, structure search, and official CCP SDE rig filters.
- Market integration (CCP ESI + Fuzzwork) with 11 price types and Price Profiles.
- LP Store analyzer, Mining, Planetary Interaction (PI), Shopping List, Convert to Ore solver, and EVE SSO character/corporation management.
