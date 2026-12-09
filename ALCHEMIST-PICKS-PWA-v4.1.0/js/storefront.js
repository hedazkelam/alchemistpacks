'use strict';
/* ALCHEMIST PICKS v4.0.0 — Header, Storefront Catalog, Guides, Videos & Recommendations */

/* ======================================================================
   7. HEADER & STOREFRONT RENDERING
   ====================================================================== */
function getUnreadNotifCount() {
  return state.notifications.filter(n => !n.read).length;
}

/* Custom Alchemist Branded Default Avatars (v3.5.1) */
function getAlchemistAvatarSVG(role = 'member') {
  if (role === 'admin') {
    return `<svg class="alch-avatar-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3L27 8v7.5c0 6.8-4.7 11.9-11 13.5C9.7 27.4 5 22.3 5 15.5V8l11-5z" fill="var(--accent-soft)" stroke="var(--accent-bright)" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M11 18.5L13 12l3 3 3-3 2 6.5H11z" fill="var(--accent-bright)"/>
    </svg>`;
  }
  return `<svg class="alch-avatar-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" fill="var(--accent-soft)" stroke="var(--accent-bright)" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="16" cy="12.5" r="3.6" fill="var(--accent-bright)"/>
    <path d="M10 22.8c1.1-3.1 3.3-4.6 6-4.6s4.9 1.5 6 4.6" stroke="var(--accent-bright)" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`;
}

