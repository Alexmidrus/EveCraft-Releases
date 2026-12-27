(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const modal = $('#modal'), motion = $('#motion'), menu = $('#menu');
  const topbar = $('#topbar'), progress = $('#progress');
  const languages = $('#languages'), reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let english = false, paused = reduced.matches, visible = true;
  const local = (ru, en) => english ? en : ru;
  const title = document.title, description = $('meta[name=description]');
  const originalDescription = description.content;
  const translations = Array.from(all('[data-en]'), node => [node, node.textContent]);

  // Per-block screenshot galleries (RU & EN screens are automatically resolved by active language)
  const galleries = {
    main: [
      { key: 'main', ru: 'Главное окно Eve Craft', en: 'Eve Craft main window' }
    ],
    prices: [
      { key: 'prices-profile', ru: 'Настройка профиля цен и логистики', en: 'Price profile & hauling setup' },
      { key: 'prices', ru: 'Таблица актуальных цен по профилю', en: 'Live price table for active profile' }
    ],
    blueprints: [
      { key: 'blueprints', ru: 'Детальный расчёт чертежа (Ishtar Blueprint)', en: 'Detailed blueprint breakdown (Ishtar Blueprint)' }
    ],
    analyzer: [
      { key: 'analyzer', ru: 'Массовый анализатор с ликвидностью и графиком продаж', en: 'Batch analyzer with liquidity & sales chart' }
    ],
    projects: [
      { key: 'proj-jobs', ru: 'Дерево задач, линии и пилоты', en: 'Job tree, lines & pilot assignments' },
      { key: 'proj-logistics', ru: 'Логистика: кому, куда и сколько передать', en: 'Logistics: materials & station transfers' },
      { key: 'proj-materials', ru: 'Список покупок и нехватка материалов', en: 'Shopping list & missing materials' },
      { key: 'proj-finance', ru: 'Экономика проекта и безубыточная цена', en: 'Project economics & break-even price' }
    ],
    sde: [
      { key: 'sde', ru: 'Автоматическая синхронизация CCP SDE', en: 'Automatic CCP SDE synchronization' }
    ]
  };

  function label(node, text) {
    node.setAttribute('aria-label', text);
    node.title = text;
  }

  function syncMotion() {
    motion.classList.toggle('paused', paused);
    document.body.classList.toggle('motion-paused', paused);
    label(motion, paused ? local('Включить анимацию','Play animation') :
      local('Приостановить анимацию','Pause animation'));
    window.playFlow?.(visible && !paused && !document.hidden && !modal.open);
  }

  function zoom(big) {
    $('.scroll').classList.toggle('big', big);
    $('#actual').textContent = big ? local('Вписать в окно','Fit to window') : local('Увеличить','Zoom in');
    $('.scroll').scrollTo(0, 0);
  }

  let activeGallery = 'main';
  let currentSlide = 0;

  function showModalSlide(galleryName, index, animate) {
    const list = galleries[galleryName] || galleries.main;
    activeGallery = galleries[galleryName] ? galleryName : 'main';
    currentSlide = (index + list.length) % list.length;
    const item = list[currentSlide];
    const lang = document.documentElement.lang;
    const caption = english ? item.en : item.ru;
    const img = $('.scroll img');
    const nextSrc = 'assets/screens/' + lang + '-' + item.key + '.png';
    if (animate && img.getAttribute('src') !== nextSrc && !reduced.matches) {
      img.classList.add('switching');
      img.onload = () => img.classList.remove('switching');
      img.onerror = () => img.classList.remove('switching');
    } else {
      img.classList.remove('switching');
    }
    img.src = nextSrc;
    img.alt = caption;
    $('#screen-name').textContent = caption;
    const multi = list.length > 1;
    $('#prev').hidden = !multi;
    $('#next').hidden = !multi;
    $('#position').hidden = !multi;
    if (multi) $('#position').textContent = (currentSlide + 1) + ' / ' + list.length;
    zoom(false);
  }

  function setCardSlide(article, index, animate) {
    const gName = article.dataset.gallery;
    const list = galleries[gName];
    if (!list) return;
    const idx = (index + list.length) % list.length;
    const item = list[idx];
    const lang = document.documentElement.lang;
    const caption = english ? item.en : item.ru;
    const trigger = article.querySelector('.shot-frame');
    const img = trigger.querySelector('img');
    const nextSrc = 'assets/screens/' + lang + '-' + item.key + '.png';
    trigger.dataset.slide = String(idx);
    if (animate && img.getAttribute('src') !== nextSrc && !reduced.matches) {
      img.classList.add('switching');
      img.onload = () => img.classList.remove('switching');
      img.onerror = () => img.classList.remove('switching');
    } else {
      img.classList.remove('switching');
    }
    img.src = nextSrc;
    img.alt = caption;
    const capEl = article.querySelector('.shot-caption');
    if (capEl) capEl.textContent = caption;
    const counter = article.querySelector('.shot-counter');
    if (counter) counter.textContent = (idx + 1) + ' / ' + list.length;
  }

  // Smooth top-layer exit fallback for browsers without overlay / discrete display transitions
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }
  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }
  async function closeModal() {
    if (!modal.open || modal.hasAttribute('data-closing')) return;
    if (!supportsTopLayerExit()) {
      modal.setAttribute('data-closing', '');
      const animations = modal.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map(a => a.finished)),
          new Promise(r => setTimeout(r, 400))
        ]);
      }
      if (!modal.hasAttribute('data-closing')) return;
      modal.removeAttribute('data-closing');
    }
    modal.close();
  }

  // OS detection & per-OS installer mapping
  const osAssets = {
    win: { file: 'EveCraftApp-win-Setup.exe', label: 'Windows' },
    mac: { file: 'EveCraftApp-osx-Setup.pkg', label: 'macOS' },
    linux: { file: 'EveCraftApp.AppImage', label: 'Linux' }
  };
  const ua = (navigator.userAgent || '').toLowerCase();
  const isMobileOs = /android|iphone|ipad|ipod/.test(ua);
  const platform = (navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || '').toLowerCase();
  const osKey = isMobileOs ? null : (platform.includes('win') ? 'win' : (platform.includes('mac') ? 'mac' : (platform.includes('linux') ? 'linux' : null)));

  function updateHeroDownloadLabel() {
    const labelEl = $('#hero-download-label');
    if (!labelEl) return;
    if (osKey && osAssets[osKey]) {
      const osName = osAssets[osKey].label;
      labelEl.textContent = local('Скачать для ' + osName, 'Download for ' + osName);
    } else {
      labelEl.textContent = local('Скачать Eve Craft', 'Download Eve Craft');
    }
  }

  function translate(code) {
    english = code === 'en';
    document.documentElement.lang = code;
    document.title = local(title, 'Eve Craft — Industry calculator for EVE Online');
    description.content = local(originalDescription,
      'Choose what to build in EVE Online, compare profit per hour and plan production and purchases across your team.');
    translations.forEach(([node, ru]) => node.textContent = local(ru, node.dataset.en));
    updateHeroDownloadLabel();

    // Update hero app screenshot
    const heroImg = $('.app img');
    if (heroImg) {
      heroImg.src = 'assets/screens/' + code + '-main.png';
      heroImg.alt = english ? galleries.main[0].en : galleries.main[0].ru;
    }

    // Update all per-block showcase galleries to the selected language
    all('.showcase[data-gallery]').forEach(article => {
      const trigger = article.querySelector('.shot-frame');
      const idx = Number(trigger?.dataset.slide || 0);
      setCardSlide(article, idx, false);
    });
    all('.shot-nav[data-dir="-1"]').forEach(btn => label(btn, local('Предыдущий слайд','Previous slide')));
    all('.shot-nav[data-dir="1"]').forEach(btn => label(btn, local('Следующий слайд','Next slide')));

    if (modal.open) showModalSlide(activeGallery, currentSlide, false);

    label($('#prev'),local('Предыдущий снимок','Previous screenshot'));
    label($('#next'),local('Следующий снимок','Next screenshot'));
    $('#lcode').textContent = code.toUpperCase();
    label($('#lang'), local('Язык','Language'));
    label($('#close'), local('Закрыть','Close'));
    label(menu, local('Меню','Menu'));
    $('#nav').setAttribute('aria-label', menu.title);
    label($('.app'), local('Смотреть интерфейс','View interface'));
    modal.setAttribute('aria-label', local('Интерфейс Eve Craft','Eve Craft interface'));
    syncMotion();
    zoom(false);
  }

  function toggleMenu(on) {
    $('#nav').classList.toggle('open', on);
    menu.setAttribute('aria-expanded', on);
  }
  function toggleLang(on) {
    languages.hidden = !on;
    $('#lang').setAttribute('aria-expanded', on);
  }

  document.addEventListener('click', event => {
    const el = event.target;
    toggleMenu(!!el.closest('#menu') && !$('#nav').classList.contains('open'));
    toggleLang(!!el.closest('#lang') && languages.hidden);
    if (el.closest('#languages button')) {
      try { localStorage.setItem('evecraft_lang', el.lang); } catch {}
      translate(el.lang);
      $('#lang').focus();
    }
    const navBtn = el.closest('.shot-nav');
    if (navBtn) {
      const article = navBtn.closest('.showcase[data-gallery]');
      const trigger = article?.querySelector('.shot-frame');
      if (article && trigger) {
        const dir = Number(navBtn.dataset.dir || 1);
        setCardSlide(article, Number(trigger.dataset.slide || 0) + dir, true);
      }
      return;
    }
    const trigger = el.closest('.zoom-trigger');
    if (trigger) {
      modal.removeAttribute('data-closing');
      const gName = trigger.dataset.gallery || trigger.dataset.screen || 'main';
      const slideIdx = Number(trigger.dataset.slide || 0);
      showModalSlide(gName, slideIdx, false);
      modal.showModal();
      syncMotion();
    }
    if (el.closest('#prev')) showModalSlide(activeGallery, currentSlide - 1, true);
    if (el.closest('#next')) showModalSlide(activeGallery, currentSlide + 1, true);
    if (el === modal || el.closest('#close')) closeModal();
    if (el.closest('#actual, .scroll img')) zoom(!$('.scroll').classList.contains('big'));
    if (el.closest('#motion')) {
      paused = !paused;
      syncMotion();
    }
  });

  modal.addEventListener('cancel', event => {
    event.preventDefault();
    closeModal();
  });

  document.addEventListener('keydown', event => {
    if (modal.open && !$('.scroll').classList.contains('big')) {
      const list = galleries[activeGallery] || galleries.main;
      if (list.length > 1) {
        if (event.key === 'ArrowLeft') showModalSlide(activeGallery, currentSlide - 1, true);
        if (event.key === 'ArrowRight') showModalSlide(activeGallery, currentSlide + 1, true);
      }
    }
    if (event.key !== 'Escape') return;
    if (!languages.hidden) $('#lang').focus();
    if ($('#nav').classList.contains('open')) menu.focus();
    toggleMenu(false);
    toggleLang(false);
  });

  menu.addEventListener('click', () => {
    if (!$('#nav').classList.contains('open')) requestAnimationFrame(() => $('#nav a').focus());
  });
  modal.addEventListener('close', syncMotion);
  reduced.addEventListener('change', () => { paused = reduced.matches; syncMotion(); });
  document.addEventListener('visibilitychange', syncMotion);

  // Pause hero canvas when offscreen
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  }).observe($('.stage'));

  // Sticky topbar + scroll progress fallback
  const nativeScrollTimeline = CSS.supports?.('animation-timeline', 'scroll()');
  function onScroll() {
    topbar.classList.toggle('scrolled', window.scrollY > 36);
    if (!nativeScrollTimeline && progress && !reduced.matches) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.style.transform = 'scaleX(' + ratio + ')';
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active nav link highlight
  const navLinks = Array.from(all('#nav a[href^="#"]'));
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if (sections.length) {
    const navObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = '#' + entry.target.id;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
      }
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(sec => navObserver.observe(sec));
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) navLinks.forEach(a => a.classList.remove('active'));
    }, { threshold: 0.5 }).observe($('#overview'));
  }

  // Reveal-on-scroll observer (progressive enhancement)
  document.documentElement.classList.add('js-reveal');
  const revealNodes = all('[data-reveal]');
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.06, rootMargin: '0px 0px -12px 0px' });
  revealNodes.forEach(node => revealObserver.observe(node));

  // Download glow activation
  const downloadBand = $('#download');
  if (downloadBand) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) downloadBand.classList.add('in-view');
    }, { threshold: 0.2 }).observe(downloadBand);
  }

  // Highlight user's current OS & bind direct hero download link
  const heroDownload = $('#hero-download');
  const setDownloadUrls = (tag, assetsMap) => {
    all('.sys-card[data-asset]').forEach(card => {
      const asset = card.dataset.asset;
      const url = assetsMap?.[asset] || ('https://github.com/Alexmidrus/EveCraft-Releases/releases/download/' + tag + '/' + asset);
      card.href = url;
    });
    if (heroDownload) {
      if (osKey && osAssets[osKey]) {
        const file = osAssets[osKey].file;
        heroDownload.href = assetsMap?.[file] || ('https://github.com/Alexmidrus/EveCraft-Releases/releases/download/' + tag + '/' + file);
      } else {
        heroDownload.href = '#download';
      }
    }
  };
  if (osKey) {
    const card = $('.sys-card[data-os="' + osKey + '"]');
    if (card) card.classList.add('is-current');
  }
  setDownloadUrls('v1.11.2-alpha', null);

  // Always check latest GitHub release on load (short 3-minute session cache to avoid rate limits)
  (async () => {
    const cacheKey = 'evecraft_latest_release';
    const applyRelease = data => {
      if (!data?.tag) return;
      const verEl = $('#app-version');
      if (verEl) verEl.textContent = data.tag;
      setDownloadUrls(data.tag, data.assets);
    };
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
      if (cached && Date.now() - cached.ts < 180000) {
        applyRelease(cached);
        return;
      }
      const res = await fetch('https://api.github.com/repos/Alexmidrus/EveCraft-Releases/releases?per_page=1', { cache: 'no-store' });
      if (!res.ok) return;
      const list = await res.json();
      const rel = Array.isArray(list) ? list[0] : null;
      if (!rel?.tag_name) return;
      const assets = {};
      for (const a of (rel.assets || [])) assets[a.name] = a.browser_download_url;
      const payload = { tag: rel.tag_name, assets, ts: Date.now() };
      sessionStorage.setItem(cacheKey, JSON.stringify(payload));
      applyRelease(payload);
    } catch {}
  })();

  // Auto-detect system language (respect manual override in localStorage)
  let initialLang = null;
  try { initialLang = localStorage.getItem('evecraft_lang'); } catch {}
  if (initialLang !== 'ru' && initialLang !== 'en') {
    const sysLangs = navigator.languages?.length ? navigator.languages : [navigator.language || 'en'];
    const primary = String(sysLangs[0] || 'en').toLowerCase();
    initialLang = primary.startsWith('ru') ? 'ru' : 'en';
  }
  translate(initialLang);
})();
