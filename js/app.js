'use strict';
/* ALCHEMIST PICKS v4.1.0 — Master Render, Event Delegation, Geo Engine & Bootstrap */

/* ======================================================================
   10. MASTER RENDER & EVENT DELEGATION
   ====================================================================== */
function renderApp() {
  applyDocumentMeta();
  renderHeader();
  if (typeof syncPwaInstallUiState === 'function') syncPwaInstallUiState();

  const sf = document.getElementById('storefront-view');
  const ad = document.getElementById('admin-view');

  if (uiState.view === 'storefront') {
    sf.classList.remove('hidden');
    ad.classList.add('hidden');
    renderStorefrontStaticCopy();
    renderRecommendedSection();
    renderCategoryTabs();
    renderProductsGrid();
    renderGuidesSection();
    renderVideosGrid();
  } else {
    sf.classList.add('hidden');
    ad.classList.remove('hidden');
    renderAdminShell();
  }
}

function bindGlobalEvents() {
  // Brand Logo -> Returns home; 5 rapid taps opens Admin in Stealth Mode
  document.getElementById('brand-home-btn').addEventListener('click', () => {
    uiState.logoTapCount++;
    clearTimeout(uiState.logoTapTimer);
    uiState.logoTapTimer = setTimeout(() => { uiState.logoTapCount = 0; }, 2200);
    if (uiState.logoTapCount >= 5) {
      uiState.logoTapCount = 0;
      requestAdminAccess();
      return;
    }
    uiState.view = 'storefront';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Icon-only Admin Button <-> Compact "Site" button (with SHA-256 Lock check)
  document.getElementById('admin-toggle-btn').addEventListener('click', () => {
    if (uiState.view === 'storefront') {
      requestAdminAccess();
    } else {
      uiState.view = 'storefront';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });

  // Lock Admin Now button
  const lockNowBtn = document.getElementById('admin-lock-now-btn');
  if (lockNowBtn) {
    lockNowBtn.addEventListener('click', () => {
      uiState.adminUnlocked = false;
      uiState.view = 'storefront';
      renderApp();
      showToast(t('secLockedToast'), 'warning');
    });
  }

  // Keyboard shortcut Ctrl+Shift+A / Cmd+Shift+A for Stealth Admin access
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      if (uiState.view === 'storefront') requestAdminAccess();
      else { uiState.view = 'storefront'; renderApp(); }
    }
  });

  // Utility Strip delegation (Lang, Theme, Region)
  document.getElementById('utility-strip').addEventListener('click', (e) => {
    const langBtn = e.target.closest('[data-lang]');
    if (langBtn) {
      state.lang = langBtn.dataset.lang;
      state.manualLangOverride = true;
      saveState();
      renderApp();
      return;
    }
    const themeBtn = e.target.closest('[data-theme-set]');
    if (themeBtn) {
      state.theme = themeBtn.dataset.themeSet;
      state.manualThemeOverride = true;
      saveState();
      applyDocumentMeta();
      renderHeader();
      return;
    }
    const regionBtn = e.target.closest('[data-region]');
    if (regionBtn) {
      state.region = regionBtn.dataset.region;
      state.manualRegionOverride = true;
      saveState();
      renderApp();
      return;
    }
  });

  const qMenuHdr = document.getElementById('hdr-quick-menu-btn');
  if (qMenuHdr) qMenuHdr.addEventListener('click', openQuickMenuModal);

  const langCycleHdr = document.getElementById('hdr-lang-cycle-btn');
  if (langCycleHdr) {
    langCycleHdr.addEventListener('click', () => {
      const order = ['fa', 'en', 'tr'];
      const nextIdx = (order.indexOf(state.lang) + 1) % order.length;
      state.lang = order[nextIdx];
      state.manualLangOverride = true;
      saveState();
      renderApp();
    });
  }

  const regCycleHdr = document.getElementById('hdr-region-cycle-btn');
  if (regCycleHdr) {
    regCycleHdr.addEventListener('click', () => {
      const order = ['US', 'TR', 'Global'];
      const nextIdx = (order.indexOf(state.region) + 1) % order.length;
      state.region = order[nextIdx];
      state.manualRegionOverride = true;
      saveState();
      renderApp();
    });
  }

  const themeCycleHdr = document.getElementById('hdr-theme-cycle-btn');
  if (themeCycleHdr) {
    themeCycleHdr.addEventListener('click', () => {
      const order = ['obsidian-gold', 'clean-studio', 'deep-navy'];
      const nextIdx = (order.indexOf(state.theme) + 1) % order.length;
      const nextTheme = order[nextIdx];
      const wasManual = !!state.manualThemeOverride;
      state.theme = nextTheme;
      if (state.settings.autoThemeByTime !== false) {
        const autoTarget = getAutoThemeForLocalTime();
        if (wasManual && nextTheme === autoTarget) {
          state.manualThemeOverride = false;
          showToast(t('autoThemeReenabledToast'), 'info');
        } else {
          state.manualThemeOverride = true;
        }
      }
      saveState();
      applyDocumentMeta();
      renderHeader();
    });
  }

  document.getElementById('open-wishlist-btn').addEventListener('click', openWishlistModal);
  const aiFabEl = document.getElementById('open-ai-assistant-btn');
  let aiFabBusy = false;
  aiFabEl.addEventListener('click', () => {
    if (aiFabBusy) return;
    aiFabBusy = true;
    trackHeatmapZone('ai_assistant');
    const wasCompact = aiFabEl.classList.contains('is-compact');
    // Stage 1: Fully expand FAB so label is clearly visible
    aiFabEl.classList.remove('is-compact');
    aiFabEl.classList.add('is-expanding');
    // Stage 2: Short pause so user sees expanded label, then open full menu
    const delayMs = wasCompact ? 380 : 220;
    setTimeout(() => {
      aiFabEl.classList.remove('is-expanding');
      if (uiState.view === 'admin') openAdminCopilotModal();
      else openAiAssistantModal();
      aiFabBusy = false;
    }, delayMs);
  });

  // Auto-compact floating AI Assistant / Admin Copilot FAB on scroll
  let fabScrollTick = false;
  window.addEventListener('scroll', () => {
    if (fabScrollTick) return;
    fabScrollTick = true;
    requestAnimationFrame(() => {
      const y = window.scrollY || document.documentElement.scrollTop || 0;
      if (y > 90) aiFabEl.classList.add('is-compact');
      else if (y <= 55) aiFabEl.classList.remove('is-compact');
      fabScrollTick = false;
    });
  }, { passive: true });

  document.getElementById('admin-copilot-btn').addEventListener('click', openAdminCopilotModal);
  document.getElementById('open-compare-quick-btn').addEventListener('click', () => openCompareModal('all'));
  document.getElementById('hdr-install-pwa-btn').addEventListener('click', openPwaInstallModal);
  const hdrCoffee = document.getElementById('hdr-coffee-btn');
  if (hdrCoffee) hdrCoffee.addEventListener('click', () => handleCoffeeTrigger('header'));
  const mainCoffee = document.getElementById('coffee-cta-btn');
  if (mainCoffee) mainCoffee.addEventListener('click', () => handleCoffeeTrigger('footer'));
  const creatorCoffee = document.getElementById('creator-coffee-btn');
  if (creatorCoffee) creatorCoffee.addEventListener('click', () => handleCoffeeTrigger('main'));

  // Hero CTAs
  document.getElementById('hero-quiz-btn').addEventListener('click', openQuizModal);
  document.getElementById('hero-browse-btn').addEventListener('click', () => {
    document.getElementById('catalog-section').scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('hero-compare-btn').addEventListener('click', () => openCompareModal('all'));
  document.getElementById('catalog-compare-btn').addEventListener('click', () => openCompareModal(uiState.activeCategory));

  // Search & Category Tabs (with Behavioral Tracking)
  let searchTrackTimer = null;
  document.getElementById('search-input').addEventListener('input', (e) => {
    uiState.searchQuery = e.target.value;
    renderProductsGrid();
    clearTimeout(searchTrackTimer);
    const val = uiState.searchQuery.trim();
    if (val.length >= 2) {
      searchTrackTimer = setTimeout(() => {
        const ql = val.toLowerCase();
        const hits = state.products.filter(p => `${tVal(p.title)} ${tVal(p.subtitle)} ${tVal(p.honesty)} ${p.network}`.toLowerCase().includes(ql)).length;
        trackSearchBehavior(val, hits);
      }, 900);
    }
  });

  const onlyAvailBtn = document.getElementById('only-avail-region-btn');
  if (onlyAvailBtn) {
    onlyAvailBtn.addEventListener('click', () => {
      uiState.onlyAvailableInRegion = !uiState.onlyAvailableInRegion;
      onlyAvailBtn.classList.toggle('active', uiState.onlyAvailableInRegion);
      renderProductsGrid();
    });
  }

  document.getElementById('cat-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-cat]');
    if (!tab) return;
    uiState.activeCategory = tab.dataset.cat;
    trackCategoryBehavior(uiState.activeCategory);
    renderCategoryTabs();
    renderProductsGrid();
  });

  // Smart Recommendations Grid Event Delegation
  const recGrid = document.getElementById('recommended-grid');
  if (recGrid) {
    recGrid.addEventListener('click', (e) => {
      const buyBtn = e.target.closest('[data-rec-buy]');
      if (buyBtn) { handleProductAction(buyBtn.dataset.recBuy); return; }
      const detBtn = e.target.closest('[data-rec-detail]');
      if (detBtn) { openProductDetailModal(detBtn.dataset.recDetail); return; }
    });
  }

  // Product Grid Event Delegation
  document.getElementById('products-grid').addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish-toggle]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wishToggle);
      return;
    }
    const buyBtn = e.target.closest('[data-buy-prod]');
    if (buyBtn) {
      handleProductAction(buyBtn.dataset.buyProd);
      return;
    }
    const cmpBtn = e.target.closest('[data-compare-cat]');
    if (cmpBtn) {
      openCompareModal(cmpBtn.dataset.compareCat);
      return;
    }
    const detailEl = e.target.closest('[data-open-detail]');
    if (detailEl) {
      openProductDetailModal(detailEl.dataset.openDetail);
      return;
    }
  });

  // Top Horizontal 4-Category Quick Bar (Below Hero)
  const topCatBar = document.getElementById('top-cat-bar');
  if (topCatBar) {
    topCatBar.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-top-cat]');
      if (!btn) return;
      uiState.activeCategory = btn.dataset.topCat;
      trackCategoryBehavior(uiState.activeCategory);
      renderCategoryTabs();
      renderProductsGrid();
      const catSec = document.getElementById('catalog-section');
      if (catSec) catSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Quick Pillar Cards
  const pillarsEl = document.getElementById('pillars-strip');
  if (pillarsEl) {
    pillarsEl.addEventListener('click', (e) => {
      const card = e.target.closest('[data-pillar-cat]');
      if (!card) return;
      uiState.activeCategory = card.dataset.pillarCat;
      trackCategoryBehavior(uiState.activeCategory);
      renderCategoryTabs();
      renderProductsGrid();
    });
  }

  // Editorial Guides & Versus Button
  const guidesGrid = document.getElementById('guides-grid');
  if (guidesGrid) {
    guidesGrid.addEventListener('click', (e) => {
      const gBtn = e.target.closest('[data-open-guide]');
      if (gBtn) { openGuideModal(gBtn.dataset.openGuide); return; }
      const pChip = e.target.closest('[data-guide-prod]');
      if (pChip) { jumpToProduct(pChip.dataset.guideProd); return; }
    });
  }
  const vsBtn = document.getElementById('open-versus-btn');
  if (vsBtn) vsBtn.addEventListener('click', openVersusModal);

  // Videos Linked Product Chips
  document.getElementById('videos-grid').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-jump-prod]');
    if (chip) jumpToProduct(chip.dataset.jumpProd);
  });

  // Lead Magnet Form
  document.getElementById('lead-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const leadHp = document.getElementById('lead-hp-field');
    if (leadHp && leadHp.value) return;
    const input = document.getElementById('lead-email-input');
    const email = input.value.trim().toLowerCase();
    if (!email) return;
    if (state.leads.some(l => l.email.toLowerCase() === email)) {
      showToast(t('leadExists'), 'warning');
      return;
    }
    const autoMailOn = !!(state.settings && state.settings.crmAutoEmail && state.settings.crmAutoEmail.enabled);
    const interestGuess = uiState.activeCategory && uiState.activeCategory !== 'all' ? uiState.activeCategory : 'all';
    state.leads.unshift({ email, lang: state.lang, interest: interestGuess, welcomeSent: autoMailOn, ts: formatNow() });
    trackHeatmapZone('lead_magnet');
    state.notifications.unshift({
      id: 'n-' + Date.now(),
      read: false,
      text: {
        fa: `عضو جدید Lead Magnet ثبت شد: ${email}`,
        en: `New Lead Magnet subscriber: ${email}`,
        tr: `Yeni bülten abonesi: ${email}`
      },
      ts: 'Now'
    });
    saveState();
    input.value = '';
    renderHeader();
    showToast(t('leadSuccess'), 'success');
  });

  // PWA Install, Auto-Prompt & Standalone Detection (v4.1.0)
  function isAppInstalledStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }

  window.syncPwaInstallUiState = function syncPwaInstallUiState() {
    const installed = isAppInstalledStandalone();
    const banner = document.getElementById('pwa-auto-banner');
    const searchInstallBtn = document.getElementById('search-install-pwa-btn');
    const hdrInstallBtn = document.getElementById('hdr-install-pwa-btn');

    if (searchInstallBtn) {
      searchInstallBtn.title = t('pwaModalTitle');
      searchInstallBtn.setAttribute('aria-label', t('pwaModalTitle'));
    }

    if (installed) {
      if (banner) banner.classList.add('hidden');
      if (searchInstallBtn) searchInstallBtn.classList.add('hidden');
      if (hdrInstallBtn) hdrInstallBtn.classList.add('hidden');
      return;
    }

    const dismissedAt = Number(localStorage.getItem('alch_pwa_banner_dismissed') || 0);
    const recentlyDismissed = dismissedAt && (Date.now() - dismissedAt < 24 * 60 * 60 * 1000);
    if (banner && !recentlyDismissed) {
      const bTitle = document.getElementById('pwa-banner-title');
      const bDesc = document.getElementById('pwa-banner-desc');
      const bBtn = document.getElementById('pwa-banner-install-btn');
      if (bTitle) bTitle.textContent = t('pwaModalTitle');
      if (bDesc) bDesc.textContent = t('pwaBen1Desc');
      if (bBtn) bBtn.textContent = t('installPwaShort');
      banner.classList.remove('hidden');
    }
  };

  let autoNativePromptTriggered = false;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    uiState.deferredInstallPrompt = e;
    syncPwaInstallUiState();

    // Trigger native Chrome "Install app" prompt on first user gesture if not dismissed
    const triggerOnFirstGesture = async () => {
      if (autoNativePromptTriggered || !uiState.deferredInstallPrompt || isAppInstalledStandalone()) return;
      const dismissedAt = Number(localStorage.getItem('alch_pwa_banner_dismissed') || 0);
      if (dismissedAt && (Date.now() - dismissedAt < 24 * 60 * 60 * 1000)) return;
      autoNativePromptTriggered = true;
      try {
        await triggerPwaInstall();
      } catch (err) {}
    };

    window.addEventListener('pointerdown', triggerOnFirstGesture, { once: true, passive: true });
  });

  window.addEventListener('appinstalled', () => {
    uiState.deferredInstallPrompt = null;
    syncPwaInstallUiState();
    showToast(t('pwaBadge'), 'success', 'ALCHEMIST PICKS');
  });

  const searchPwaBtn = document.getElementById('search-install-pwa-btn');
  if (searchPwaBtn) {
    searchPwaBtn.addEventListener('click', async () => {
      const ok = await triggerPwaInstall();
      if (!ok) openPwaInstallModal();
    });
  }

  const bannerInstallBtn = document.getElementById('pwa-banner-install-btn');
  if (bannerInstallBtn) {
    bannerInstallBtn.addEventListener('click', async () => {
      const ok = await triggerPwaInstall();
      if (!ok) openPwaInstallModal();
    });
  }

  const bannerCloseBtn = document.getElementById('pwa-banner-close-btn');
  if (bannerCloseBtn) {
    bannerCloseBtn.addEventListener('click', () => {
      localStorage.setItem('alch_pwa_banner_dismissed', String(Date.now()));
      const banner = document.getElementById('pwa-auto-banner');
      if (banner) banner.classList.add('hidden');
    });
  }

  setTimeout(syncPwaInstallUiState, 900);

  document.getElementById('pwa-install-btn').addEventListener('click', openPwaInstallModal);
  document.getElementById('pwa-guide-btn').addEventListener('click', openPwaGuideModal);

  // Admin Tabs Switching
  document.getElementById('admin-tabs').addEventListener('click', (e) => {
    const tab = e.target.closest('[data-admin-mod]');
    if (!tab) return;
    uiState.adminModule = Number(tab.dataset.adminMod);
    renderAdminShell();
  });

  // Global Auth (Login / Register) Header Button
  const authHdrBtn = document.getElementById('auth-header-btn');
  if (authHdrBtn) authHdrBtn.addEventListener('click', () => openAuthModal('login'));

  // Custom Select Portal Close Handlers
  document.getElementById('alch-select-close').addEventListener('click', closeCustomSelect);
  document.getElementById('alch-select-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'alch-select-backdrop') closeCustomSelect();
  });

  // Modal Close Handlers
  document.getElementById('modal-close-btn').addEventListener('click', closeModal);
  document.getElementById('modal-backdrop').addEventListener('click', (e) => {
    if (e.target.id === 'modal-backdrop') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCustomSelect();
      closeModal();
    }
  });
}