function renderHeader() {
  document.getElementById('hdr-tagline').textContent = t('tagline');
  document.getElementById('hdr-wishlist-label').textContent = t('wishlist');
  document.getElementById('hdr-wishlist-count').textContent = state.wishlist.length;
  document.getElementById('hdr-compare-label').textContent = t('compareShort');
  document.getElementById('hdr-install-pwa-label').textContent = t('installPwaShort');
  const coffeeHdrLbl = document.getElementById('hdr-coffee-label');
  if (coffeeHdrLbl) coffeeHdrLbl.textContent = t('coffeeHdrShort');
  const aiFabBtn = document.getElementById('open-ai-assistant-btn');
  const aiFabLbl = document.getElementById('ai-fab-label');
  if (aiFabBtn && aiFabLbl) {
    const isAdminView = uiState.view === 'admin';
    aiFabBtn.classList.toggle('is-admin-copilot', isAdminView);
    aiFabLbl.textContent = isAdminView ? t('admCopilotBtn') : t('aiFabLabel');
    aiFabBtn.setAttribute('aria-label', isAdminView ? t('admCopilotTitle') : t('aiModalTitle'));
  }

  // Row 1 Standard Global Auth (Compact Icon on Mobile + Custom Alchemist Avatar)
  const authBtn = document.getElementById('auth-header-btn');
  if (authBtn) {
    if (uiState.adminUnlocked && uiState.view === 'admin') {
      authBtn.className = 'auth-header-btn logged-in';
      authBtn.title = 'Admin';
      authBtn.innerHTML = `${getAlchemistAvatarSVG('admin')}<span class="auth-btn-label auth-name-txt">Admin</span><span class="auth-online-dot" aria-hidden="true"></span>`;
    } else if (state.currentUser) {
      const shortName = (state.currentUser.name || state.currentUser.email.split('@')[0]).slice(0, 12);
      authBtn.className = 'auth-header-btn logged-in';
      authBtn.title = shortName;
      authBtn.innerHTML = `${getAlchemistAvatarSVG('member')}<span class="auth-btn-label auth-name-txt">${escapeHtml(shortName)}</span><span class="auth-online-dot" aria-hidden="true"></span>`;
    } else {
      authBtn.className = 'auth-header-btn';
      authBtn.title = t('authHeaderBtn');
      authBtn.innerHTML = `
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
          <polyline points="10 17 15 12 10 7"></polyline>
          <line x1="15" y1="12" x2="3" y2="12"></line>
        </svg>
        <span class="auth-btn-label">${escapeHtml(t('authHeaderBtn'))}</span>
      `;
    }
  }

  // Row 1 Admin Toggle: ICON-ONLY on Storefront, clean compact "Site" pill in Admin
  const adminBtn = document.getElementById('admin-toggle-btn');
  const unread = getUnreadNotifCount();
  const stealth = !!(state.settings && state.settings.security && state.settings.security.stealthMode);
  if (uiState.view === 'storefront') {
    adminBtn.className = 'admin-toggle-btn is-icon-only' + (stealth ? ' hidden' : '');
    adminBtn.setAttribute('aria-label', t('adminAria'));
    adminBtn.title = t('adminAria');
    adminBtn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
        <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
        <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
        <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
      </svg>
      ${unread > 0 ? `<span class="notif-badge">${unread}</span>` : ''}
    `;
  } else {
    adminBtn.className = 'admin-toggle-btn is-site-mode';
    adminBtn.setAttribute('aria-label', t('siteBtn'));
    adminBtn.title = t('siteBtn');
    adminBtn.innerHTML = `
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
        <polyline points="9 22 9 12 15 12 15 22"></polyline>
      </svg>
      <span class="site-btn-label">${escapeHtml(t('siteBtn'))}</span>
    `;
  }

  // Active pill states
  document.querySelectorAll('[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
  document.querySelectorAll('[data-theme-set]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.themeSet === state.theme);
  });
  const themeCycleBtn = document.getElementById('hdr-theme-cycle-btn');
  if (themeCycleBtn) {
    const themeNames = { 'obsidian-gold': 'Obsidian Gold (Dark)', 'clean-studio': 'Clean Studio (Light)', 'deep-navy': 'Deep Navy' };
    const autoTag = isAutoThemeActive() ? ` · ${t('autoThemeActiveTag')}` : '';
    themeCycleBtn.title = `${t('themeSwitchAria')}: ${themeNames[state.theme] || state.theme}${autoTag}`;
    themeCycleBtn.setAttribute('aria-label', themeCycleBtn.title);
    themeCycleBtn.classList.toggle('is-auto-theme', isAutoThemeActive());
    if (state.theme === 'clean-studio') {
      themeCycleBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
    } else if (state.theme === 'deep-navy') {
      themeCycleBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4a7.5 7.5 0 1 0 7.5 11.2A6 6 0 0 1 13 4z" style="stroke: var(--info); fill: rgba(56, 189, 248, 0.16);"/><path d="M18 3v4M16 5h4" style="stroke: var(--accent-bright);"/><path d="M20.5 9.5v2.5M19.25 10.75h2.5" style="stroke: var(--accent-bright);"/></svg>`;
    } else {
      themeCycleBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }
  const qMenuBtn = document.getElementById('hdr-quick-menu-btn');
  if (qMenuBtn) {
    qMenuBtn.title = t('quickMenuTitle');
    qMenuBtn.setAttribute('aria-label', t('quickMenuTitle'));
  }
  const wishHdrBtn = document.getElementById('open-wishlist-btn');
  if (wishHdrBtn) {
    wishHdrBtn.title = t('wishlist');
    wishHdrBtn.setAttribute('aria-label', t('wishlist'));
  }
  const langCycleBtn = document.getElementById('hdr-lang-cycle-btn');
  const langCycleLbl = document.getElementById('hdr-lang-cycle-label');
  if (langCycleBtn && langCycleLbl) {
    const langCode = String(state.lang || 'fa').toUpperCase();
    langCycleLbl.textContent = langCode;
    langCycleBtn.title = `Language: ${langCode}`;
    langCycleBtn.setAttribute('aria-label', langCycleBtn.title);
  }
  const regCycleBtn = document.getElementById('hdr-region-cycle-btn');
  const regCycleLbl = document.getElementById('hdr-region-cycle-label');
  if (regCycleBtn && regCycleLbl) {
    regCycleLbl.textContent = state.region || 'Global';
    regCycleBtn.title = `${t('regionActive')} ${state.region || 'Global'}`;
    regCycleBtn.setAttribute('aria-label', regCycleBtn.title);
  }
  document.querySelectorAll('[data-region]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.region === state.region);
  });
}

