'use strict';
/* ALCHEMIST PICKS v4.0.0 — State Management, Multi-Region Helpers & SafeStorage */


/* SafeStorage Hybrid Engine (localStorage + IndexedDB Mirroring for v4.0.0) */
const SafeStorage = (function () {
  const DB_NAME = 'AlchemistPicksDB_v4';
  const STORE_NAME = 'kv';
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function mirrorToIDB(serialized) {
    openDB().then((db) => {
      if (!db) return;
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(serialized, STORAGE_KEY);
      } catch (e) {}
    });
  }

  function hydrateFromIDB() {
    return openDB().then((db) => {
      if (!db) return;
      return new Promise((resolve) => {
        let settled = false;
        const timer = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, 900);
        try {
          const tx = db.transaction(STORE_NAME, 'readonly');
          const req = tx.objectStore(STORE_NAME).get(STORAGE_KEY);
          req.onsuccess = () => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            const rawIDB = req.result;
            const rawLS = (() => { try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; } })();
            if (rawIDB && (!rawLS || rawIDB.length > rawLS.length + 64)) {
              try {
                state = normalizeState(JSON.parse(rawIDB));
                try { localStorage.setItem(STORAGE_KEY, rawIDB); } catch (e) {}
                if (typeof renderApp === 'function') renderApp();
              } catch (e) {}
            } else if (rawLS && !rawIDB) {
              mirrorToIDB(rawLS);
            }
            resolve();
          };
          req.onerror = () => { if (!settled) { settled = true; clearTimeout(timer); resolve(); } };
        } catch (e) {
          if (!settled) { settled = true; clearTimeout(timer); resolve(); }
        }
      });
    });
  }

  return { mirrorToIDB, hydrateFromIDB };
})();

/* ======================================================================
   4. STATE MANAGEMENT & SAFE PERSISTENCE
   ====================================================================== */
const SUPPORTED_REGIONS = ['US', 'TR', 'Global'];
let state = loadState();
let uiState = {
  view: 'storefront', // 'storefront' | 'admin'
  activeCategory: 'all',
  searchQuery: '',
  adminModule: 1,
  editingProductId: null,
  editingVideoId: null,
  onlyAvailableInRegion: false,
  adminRegionFilter: 'all',
  adminUnlocked: false,
  logoTapCount: 0,
  logoTapTimer: null,
  deferredInstallPrompt: null
};

function normalizeProduct(p, idx = 0) {
  const urls = Object.assign(
    { US: p.url || '', TR: p.url || '', Global: p.url || '' },
    p.urls || {}
  );
  const isDir = p.mode === 'direct';
  const defCost = isDir ? Math.round((Number(p.price) || 0) * 0.45) : 0;
  const baseStock = p.stock != null ? Number(p.stock) : (isDir ? 18 : 999);
  const perRegStock = isDir ? Math.max(1, Math.round(baseStock / 3)) : 999;
  const defSku = 'AG-' + String(101 + idx);
  const rawRegions = (p && p.regions) || {};
  const regions = {};
  SUPPORTED_REGIONS.forEach(reg => {
    const rObj = rawRegions[reg] || {};
    regions[reg] = {
      enabled: rObj.enabled !== false,
      url: (rObj.url != null && rObj.url !== '') ? rObj.url : (urls[reg] || p.url || ''),
      price: (rObj.price != null && rObj.price !== '' && Number(rObj.price) > 0) ? Number(rObj.price) : null,
      stock: rObj.stock != null ? Math.max(0, Number(rObj.stock)) : perRegStock,
      shippingNote: rObj.shippingNote || ''
    };
    urls[reg] = regions[reg].url;
  });
  const totalStock = isDir
    ? SUPPORTED_REGIONS.reduce((sum, r) => sum + (regions[r].enabled ? Number(regions[r].stock || 0) : 0), 0)
    : 999;
  return Object.assign(
    { image: '', specs: null, faqs: null, sku: defSku, costPrice: defCost, stock: totalStock, lowStockAlert: 5 },
    p,
    { urls, regions, stock: totalStock }
  );
}

