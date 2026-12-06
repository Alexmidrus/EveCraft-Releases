(() => {
  const REPO = "Alexmidrus/EveCraft-Releases";
  const RELEASES_URL = `https://github.com/${REPO}/releases`;

  const I18N = {
    en: {
      navFeatures: "Features",
      navInstall: "Install & Updates",
      navFaq: "FAQ",
      navReleases: "Releases",
      navIssues: "Issues",
      loadingRelease: "Checking latest release...",
      heroCrossPlatform: "Windows · macOS · Linux",
      heroTitle: "Precision EVE Online Industry & Market Calculator",
      heroSubtitle:
        "Built as a fast, modern cross-platform desktop tool for manufacturing, invention, reactions, LP Store, mining, PI, and live market analysis — with verified in-game formulas and seamless Velopack auto-updates.",
      downloadLatest: "Download Latest Release",
      downloadForWin: "Download for Windows (x64)",
      downloadForMac: "Download for macOS (Apple Silicon)",
      downloadForLinux: "Download for Linux (x64)",
      allReleasesBtn: "All Releases & Changelog",
      verifyChecksums: "Checksums",
      releaseFootnoteDefault:
        "No .NET runtime or administrator privileges required. Updates automatically in-app.",
      releaseNotPublished: "First public build coming soon — check GitHub Releases.",
      featuresTitle: "Built for Serious Industrialists",
      featuresLead:
        "Zero SQL queries inside calculation loops. All 4,000+ blueprints and market snapshots live in memory for instant recalculation.",
      f1Title: "Topological DAG Blueprints",
      f1Desc:
        "Aggregates 100% of intermediate component and reaction demand across the entire production tree before computing runs, excess, Build/Buy decisions, EIV, and Job Fees.",
      f2Title: "Industry Profiles & SDE Rigs",
      f2Desc:
        "Assign up to 9 industry work types to dedicated NPC stations or Upwell structures with official CCP SDE rig filters and ESI public facility discovery.",
      f3Title: "Production Analyzer",
      f3Desc:
        "Parallel multi-core scanning across all publishable blueprints with optimal decryptor selection, 30-day market demand, liquidity grades, and customizable columns.",
      f4Title: "ESI + Fuzzwork & Price Profiles",
      f4Desc:
        "Supports all 11 classic price types including Split Price, custom category-based Price Profiles, and strict compliance with CCP ESI caching and rate limits.",
      f5Title: "LP Store, PI, Mining & Ore Solver",
      f5Desc:
        "Analyze LP offers with 30-day turnover and spike detection, manage Mining & Planetary Interaction, export Shopping Lists, and run the built-in Convert to Ore optimizer.",
      f6Title: "Seamless Auto-Updates & Privacy",
      f6Desc:
        "Compact Velopack delta updates keep Eve Craft current in two clicks without re-installing. All SQLite databases and EVE SSO tokens stay strictly local on your machine.",
      installTitle: "Installation & Seamless Updates",
      installLead:
        "Install once on your platform. Every future release is delivered directly inside Eve Craft via compact delta patches.",
      winTitle: "One-Click Setup",
      winStep1: "Download and run <code>EveCraftApp-win-Setup.exe</code>.",
      winStep2:
        "If SmartScreen appears on first install, click <strong>More info → Run anyway</strong>.",
      winStep3:
        "Future updates download in-app and restart cleanly — no reinstall needed.",
      macTitle: "Native ARM64 App",
      macStep1:
        "Download <code>EveCraftApp-osx-Setup.pkg</code> (or portable <code>.zip</code>).",
      macStep2:
        "If Gatekeeper warns about an unsigned app, right-click → <strong>Open</strong> (or allow in Privacy & Security).",
      macStep3:
        "Eve Craft updates its app bundle in-place from within the app.",
      linuxTitle: "Self-Updating AppImage",
      linuxStep1: "Download <code>EveCraftApp-linux.AppImage</code>.",
      linuxStep2:
        "Run <code>chmod +x EveCraftApp-linux.AppImage</code> and launch.",
      linuxStep3:
        "In-app updates atomically replace the AppImage and relaunch.",
      faqTitle: "Frequently Asked Questions",
      faq1Q: "Will updating overwrite my characters, profiles, or settings?",
      faq1A:
        "No. Eve Craft stores its three SQLite databases (<code>sde.sqlite</code>, <code>market.sqlite</code>, <code>user.sqlite</code>) completely outside the application installation folder (<code>%LOCALAPPDATA%\\EveCraft\\data</code> on Windows, <code>~/Library/Application Support/EveCraft/data</code> on macOS, <code>~/.local/share/EveCraft/data</code> on Linux).",
      faq2Q: "Why does Windows SmartScreen or macOS Gatekeeper show a warning?",
      faq2A:
        "Eve Craft is a free community project distributed without paid code-signing certificates. Every release includes <code>SHA256SUMS.txt</code> so you can verify file integrity.",
      faq3Q: "Does Eve Craft send my data or telemetry anywhere?",
      faq3A:
        "Never. Network requests go only to official CCP ESI, CCP SDE, EVE Image Server, Fuzzwork Market API, and GitHub Releases (for update checks, which you can disable in Settings).",
      faq4Q: "Where can I report bugs or suggest features?",
      faq4A:
        'Open a structured ticket in the <a href="https://github.com/Alexmidrus/EveCraft-Releases/issues" target="_blank" rel="noopener">GitHub Issues</a> tracker with your OS and Eve Craft version.',
      footerLicense: "License",
      ccpDisclaimer:
        "EVE Online and the EVE logo are the registered trademarks of CCP hf. All rights are reserved worldwide. Eve Craft is an independent third-party tool and is not endorsed by or affiliated with CCP hf."
    },
    ru: {
      navFeatures: "Возможности",
      navInstall: "Установка и обновления",
      navFaq: "Вопросы",
      navReleases: "Релизы",
      navIssues: "Баг-трекер",
      loadingRelease: "Загрузка последнего релиза...",
      heroCrossPlatform: "Windows · macOS · Linux",
      heroTitle: "Точный калькулятор производства и рынка для EVE Online",
      heroSubtitle:
        "Быстрое кроссплатформенное десктоп-приложение для производства, инвента, реакций, LP Store, майнинга, планетарки и анализа рынка — с формулами, сверенными с клиентом игры, и бесшовным автообновлением через Velopack.",
      downloadLatest: "Скачать последнюю версию",
      downloadForWin: "Скачать для Windows (x64)",
      downloadForMac: "Скачать для macOS (Apple Silicon)",
      downloadForLinux: "Скачать для Linux (x64)",
      allReleasesBtn: "Все релизы и Changelog",
      verifyChecksums: "Контрольные суммы",
      releaseFootnoteDefault:
        "Установка .NET и права администратора не требуются. Приложение обновляется само.",
      releaseNotPublished: "Первый публичный релиз скоро появится в разделе GitHub Releases.",
      featuresTitle: "Создано для промышленников EVE Online",
      featuresLead:
        "Ноль SQL-запросов внутри расчётных циклов. Все 4 000+ чертежей и рыночные снапшоты работают в памяти для мгновенного пересчёта.",
      f1Title: "Топологический DAG чертежей",
      f1Desc:
        "Собирает 100% потребности в промежуточных компонентах и реакциях по всему дереву до расчёта прогонов, излишков, Build/Buy, EIV и Job Fee.",
      f2Title: "Профили структур и риги из SDE",
      f2Desc:
        "Настройка 9 видов индустриальных работ на NPC-станциях и структурах Upwell с официальными фильтрами ригов CCP SDE и поиском структур.",
      f3Title: "Анализ производства",
      f3Desc:
        "Многопоточный расчёт по всем производимым чертежам с подбором оптимальных декрипторов, оценкой 30-дневного спроса, ликвидности и гибкими колонками.",
      f4Title: "ESI + Fuzzwork и профили цен",
      f4Desc:
        "Все 11 классических типов цен (включая Split Price), настраиваемые Price Profiles по категориям и строгое соблюдение кэшей и лимитов CCP ESI.",
      f5Title: "LP Store, PI, майнинг и Convert to Ore",
      f5Desc:
        "Анализ офферов LP с 30-дневным оборотом и детектором перегрева, модули Mining и PI, список покупок и встроенный оптимизатор закупки руды.",
      f6Title: "Бесшовные автообновления и приватность",
      f6Desc:
        "Компактные delta-обновления Velopack обновляют Eve Craft в два клика без переустановки. Все базы SQLite и токены EVE SSO хранятся только у вас на ПК.",
      installTitle: "Установка и автообновление",
      installLead:
        "Установите приложение один раз. Все следующие версии приходят прямо внутри Eve Craft в виде компактных дельта-патчей.",
      winTitle: "Установка в один клик",
      winStep1: "Скачайте и запустите <code>EveCraftApp-win-Setup.exe</code>.",
      winStep2:
        "Если при первом запуске появится SmartScreen, нажмите <strong>Подробнее → Выполнить в любом случае</strong>.",
      winStep3:
        "Дальнейшие обновления скачиваются внутри программы и применяются с перезапуском без переустановки.",
      macTitle: "Нативное приложение ARM64",
      macStep1:
        "Скачайте <code>EveCraftApp-osx-Setup.pkg</code> (или портативный <code>.zip</code>).",
      macStep2:
        "Если Gatekeeper предупреждает о непроверенном разработчике, откройте через <strong>правый клик → Открыть</strong> (или в Настройках → Конфиденциальность).",
      macStep3:
        "Eve Craft обновляет .app-пакет на месте прямо из интерфейса программы.",
      linuxTitle: "Самообновляемый AppImage",
      linuxStep1: "Скачайте <code>EveCraftApp-linux.AppImage</code>.",
      linuxStep2:
        "Выполните <code>chmod +x EveCraftApp-linux.AppImage</code> и запустите файл.",
      linuxStep3:
        "Обновление внутри программы атомарно заменяет AppImage и перезапускает клиент.",
      faqTitle: "Частые вопросы",
      faq1Q: "Сохранятся ли персонажи, профили структур и настройки при обновлении?",
      faq1A:
        "Да. Три базы SQLite (<code>sde.sqlite</code>, <code>market.sqlite</code>, <code>user.sqlite</code>) хранятся отдельно от папки установки (<code>%LOCALAPPDATA%\\EveCraft\\data</code> в Windows, <code>~/Library/Application Support/EveCraft/data</code> в macOS, <code>~/.local/share/EveCraft/data</code> в Linux).",
      faq2Q: "Почему Windows SmartScreen или macOS Gatekeeper показывают предупреждение?",
      faq2A:
        "Eve Craft — бесплатный инструмент сообщества без платных сертификатов подписи кода. К каждому релизу прикладывается <code>SHA256SUMS.txt</code> для проверки целостности файлов.",
      faq3Q: "Отправляет ли приложение телеметрию или мои данные на сторонние серверы?",
      faq3A:
        "Нет. Сетевые запросы идут только к официальному CCP ESI, CCP SDE, EVE Image Server, Fuzzwork Market API и GitHub Releases (проверку обновлений можно отключить в настройках).",
      faq4Q: "Куда сообщать об ошибках и идеях?",
      faq4A:
        'Создайте обращение в <a href="https://github.com/Alexmidrus/EveCraft-Releases/issues" target="_blank" rel="noopener">GitHub Issues</a>, указав вашу ОС и версию Eve Craft.',
      footerLicense: "Лицензия",
      ccpDisclaimer:
        "EVE Online и логотип EVE являются зарегистрированными товарными знаками CCP hf. Все права защищены. Eve Craft — независимый инструмент сообщества и не аффилирован с CCP hf."
    }
  };

  let currentLang = detectInitialLang();
  let latestRelease = null;
  const detectedOs = detectOs();

  function detectInitialLang() {
    const saved = localStorage.getItem("evecraft.lang");
    if (saved === "ru" || saved === "en") return saved;
    return (navigator.language || "").toLowerCase().startsWith("ru") ? "ru" : "en";
  }

  function detectOs() {
    const ua = (navigator.userAgent || "").toLowerCase();
    const plat = (navigator.platform || "").toLowerCase();
    if (ua.includes("win") || plat.includes("win")) return "win";
    if (ua.includes("mac") || plat.includes("mac")) return "mac";
    if (ua.includes("linux") || plat.includes("linux")) return "linux";
    return "win";
  }

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("evecraft.lang", lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    renderReleaseState();
  }

  function pickAsset(assets, predicate) {
    return (assets || []).find(predicate) || null;
  }

  function renderReleaseState() {
    const dict = I18N[currentLang];
    const badge = document.getElementById("release-badge");
    const primaryBtn = document.getElementById("primary-download-btn");
    const primaryLabel = document.getElementById("primary-download-label");
    const primaryMeta = document.getElementById("primary-download-meta");
    const footnote = document.getElementById("release-footnote");

    ["win", "mac", "linux"].forEach((id) => {
      document.getElementById(`dl-${id}`)?.classList.toggle("detected", id === detectedOs);
    });

    if (!latestRelease) {
      badge.textContent = "v1.0.3-alpha";
      primaryBtn.href = RELEASES_URL;
      primaryLabel.textContent = dict.downloadLatest;
      primaryMeta.textContent = "";
      footnote.textContent = dict.releaseNotPublished;
      return;
    }

    const assets = latestRelease.assets || [];
    const winAsset = pickAsset(assets, (a) => /win.*setup\.exe$/i.test(a.name) || /\.exe$/i.test(a.name));
    const macAsset = pickAsset(assets, (a) => /osx.*setup\.pkg$/i.test(a.name) || /\.pkg$/i.test(a.name))
      || pickAsset(assets, (a) => /osx.*\.zip$/i.test(a.name));
    const linuxAsset = pickAsset(assets, (a) => /\.AppImage$/i.test(a.name));
    const shaAsset = pickAsset(assets, (a) => a.name === "SHA256SUMS.txt");

    const tag = latestRelease.tag_name || "Latest";
    const pubDate = latestRelease.published_at
      ? new Date(latestRelease.published_at).toLocaleDateString(currentLang === "ru" ? "ru-RU" : "en-US", {
          year: "numeric",
          month: "short",
          day: "numeric"
        })
      : "";
    badge.textContent = pubDate ? `${tag} · ${pubDate}` : tag;

    const map = {
      win: { asset: winAsset, label: dict.downloadForWin, fallbackName: "Setup.exe" },
      mac: { asset: macAsset, label: dict.downloadForMac, fallbackName: "Setup.pkg" },
      linux: { asset: linuxAsset, label: dict.downloadForLinux, fallbackName: ".AppImage" }
    };

    const chosen = map[detectedOs] || map.win;
    primaryLabel.textContent = chosen.label;
    if (chosen.asset) {
      primaryBtn.href = chosen.asset.browser_download_url;
      primaryMeta.textContent = `${tag} · ${formatBytes(chosen.asset.size)}`;
    } else {
      primaryBtn.href = latestRelease.html_url || RELEASES_URL;
      primaryMeta.textContent = tag;
    }

    bindChip("dl-win", "dl-win-meta", winAsset, "Setup.exe");
    bindChip("dl-mac", "dl-mac-meta", macAsset, "Setup.pkg");
    bindChip("dl-linux", "dl-linux-meta", linuxAsset, ".AppImage");

    const shaEl = document.getElementById("dl-sha");
    if (shaEl) {
      shaEl.href = shaAsset ? shaAsset.browser_download_url : (latestRelease.html_url || RELEASES_URL);
    }

    footnote.textContent = dict.releaseFootnoteDefault;
  }

  function bindChip(linkId, metaId, asset, fallbackText) {
    const link = document.getElementById(linkId);
    const meta = document.getElementById(metaId);
    if (!link || !meta) return;
    if (asset) {
      link.href = asset.browser_download_url;
      meta.textContent = `${asset.name} (${formatBytes(asset.size)})`;
    } else {
      link.href = latestRelease?.html_url || RELEASES_URL;
      meta.textContent = fallbackText;
    }
  }

  async function fetchLatestRelease() {
    try {
      const resp = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!resp.ok) return;
      const list = await resp.json();
      if (Array.isArray(list) && list.length > 0) {
        // Prefer latest non-draft release (stable first if available, else newest prerelease)
        const nonDraft = list.filter((r) => !r.draft);
        latestRelease = nonDraft.find((r) => !r.prerelease) || nonDraft[0] || null;
        renderReleaseState();
      }
    } catch {
      // Keep graceful fallback links to GitHub Releases
    }
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  applyLanguage(currentLang);
  fetchLatestRelease();
})();