function renderStorefrontStaticCopy() {
  const disclosureCopy = state.settings.customDisclosure.trim() || t('disclosureDefault');

  document.getElementById('hero-kicker').textContent = t('heroKicker');
  document.getElementById('hero-title').innerHTML = t('heroTitle');
  document.getElementById('hero-desc').textContent = t('heroDesc');
  document.getElementById('hero-quiz-btn').innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
    <span>${escapeHtml(t('heroQuiz'))}</span>`;
  document.getElementById('hero-browse-btn').textContent = t('heroBrowse');
  document.getElementById('hero-compare-btn').textContent = t('heroCompare');

  document.getElementById('hero-stats-card').innerHTML = `
    <div class="hero-stat-item"><div class="hero-stat-val">${state.products.length}+</div><div class="hero-stat-lbl">${escapeHtml(t('statProducts'))}</div></div>
    <div class="hero-stat-item"><div class="hero-stat-val">100%</div><div class="hero-stat-lbl">${escapeHtml(t('statHonesty'))}</div></div>
    <div class="hero-stat-item"><div class="hero-stat-val">PWA</div><div class="hero-stat-lbl">${escapeHtml(t('statOffline'))}</div></div>
    <div class="hero-stat-item"><div class="hero-stat-val">${escapeHtml(state.region)}</div><div class="hero-stat-lbl">${escapeHtml(t('statRegions'))}</div></div>
  `;

  document.getElementById('disclosure-title').textContent = t('disclosureTitle');
  document.getElementById('disclosure-text').textContent = disclosureCopy;

  document.getElementById('catalog-title').textContent = t('catalogTitle');
  document.getElementById('catalog-sub').textContent = t('catalogSub');
  document.getElementById('catalog-compare-btn').textContent = t('heroCompare');
  document.getElementById('search-input').placeholder = t('searchPlaceholder');
  document.getElementById('region-indicator').innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
    <span>${escapeHtml(t('regionActive'))} ${escapeHtml(state.region)}</span>
  `;
  const availBtn = document.getElementById('only-avail-region-btn');
  const availLbl = document.getElementById('only-avail-region-lbl');
  if (availBtn && availLbl) {
    availBtn.classList.toggle('active', !!uiState.onlyAvailableInRegion);
    availLbl.textContent = `${t('regOnlyAvailBtn')} (${state.region})`;
  }

  // Videos, Lead Magnet, PWA, Creator, Footer
  document.getElementById('videos-title').textContent = t('videosTitle');
  document.getElementById('videos-sub').textContent = t('videosSub');
  document.getElementById('videos-channel-btn').textContent = t('videosChannel');

  document.getElementById('lead-badge').textContent = t('leadBadge');
  document.getElementById('lead-title').textContent = t('leadTitle');
  document.getElementById('lead-desc').textContent = t('leadDesc');
  document.getElementById('lead-email-input').placeholder = t('leadPlaceholder');
  document.getElementById('lead-submit-btn').textContent = t('leadBtn');

  document.getElementById('pwa-badge').textContent = t('pwaBadge');
  document.getElementById('pwa-title').textContent = t('pwaTitle');
  document.getElementById('pwa-desc').textContent = t('pwaDesc');
  document.getElementById('pwa-install-btn').textContent = t('pwaInstall');
  document.getElementById('pwa-guide-btn').textContent = t('pwaGuide');

  const cKick = document.getElementById('coffee-kicker');
  if (cKick) {
    cKick.textContent = t('coffeeKicker');
    document.getElementById('coffee-title').textContent = t('coffeeTitle');
    document.getElementById('coffee-desc').textContent = t('coffeeDesc');
    document.getElementById('coffee-cta-label').textContent = t('coffeeCtaBtn');
    document.getElementById('coffee-micro-note').textContent = t('coffeeMicroNote');
  }
  const cCreatorLbl = document.getElementById('creator-coffee-label');
  if (cCreatorLbl) cCreatorLbl.textContent = t('coffeeHdrShort');

  document.getElementById('creator-kicker').textContent = t('creatorKicker');
  document.getElementById('creator-heading').textContent = t('creatorHeading');
  document.getElementById('creator-bio').textContent = t('creatorBio');
  const credsRow = document.getElementById('creator-creds-row');
  if (credsRow) {
    credsRow.innerHTML = [t('creatorCred1'), t('creatorCred2'), t('creatorCred3')]
      .map(c => `<span class="creator-cred-chip">${escapeHtml(c)}</span>`)
      .join('');
  }
  document.getElementById('creator-credit-label').textContent = t('creatorCredit');
  document.getElementById('social-yt-lbl').textContent = t('socialYT');
  document.getElementById('social-tg-lbl').textContent = t('socialTG');
  document.getElementById('social-mail-lbl').textContent = t('socialMail');

  document.getElementById('footer-about').textContent = t('footerAbout');
  document.getElementById('footer-disclosure').textContent = disclosureCopy;
  document.getElementById('footer-copy').textContent = t('footerCopy');

  document.getElementById('footer-nav-links').innerHTML = `
    <a href="#catalog-section">${escapeHtml(t('catAll'))}</a>
    <a href="#guides-section">${escapeHtml(t('guidesKicker'))}</a>
    <a href="#videos-section">${escapeHtml(t('socialYT'))}</a>
    <a href="#about-section">${escapeHtml(t('creatorKicker'))}</a>
  `;
}