/* Multi-Regional Product Helpers (v3.9.0) */
function getProductRegionConfig(prod, reg = state.region) {
  const r = SUPPORTED_REGIONS.includes(reg) ? reg : 'Global';
  const cfg = (prod && prod.regions && prod.regions[r]) || null;
  if (cfg) return cfg;
  return { enabled: true, url: (prod && prod.urls && prod.urls[r]) || (prod && prod.url) || '', price: null, stock: prod && prod.stock != null ? Number(prod.stock) : 999, shippingNote: '' };
}

function isProductAvailableInRegion(prod, reg = state.region) {
  const cfg = getProductRegionConfig(prod, reg);
  return cfg.enabled !== false;
}

function getRegionalPrice(prod, reg = state.region) {
  const cfg = getProductRegionConfig(prod, reg);
  if (cfg && cfg.price != null && Number(cfg.price) > 0) return Number(cfg.price);
  return Number(prod && prod.price) || 0;
}

function getRegionalStock(prod, reg = state.region) {
  if (!prod || prod.mode !== 'direct') return 999;
  const cfg = getProductRegionConfig(prod, reg);
  return Math.max(0, Number(cfg.stock || 0));
}

function syncProductTotalStock(prod) {
  if (!prod || prod.mode !== 'direct' || !prod.regions) return;
  prod.stock = SUPPORTED_REGIONS.reduce((s, r) => s + (prod.regions[r] && prod.regions[r].enabled !== false ? Number(prod.regions[r].stock || 0) : 0), 0);
}

function getRegionLabel(reg) {
  if (reg === 'US') return t('regUSName');
  if (reg === 'TR') return t('regTRName');
  if (reg === 'Global') return t('regGlobalName');
  return t('regFilterAll');
}

function normalizeState(rawState) {
  const def = getDefaultState();
  const merged = Object.assign({}, def, rawState || {}, {
    seo: Object.assign({}, def.seo, (rawState && rawState.seo) || {}),
    settings: Object.assign({}, def.settings, (rawState && rawState.settings) || {}, {
      rates: Object.assign({}, def.settings.rates, (rawState && rawState.settings && rawState.settings.rates) || {}),
      security: Object.assign({}, def.settings.security, (rawState && rawState.settings && rawState.settings.security) || {}),
      assistantKb: Object.assign({}, def.settings.assistantKb, (rawState && rawState.settings && rawState.settings.assistantKb) || {})
    })
  });
  merged.products = (Array.isArray(merged.products) ? merged.products : def.products).map((p, i) => normalizeProduct(p, i));
  merged.orders = (Array.isArray(merged.orders) ? merged.orders : def.orders).map(o => Object.assign({
    region: o.region || (/tr/i.test(o.email || '') || /istanbul/i.test(o.note || '') ? 'TR' : 'Global'),
    lang: o.lang || 'fa'
  }, o));
  merged.expenses = Array.isArray(merged.expenses) ? merged.expenses : def.expenses;
  merged.behavior = Object.assign({}, def.behavior, (rawState && rawState.behavior) || {});
  merged.behavior.searches = Array.isArray(merged.behavior.searches) ? merged.behavior.searches : def.behavior.searches;
  merged.behavior.catViews = Object.assign({}, def.behavior.catViews, merged.behavior.catViews || {});
  merged.behavior.prodViews = Object.assign({}, def.behavior.prodViews, merged.behavior.prodViews || {});
  merged.behavior.activityLog = Array.isArray(merged.behavior.activityLog) ? merged.behavior.activityLog : def.behavior.activityLog;
  merged.behavior.heatmap = Object.assign({}, def.behavior.heatmap, (merged.behavior && merged.behavior.heatmap) || {});
  merged.securityLogs = Array.isArray(merged.securityLogs) ? merged.securityLogs : [];
  merged.crmCampaigns = Array.isArray(merged.crmCampaigns) ? merged.crmCampaigns : [];
  merged.reportLogs = Array.isArray(merged.reportLogs) ? merged.reportLogs : [];
  merged.settings.autoReport = Object.assign({}, def.settings.autoReport, merged.settings.autoReport || {});
  merged.settings.crmAutoEmail = Object.assign({}, def.settings.crmAutoEmail, merged.settings.crmAutoEmail || {});
  merged.settings.autoBackup = Object.assign({}, def.settings.autoBackup, merged.settings.autoBackup || {});
  const baseCoffee = (merged.settings.coffeeUrl || def.settings.coffeeUrl || 'https://buymeacoffee.com/saeedaialchemist').trim();
  merged.settings.coffeeLinks = Object.assign({}, def.settings.coffeeLinks, { mainUrl: baseCoffee }, merged.settings.coffeeLinks || {});
  if (!merged.settings.coffeeLinks.mainUrl) merged.settings.coffeeLinks.mainUrl = baseCoffee;
  merged.settings.coffeeUrl = merged.settings.coffeeLinks.mainUrl;
  if (merged.settings.taxRate == null) merged.settings.taxRate = 15;
  if (typeof merged.settings.autoThemeByTime !== 'boolean') merged.settings.autoThemeByTime = true;
  const dStart = Number(merged.settings.autoThemeDayStart);
  const nStart = Number(merged.settings.autoThemeNightStart);
  merged.settings.autoThemeDayStart = Number.isFinite(dStart) ? Math.max(0, Math.min(23, Math.floor(dStart))) : 6;
  merged.settings.autoThemeNightStart = Number.isFinite(nStart) ? Math.max(0, Math.min(23, Math.floor(nStart))) : 19;
  merged.settings.autoThemeNightTheme = merged.settings.autoThemeNightTheme === 'deep-navy' ? 'deep-navy' : 'obsidian-gold';
  if (typeof merged.manualThemeOverride !== 'boolean') merged.manualThemeOverride = false;
  merged.leads = (Array.isArray(merged.leads) ? merged.leads : def.leads).map(l => Object.assign({ interest: 'all', welcomeSent: false }, l));
  merged.guides = Array.isArray(merged.guides) ? merged.guides : def.guides;
  if (!merged.seo.domain || merged.seo.domain.replace(/\/+$/, '') === 'https://alchemistgear.com') merged.seo.domain = 'https://alchemistpicks.com';
  if (merged.seo.title && merged.seo.title.includes('ALCHEMIST GEAR')) merged.seo.title = merged.seo.title.replace(/ALCHEMIST GEAR/g, 'ALCHEMIST PICKS');
  if (merged.geoEngineVersion !== 2) {
    merged.geoAutoDetected = false;
    merged.manualLocaleOverride = false;
    merged.manualLangOverride = false;
    merged.manualRegionOverride = false;
    merged.detectedCountry = '';
    merged.geoSource = '';
    merged.geoEngineVersion = 2;
  }
  if (typeof merged.manualLangOverride !== 'boolean') merged.manualLangOverride = !!merged.manualLocaleOverride;
  if (typeof merged.manualRegionOverride !== 'boolean') merged.manualRegionOverride = !!merged.manualLocaleOverride;
  if (typeof merged.geoSource !== 'string') merged.geoSource = '';
  return merged;
}