/* ======================================================================
   10B. BUY ME A COFFEE PSYCHOLOGICAL SUPPORT MODAL & AUTO IP GEOLOCATION
   ====================================================================== */
function getResolvedCoffeeLinks() {
  const raw = (state.settings && state.settings.coffeeLinks) || {};
  const mainUrl = (raw.mainUrl || (state.settings && state.settings.coffeeUrl) || 'https://buymeacoffee.com/saeedaialchemist').trim();
  return {
    raw,
    mainUrl,
    headerUrl: (raw.headerUrl || '').trim() || mainUrl,
    footerUrl: (raw.footerUrl || '').trim() || mainUrl,
    tier1Url: (raw.tier1Url || '').trim() || mainUrl,
    tier2Url: (raw.tier2Url || '').trim() || mainUrl,
    tier3Url: (raw.tier3Url || '').trim() || mainUrl,
    headerAction: raw.headerAction === 'direct' ? 'direct' : 'modal',
    footerAction: raw.footerAction === 'direct' ? 'direct' : 'modal'
  };
}

function handleCoffeeTrigger(source) {
  const links = getResolvedCoffeeLinks();
  if (source === 'header' && links.headerAction === 'direct') {
    window.open(links.headerUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  if (source === 'footer' && links.footerAction === 'direct') {
    window.open(links.footerUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  openCoffeeSupportModal(source);
}

function openCoffeeSupportModal(source = 'main') {
  const links = getResolvedCoffeeLinks();
  const primaryCtaUrl = source === 'header' ? links.headerUrl : (source === 'footer' ? links.footerUrl : links.mainUrl);
  openModal(t('coffeeModalTitle'), `
    <div style="display:flex; flex-direction:column; gap:0.9rem;">
      <div style="display:flex; align-items:center; gap:0.8rem; padding:0.95rem; border-radius:16px; background:linear-gradient(135deg, #081529, #13294B); border:1.5px solid rgba(229, 185, 76, 0.55);">
        <span style="width:48px; height:48px; border-radius:14px; background:#0A1931; border:1.5px solid #E5B94C; color:#F3D37A; display:grid; place-items:center; flex-shrink:0; box-shadow:0 4px 14px rgba(229, 185, 76, 0.18);">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
            <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
            <line x1="6" y1="2" x2="6" y2="4"/>
            <line x1="10" y1="2" x2="10" y2="4"/>
            <line x1="14" y1="2" x2="14" y2="4"/>
          </svg>
        </span>
        <p style="font-size:0.86rem; color:#EAF1FC; line-height:1.65;">${escapeHtml(t('coffeeModalIntro'))}</p>
      </div>

      <div class="coffee-tiers-row">
        <a href="${escapeHtml(links.tier1Url)}" target="_blank" rel="noopener noreferrer" class="coffee-tier-card">
          <strong style="color:#F3D37A; font-size:0.94rem;">☕ ${escapeHtml(t('coffeeTier1Title'))}</strong>
          <span style="font-size:0.78rem; color:#C7D7EE; line-height:1.5;">${escapeHtml(t('coffeeTier1Desc'))}</span>
        </a>
        <a href="${escapeHtml(links.tier2Url)}" target="_blank" rel="noopener noreferrer" class="coffee-tier-card">
          <strong style="color:#F3D37A; font-size:0.94rem;">☕☕☕ ${escapeHtml(t('coffeeTier2Title'))}</strong>
          <span style="font-size:0.78rem; color:#C7D7EE; line-height:1.5;">${escapeHtml(t('coffeeTier2Desc'))}</span>
        </a>
        <a href="${escapeHtml(links.tier3Url)}" target="_blank" rel="noopener noreferrer" class="coffee-tier-card">
          <strong style="color:#F3D37A; font-size:0.94rem;">✨ ${escapeHtml(t('coffeeTier3Title'))}</strong>
          <span style="font-size:0.78rem; color:#C7D7EE; line-height:1.5;">${escapeHtml(t('coffeeTier3Desc'))}</span>
        </a>
      </div>

      <a href="${escapeHtml(primaryCtaUrl)}" target="_blank" rel="noopener noreferrer" class="btn-coffee" style="width:100%;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M17 8h1a4 4 0 1 1 0 8h-1"/>
          <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/>
          <line x1="6" y1="2" x2="6" y2="4"/>
          <line x1="10" y1="2" x2="10" y2="4"/>
          <line x1="14" y1="2" x2="14" y2="4"/>
        </svg>
        <span>${escapeHtml(t('coffeeOpenBtn'))}</span>
      </a>
      <span style="font-size:0.74rem; color:var(--text-muted); text-align:center;">${escapeHtml(t('coffeeMicroNote'))}</span>
    </div>
  `);
}

/* Automatic IP Geolocation & Language Detection Engine v2 (v3.9.5)
   Priority: URL Params -> Cloudflare Meta/Trace/Headers -> 4-Provider no-store IP Cascade -> Timezone & Device Language.
   Mapping: IR/AF/TJ -> Global/FA | TR -> TR/tr | US -> US/en | Other -> Global + Browser/Device Language.
   Header manual language & region controls ALWAYS stay visible & independent. */
function detectBrowserLang() {
  try {
    const langs = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || ''];
    for (const raw of langs) {
      const code = String(raw || '').toLowerCase();
      if (code.startsWith('fa')) return 'fa';
      if (code.startsWith('tr')) return 'tr';
      if (code.startsWith('en')) return 'en';
    }
  } catch (e) {}
  return 'en';
}

function detectCountryByTimezone() {
  try {
    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').trim();
    if (tz === 'Asia/Tehran' || tz === 'Iran') return { country: 'IR', source: 'Timezone (Asia/Tehran)' };
    if (tz === 'Europe/Istanbul' || tz === 'Asia/Istanbul' || tz === 'Turkey') return { country: 'TR', source: 'Timezone (Istanbul)' };
    if (/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana|Kentucky|Boise|Juneau|Nome)|Pacific\/Honolulu|US\/)/i.test(tz)) {
      return { country: 'US', source: 'Timezone (US)' };
    }
  } catch (e) {}
  return { country: 'GLOBAL', source: 'Browser Fallback' };
}

function applyUrlLocaleParams() {
  try {
    const params = new URLSearchParams(window.location.search || '');
    const qLang = (params.get('lang') || '').toLowerCase();
    const qReg = params.get('region') || '';
    let changed = false;
    if (['fa', 'en', 'tr'].includes(qLang)) {
      state.lang = qLang;
      state.manualLangOverride = true;
      changed = true;
    }
    if (['US', 'TR', 'Global'].includes(qReg)) {
      state.region = qReg;
      state.manualRegionOverride = true;
      changed = true;
    }
    if (changed) saveState();
  } catch (e) {}
}

async function detectUserGeoByIP(forceNotify = false) {
  if (state.settings && state.settings.geoAutoEnabled === false && !forceNotify) return;
  if (!forceNotify && state.manualRegionOverride && state.manualLangOverride) return;

  const isValidCountry = (c) => /^[A-Z]{2}$/.test(c) && c !== 'XX' && c !== 'T1';

  async function fetchTextWithTimeout(url, opts = {}, ms = 3200) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), ms) : null;
    try {
      const res = await fetch(url, Object.assign({ cache: 'no-store' }, opts, ctrl ? { signal: ctrl.signal } : {}));
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return { res, text: opts.method === 'HEAD' ? '' : await res.text() };
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  let countryCode = '';
  let source = '';
  const isHttp = window.location.protocol === 'https:' || window.location.protocol === 'http:';

  // 1. Cloudflare Worker injected meta tag or global (0ms)
  const metaCf = document.querySelector('meta[name="cf-ipcountry"]');
  const injected = String(window.__CF_COUNTRY__ || (metaCf && metaCf.getAttribute('content')) || '').trim().toUpperCase();
  if (isValidCountry(injected)) {
    countryCode = injected;
    source = 'Cloudflare Meta';
  }

  // 2. Native Cloudflare Edge Trace (/cdn-cgi/trace — works on Cloudflare Pages, Workers & Proxied domains)
  if (!countryCode && isHttp) {
    try {
      const { text } = await fetchTextWithTimeout('/cdn-cgi/trace', {}, 2500);
      if (text && !text.trim().startsWith('<')) {
        const m = text.match(/^loc=([A-Z]{2})\b/m);
        if (m && isValidCountry(m[1])) {
          countryCode = m[1];
          source = 'Cloudflare Trace';
        }
      }
    } catch (e) {}
  }

  // 3. Same-origin Response Headers (CF-IPCountry / X-Country-Code / X-Vercel-IP-Country)
  if (!countryCode && isHttp) {
    try {
      const { res } = await fetchTextWithTimeout(window.location.pathname || '/', { method: 'HEAD' }, 2200);
      const hdr = String(
        res.headers.get('x-country-code') ||
        res.headers.get('cf-ipcountry') ||
        res.headers.get('x-vercel-ip-country') || ''
      ).trim().toUpperCase();
      if (isValidCountry(hdr)) {
        countryCode = hdr;
        source = 'Cloudflare Header';
      }
    } catch (e) {}
  }

  // 4. Multi-Provider CORS IP Geolocation Cascade (no-store, resilient for Iran/VPN/Global)
  const providers = [
    { name: 'api.country.is', url: 'https://api.country.is/', parse: (d) => d && d.country },
    { name: 'GeoJS', url: 'https://get.geojs.io/v1/ip/country.json', parse: (d) => d && d.country },
    { name: 'ipwho.is', url: 'https://ipwho.is/', parse: (d) => (d && d.success !== false) ? d.country_code : '' },
    { name: 'ipapi.co', url: 'https://ipapi.co/json/', parse: (d) => d && (d.country_code || d.country) }
  ];

  for (const p of providers) {
    if (countryCode) break;
    try {
      const { text } = await fetchTextWithTimeout(p.url, {}, 3200);
      const data = JSON.parse(text);
      const code = String(p.parse(data) || '').trim().toUpperCase();
      if (isValidCountry(code)) {
        countryCode = code;
        source = p.name;
      }
    } catch (e) {}
  }

  // 5. Offline / Blocked Fallback: JS Timezone + Browser Language
  if (!countryCode) {
    const fb = detectCountryByTimezone();
    countryCode = fb.country;
    source = fb.source;
  }

  const prevRegion = state.region;
  const prevLang = state.lang;
  const prevCountry = state.detectedCountry;
  const prevSource = state.geoSource;

  // Region mapping (unless user manually chose a region)
  if (forceNotify || !state.manualRegionOverride) {
    if (countryCode === 'TR') state.region = 'TR';
    else if (countryCode === 'US') state.region = 'US';
    else state.region = 'Global';
  }

  // Language mapping: Country primary + Device/Browser fallback (unless user manually chose a language)
  if (forceNotify || !state.manualLangOverride) {
    if (countryCode === 'IR' || countryCode === 'AF' || countryCode === 'TJ') {
      state.lang = 'fa';
    } else if (countryCode === 'TR') {
      state.lang = 'tr';
    } else if (countryCode === 'US') {
      state.lang = 'en';
    } else {
      state.lang = detectBrowserLang();
    }
  }

  state.detectedCountry = countryCode || 'GLOBAL';
  state.geoSource = source;
  state.geoAutoDetected = true;
  saveState();

  if (
    forceNotify ||
    prevRegion !== state.region ||
    prevLang !== state.lang ||
    prevCountry !== state.detectedCountry ||
    prevSource !== state.geoSource
  ) {
    renderApp();
  }
  if (forceNotify) {
    showToast(`${t('geoDetectedToast')} ${state.detectedCountry} (${state.region} / ${state.lang.toUpperCase()}) · ${source}`, 'info');
  }
}