function getCategoryLabel(cat) {
  const map = {
    all: t('catAll'),
    ai: t('catAI'),
    creator: t('catCreator'),
    smart: t('catSmart'),
    comparisons: t('catCompare')
  };
  return map[cat] || cat;
}

function getAwardLabel(award) {
  if (award === 'overall') return { text: t('awardOverall'), cls: 'badge-gold' };
  if (award === 'budget') return { text: t('awardBudget'), cls: 'badge-success' };
  return { text: t('awardPro'), cls: 'badge-info' };
}

function renderPillarsStrip() {
  const wrap = document.getElementById('pillars-strip');
  if (!wrap) return;
  const pillars = [
    { cat: 'ai', title: t('catAI'), sub: t('pillarAiSub') },
    { cat: 'creator', title: t('catCreator'), sub: t('pillarCreatorSub') },
    { cat: 'smart', title: t('catSmart'), sub: t('pillarSmartSub') },
    { cat: 'comparisons', title: t('catCompare'), sub: t('pillarCompSub') }
  ];
  wrap.innerHTML = pillars.map(pl => `
    <button type="button" class="pillar-card ${uiState.activeCategory === pl.cat ? 'active' : ''}" data-pillar-cat="${pl.cat}">
      <span class="pillar-card-title" style="display:inline-flex; align-items:center; gap:0.4rem;">
        ${pl.cat === 'ai' ? '<svg class="ai-glasses-inline" width="24" height="10" viewBox="0 0 260 105.3" style="color:var(--accent-bright);" aria-hidden="true"><use href="#alchemist-glasses-logo"></use></svg>' : ''}
        <span>${escapeHtml(pl.title)}</span>
      </span>
      <span class="pillar-card-sub">${escapeHtml(pl.sub)}</span>
    </button>
  `).join('');
}

function renderTopCategoryBar() {
  const bar = document.getElementById('top-cat-bar');
  if (!bar) return;
  const items = [
    {
      cat: 'ai',
      label: t('catAI'),
      icon: '<svg width="24" height="10" viewBox="0 0 260 105.3" aria-hidden="true"><use href="#alchemist-glasses-logo"></use></svg>'
    },
    {
      cat: 'creator',
      label: t('catCreator'),
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>'
    },
    {
      cat: 'smart',
      label: t('catSmart'),
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    },
    {
      cat: 'comparisons',
      label: t('catCompare'),
      icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>'
    }
  ];
  bar.innerHTML = items.map(it => `
    <button type="button" class="top-cat-pill ${uiState.activeCategory === it.cat ? 'active' : ''}" data-top-cat="${it.cat}">
      ${it.icon}
      <span>${escapeHtml(it.label)}</span>
    </button>
  `).join('');
}

function renderCategoryTabs() {
  renderTopCategoryBar();
  renderPillarsStrip();
  const cats = ['all', 'ai', 'creator', 'smart', 'comparisons'];
  const wrap = document.getElementById('cat-tabs');
  wrap.innerHTML = cats.map(cat => `
    <button type="button" class="cat-tab ${uiState.activeCategory === cat ? 'active' : ''}" data-cat="${cat}">
      ${escapeHtml(getCategoryLabel(cat))}
    </button>
  `).join('');
}

/* ======================================================================
   7B. BEHAVIORAL TRACKING & SMART RECOMMENDATION ENGINE (AMAZON/DIGIKALA STYLE)
   ====================================================================== */
function pushActivity(type, label) {
  state.behavior = state.behavior || { searches: [], catViews: {}, prodViews: {}, activityLog: [] };
  state.behavior.activityLog.unshift({ type, label, ts: formatNow() });
  if (state.behavior.activityLog.length > 40) state.behavior.activityLog.length = 40;
}