function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacy) {
        raw = legacy;
        try { localStorage.setItem(STORAGE_KEY, legacy); } catch (e) {}
      }
    }
    if (!raw) return normalizeState(getDefaultState());
    return normalizeState(JSON.parse(raw));
  } catch (err) {
    return normalizeState(getDefaultState());
  }
}

/* Pure-JS SHA-256 fallback for offline file:// contexts where crypto.subtle may be unavailable */
function sha256Fallback(ascii) {
  function rightRotate(v, amount) { return (v >>> amount) | (v << (32 - amount)); }
  const maxWord = Math.pow(2, 32);
  const words = [];
  const utf8 = unescape(encodeURIComponent(ascii));
  const bitLength = utf8.length * 8;
  let hash = sha256Fallback.h = sha256Fallback.h || [];
  const k = sha256Fallback.k = sha256Fallback.k || [];
  let primeCounter = k.length;
  const isComposite = {};
  for (let candidate = 2; primeCounter < 64; candidate++) {
    if (!isComposite[candidate]) {
      for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
      hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
      k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
    }
  }
  hash = hash.slice(0, 8);
  let msg = utf8 + '\x80';
  while ((msg.length % 64) - 56) msg += '\x00';
  for (let i = 0; i < msg.length; i++) {
    const j = msg.charCodeAt(i);
    words[i >> 2] |= j << (((3 - i) % 4) * 8);
  }
  words[words.length] = (bitLength / maxWord) | 0;
  words[words.length] = bitLength;
  for (let j = 0; j < words.length;) {
    const w = words.slice(j, j += 16);
    const oldHash = hash.slice(0);
    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15], w2 = w[i - 2];
      const a = hash[0], e = hash[4];
      const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & hash[5]) ^ ((~e) & hash[6])) + k[i] + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
      const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
      hash.pop();
    }
    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }
  let result = '';
  for (let i = 0; i < 8; i++) {
    for (let j = 3; j + 1; j--) {
      const b = (hash[i] >> (j * 8)) & 255;
      result += ((b < 16) ? '0' : '') + b.toString(16);
    }
  }
  return result;
}

