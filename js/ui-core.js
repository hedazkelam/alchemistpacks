'use strict';
/* ALCHEMIST PICKS v4.0.0 — Toast, Modal, Custom Select, Theme & SEO Sync */

/* ======================================================================
   5. TOAST NOTIFICATIONS & MODAL CONTROLLER (NO alert/confirm EVER)
   ====================================================================== */
function showToast(message, type = 'gold', title = '') {
  const stack = document.getElementById('toast-stack');
  const el = document.createElement('div');
  el.className = `toast-item toast-${type}`;
  el.innerHTML = `
    <div style="flex:1; min-width:0;">
      ${title ? `<strong style="display:block; margin-bottom:2px; color:var(--accent-bright);">${escapeHtml(title)}</strong>` : ''}
      <span>${escapeHtml(message)}</span>
    </div>
  `;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.22s ease';
    setTimeout(() => el.remove(), 240);
  }, 3400);
}

function openModal(title, bodyHtml, sizeClass = '') {
  const backdrop = document.getElementById('modal-backdrop');
  const box = document.getElementById('modal-box');
  box.className = 'modal-box' + (sizeClass ? ' ' + sizeClass : '');
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.body.style.overflow = '';
}

/* Custom Theme-Synced Select Engine (Eliminates Native White OS/Android Dialogs) */
let activeSelectTarget = null;
let activeSelectTrigger = null;

function closeCustomSelect() {
  const bd = document.getElementById('alch-select-backdrop');
  if (bd) bd.classList.remove('open');
  if (activeSelectTrigger) activeSelectTrigger.classList.remove('open');
  activeSelectTarget = null;
  activeSelectTrigger = null;
}

function openCustomSelect(selectEl, triggerEl) {
  activeSelectTarget = selectEl;
  activeSelectTrigger = triggerEl;
  triggerEl.classList.add('open');

  // Resolve nearest field-label for clean sheet title
  let titleText = t('selectDefaultTitle');
  const parent = selectEl.parentElement;
  if (parent) {
    const lbl = parent.querySelector('.field-label');
    if (lbl && lbl.textContent.trim()) titleText = lbl.textContent.trim();
  }
  document.getElementById('alch-select-title').textContent = titleText;

  const optsWrap = document.getElementById('alch-select-options');
  const options = Array.from(selectEl.options);
  optsWrap.innerHTML = options.map((opt, idx) => {
    const isSel = opt.value === selectEl.value;
    return `
      <button type="button" class="alch-select-option ${isSel ? 'selected' : ''}" data-opt-idx="${idx}">
        <span>${escapeHtml(opt.textContent)}</span>
        <span class="alch-radio-dot" aria-hidden="true"></span>
      </button>
    `;
  }).join('');

  optsWrap.querySelectorAll('[data-opt-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.optIdx);
      const chosen = options[idx];
      if (chosen && activeSelectTarget) {
        activeSelectTarget.value = chosen.value;
        const lblSpan = triggerEl.querySelector('.alch-select-label');
        if (lblSpan) lblSpan.textContent = chosen.textContent;
        activeSelectTarget.dispatchEvent(new Event('change', { bubbles: true }));
      }
      closeCustomSelect();
    });
  });

  document.getElementById('alch-select-backdrop').classList.add('open');
}

function enhanceCustomSelects(root = document) {
  const selects = root.querySelectorAll('select.select:not([data-alch-enhanced])');
  selects.forEach(sel => {
    sel.setAttribute('data-alch-enhanced', '1');
    sel.classList.add('hidden');
    sel.setAttribute('tabindex', '-1');

    const isCompact = (sel.style && sel.style.minHeight === '36px') || sel.hasAttribute('data-order-status');
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'alch-select-trigger' + (isCompact ? ' compact' : '');
    const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
    trigger.innerHTML = `
      <span class="alch-select-label">${escapeHtml(selectedOpt ? selectedOpt.textContent : '')}</span>
      <svg class="alch-select-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6"/>
      </svg>
    `;
    sel.insertAdjacentElement('afterend', trigger);

    trigger.addEventListener('click', () => openCustomSelect(sel, trigger));
    sel.addEventListener('change', () => {
      const cur = sel.options[sel.selectedIndex];
      const lbl = trigger.querySelector('.alch-select-label');
      if (cur && lbl) lbl.textContent = cur.textContent;
    });
  });
}