function trackSearchBehavior(query, resultCount) {
  const q = (query || '').trim();
  if (q.length < 2) return;
  const qLow = q.toLowerCase();
  const existing = state.behavior.searches.find(s => s.q.toLowerCase() === qLow);
  if (existing) {
    existing.count += 1;
    existing.zeroResult = resultCount === 0;
    existing.ts = formatNow();
  } else {
    state.behavior.searches.unshift({ q, count: 1, zeroResult: resultCount === 0, ts: formatNow() });
  }
  pushActivity('search', resultCount === 0 ? `${q} (0)` : q);
  saveState();
  renderRecommendedSection();
}

function trackCategoryBehavior(cat) {
  if (!cat || cat === 'all') return;
  state.behavior.catViews[cat] = (state.behavior.catViews[cat] || 0) + 1;
  pushActivity('filter', getCategoryLabel(cat));
  saveState();
  renderRecommendedSection();
}

function trackProductViewBehavior(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod) return;
  state.behavior.prodViews[productId] = (state.behavior.prodViews[productId] || 0) + 1;
  state.behavior.catViews[prod.category] = (state.behavior.catViews[prod.category] || 0) + 1;
  pushActivity('view', tVal(prod.title));
  saveState();
  renderRecommendedSection();
}

function computeSmartRecommendations() {
  const recentSearches = (state.behavior.searches || []).slice(0, 6).map(s => s.q.toLowerCase());
  const catViews = state.behavior.catViews || {};
  const prodViews = state.behavior.prodViews || {};
  const quizSet = new Set(state.lastQuizIds || []);
  const wishSet = new Set(state.wishlist || []);

  const ranked = state.products.map(p => {
    let score = Number(p.rating || 4.7);
    let reasonKey = 'recReasonTop';
    const hay = `${tVal(p.title)} ${tVal(p.subtitle)} ${tVal(p.honesty)} ${p.category}`.toLowerCase();

    // 1. Search intent match (highest priority)
    const searchHit = recentSearches.some(q => q.length >= 2 && hay.includes(q));
    if (searchHit) {
      score += 9;
      reasonKey = 'recReasonSearch';
    }
    // 2. Quiz match
    if (quizSet.has(p.id)) {
      score += 6;
      if (reasonKey === 'recReasonTop') reasonKey = 'recReasonQuiz';
    }
    // 3. Direct product views & wishlist
    const pv = prodViews[p.id] || 0;
    if (pv > 0 || wishSet.has(p.id)) {
      score += Math.min(6, pv * 1.5) + (wishSet.has(p.id) ? 2.5 : 0);
      if (reasonKey === 'recReasonTop') reasonKey = 'recReasonView';
    }
    // 4. Category filter affinity
    const cv = catViews[p.category] || 0;
    if (cv > 0) {
      score += Math.min(4, cv * 0.6);
      if (reasonKey === 'recReasonTop') reasonKey = 'recReasonCat';
    }
    return { p, score, reasonKey };
  }).sort((a, b) => b.score - a.score).slice(0, 3);

  return ranked;
}