/* ======================================================================
   11. BOOTSTRAP
   ====================================================================== */
function handleDeepLinkHash() {
  const h = (window.location.hash || '').trim();
  if (h.startsWith('#product-')) {
    const pid = h.slice('#product-'.length);
    if (state.products.some(p => p.id === pid)) {
      setTimeout(() => openProductDetailModal(pid), 120);
    }
  } else if (h.startsWith('#guide-')) {
    const gid = h.slice('#guide-'.length);
    if ((state.guides || []).some(g => g.id === gid)) {
      setTimeout(() => openGuideModal(gid), 120);
    }
  }
}

// Storefront Heatmap Passive Zone Listener (v3.8.0)
document.getElementById('storefront-view').addEventListener('click', (e) => {
  if (e.target.closest('.hero-section')) trackHeatmapZone('hero');
  else if (e.target.closest('#top-cat-strip-section')) trackHeatmapZone('top_categories');
  else if (e.target.closest('#recommended-section')) trackHeatmapZone('recommendations');
  else if (e.target.closest('#products-grid')) trackHeatmapZone('catalog_cards');
  else if (e.target.closest('#guides-section')) trackHeatmapZone('guides');
  else if (e.target.closest('#videos-section')) trackHeatmapZone('videos');
  else if (e.target.closest('#coffee-support-card')) trackHeatmapZone('coffee_support');
});

window.addEventListener('hashchange', handleDeepLinkHash);
registerDynamicPWAManifest();
registerServiceWorker();
bindGlobalEvents();
syncAutoThemeByLocalTime(false, false);
setInterval(() => syncAutoThemeByLocalTime(false, false), 60 * 1000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) syncAutoThemeByLocalTime(false, false);
});
applyUrlLocaleParams();
renderApp();
handleDeepLinkHash();
checkScheduledAutoBackup();
detectUserGeoByIP(false);
if (typeof SafeStorage !== 'undefined' && SafeStorage.hydrateFromIDB) {
  SafeStorage.hydrateFromIDB();
}