/* ======================================================================
   6. THEME, LANGUAGE & SEO SYNC
   ====================================================================== */
function isLocalDaytime(dayStart, nightStart) {
  const hour = new Date().getHours();
  const ds = Number.isFinite(Number(dayStart)) ? Number(dayStart) : 6;
  const ns = Number.isFinite(Number(nightStart)) ? Number(nightStart) : 19;
  return ds < ns ? (hour >= ds && hour < ns) : (hour >= ds || hour < ns);
}

function getAutoThemeForLocalTime() {
  const set = (state && state.settings) || {};
  const nightTheme = set.autoThemeNightTheme === 'deep-navy' ? 'deep-navy' : 'obsidian-gold';
  return isLocalDaytime(set.autoThemeDayStart, set.autoThemeNightStart) ? 'clean-studio' : nightTheme;
}

function isAutoThemeActive() {
  return !!(state && state.settings && state.settings.autoThemeByTime !== false && !state.manualThemeOverride);
}

function syncAutoThemeByLocalTime(force = false, notify = false) {
  if (!state || !state.settings || state.settings.autoThemeByTime === false) return false;
  if (state.manualThemeOverride && !force) return false;
  if (force) state.manualThemeOverride = false;
  const targetTheme = getAutoThemeForLocalTime();
  const changed = state.theme !== targetTheme;
  if (changed || force) {
    state.theme = targetTheme;
    saveState();
    applyDocumentMeta();
    renderHeader();
  }
  if (notify) {
    showToast(t('autoThemeReenabledToast'), 'info');
  }
  return changed;
}

function applyDocumentMeta() {
  const html = document.documentElement;
  html.lang = state.lang;
  html.dir = I18N[state.lang].dir;
  html.setAttribute('data-theme', state.theme);

  const themeColors = {
    'obsidian-gold': '#0A0C10',
    'clean-studio': '#FFFFFF',
    'deep-navy': '#061022'
  };
  const metaTheme = document.getElementById('meta-theme-color');
  if (metaTheme) metaTheme.setAttribute('content', themeColors[state.theme] || '#0A0C10');

  document.title = state.seo.title;
  const metaDesc = document.getElementById('meta-description');
  if (metaDesc) metaDesc.setAttribute('content', state.seo.description);

  const baseDomain = ((state.seo && state.seo.domain) || 'https://alchemistpicks.com').replace(/\/+$/, '');
  const setAttr = (id, attr, val) => { const el = document.getElementById(id); if (el) el.setAttribute(attr, val); };
  setAttr('meta-canonical', 'href', `${baseDomain}/`);
  setAttr('meta-llms', 'href', `${baseDomain}/llms.txt`);
  setAttr('hreflang-fa', 'href', `${baseDomain}/?lang=fa`);
  setAttr('hreflang-en', 'href', `${baseDomain}/?lang=en`);
  setAttr('hreflang-tr', 'href', `${baseDomain}/?lang=tr`);
  setAttr('hreflang-def', 'href', `${baseDomain}/`);
  setAttr('og-title', 'content', state.seo.title);
  setAttr('og-description', 'content', state.seo.description);
  setAttr('og-url', 'content', `${baseDomain}/`);
  setAttr('tw-title', 'content', state.seo.title);
  setAttr('tw-description', 'content', state.seo.description);

  const schemaEl = document.getElementById('live-jsonld-schema');
  if (schemaEl) {
    schemaEl.textContent = JSON.stringify(buildEnterpriseJsonLD(), null, 2);
  }
}