async function sha256Hex(str) {
  try {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (err) {
    // fallback below
  }
  return sha256Fallback(str);
}

/* Smart Currency Display Helper */
function formatSmartPrice(usdPrice) {
  const usd = Number(usdPrice) || 0;
  const mode = (state.settings && state.settings.currencyMode) || 'auto';
  const rates = (state.settings && state.settings.rates) || { TRY: 34.5, IRT: 70000 };
  const usdStr = '$' + usd.toLocaleString();
  const tryVal = Math.round(usd * (Number(rates.TRY) || 34.5));
  const tryStr = '₺' + tryVal.toLocaleString();
  const irtVal = Math.round(usd * (Number(rates.IRT) || 70000));
  const irtStr = irtVal.toLocaleString() + (state.lang === 'fa' ? ' تومان' : ' IRT');

  if (mode === 'USD') return { main: usdStr, sub: '' };
  if (mode === 'TRY') return { main: tryStr, sub: usdStr };
  if (mode === 'IRT') return { main: irtStr, sub: usdStr };

  // Auto smart display
  if (state.region === 'TR' || state.lang === 'tr') return { main: usdStr, sub: '≈ ' + tryStr };
  if (state.lang === 'fa') return { main: usdStr, sub: '≈ ' + irtStr };
  return { main: usdStr, sub: '' };
}

/* Client-side Lightweight Image Compressor with Instant Optimization Metrics (v3.8.0) */
function compressImageFileWithStats(file, maxW = 800, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const origBytes = file.size || 0;
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxW / img.width);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        let format = 'WebP';
        let out = canvas.toDataURL('image/webp', quality);
        if (!out || !out.startsWith('data:image/webp')) {
          format = 'JPEG';
          out = canvas.toDataURL('image/jpeg', quality);
        }
        const base64Part = (out.split(',')[1] || '');
        const outBytes = Math.round((base64Part.length * 3) / 4);
        const savedPct = origBytes > 0 ? Math.max(0, Math.round((1 - (outBytes / origBytes)) * 100)) : 0;
        resolve({ dataUrl: out, origBytes, outBytes, width: w, height: h, format, savedPct });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function compressImageFile(file, maxW = 800, quality = 0.82) {
  return compressImageFileWithStats(file, maxW, quality).then(r => r.dataUrl);
}

function formatKB(bytes) {
  const kb = (Number(bytes) || 0) / 1024;
  return kb >= 1024 ? (kb / 1024).toFixed(2) + ' MB' : Math.max(1, Math.round(kb)) + ' KB';
}

/* Affiliate URL Validator (v3.8.0) */
function validateAffiliateUrl(rawUrl) {
  const val = (rawUrl || '').trim();
  if (!val) return { state: 'empty', msg: '' };
  try {
    const u = new URL(val);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') {
      return { state: 'err', msg: t('valUrlErr') };
    }
    if (!u.hostname || !u.hostname.includes('.')) {
      return { state: 'err', msg: t('valUrlErr') };
    }
    const lower = val.toLowerCase();
    const hasAffParam = /(?:[?&](?:tag|ref|via|aff|aff_id|partner|utm_source|irclickid|clickid)=)/i.test(lower);
    if (hasAffParam) return { state: 'ok', msg: t('valUrlOkAff') };
    return { state: 'warn', msg: t('valUrlOkPlain') };
  } catch (e) {
    return { state: 'err', msg: t('valUrlErr') };
  }
}