function renderRecommendedSection() {
  const kicker = document.getElementById('rec-kicker');
  const title = document.getElementById('rec-title');
  const sub = document.getElementById('rec-sub');
  const grid = document.getElementById('recommended-grid');
  if (!grid) return;

  kicker.innerHTML = `<svg class="ai-glasses-inline" width="24" height="10" viewBox="0 0 260 105.3" aria-hidden="true"><use href="#alchemist-glasses-logo"></use></svg><span>${escapeHtml(t('recKicker'))}</span>`;
  title.textContent = t('recTitle');
  sub.textContent = t('recSub');

  const picks = computeSmartRecommendations();
  grid.innerHTML = picks.map(({ p, reasonKey }) => {
    const priceObj = formatSmartPrice(p.price);
    return `
      <article class="rec-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
          <span class="badge badge-info">✦ ${escapeHtml(t(reasonKey))}</span>
          <span class="rating-pill">★ ${Number(p.rating || 4.8).toFixed(1)}</span>
        </div>
        <strong style="font-size:0.96rem; cursor:pointer;" data-rec-detail="${escapeHtml(p.id)}">${escapeHtml(tVal(p.title))}</strong>
        <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.5;">${escapeHtml(tVal(p.subtitle))}</p>
        <div style="margin-top:auto; padding-top:0.5rem; border-top:1px solid var(--border-subtle); display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
          <div class="price-stack">
            <strong style="color:var(--accent-bright); font-size:1.05rem;">${escapeHtml(priceObj.main)}</strong>
            ${priceObj.sub ? `<span class="price-sub">${escapeHtml(priceObj.sub)}</span>` : ''}
          </div>
          <div style="display:flex; gap:0.4rem;">
            <button type="button" class="btn btn-primary btn-sm" data-rec-buy="${escapeHtml(p.id)}">${escapeHtml(p.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))}</button>
            <button type="button" class="btn btn-outline btn-sm" data-rec-detail="${escapeHtml(p.id)}">${escapeHtml(t('btnDetails'))}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderProductsGrid() {
  const grid = document.getElementById('products-grid');
  const q = uiState.searchQuery.trim().toLowerCase();

  const filtered = state.products.filter(p => {
    const matchCat = uiState.activeCategory === 'all' || p.category === uiState.activeCategory;
    if (!matchCat) return false;
    if (uiState.onlyAvailableInRegion) {
      if (!isProductAvailableInRegion(p, state.region)) return false;
      if (p.mode === 'direct' && getRegionalStock(p, state.region) <= 0) return false;
    }
    if (!q) return true;
    const hay = `${tVal(p.title)} ${tVal(p.subtitle)} ${tVal(p.honesty)} ${p.network}`.toLowerCase();
    return hay.includes(q);
  });

  if (!filtered.length) {
    grid.innerHTML = `<div class="panel-card" style="grid-column:1/-1; text-align:center; color:var(--text-secondary);">${escapeHtml(t('noResults'))}</div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const award = getAwardLabel(p.award);
    const isSaved = state.wishlist.includes(p.id);
    const regCfg = getProductRegionConfig(p, state.region);
    const regAvail = isProductAvailableInRegion(p, state.region);
    const regPrice = getRegionalPrice(p, state.region);
    const regStock = getRegionalStock(p, state.region);
    const isDirOut = p.mode === 'direct' && regStock <= 0;
    const priceObj = formatSmartPrice(regPrice);
    const modeBadge = !regAvail
      ? `<span class="badge badge-danger">✕ ${escapeHtml(t('regUnavailIn'))} ${escapeHtml(state.region)}</span>`
      : (p.mode === 'direct'
        ? `<span class="badge ${isDirOut ? 'badge-danger' : 'badge-success'}">${escapeHtml(t('typeDirect'))} · ${isDirOut ? escapeHtml(t('invOutBadge')) : `${regStock} ${escapeHtml(t('regStockLeft'))} ${escapeHtml(state.region)}`}</span>`
        : `<span class="badge badge-neutral">${escapeHtml(t('typeAffiliate'))} · ${escapeHtml(state.region)}</span>`);
    const hasPhoto = !!(p.image && p.image.startsWith('data:image/'));

    return `
      <article class="product-card ${(!regAvail || isDirOut) ? 'is-region-unavail' : ''}" id="card-${escapeHtml(p.id)}">
        <div class="product-visual clickable ${hasPhoto ? 'has-photo' : ''}" data-open-detail="${escapeHtml(p.id)}">
          <div class="product-top-badges">
            <span class="badge ${award.cls}">${escapeHtml(award.text)}</span>
          </div>
          <button type="button" class="wish-heart-btn ${isSaved ? 'saved' : ''}" data-wish-toggle="${escapeHtml(p.id)}" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
          </button>
          ${hasPhoto ? `<img class="prod-photo" src="${escapeHtml(p.image)}" alt="${escapeHtml(tVal(p.title))}" loading="lazy" />` : getProductArtSVG(p.art)}
        </div>

        <div class="product-body">
          <div class="product-meta-row">
            <span>${escapeHtml(getCategoryLabel(p.category))}</span>
            <span class="rating-pill">★ ${Number(p.rating || 4.8).toFixed(1)}</span>
          </div>

          <h3 class="product-title clickable" data-open-detail="${escapeHtml(p.id)}">${escapeHtml(tVal(p.title))}</h3>
          <div class="trust-mini-row">
            <span class="trust-mini-pill">✓ ${escapeHtml(t('trustBadgeTested'))}</span>
            <span class="trust-mini-pill">🛡 ${escapeHtml(t('trustBadgeNoSponsor'))}</span>
          </div>
          <p class="product-desc">${escapeHtml(tVal(p.subtitle))}</p>

          <div class="honesty-box">
            <strong>${escapeHtml(t('whoNotBuy'))}</strong>
            <span>${escapeHtml(tVal(p.honesty))}</span>
          </div>

          <div class="product-footer">
            <div class="price-row">
              <div class="price-stack">
                <span class="product-price">${escapeHtml(priceObj.main)}</span>
                ${priceObj.sub ? `<span class="price-sub">${escapeHtml(priceObj.sub)}</span>` : ''}
              </div>
              ${modeBadge}
            </div>
            ${regCfg.shippingNote ? `<div style="font-size:0.74rem; color:var(--info); font-weight:600;">📍 ${escapeHtml(regCfg.shippingNote)}</div>` : ''}
            <div class="product-actions-3">
              <button type="button" class="btn ${(!regAvail || isDirOut) ? 'btn-secondary' : 'btn-primary'} btn-sm" data-buy-prod="${escapeHtml(p.id)}" ${(!regAvail || isDirOut) ? 'style="opacity:0.72;"' : ''}>
                ${escapeHtml(!regAvail ? `${t('regUnavailIn')} ${state.region}` : (isDirOut ? t('invOutBadge') : (p.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))))}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-open-detail="${escapeHtml(p.id)}">
                ${escapeHtml(t('btnDetails'))}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" data-compare-cat="${escapeHtml(p.category)}">
                ${escapeHtml(t('btnCompare'))}
              </button>
            </div>
            <div class="card-share-row">
              <span>${escapeHtml(t('shareQuickLbl'))}</span>
              <div class="card-share-icons">
                <a href="https://t.me/share/url?url=${encodeURIComponent(((state.seo && state.seo.domain) || 'https://alchemistpicks.com') + '/#product-' + p.id)}&text=${encodeURIComponent(tVal(p.title))}" target="_blank" rel="noopener noreferrer" class="share-icon-pill tg" aria-label="Telegram">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="color:#38BDF8; flex-shrink:0;" aria-hidden="true"><path d="M21.9 3.6 18.6 19.3c-.25 1.1-.92 1.37-1.86.85l-5.13-3.78-2.48 2.38c-.27.27-.5.5-1.03.5l.37-5.23 9.53-8.61c.41-.37-.09-.57-.64-.2L5.58 12.63.5 11.04c-1.1-.35-1.12-1.1.23-1.63L20.6 1.75c.92-.34 1.72.21 1.3 1.85z"/></svg>
                  <span>${escapeHtml(t('shareTgBtn'))}</span>
                </a>
                <a href="https://wa.me/?text=${encodeURIComponent(tVal(p.title) + ' — ' + ((state.seo && state.seo.domain) || 'https://alchemistpicks.com') + '/#product-' + p.id)}" target="_blank" rel="noopener noreferrer" class="share-icon-pill wa" aria-label="WhatsApp">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="color:#22C55E; flex-shrink:0;" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>
                  <span>${escapeHtml(t('shareWaBtn'))}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function openGuideModal(guideId) {
  const g = (state.guides || []).find(x => x.id === guideId);
  if (!g) return;
  const linkedProd = g.linkedProductId ? state.products.find(p => p.id === g.linkedProductId) : null;
  openModal(tVal(g.title), `
    <div style="display:flex; flex-direction:column; gap:1rem;">
      <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <span class="badge badge-gold">${escapeHtml(getCategoryLabel(g.category || 'ai'))}</span>
        <span class="badge badge-neutral">⏱ ${escapeHtml(g.readTime || '5')} ${escapeHtml(t('guideReadTime'))}</span>
      </div>
      <p style="font-size:0.95rem; font-weight:700; color:var(--accent-bright); line-height:1.6;">${escapeHtml(tVal(g.summary))}</p>
      <div style="font-size:0.9rem; color:var(--text-primary); line-height:1.85; white-space:pre-line;">${escapeHtml(tVal(g.body))}</div>
      ${linkedProd ? `
        <div style="padding:0.9rem; border-radius:16px; background:var(--bg-elevated); border:1px solid var(--border); display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
          <div>
            <span style="font-size:0.72rem; color:var(--text-muted); display:block;">${escapeHtml(t('vidLinkProdLbl'))}</span>
            <strong>${escapeHtml(tVal(linkedProd.title))}</strong>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="guide-jump-prod">${escapeHtml(t('viewProduct'))}</button>
        </div>
      ` : ''}
      <div style="margin-top:0.25rem; padding:0.8rem 0.95rem; border-radius:14px; background:linear-gradient(135deg, #0B1B36, #13294B); border:1px solid rgba(229,185,76,0.45); display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
        <span style="font-size:0.8rem; color:#DCE7F7; flex:1 1 200px;">${escapeHtml(t('coffeeNudgeText'))}</span>
        <button type="button" class="coffee-header-pill" id="guide-coffee-nudge-btn" style="min-height:36px; padding-inline:0.8rem; font-size:0.76rem;">${escapeHtml(t('coffeeNudgeBtn'))}</button>
      </div>
    </div>
  `);
  if (linkedProd && document.getElementById('guide-jump-prod')) {
    document.getElementById('guide-jump-prod').addEventListener('click', () => {
      closeModal();
      jumpToProduct(linkedProd.id);
    });
  }
  const gCoffee = document.getElementById('guide-coffee-nudge-btn');
  if (gCoffee) gCoffee.addEventListener('click', () => openCoffeeSupportModal());
}

function renderGuidesSection() {
  const kicker = document.getElementById('guides-kicker');
  const title = document.getElementById('guides-title');
  const sub = document.getElementById('guides-sub');
  const vsBtn = document.getElementById('open-versus-btn');
  const grid = document.getElementById('guides-grid');
  if (!grid) return;

  kicker.textContent = t('guidesKicker');
  title.textContent = t('guidesTitle');
  sub.textContent = t('guidesSub');
  vsBtn.textContent = t('versusBtn');

  grid.innerHTML = (state.guides || []).map(g => {
    const linkedProd = g.linkedProductId ? state.products.find(p => p.id === g.linkedProductId) : null;
    return `
      <article class="guide-card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
          <span class="badge badge-gold">${escapeHtml(getCategoryLabel(g.category || 'ai'))}</span>
          <span style="font-size:0.75rem; color:var(--text-muted);">⏱ ${escapeHtml(g.readTime || '5')} ${escapeHtml(t('guideReadTime'))}</span>
        </div>
        <h3 style="font-size:1.02rem; font-weight:800; line-height:1.45;">${escapeHtml(tVal(g.title))}</h3>
        <p style="font-size:0.84rem; color:var(--text-secondary); line-height:1.6;">${escapeHtml(tVal(g.summary))}</p>
        <div style="margin-top:auto; padding-top:0.65rem; border-top:1px solid var(--border-subtle); display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary btn-sm" data-open-guide="${escapeHtml(g.id)}">${escapeHtml(t('guideReadBtn'))}</button>
          ${linkedProd ? `<button type="button" class="linked-chip" data-guide-prod="${escapeHtml(linkedProd.id)}">↗ ${escapeHtml(tVal(linkedProd.title))}</button>` : ''}
        </div>
      </article>
    `;
  }).join('');
}

function renderVideosGrid() {
  const grid = document.getElementById('videos-grid');
  grid.innerHTML = state.videos.map(v => {
    const chips = (v.linkedProducts || []).map(pid => {
      const prod = state.products.find(p => p.id === pid);
      if (!prod) return '';
      return `<button type="button" class="linked-chip" data-jump-prod="${escapeHtml(pid)}">↗ ${escapeHtml(tVal(prod.title))}</button>`;
    }).join('');

    return `
      <article class="video-card">
        <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="video-thumb">
          <span class="video-channel-pill">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="color:#EF4444; flex-shrink:0;" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
            <span>@saeedaialchemist</span>
          </span>
          <span class="play-circle">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg>
          </span>
          <span class="video-duration">${escapeHtml(v.duration)}</span>
        </a>
        <div class="video-body">
          <h3 class="video-title">${escapeHtml(tVal(v.title))}</h3>
          <div class="linked-chips">${chips}</div>
        </div>
      </article>
    `;
  }).join('');
}