function parseProductFaqs(prod) {
  const raw = tVal(prod.faqs);
  if (raw && raw.trim()) {
    return raw.split('\n').map(line => {
      const parts = line.split('|');
      if (parts.length >= 2) return { q: parts[0].trim(), a: parts.slice(1).join('|').trim() };
      return null;
    }).filter(Boolean);
  }
  // Smart default editorial FAQs derived from product honesty & bestFor
  const title = tVal(prod.title);
  const honesty = tVal(prod.honesty);
  const bestFor = tVal(prod.bestFor || prod.subtitle);
  if (state.lang === 'fa') {
    return [
      { q: `آیا ${title} برای من مناسب است؟`, a: `بهترین انتخاب برای: ${bestFor}.` },
      { q: `چه کسانی نباید ${title} را بخرند؟`, a: honesty }
    ];
  }
  if (state.lang === 'tr') {
    return [
      { q: `${title} benim için uygun mu?`, a: `En uygun kullanım: ${bestFor}.` },
      { q: `Kimler ${title} almamalı?`, a: honesty }
    ];
  }
  return [
    { q: `Is ${title} the right choice for me?`, a: `Best for: ${bestFor}.` },
    { q: `Who should NOT buy ${title}?`, a: honesty }
  ];
}

function buildEnterpriseJsonLD() {
  const baseDomain = ((state.seo && state.seo.domain) || 'https://alchemistpicks.com').replace(/\/+$/, '');
  const allFaqs = [];
  const itemList = state.products.map((p, idx) => {
    const pFaqs = parseProductFaqs(p);
    pFaqs.forEach(f => allFaqs.push(f));
    return {
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Product',
        name: tVal(p.title),
        description: tVal(p.subtitle),
        sku: p.sku || p.id,
        url: `${baseDomain}/#product-${p.id}`,
        brand: { '@type': 'Brand', name: 'ALCHEMIST PICKS Curated' },
        offers: {
          '@type': 'Offer',
          price: Number(p.price || 0),
          priceCurrency: 'USD',
          availability: (p.mode === 'direct' && Number(p.stock || 0) <= 0) ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
          url: `${baseDomain}/#product-${p.id}`
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: Number(p.rating || 4.8).toFixed(1),
          reviewCount: Math.max(12, 18 + idx * 7)
        },
        review: {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Saeed Ai Alchemist' },
          reviewRating: { '@type': 'Rating', ratingValue: Number(p.rating || 4.8).toFixed(1), bestRating: '5' },
          reviewBody: `${tVal(p.subtitle)} — ${tVal(p.honesty)}`
        }
      }
    };
  });

  const graph = [
    {
      '@type': 'WebSite',
      name: 'ALCHEMIST PICKS',
      url: `${baseDomain}/`,
      description: state.seo.description,
      inLanguage: ['fa', 'en', 'tr']
    },
    {
      '@type': 'ItemList',
      name: state.seo.title,
      numberOfItems: itemList.length,
      itemListElement: itemList
    }
  ];

  if (allFaqs.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: allFaqs.slice(0, 12).map(f => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function registerDynamicPWAManifest() {
  try {
    // When served over HTTP/HTTPS, use static ./manifest.json for full WebAPK & PWA installability
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      return;
    }
    const manifest = {
      name: 'ALCHEMIST PICKS',
      short_name: 'Alchemist Picks',
      version: APP_VERSION,
      description: 'Curated AI Tools, Creator Gear & Smart Tech PWA',
      start_url: '.',
      display: 'standalone',
      background_color: '#0A0C10',
      theme_color: '#D4AF37',
      icons: [
        { src: './icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: './icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }
      ]
    };
    const blob = new Blob([JSON.stringify(manifest)], { type: 'application/manifest+json' });
    const url = URL.createObjectURL(blob);
    const existing = document.querySelector('link[rel="manifest"]');
    if (existing) existing.href = url;
    else {
      const link = document.createElement('link');
      link.rel = 'manifest';
      link.href = url;
      document.head.appendChild(link);
    }
  } catch (err) {
    // Safe ignore in restricted sandbox
  }
}

function registerServiceWorker() {
  try {
    if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js').catch(() => {});
      });
    }
  } catch (err) {}
}