/* Security Audit Logger for Failed Stealth / Admin Login Attempts (v3.8.0) */
function logSecurityEvent(source, detail) {
  const env = detectClientEnv();
  const stealthActive = !!(state.settings && state.settings.security && state.settings.security.stealthMode);
  state.securityLogs = state.securityLogs || [];
  state.securityLogs.unshift({
    id: 'SEC-' + Date.now().toString().slice(-6),
    source: source + (stealthActive ? ' [Stealth]' : ''),
    detail: detail || 'Invalid passcode',
    device: env.device,
    os: env.os,
    ts: formatNow()
  });
  if (state.securityLogs.length > 50) state.securityLogs.length = 50;
  state.notifications.unshift({
    id: 'n-sec-' + Date.now(),
    read: false,
    text: {
      fa: `هشدار امنیتی: تلاش ناموفق برای ورود به پنل مدیریت (${source}${stealthActive ? ' - حالت مخفی' : ''})`,
      en: `Security Alert: Failed Admin login attempt (${source}${stealthActive ? ' - Stealth' : ''})`,
      tr: `Güvenlik Uyarısı: Başarısız yönetici giriş denemesi (${source}${stealthActive ? ' - Gizli Mod' : ''})`
    },
    ts: 'Now'
  });
  saveState();
  renderHeader();
}

/* Scheduled Auto-Backup Engine (Rotating 5 Snapshots in localStorage) */
const AUTO_BACKUP_KEY = 'alchemist_picks_auto_backups_v1';
function getAutoBackups() {
  try {
    const raw = localStorage.getItem(AUTO_BACKUP_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function runAutoBackupSnapshot(manual = false) {
  try {
    const snaps = getAutoBackups();
    const copy = JSON.parse(JSON.stringify(state));
    copy.currentUser = null;
    const snap = {
      id: 'BAK-' + Date.now().toString().slice(-6),
      version: APP_VERSION,
      ts: formatNow(),
      iso: new Date().toISOString(),
      trigger: manual ? 'Manual' : 'Scheduled',
      productsCount: (copy.products || []).length,
      data: copy
    };
    snaps.unshift(snap);
    if (snaps.length > 5) snaps.length = 5;
    localStorage.setItem(AUTO_BACKUP_KEY, JSON.stringify(snaps));
    state.settings.autoBackup = state.settings.autoBackup || { enabled: true, frequency: 'daily', lastRun: '' };
    state.settings.autoBackup.lastRun = snap.iso;
    saveState();
    return snap;
  } catch (e) { return null; }
}
function checkScheduledAutoBackup() {
  const cfg = (state.settings && state.settings.autoBackup) || {};
  if (!cfg.enabled) return;
  const intervalHours = cfg.frequency === 'weekly' ? 168 : (cfg.frequency === '3days' ? 72 : 24);
  const lastMs = cfg.lastRun ? Date.parse(cfg.lastRun) : 0;
  if (!lastMs || (Date.now() - lastMs) >= intervalHours * 3600 * 1000) {
    runAutoBackupSnapshot(false);
  }
}

/* Heatmap Tracker (v3.8.0) */
function trackHeatmapZone(zone) {
  if (!zone) return;
  state.behavior = state.behavior || { searches: [], catViews: {}, prodViews: {}, activityLog: [], heatmap: {} };
  state.behavior.heatmap = state.behavior.heatmap || {};
  state.behavior.heatmap[zone] = (Number(state.behavior.heatmap[zone]) || 0) + 1;
  saveState();
}

function getLangVal(field, langKey) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[langKey] || '';
}

function saveState() {
  try {
    const serialized = JSON.stringify(state);
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (lsErr) {
      // Fallback when localStorage quota is exceeded
    }
    if (typeof SafeStorage !== 'undefined' && SafeStorage.mirrorToIDB) {
      SafeStorage.mirrorToIDB(serialized);
    }
  } catch (err) {
    // Graceful fallback in restricted contexts
  }
}

function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

function tVal(field) {
  if (field == null) return '';
  if (typeof field === 'string') return field;
  return field[state.lang] || field.en || field.fa || Object.values(field)[0] || '';
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatNow() {
  const d = new Date();
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function detectClientEnv() {
  const ua = navigator.userAgent || '';
  let device = 'Desktop';
  if (/tablet|ipad/i.test(ua)) device = 'Tablet';
  else if (/mobi|android|iphone/i.test(ua)) device = 'Mobile';

  let os = 'Windows';
  if (/android/i.test(ua)) os = 'Android';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/mac os x|macintosh/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';
  return { device, os };
}

function safeCopyText(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(t('copiedToast'), 'success');
  } catch (err) {
    showToast(text, 'info');
  }
}
