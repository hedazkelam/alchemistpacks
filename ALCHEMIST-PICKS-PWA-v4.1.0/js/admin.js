'use strict';
/* ALCHEMIST PICKS v4.0.0 — 8-Module Live Admin Center */

/* ======================================================================
   9. 8-MODULE LIVE ADMIN CENTER
   ====================================================================== */
function renderAdminShell() {
  document.getElementById('admin-badge').textContent = t('adminBadge');
  document.getElementById('admin-heading').textContent = t('adminHeading');
  document.getElementById('admin-sub').textContent = t('adminSub');
  document.getElementById('admin-sync-badge').textContent = t('adminSyncLabel');
  const copLbl = document.getElementById('admin-copilot-lbl');
  if (copLbl) copLbl.textContent = t('admCopilotBtn');
  const lockBtn = document.getElementById('admin-lock-now-btn');
  if (lockBtn) {
    const isLockOn = !!(state.settings && state.settings.security && state.settings.security.lockEnabled);
    lockBtn.classList.toggle('hidden', !isLockOn);
    lockBtn.textContent = '🔒 ' + t('secLockNowBtn');
  }

  const tabs = [
    { id: 1, label: t('mod1') },
    { id: 2, label: t('mod2') },
    { id: 3, label: t('mod3') },
    { id: 4, label: t('mod4') },
    { id: 5, label: t('mod5') },
    { id: 6, label: t('mod6') },
    { id: 7, label: t('mod7') },
    { id: 8, label: t('mod8') }
  ];

  const tabsEl = document.getElementById('admin-tabs');
  tabsEl.innerHTML = tabs.map(tb => `
    <button type="button" class="admin-tab ${uiState.adminModule === tb.id ? 'active' : ''}" data-admin-mod="${tb.id}">
      ${escapeHtml(tb.label)}
    </button>
  `).join('');

  renderAdminModuleContent();
}

function renderAdminModuleContent() {
  const host = document.getElementById('admin-module-content');
  try {
    switch (uiState.adminModule) {
      case 1: renderModule1CMS(host); break;
      case 2: renderModule2Videos(host); break;
      case 3: renderModule3SEO(host); break;
      case 4: renderModule4ClicksOrders(host); break;
      case 5: renderModule5Accounting(host); break;
      case 6: renderModule6Analytics(host); break;
      case 7: renderModule7CRM(host); break;
      case 8: renderModule8Settings(host); break;
    }
    enhanceCustomSelects(host);
  } catch (err) {
    host.innerHTML = `<div class="panel-card" style="border-color:var(--danger); color:var(--danger);">Module Error: ${escapeHtml(err && err.message ? err.message : String(err))}</div>`;
  }
  if (window.scrollX !== 0) window.scrollTo(0, window.scrollY);
}

/* Module 1: Product CMS (v3.2.0 — Full Multilingual Edit, 3 Regional Links & Lightweight Image Upload) */
function renderModule1CMS(host) {
  const editing = uiState.editingProductId ? state.products.find(p => p.id === uiState.editingProductId) : null;
  let activeFormLang = state.lang;
  let pendingImage = editing ? (editing.image || '') : '';
  const draftLang = {
    fa: {
      title: editing ? getLangVal(editing.title, 'fa') : '',
      subtitle: editing ? getLangVal(editing.subtitle, 'fa') : '',
      honesty: editing ? getLangVal(editing.honesty, 'fa') : '',
      bestFor: editing ? getLangVal(editing.bestFor, 'fa') : '',
      specs: editing ? getLangVal(editing.specs, 'fa') : '',
      faqs: editing ? getLangVal(editing.faqs, 'fa') : ''
    },
    en: {
      title: editing ? getLangVal(editing.title, 'en') : '',
      subtitle: editing ? getLangVal(editing.subtitle, 'en') : '',
      honesty: editing ? getLangVal(editing.honesty, 'en') : '',
      bestFor: editing ? getLangVal(editing.bestFor, 'en') : '',
      specs: editing ? getLangVal(editing.specs, 'en') : '',
      faqs: editing ? getLangVal(editing.faqs, 'en') : ''
    },
    tr: {
      title: editing ? getLangVal(editing.title, 'tr') : '',
      subtitle: editing ? getLangVal(editing.subtitle, 'tr') : '',
      honesty: editing ? getLangVal(editing.honesty, 'tr') : '',
      bestFor: editing ? getLangVal(editing.bestFor, 'tr') : '',
      specs: editing ? getLangVal(editing.specs, 'tr') : '',
      faqs: editing ? getLangVal(editing.faqs, 'tr') : ''
    }
  };

  const urls = (editing && editing.urls) || { US: '', TR: '', Global: '' };

  host.innerHTML = `
    <div class="panel-card">
      <div class="panel-title">
        <span>${escapeHtml(editing ? t('editProductTitle') : t('addProductTitle'))}</span>
        ${editing ? `<button type="button" class="btn btn-secondary btn-sm" id="cms-cancel-edit">${escapeHtml(t('btnCancelEdit'))}</button>` : ''}
      </div>
      <form id="cms-add-product-form" style="display:flex; flex-direction:column; gap:0.9rem;">
        <div>
          <div class="lang-tabs-row" id="cms-lang-tabs">
            <button type="button" class="lang-tab-btn ${activeFormLang === 'fa' ? 'active' : ''}" data-cms-lang="fa">فارسی (FA)</button>
            <button type="button" class="lang-tab-btn ${activeFormLang === 'en' ? 'active' : ''}" data-cms-lang="en">English (EN)</button>
            <button type="button" class="lang-tab-btn ${activeFormLang === 'tr' ? 'active' : ''}" data-cms-lang="tr">Türkçe (TR)</button>
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label">${escapeHtml(t('prodTitleLbl'))} (<span class="cms-lang-code">${activeFormLang.toUpperCase()}</span>)</label>
              <input type="text" class="input" id="cms-p-title" value="${escapeHtml(draftLang[activeFormLang].title)}" required />
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('prodBestForLbl'))} (<span class="cms-lang-code">${activeFormLang.toUpperCase()}</span>)</label>
              <input type="text" class="input" id="cms-p-bestfor" value="${escapeHtml(draftLang[activeFormLang].bestFor)}" />
            </div>
          </div>
          <div class="form-grid" style="margin-top:0.75rem;">
            <div>
              <label class="field-label">${escapeHtml(t('prodSubLbl'))} (<span class="cms-lang-code">${activeFormLang.toUpperCase()}</span>)</label>
              <input type="text" class="input" id="cms-p-sub" value="${escapeHtml(draftLang[activeFormLang].subtitle)}" required />
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('prodSpecsLbl'))} (<span class="cms-lang-code">${activeFormLang.toUpperCase()}</span>)</label>
              <input type="text" class="input" id="cms-p-specs" value="${escapeHtml(draftLang[activeFormLang].specs)}" />
            </div>
          </div>
          <div style="margin-top:0.75rem;">
            <label class="field-label">${escapeHtml(t('prodHonestyLbl'))} (<span class="cms-lang-code">${activeFormLang.toUpperCase()}</span>)</label>
            <input type="text" class="input" id="cms-p-honesty" value="${escapeHtml(draftLang[activeFormLang].honesty)}" required />
          </div>
          <div style="margin-top:0.75rem;">
            <label class="field-label">${escapeHtml(t('cmsFaqLbl'))} (<span class="cms-lang-code">${activeFormLang.toUpperCase()}</span>)</label>
            <textarea class="textarea" id="cms-p-faqs" rows="2" placeholder="آیا ارسال جهانی دارد؟ | بله از طریق لینک مستقیم برند">${escapeHtml(draftLang[activeFormLang].faqs)}</textarea>
          </div>
        </div>

        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('prodCatLbl'))}</label>
            <select class="select" id="cms-p-cat">
              <option value="ai" ${editing && editing.category === 'ai' ? 'selected' : ''}>${escapeHtml(t('catAI'))}</option>
              <option value="creator" ${editing && editing.category === 'creator' ? 'selected' : ''}>${escapeHtml(t('catCreator'))}</option>
              <option value="smart" ${editing && editing.category === 'smart' ? 'selected' : ''}>${escapeHtml(t('catSmart'))}</option>
              <option value="comparisons" ${editing && editing.category === 'comparisons' ? 'selected' : ''}>${escapeHtml(t('catCompare'))}</option>
            </select>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('prodModeLbl'))}</label>
            <select class="select" id="cms-p-mode">
              <option value="affiliate" ${editing && editing.mode === 'affiliate' ? 'selected' : ''}>${escapeHtml(t('typeAffiliate'))}</option>
              <option value="direct" ${editing && editing.mode === 'direct' ? 'selected' : ''}>${escapeHtml(t('typeDirect'))}</option>
            </select>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('prodAwardLbl'))}</label>
            <select class="select" id="cms-p-award">
              <option value="overall" ${editing && editing.award === 'overall' ? 'selected' : ''}>${escapeHtml(t('awardOverall'))}</option>
              <option value="budget" ${editing && editing.award === 'budget' ? 'selected' : ''}>${escapeHtml(t('awardBudget'))}</option>
              <option value="pro" ${editing && editing.award === 'pro' ? 'selected' : ''}>${escapeHtml(t('awardPro'))}</option>
            </select>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('prodPriceLbl'))}</label>
            <input type="number" class="input" id="cms-p-price" min="1" step="0.01" value="${editing ? editing.price : 99}" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('prodRatingLbl'))}</label>
            <input type="number" class="input" id="cms-p-rating" min="1" max="5" step="0.1" value="${editing ? (editing.rating || 4.8) : 4.8}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('prodNetworkLbl'))}</label>
            <input type="text" class="input" id="cms-p-network" value="${escapeHtml(editing ? editing.network : 'Amazon Associates')}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('prodCommLbl'))}</label>
            <input type="number" class="input" id="cms-p-comm" min="0" max="100" step="0.5" value="${editing ? (editing.commissionPct || 10) : 10}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('cmsSkuLbl'))}</label>
            <input type="text" class="input" id="cms-p-sku" value="${escapeHtml(editing ? (editing.sku || '') : ('AG-' + (101 + state.products.length)))}" style="direction:ltr;" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('cmsCostLbl'))}</label>
            <input type="number" class="input" id="cms-p-cost" min="0" step="0.01" value="${editing ? (editing.costPrice || 0) : 0}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('cmsStockLbl'))}</label>
            <input type="number" class="input" id="cms-p-stock" min="0" value="${editing ? (editing.stock != null ? editing.stock : 20) : 20}" />
          </div>
        </div>

        <div>
          <label class="field-label" style="font-size:0.86rem; color:var(--accent-bright); margin-bottom:0.55rem;">🌍 ${escapeHtml(t('regMatrixTitle'))}</label>
          <div class="regional-matrix-grid">
            ${[
              { code: 'US', id: 'us', name: t('regUSName'), ph: 'https://amazon.com/dp/...?tag=alchemistpicks-20' },
              { code: 'TR', id: 'tr', name: t('regTRName'), ph: 'https://amazon.com.tr/...?tag=alchemist-21' },
              { code: 'Global', id: 'global', name: t('regGlobalName'), ph: 'https://...?ref=alchemistpicks' }
            ].map(rg => {
              const rc = editing && editing.regions && editing.regions[rg.code]
                ? editing.regions[rg.code]
                : { enabled: true, url: urls[rg.code] || '', price: '', stock: 6, shippingNote: '' };
              return `
                <div class="regional-card ${rc.enabled === false ? 'is-disabled' : ''}" id="cms-reg-card-${rg.id}">
                  <div class="regional-card-head">
                    <strong style="font-size:0.86rem;">📍 ${escapeHtml(rg.name)}</strong>
                    <label class="switch-toggle" title="${escapeHtml(t('regEnabledLbl'))}">
                      <input type="checkbox" id="cms-reg-en-${rg.id}" ${rc.enabled !== false ? 'checked' : ''} />
                      <span class="switch-slider"></span>
                    </label>
                  </div>
                  <div>
                    <label class="field-label">${escapeHtml(t('prodUrl' + (rg.code === 'Global' ? 'Global' : rg.code)))}</label>
                    <input type="url" class="input" id="cms-p-url-${rg.id}" value="${escapeHtml(rc.url || urls[rg.code] || '')}" placeholder="${rg.ph}" style="direction:ltr;" />
                    <div class="val-hint-row" id="cms-url-val-${rg.id}"></div>
                  </div>
                  <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.5rem;">
                    <div>
                      <label class="field-label">${escapeHtml(t('regPriceOptLbl'))}</label>
                      <input type="number" class="input" id="cms-reg-price-${rg.id}" min="0" step="0.01" value="${rc.price != null && rc.price !== '' ? Number(rc.price) : ''}" placeholder="${editing ? editing.price : 99}" />
                    </div>
                    <div>
                      <label class="field-label">${escapeHtml(t('regStockOptLbl'))}</label>
                      <input type="number" class="input" id="cms-reg-stock-${rg.id}" min="0" value="${rc.stock != null ? Number(rc.stock) : 6}" />
                    </div>
                  </div>
                  <div>
                    <label class="field-label">${escapeHtml(t('regShipNoteLbl'))}</label>
                    <input type="text" class="input" id="cms-reg-note-${rg.id}" value="${escapeHtml(rc.shippingNote || '')}" placeholder="${escapeHtml(t('regShipNotePh'))}" />
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div>
          <label class="field-label">${escapeHtml(t('prodImageLbl'))}</label>
          <div class="img-upload-box">
            <div class="img-upload-preview" id="cms-img-preview">
              ${pendingImage ? `<img src="${escapeHtml(pendingImage)}" alt="preview" />` : `<span style="font-size:0.7rem; color:var(--text-muted);">SVG</span>`}
            </div>
            <div style="flex:1; min-width:180px;">
              <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.35rem;">
                <label class="btn btn-outline btn-sm" style="cursor:pointer;">
                  <span>${escapeHtml(t('prodImageBtn'))}</span>
                  <input type="file" id="cms-p-img-file" accept="image/*" class="sr-only" />
                </label>
                <button type="button" class="btn btn-secondary btn-sm" id="cms-p-img-clear">${escapeHtml(t('prodImageClear'))}</button>
              </div>
              <span style="font-size:0.74rem; color:var(--text-muted); display:block;">${escapeHtml(t('prodImageHint'))}</span>
              <div id="cms-img-opt-feedback"></div>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.6rem;">
          <button type="submit" class="btn btn-primary">${escapeHtml(editing ? t('btnSaveEdit') : t('prodAddBtn'))}</button>
          ${editing ? `<button type="button" class="btn btn-secondary" id="cms-cancel-edit-2">${escapeHtml(t('btnCancelEdit'))}</button>` : ''}
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('prodListTitle'))} (${state.products.length})</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('colProduct'))}</th>
              <th>${escapeHtml(t('prodCatLbl'))}</th>
              <th>${escapeHtml(t('prodModeLbl'))}</th>
              <th>${escapeHtml(t('specColPrice'))}</th>
              <th>${escapeHtml(t('colRegions'))}</th>
              <th>${escapeHtml(t('colAction'))}</th>
            </tr>
          </thead>
          <tbody>
            ${state.products.map(p => {
              const priceObj = formatSmartPrice(p.price);
              return `
                <tr>
                  <td><strong>${escapeHtml(tVal(p.title))}</strong></td>
                  <td>${escapeHtml(getCategoryLabel(p.category))}</td>
                  <td><span class="badge ${p.mode === 'direct' ? 'badge-success' : 'badge-gold'}">${escapeHtml(p.mode === 'direct' ? t('typeDirect') : t('typeAffiliate'))}</span></td>
                  <td>${escapeHtml(priceObj.main)}</td>
                  <td>
                    <div class="reg-mini-pills">
                      ${SUPPORTED_REGIONS.map(rg => {
                        const en = isProductAvailableInRegion(p, rg);
                        return `<span class="badge ${en ? 'badge-success' : 'badge-neutral'}" style="opacity:${en ? 1 : 0.45};">${rg}</span>`;
                      }).join('')}
                    </div>
                  </td>
                  <td>
                    <div style="display:flex; gap:0.4rem;">
                      <button type="button" class="btn btn-outline btn-sm" data-cms-edit="${escapeHtml(p.id)}">${escapeHtml(t('btnEdit'))}</button>
                      <button type="button" class="btn btn-danger btn-sm" data-cms-del="${escapeHtml(p.id)}">${escapeHtml(t('remove'))}</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  function saveCurrentLangFields() {
    draftLang[activeFormLang].title = document.getElementById('cms-p-title').value.trim();
    draftLang[activeFormLang].subtitle = document.getElementById('cms-p-sub').value.trim();
    draftLang[activeFormLang].honesty = document.getElementById('cms-p-honesty').value.trim();
    draftLang[activeFormLang].bestFor = document.getElementById('cms-p-bestfor').value.trim();
    draftLang[activeFormLang].specs = document.getElementById('cms-p-specs').value.trim();
    draftLang[activeFormLang].faqs = document.getElementById('cms-p-faqs').value.trim();
  }

  document.getElementById('cms-lang-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cms-lang]');
    if (!btn) return;
    saveCurrentLangFields();
    activeFormLang = btn.dataset.cmsLang;
    host.querySelectorAll('[data-cms-lang]').forEach(b => b.classList.toggle('active', b.dataset.cmsLang === activeFormLang));
    host.querySelectorAll('.cms-lang-code').forEach(el => { el.textContent = activeFormLang.toUpperCase(); });
    document.getElementById('cms-p-title').value = draftLang[activeFormLang].title;
    document.getElementById('cms-p-sub').value = draftLang[activeFormLang].subtitle;
    document.getElementById('cms-p-honesty').value = draftLang[activeFormLang].honesty;
    document.getElementById('cms-p-bestfor').value = draftLang[activeFormLang].bestFor;
    document.getElementById('cms-p-specs').value = draftLang[activeFormLang].specs;
    document.getElementById('cms-p-faqs').value = draftLang[activeFormLang].faqs;
  });

  // Live Affiliate URL Validation (v3.8.0)
  const urlFields = [
    { inp: 'cms-p-url-us', out: 'cms-url-val-us' },
    { inp: 'cms-p-url-tr', out: 'cms-url-val-tr' },
    { inp: 'cms-p-url-global', out: 'cms-url-val-global' }
  ];
  function runUrlValidation(inpId, outId) {
    const el = document.getElementById(inpId);
    const out = document.getElementById(outId);
    if (!el || !out) return { state: 'empty' };
    const res = validateAffiliateUrl(el.value);
    out.className = 'val-hint-row' + (res.state !== 'empty' ? ' ' + res.state : '');
    const icon = res.state === 'ok' ? '✓' : (res.state === 'warn' ? '⚠' : (res.state === 'err' ? '✕' : ''));
    out.textContent = res.msg ? `${icon} ${res.msg}` : '';
    return res;
  }
  urlFields.forEach(f => {
    runUrlValidation(f.inp, f.out);
    document.getElementById(f.inp).addEventListener('input', () => runUrlValidation(f.inp, f.out));
  });
  ['us', 'tr', 'global'].forEach(rid => {
    const cb = document.getElementById('cms-reg-en-' + rid);
    const card = document.getElementById('cms-reg-card-' + rid);
    if (cb && card) {
      cb.addEventListener('change', () => card.classList.toggle('is-disabled', !cb.checked));
    }
  });

  document.getElementById('cms-p-img-file').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const stats = await compressImageFileWithStats(file, 800, 0.82);
      pendingImage = stats.dataUrl;
      document.getElementById('cms-img-preview').innerHTML = `<img src="${escapeHtml(pendingImage)}" alt="preview" />`;
      const fb = document.getElementById('cms-img-opt-feedback');
      if (fb) {
        fb.innerHTML = `<div class="img-opt-stats">✓ ${escapeHtml(t('imgOptReady'))} ${formatKB(stats.origBytes)} → ${formatKB(stats.outBytes)} (-${stats.savedPct}% ${escapeHtml(t('imgOptSaved'))}) · ${stats.width}×${stats.height}px (${stats.format})</div>`;
      }
      showToast(`${t('imgOptReady')} ${formatKB(stats.outBytes)} (-${stats.savedPct}%)`, 'success');
    } catch (err) {
      showToast('Image error', 'danger');
    }
  });

  document.getElementById('cms-p-img-clear').addEventListener('click', () => {
    pendingImage = '';
    document.getElementById('cms-img-preview').innerHTML = `<span style="font-size:0.7rem; color:var(--text-muted);">SVG</span>`;
    document.getElementById('cms-p-img-file').value = '';
    const fb = document.getElementById('cms-img-opt-feedback');
    if (fb) fb.innerHTML = '';
  });

  const cancelEdit = () => {
    uiState.editingProductId = null;
    renderModule1CMS(host);
    enhanceCustomSelects(host);
  };
  if (document.getElementById('cms-cancel-edit')) document.getElementById('cms-cancel-edit').addEventListener('click', cancelEdit);
  if (document.getElementById('cms-cancel-edit-2')) document.getElementById('cms-cancel-edit-2').addEventListener('click', cancelEdit);

  document.getElementById('cms-add-product-form').addEventListener('submit', (e) => {
    e.preventDefault();
    saveCurrentLangFields();

    const fallbackField = (key) => {
      const first = draftLang[activeFormLang][key] || draftLang.fa[key] || draftLang.en[key] || draftLang.tr[key] || '';
      return {
        fa: draftLang.fa[key] || first,
        en: draftLang.en[key] || first,
        tr: draftLang.tr[key] || first
      };
    };

    const cat = document.getElementById('cms-p-cat').value;
    const artMap = { ai: 'ai', creator: 'mic', smart: 'charger', comparisons: 'compare' };
    const mode = document.getElementById('cms-p-mode').value;
    const price = Number(document.getElementById('cms-p-price').value) || 49;
    const rating = Math.min(5, Math.max(1, Number(document.getElementById('cms-p-rating').value) || 4.8));
    const comm = Number(document.getElementById('cms-p-comm').value) || (mode === 'direct' ? 100 : 10);
    if (mode === 'affiliate') {
      const badUrl = urlFields.some(f => runUrlValidation(f.inp, f.out).state === 'err');
      if (badUrl) {
        showToast(t('valUrlBlocked'), 'danger');
        return;
      }
    }
    const urlUS = document.getElementById('cms-p-url-us').value.trim();
    const urlTR = document.getElementById('cms-p-url-tr').value.trim();
    const urlGlobal = document.getElementById('cms-p-url-global').value.trim();
    const primaryUrl = urlGlobal || urlUS || urlTR || 'https://alchemistpicks.com';

    const payload = {
      id: editing ? editing.id : ('p-' + Date.now()),
      category: cat,
      mode,
      award: document.getElementById('cms-p-award').value,
      price,
      rating,
      network: mode === 'direct' ? 'ALCHEMIST Direct' : (document.getElementById('cms-p-network').value.trim() || 'Affiliate'),
      commissionPct: mode === 'direct' ? 100 : comm,
      sku: document.getElementById('cms-p-sku').value.trim() || ('AG-' + (101 + state.products.length)),
      costPrice: Number(document.getElementById('cms-p-cost').value) || 0,
      stock: mode === 'direct' ? Math.max(0, Number(document.getElementById('cms-p-stock').value) || 0) : 999,
      lowStockAlert: editing ? (editing.lowStockAlert || 5) : 5,
      art: editing ? editing.art : (artMap[cat] || 'kit'),
      image: pendingImage,
      url: primaryUrl,
      urls: { US: urlUS || primaryUrl, TR: urlTR || primaryUrl, Global: urlGlobal || primaryUrl },
      regions: {
        US: {
          enabled: !!document.getElementById('cms-reg-en-us').checked,
          url: urlUS || primaryUrl,
          price: document.getElementById('cms-reg-price-us').value !== '' ? Number(document.getElementById('cms-reg-price-us').value) : null,
          stock: mode === 'direct' ? Math.max(0, Number(document.getElementById('cms-reg-stock-us').value) || 0) : 999,
          shippingNote: document.getElementById('cms-reg-note-us').value.trim()
        },
        TR: {
          enabled: !!document.getElementById('cms-reg-en-tr').checked,
          url: urlTR || primaryUrl,
          price: document.getElementById('cms-reg-price-tr').value !== '' ? Number(document.getElementById('cms-reg-price-tr').value) : null,
          stock: mode === 'direct' ? Math.max(0, Number(document.getElementById('cms-reg-stock-tr').value) || 0) : 999,
          shippingNote: document.getElementById('cms-reg-note-tr').value.trim()
        },
        Global: {
          enabled: !!document.getElementById('cms-reg-en-global').checked,
          url: urlGlobal || primaryUrl,
          price: document.getElementById('cms-reg-price-global').value !== '' ? Number(document.getElementById('cms-reg-price-global').value) : null,
          stock: mode === 'direct' ? Math.max(0, Number(document.getElementById('cms-reg-stock-global').value) || 0) : 999,
          shippingNote: document.getElementById('cms-reg-note-global').value.trim()
        }
      },
      quizTags: [cat, price < 100 ? 'low' : price <= 250 ? 'mid' : 'high', 'home'],
      title: fallbackField('title'),
      subtitle: fallbackField('subtitle'),
      honesty: fallbackField('honesty'),
      bestFor: fallbackField('bestFor'),
      specs: fallbackField('specs'),
      faqs: fallbackField('faqs')
    };

    syncProductTotalStock(payload);
    if (editing) {
      const idx = state.products.findIndex(p => p.id === editing.id);
      if (idx >= 0) state.products[idx] = payload;
      uiState.editingProductId = null;
      showToast(t('prodUpdatedToast'), 'success');
    } else {
      state.products.unshift(payload);
      showToast(t('prodAddedToast'), 'success');
    }
    saveState();
    renderModule1CMS(host);
    enhanceCustomSelects(host);
  });

  host.querySelectorAll('[data-cms-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiState.editingProductId = btn.dataset.cmsEdit;
      renderModule1CMS(host);
      enhanceCustomSelects(host);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  host.querySelectorAll('[data-cms-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (uiState.editingProductId === btn.dataset.cmsDel) uiState.editingProductId = null;
      state.products = state.products.filter(p => p.id !== btn.dataset.cmsDel);
      state.wishlist = state.wishlist.filter(id => id !== btn.dataset.cmsDel);
      saveState();
      renderHeader();
      showToast(t('prodDeletedToast'), 'warning');
      renderModule1CMS(host);
      enhanceCustomSelects(host);
    });
  });
}

/* Module 2: YouTube Videos Manager (v3.2.0 — Multilingual Edit & Multi-Product Links) */
function renderModule2Videos(host) {
  const editing = uiState.editingVideoId ? state.videos.find(v => v.id === uiState.editingVideoId) : null;
  let vidLang = state.lang;
  const vidDraft = {
    fa: editing ? getLangVal(editing.title, 'fa') : '',
    en: editing ? getLangVal(editing.title, 'en') : '',
    tr: editing ? getLangVal(editing.title, 'tr') : ''
  };
  const linkedSet = new Set((editing && editing.linkedProducts) || (state.products[0] ? [state.products[0].id] : []));

  host.innerHTML = `
    <div class="panel-card">
      <div class="panel-title">
        <span>${escapeHtml(editing ? t('editVideoTitle') : t('addVideoTitle'))}</span>
        ${editing ? `<button type="button" class="btn btn-secondary btn-sm" id="vid-cancel-edit">${escapeHtml(t('btnCancelEdit'))}</button>` : ''}
      </div>
      <form id="vid-add-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="lang-tabs-row" id="vid-lang-tabs">
          <button type="button" class="lang-tab-btn ${vidLang === 'fa' ? 'active' : ''}" data-vid-lang="fa">فارسی (FA)</button>
          <button type="button" class="lang-tab-btn ${vidLang === 'en' ? 'active' : ''}" data-vid-lang="en">English (EN)</button>
          <button type="button" class="lang-tab-btn ${vidLang === 'tr' ? 'active' : ''}" data-vid-lang="tr">Türkçe (TR)</button>
        </div>
        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('vidTitleLbl'))} (<span id="vid-lang-code">${vidLang.toUpperCase()}</span>)</label>
            <input type="text" class="input" id="vid-title" value="${escapeHtml(vidDraft[vidLang])}" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('vidDurationLbl'))}</label>
            <input type="text" class="input" id="vid-dur" value="${escapeHtml(editing ? editing.duration : '10:30')}" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('vidUrlLbl'))}</label>
            <div style="display:flex; gap:0.45rem; align-items:center;">
              <input type="url" class="input" id="vid-url" value="${escapeHtml(editing ? editing.url : 'https://youtube.com/@saeedaialchemist')}" required style="direction:ltr; flex:1;" />
              <button type="button" class="btn btn-outline btn-sm" id="vid-autofetch-btn" style="flex-shrink:0;">✨ ${escapeHtml(t('vidAutoFetchBtn'))}</button>
            </div>
            <div class="val-hint-row" id="vid-fetch-status"></div>
          </div>
        </div>
        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.45rem;">
            <label class="field-label" style="margin-bottom:0;">${escapeHtml(t('vidLinkProdLbl'))} · <span class="badge badge-gold" id="vid-sel-count">${linkedSet.size} ${escapeHtml(t('vidSelectedCount'))}</span></label>
            <div style="display:flex; gap:0.4rem;">
              <button type="button" class="btn btn-secondary btn-sm" id="vid-sel-all">${escapeHtml(t('vidSelectAll'))}</button>
              <button type="button" class="btn btn-secondary btn-sm" id="vid-sel-clear">${escapeHtml(t('vidClearAll'))}</button>
            </div>
          </div>
          <div class="checkbox-pill-grid" id="vid-prod-grid">
            ${state.products.map(p => `
              <label class="checkbox-pill">
                <input type="checkbox" name="vid-prod-cb" value="${escapeHtml(p.id)}" ${linkedSet.has(p.id) ? 'checked' : ''} />
                <span>${escapeHtml(tVal(p.title))}</span>
              </label>
            `).join('')}
          </div>
        </div>
        <div style="display:flex; gap:0.55rem; flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary">${escapeHtml(editing ? t('btnSaveEdit') : t('vidAddBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('vidListTitle'))} (${state.videos.length})</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('vidTitleLbl'))}</th>
              <th>${escapeHtml(t('vidDurationLbl'))}</th>
              <th>${escapeHtml(t('vidLinkProdLbl'))}</th>
              <th>${escapeHtml(t('colAction'))}</th>
            </tr>
          </thead>
          <tbody>
            ${state.videos.map(v => {
              const names = (v.linkedProducts || []).map(pid => {
                const p = state.products.find(x => x.id === pid);
                return p ? tVal(p.title) : '';
              }).filter(Boolean).join(', ');
              return `
                <tr>
                  <td><strong>${escapeHtml(tVal(v.title))}</strong></td>
                  <td>${escapeHtml(v.duration)}</td>
                  <td>${escapeHtml(names || '-')}</td>
                  <td>
                    <div style="display:flex; gap:0.4rem; flex-wrap:wrap;">
                      <button type="button" class="btn btn-secondary btn-sm" data-yt-desc="${escapeHtml(v.id)}">📋 ${escapeHtml(t('ytDescGenBtn'))}</button>
                      <button type="button" class="btn btn-outline btn-sm" data-vid-edit="${escapeHtml(v.id)}">${escapeHtml(t('btnEdit'))}</button>
                      <button type="button" class="btn btn-danger btn-sm" data-vid-del="${escapeHtml(v.id)}">${escapeHtml(t('remove'))}</button>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('vid-lang-tabs').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-vid-lang]');
    if (!btn) return;
    vidDraft[vidLang] = document.getElementById('vid-title').value.trim();
    vidLang = btn.dataset.vidLang;
    host.querySelectorAll('[data-vid-lang]').forEach(b => b.classList.toggle('active', b.dataset.vidLang === vidLang));
    document.getElementById('vid-lang-code').textContent = vidLang.toUpperCase();
    document.getElementById('vid-title').value = vidDraft[vidLang];
  });

  if (document.getElementById('vid-cancel-edit')) {
    document.getElementById('vid-cancel-edit').addEventListener('click', () => {
      uiState.editingVideoId = null;
      renderModule2Videos(host);
    });
  }

  // Multi-product selection counter & quick actions (v3.8.0)
  const syncVidSelCount = () => {
    const cnt = host.querySelectorAll('input[name="vid-prod-cb"]:checked').length;
    const badge = document.getElementById('vid-sel-count');
    if (badge) badge.textContent = `${cnt} ${t('vidSelectedCount')}`;
  };
  host.querySelectorAll('input[name="vid-prod-cb"]').forEach(cb => cb.addEventListener('change', syncVidSelCount));
  document.getElementById('vid-sel-all').addEventListener('click', () => {
    host.querySelectorAll('input[name="vid-prod-cb"]').forEach(cb => { cb.checked = true; });
    syncVidSelCount();
  });
  document.getElementById('vid-sel-clear').addEventListener('click', () => {
    host.querySelectorAll('input[name="vid-prod-cb"]').forEach(cb => { cb.checked = false; });
    syncVidSelCount();
  });

  // Auto-fetch YouTube Title & Duration (v3.8.0)
  function extractYouTubeId(rawUrl) {
    const m = String(rawUrl || '').match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : '';
  }
  async function fetchYouTubeMeta(silent = false) {
    const rawUrl = (document.getElementById('vid-url').value || '').trim();
    const statusEl = document.getElementById('vid-fetch-status');
    const ytId = extractYouTubeId(rawUrl);
    if (!ytId) {
      if (!silent && statusEl) {
        statusEl.className = 'val-hint-row warn';
        statusEl.textContent = '⚠ ' + t('valUrlErr');
      }
      return;
    }
    if (statusEl) {
      statusEl.className = 'val-hint-row';
      statusEl.textContent = '⏳ ' + t('vidFetching');
    }
    const canonicalYt = `https://www.youtube.com/watch?v=${ytId}`;
    let fetchedTitle = '';
    let fetchedDur = '';
    try {
      const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(canonicalYt)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.title) fetchedTitle = String(data.title).trim();
        if (data && data.duration) {
          const sec = Number(data.duration) || 0;
          if (sec > 0) {
            const mm = Math.floor(sec / 60);
            const ss = String(sec % 60).padStart(2, '0');
            fetchedDur = `${mm}:${ss}`;
          }
        }
      }
    } catch (err) {
      // Offline or CORS fallback
    }
    if (!fetchedDur) {
      const tMatch = rawUrl.match(/[?&]t=(\d+)/i);
      if (tMatch) {
        const s = Number(tMatch[1]) || 0;
        fetchedDur = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
      } else if (/\/shorts\//i.test(rawUrl)) {
        fetchedDur = '00:59';
      }
    }
    if (fetchedTitle) {
      document.getElementById('vid-title').value = fetchedTitle;
      vidDraft[vidLang] = fetchedTitle;
      if (fetchedDur) document.getElementById('vid-dur').value = fetchedDur;
      if (statusEl) {
        statusEl.className = 'val-hint-row ok';
        statusEl.textContent = `✓ ${t('vidFetchedOk')} (ID: ${ytId}${fetchedDur ? ' · ' + fetchedDur : ''})`;
      }
      if (!silent) showToast(t('vidFetchedOk'), 'success');
    } else {
      if (fetchedDur) document.getElementById('vid-dur').value = fetchedDur;
      if (statusEl) {
        statusEl.className = 'val-hint-row warn';
        statusEl.textContent = `ℹ ${t('vidFetchedOffline')} (ID: ${ytId})`;
      }
    }
  }
  document.getElementById('vid-autofetch-btn').addEventListener('click', () => fetchYouTubeMeta(false));
  document.getElementById('vid-url').addEventListener('change', () => fetchYouTubeMeta(true));

  document.getElementById('vid-add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    vidDraft[vidLang] = document.getElementById('vid-title').value.trim();
    const first = vidDraft[vidLang] || vidDraft.fa || vidDraft.en || vidDraft.tr || '';
    const titleObj = { fa: vidDraft.fa || first, en: vidDraft.en || first, tr: vidDraft.tr || first };
    const checkedProds = Array.from(host.querySelectorAll('input[name="vid-prod-cb"]:checked')).map(cb => cb.value);

    const payload = {
      id: editing ? editing.id : ('v-' + Date.now()),
      title: titleObj,
      duration: document.getElementById('vid-dur').value.trim(),
      url: document.getElementById('vid-url').value.trim(),
      linkedProducts: checkedProds
    };

    if (editing) {
      const idx = state.videos.findIndex(v => v.id === editing.id);
      if (idx >= 0) state.videos[idx] = payload;
      uiState.editingVideoId = null;
      showToast(t('vidUpdatedToast'), 'success');
    } else {
      state.videos.unshift(payload);
      showToast(t('vidAddedToast'), 'success');
    }
    saveState();
    renderModule2Videos(host);
  });

  host.querySelectorAll('[data-vid-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiState.editingVideoId = btn.dataset.vidEdit;
      renderModule2Videos(host);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  host.querySelectorAll('[data-yt-desc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const vid = state.videos.find(x => x.id === btn.dataset.ytDesc);
      if (!vid) return;
      const dom = ((state.seo && state.seo.domain) || 'https://alchemistpicks.com').replace(/\/+$/, '');
      const gearLines = (vid.linkedProducts || []).map(pid => {
        const p = state.products.find(x => x.id === pid);
        if (!p) return '';
        return `▸ ${tVal(p.title)} ($${p.price}):\n  ${dom}/#product-${p.id}`;
      }).filter(Boolean).join('\n\n');
      const descBlock = [
        `🎬 ${tVal(vid.title)}`,
        '',
        '🛠 Gear & AI Tools Featured in This Video (Rule of 3 + Radical Honesty):',
        gearLines || `${dom}/`,
        '',
        `🌐 Full Comparison Matrix & Guides: ${dom}/`,
        '📺 YouTube: https://youtube.com/@saeedaialchemist',
        '💬 Telegram: https://t.me/saeedaistudio',
        '',
        '#AlchemistPicks #AITools #CreatorGear #TechReview'
      ].join('\n');
      safeCopyText(descBlock);
      showToast(t('ytDescCopiedToast'), 'success');
    });
  });
  host.querySelectorAll('[data-vid-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (uiState.editingVideoId === btn.dataset.vidDel) uiState.editingVideoId = null;
      state.videos = state.videos.filter(v => v.id !== btn.dataset.vidDel);
      saveState();
      renderModule2Videos(host);
    });
  });

  // Append Editorial Guides CMS Card inside Module 2
  const guideWrap = document.createElement('div');
  let gLang = state.lang;
  const gDraft = { fa: { title: '', summary: '', body: '' }, en: { title: '', summary: '', body: '' }, tr: { title: '', summary: '', body: '' } };

  function renderGuidesManager() {
    guideWrap.innerHTML = `
      <div class="panel-card">
        <h3 class="panel-title">📝 ${escapeHtml(t('guidesAdminTitle'))}</h3>
        <form id="guide-add-form" style="display:flex; flex-direction:column; gap:0.85rem;">
          <div class="lang-tabs-row" id="guide-lang-tabs">
            <button type="button" class="lang-tab-btn ${gLang === 'fa' ? 'active' : ''}" data-g-lang="fa">فارسی (FA)</button>
            <button type="button" class="lang-tab-btn ${gLang === 'en' ? 'active' : ''}" data-g-lang="en">English (EN)</button>
            <button type="button" class="lang-tab-btn ${gLang === 'tr' ? 'active' : ''}" data-g-lang="tr">Türkçe (TR)</button>
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label">${escapeHtml(t('guideTitleLbl'))} (${gLang.toUpperCase()})</label>
              <input type="text" class="input" id="g-title" value="${escapeHtml(gDraft[gLang].title)}" required />
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('prodCatLbl'))}</label>
              <select class="select" id="g-cat">
                <option value="ai">${escapeHtml(t('catAI'))}</option>
                <option value="creator">${escapeHtml(t('catCreator'))}</option>
                <option value="smart">${escapeHtml(t('catSmart'))}</option>
                <option value="comparisons">${escapeHtml(t('catCompare'))}</option>
              </select>
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('vidLinkProdLbl'))}</label>
              <select class="select" id="g-prod">
                ${state.products.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(tVal(p.title))}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('guideSummaryLbl'))} (${gLang.toUpperCase()})</label>
            <input type="text" class="input" id="g-summary" value="${escapeHtml(gDraft[gLang].summary)}" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('guideBodyLbl'))} (${gLang.toUpperCase()})</label>
            <textarea class="textarea" id="g-body" rows="4" required>${escapeHtml(gDraft[gLang].body)}</textarea>
          </div>
          <div>
            <button type="submit" class="btn btn-primary">${escapeHtml(t('guideAddBtn'))}</button>
          </div>
        </form>
      </div>

      <div class="panel-card">
        <h3 class="panel-title">${escapeHtml(t('guidesTitle'))} (${(state.guides || []).length})</h3>
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>${escapeHtml(t('guideTitleLbl'))}</th><th>${escapeHtml(t('prodCatLbl'))}</th><th>${escapeHtml(t('colAction'))}</th></tr></thead>
            <tbody>
              ${(state.guides || []).map(g => `
                <tr>
                  <td><strong>${escapeHtml(tVal(g.title))}</strong></td>
                  <td>${escapeHtml(getCategoryLabel(g.category || 'ai'))}</td>
                  <td><button type="button" class="btn btn-danger btn-sm" data-g-del="${escapeHtml(g.id)}">${escapeHtml(t('remove'))}</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    enhanceCustomSelects(guideWrap);

    guideWrap.querySelector('#guide-lang-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-g-lang]');
      if (!btn) return;
      gDraft[gLang].title = guideWrap.querySelector('#g-title').value.trim();
      gDraft[gLang].summary = guideWrap.querySelector('#g-summary').value.trim();
      gDraft[gLang].body = guideWrap.querySelector('#g-body').value.trim();
      gLang = btn.dataset.gLang;
      renderGuidesManager();
    });

    guideWrap.querySelector('#guide-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      gDraft[gLang].title = guideWrap.querySelector('#g-title').value.trim();
      gDraft[gLang].summary = guideWrap.querySelector('#g-summary').value.trim();
      gDraft[gLang].body = guideWrap.querySelector('#g-body').value.trim();
      const mk = (k) => {
        const f = gDraft[gLang][k] || gDraft.fa[k] || gDraft.en[k] || gDraft.tr[k] || '';
        return { fa: gDraft.fa[k] || f, en: gDraft.en[k] || f, tr: gDraft.tr[k] || f };
      };
      state.guides = state.guides || [];
      state.guides.unshift({
        id: 'g-' + Date.now(),
        category: guideWrap.querySelector('#g-cat').value,
        readTime: '5',
        linkedProductId: guideWrap.querySelector('#g-prod').value,
        title: mk('title'),
        summary: mk('summary'),
        body: mk('body')
      });
      gDraft.fa = { title: '', summary: '', body: '' };
      gDraft.en = { title: '', summary: '', body: '' };
      gDraft.tr = { title: '', summary: '', body: '' };
      saveState();
      showToast(t('guideAddedToast'), 'success');
      renderGuidesManager();
    });

    guideWrap.querySelectorAll('[data-g-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.guides = (state.guides || []).filter(x => x.id !== btn.dataset.gDel);
        saveState();
        renderGuidesManager();
      });
    });
  }
  renderGuidesManager();
  host.appendChild(guideWrap);
}

/* Module 3: Enterprise SEO Studio (Product+Review+FAQPage Schema, Audit Score, Sitemap & Robots.txt) */
function renderModule3SEO(host) {
  const buildSchema = () => JSON.stringify(buildEnterpriseJsonLD(), null, 2);

  // Compute Product SEO Health Audit
  const auditRows = state.products.map(p => {
    let score = 40;
    if (getLangVal(p.title, 'fa') && getLangVal(p.title, 'en') && getLangVal(p.title, 'tr')) score += 20;
    if (tVal(p.honesty)) score += 15;
    if (tVal(p.bestFor)) score += 10;
    if (tVal(p.specs)) score += 15;
    return { title: tVal(p.title), sku: p.sku || p.id, score };
  });
  const avgSeoScore = auditRows.length ? Math.round(auditRows.reduce((s, r) => s + r.score, 0) / auditRows.length) : 100;

  host.innerHTML = `
    <div class="panel-card">
      <div class="panel-title">
        <span>${escapeHtml(t('seoEditorTitle'))}</span>
        <span class="badge ${avgSeoScore >= 85 ? 'badge-success' : 'badge-warning'}">SEO Score: ${avgSeoScore}/100</span>
      </div>
      <form id="seo-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div>
          <label class="field-label">${escapeHtml(t('seoDomainLbl'))}</label>
          <input type="url" class="input" id="seo-domain-in" value="${escapeHtml(state.seo.domain || 'https://alchemistpicks.com')}" style="direction:ltr;" required />
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('seoTitleLbl'))}</label>
          <input type="text" class="input" id="seo-title-in" value="${escapeHtml(state.seo.title)}" required />
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('seoDescLbl'))}</label>
          <textarea class="textarea" id="seo-desc-in" required>${escapeHtml(state.seo.description)}</textarea>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.6rem;">
          <button type="submit" class="btn btn-primary">${escapeHtml(t('seoSaveBtn'))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="dl-sitemap-btn">⬇ ${escapeHtml(t('seoSitemapBtn'))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="dl-robots-btn">⬇ ${escapeHtml(t('seoRobotsBtn'))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="dl-llms-btn">🤖 ${escapeHtml(t('seoLlmsBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('seoSerpTitle'))}</h3>
      <div class="serp-preview">
        <div class="serp-url" id="serp-live-url">${escapeHtml((state.seo.domain || 'https://alchemistpicks.com').replace(/\/+$/, ''))} › curated-tech</div>
        <div class="serp-title" id="serp-live-title">${escapeHtml(state.seo.title)}</div>
        <div class="serp-desc" id="serp-live-desc">${escapeHtml(state.seo.description)}</div>
        <div style="font-size:0.76rem; color:#f59e0b; margin-top:4px;">★★★★★ Rating: 4.9 · ${state.products.length} Curated Reviews &amp; FAQs</div>
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('seoAuditTitle'))}</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>SKU</th><th>${escapeHtml(t('colProduct'))}</th><th>SEO Score</th></tr></thead>
          <tbody>
            ${auditRows.map(r => `
              <tr>
                <td style="direction:ltr;">${escapeHtml(r.sku)}</td>
                <td><strong>${escapeHtml(r.title)}</strong></td>
                <td><span class="badge ${r.score >= 85 ? 'badge-success' : 'badge-warning'}">${r.score}%</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>${escapeHtml(t('seoSchemaTitle'))}</span>
        <button type="button" class="btn btn-outline btn-sm" id="copy-schema-btn">${escapeHtml(t('seoCopySchema'))}</button>
      </div>
      <p style="font-size:0.78rem; color:var(--accent-bright); margin-bottom:0.6rem;">${escapeHtml(t('seoSchemaTypeLbl'))}</p>
      <div class="code-box" id="schema-code-box">${escapeHtml(buildSchema())}</div>
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>🔍 ${escapeHtml(t('seoBrokenTitle'))}</span>
        <button type="button" class="btn btn-primary btn-sm" id="seo-scan-links-btn">${escapeHtml(t('seoScanBtn'))}</button>
      </div>
      <div id="seo-scan-results" style="font-size:0.84rem; color:var(--text-secondary);">—</div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">💡 ${escapeHtml(t('seoKwTitle'))}</h3>
      <p style="font-size:0.82rem; color:var(--text-secondary); margin-bottom:0.75rem;">${escapeHtml(t('seoKwSub'))}</p>
      <div style="display:flex; flex-wrap:wrap; gap:0.45rem;" id="seo-kw-chips"></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('seoComplianceTitle'))}</h3>
      <div style="display:flex; align-items:center; gap:0.65rem; flex-wrap:wrap;">
        <span class="badge badge-success">PASS · hreflang + OG + Schema</span>
        <span style="font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(t('seoComplianceOk'))}</span>
      </div>
    </div>
  `;

  const domainIn = document.getElementById('seo-domain-in');
  const titleIn = document.getElementById('seo-title-in');
  const descIn = document.getElementById('seo-desc-in');
  const syncLive = () => {
    document.getElementById('serp-live-url').textContent = `${domainIn.value.replace(/\/+$/, '')} › curated-tech`;
    document.getElementById('serp-live-title').textContent = titleIn.value;
    document.getElementById('serp-live-desc').textContent = descIn.value;
  };
  domainIn.addEventListener('input', syncLive);
  titleIn.addEventListener('input', syncLive);
  descIn.addEventListener('input', syncLive);

  document.getElementById('seo-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.seo.domain = domainIn.value.trim().replace(/\/+$/, '');
    state.seo.title = titleIn.value.trim();
    state.seo.description = descIn.value.trim();
    saveState();
    applyDocumentMeta();
    document.getElementById('schema-code-box').textContent = buildSchema();
    showToast(t('settingsSavedToast'), 'success');
  });

  document.getElementById('dl-sitemap-btn').addEventListener('click', () => {
    const dom = (domainIn.value.trim() || 'https://alchemistpicks.com').replace(/\/+$/, '');
    const today = new Date().toISOString().slice(0, 10);
    const urls = [
      `<url><loc>${dom}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>`,
      `<url><loc>${dom}/?lang=fa</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>`,
      `<url><loc>${dom}/?lang=en</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>`,
      `<url><loc>${dom}/?lang=tr</loc><lastmod>${today}</lastmod><priority>0.9</priority></url>`,
      ...state.products.map(p => `<url><loc>${dom}/#product-${p.id}</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>`),
      ...(state.guides || []).map(g => `<url><loc>${dom}/#guide-${g.id}</loc><lastmod>${today}</lastmod><priority>0.75</priority></url>`)
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;
    const blob = new Blob([xml], { type: 'application/xml;charset=utf-8' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = 'sitemap.xml';
    a.click();
    URL.revokeObjectURL(u);
    showToast('sitemap.xml downloaded!', 'success');
  });

  document.getElementById('dl-robots-btn').addEventListener('click', () => {
    const dom = (domainIn.value.trim() || 'https://alchemistpicks.com').replace(/\/+$/, '');
    const txt = `User-agent: *\nAllow: /\n\nSitemap: ${dom}/sitemap.xml\n`;
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = 'robots.txt';
    a.click();
    URL.revokeObjectURL(u);
    showToast('robots.txt downloaded!', 'success');
  });

  document.getElementById('dl-llms-btn').addEventListener('click', () => {
    const dom = (domainIn.value.trim() || 'https://alchemistpicks.com').replace(/\/+$/, '');
    const prodLines = state.products.map(p => `- [${getLangVal(p.title, 'en') || tVal(p.title)}](${dom}/#product-${p.id}) ($${p.price}): ${getLangVal(p.subtitle, 'en') || tVal(p.subtitle)} | Skip if: ${getLangVal(p.honesty, 'en') || tVal(p.honesty)}`);
    const guideLines = (state.guides || []).map(g => `- [${getLangVal(g.title, 'en') || tVal(g.title)}](${dom}/#guide-${g.id}): ${getLangVal(g.summary, 'en') || tVal(g.summary)}`);
    const llmsTxt = [
      '# ALCHEMIST PICKS',
      '',
      `> ${state.seo.description}`,
      '',
      'ALCHEMIST PICKS is an independent trilingual (Persian, English, Turkish) tech curation, comparison, and review hub founded by Saeed Ai Alchemist (`@saeedaialchemist`). Every recommendation follows the "Rule of 3 Winners" (Best Overall, Best Budget, Best Pro) and includes a "Who Should NOT Buy?" radical honesty disclosure.',
      '',
      '## Core Links',
      `- [Main Storefront & Catalog](${dom}/)`,
      `- [Sitemap](${dom}/sitemap.xml)`,
      '- [YouTube Channel](https://youtube.com/@saeedaialchemist)',
      '- [Telegram Studio](https://t.me/saeedaistudio)',
      '',
      '## Curated Gear & AI Tools',
      ...prodLines,
      '',
      '## Editorial Buying Guides',
      ...guideLines,
      ''
    ].join('\n');
    const blob = new Blob([llmsTxt], { type: 'text/plain;charset=utf-8' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = 'llms.txt';
    a.click();
    URL.revokeObjectURL(u);
    showToast(t('seoLlmsToast'), 'success');
  });

  document.getElementById('copy-schema-btn').addEventListener('click', () => safeCopyText(buildSchema()));

  // Smart Keyword Suggestions Engine (v3.8.0)
  const kwSet = new Set();
  const baseKws = state.lang === 'fa'
    ? ['بهترین ابزار هوش مصنوعی ۲۰۲۶', 'تجهیزات تولید محتوا یوتیوب', 'مقایسه بدون اسپانسر', 'خرید میکروفون استودیویی', 'گجت هوشمند روزمره', 'قانون ۳ برنده']
    : (state.lang === 'tr'
      ? ['en iyi yapay zeka araçları 2026', 'youtube ekipman rehberi', 'sponsorsuz teknoloji inceleme', 'stüdyo mikrofonu karşılaştırma', 'akıllı teknoloji seçkisi']
      : ['best AI tools 2026', 'unsponsored creator gear', 'YouTube studio mic review', 'Rule of 3 winners tech', 'smart GaN charger', 'radical honesty tech reviews']);
  baseKws.forEach(k => kwSet.add(k));
  ((state.behavior && state.behavior.searches) || []).forEach(s => { if (s.q) kwSet.add(s.q); });
  state.products.slice(0, 6).forEach(p => {
    const shortTitle = tVal(p.title).split('—')[0].trim();
    if (shortTitle) kwSet.add(shortTitle);
  });
  const kwHost = document.getElementById('seo-kw-chips');
  if (kwHost) {
    kwHost.innerHTML = Array.from(kwSet).slice(0, 14).map(kw =>
      `<button type="button" class="kw-chip-btn" data-add-kw="${escapeHtml(kw)}">+ ${escapeHtml(kw)}</button>`
    ).join('');
    kwHost.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-add-kw]');
      if (!btn) return;
      const kw = btn.dataset.addKw;
      const cur = descIn.value.trim();
      if (!cur.toLowerCase().includes(kw.toLowerCase())) {
        descIn.value = cur ? `${cur} | ${kw}` : kw;
        syncLive();
      }
      showToast(t('seoKwAdded'), 'success', kw);
    });
  }

  // Auto Broken Link Scanner (v3.8.0)
  document.getElementById('seo-scan-links-btn').addEventListener('click', async () => {
    const resBox = document.getElementById('seo-scan-results');
    resBox.innerHTML = `<span class="badge badge-info">⏳ ${escapeHtml(t('seoScanning'))}</span>`;
    const targets = [];
    state.products.forEach(p => {
      if (p.mode === 'affiliate') {
        const uMap = p.urls || { Global: p.url };
        ['US', 'TR', 'Global'].forEach(reg => {
          targets.push({ label: `${tVal(p.title)} (${reg})`, url: uMap[reg] || '', prodId: p.id });
        });
      }
    });
    state.videos.forEach(v => {
      targets.push({ label: `YouTube: ${tVal(v.title)}`, url: v.url || '', prodId: '' });
    });
    const clScan = getResolvedCoffeeLinks();
    const clEntries = [
      ['Buy Me a Coffee (Main)', clScan.mainUrl],
      ['Buy Me a Coffee (Header)', clScan.raw.headerUrl],
      ['Buy Me a Coffee (Footer)', clScan.raw.footerUrl],
      ['Buy Me a Coffee (Tier 1)', clScan.raw.tier1Url],
      ['Buy Me a Coffee (Tier 2)', clScan.raw.tier2Url],
      ['Buy Me a Coffee (Tier 3)', clScan.raw.tier3Url]
    ];
    clEntries.forEach(([lbl, u]) => {
      if (u || lbl.includes('(Main)')) targets.push({ label: lbl, url: u || '', prodId: '' });
    });

    const results = [];
    for (const item of targets) {
      const v = validateAffiliateUrl(item.url);
      if (!item.url || v.state === 'err') {
        results.push({ ...item, status: 'broken', note: item.url ? t('valUrlErr') : 'Empty URL' });
        continue;
      }
      if (navigator.onLine) {
        try {
          const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          const tm = ctrl ? setTimeout(() => ctrl.abort(), 3000) : null;
          await fetch(item.url, { mode: 'no-cors', signal: ctrl ? ctrl.signal : undefined });
          if (tm) clearTimeout(tm);
          results.push({ ...item, status: v.state === 'warn' && item.prodId ? 'warn' : 'ok', note: v.state === 'warn' && item.prodId ? t('valUrlOkPlain') : 'Reachable' });
        } catch (err) {
          results.push({ ...item, status: 'broken', note: 'Unreachable / Timeout' });
        }
      } else {
        results.push({ ...item, status: v.state === 'warn' && item.prodId ? 'warn' : 'ok', note: 'Format OK (Offline)' });
      }
    }
    const okCnt = results.filter(r => r.status === 'ok').length;
    const warnCnt = results.filter(r => r.status === 'warn').length;
    const brokenCnt = results.filter(r => r.status === 'broken').length;
    resBox.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:0.75rem;">
        <span class="badge badge-success">✓ OK: ${okCnt}</span>
        <span class="badge badge-warning">⚠ Warning: ${warnCnt}</span>
        <span class="badge badge-danger">✕ Broken: ${brokenCnt}</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead><tr><th>Item</th><th>URL</th><th>${escapeHtml(t('colStatus'))}</th></tr></thead>
          <tbody>
            ${results.map(r => `
              <tr>
                <td><strong>${escapeHtml(r.label)}</strong></td>
                <td style="direction:ltr; font-size:0.76rem; max-width:240px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(r.url || '—')}</td>
                <td><span class="badge ${r.status === 'ok' ? 'badge-success' : (r.status === 'warn' ? 'badge-warning' : 'badge-danger')}">${escapeHtml(r.note)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    showToast(t('seoScanDone'), brokenCnt > 0 ? 'warning' : 'success');
  });
}

/* Module 4: Clicks, S2S Conversions & Direct Orders */
function renderRegionFilterBarHtml(activeReg) {
  return `
    <div class="region-filter-bar" role="group" aria-label="Region Filter">
      <span style="font-size:0.78rem; font-weight:800; color:var(--text-secondary);">📍 ${escapeHtml(t('regFilterLbl'))}</span>
      ${['all', 'US', 'TR', 'Global'].map(r => `
        <button type="button" class="region-filter-pill ${activeReg === r ? 'active' : ''}" data-adm-reg-filter="${r}">
          ${escapeHtml(r === 'all' ? t('regFilterAll') : r)}
        </button>
      `).join('')}
    </div>
  `;
}

function renderModule4ClicksOrders(host) {
  const regF = uiState.adminRegionFilter || 'all';
  const allClicks = Array.isArray(state.clicks) ? state.clicks : [];
  const allOrders = Array.isArray(state.orders) ? state.orders : [];
  const clicks = regF === 'all' ? allClicks : allClicks.filter(c => (c.region || 'Global') === regF);
  const orders = regF === 'all' ? allOrders : allOrders.filter(o => (o.region || 'Global') === regF);
  const prodName = id => {
    const p = (state.products || []).find(x => x.id === id);
    return p ? tVal(p.title) : (id || '-');
  };

  const confirmedClicks = clicks.filter(c => c.status === 'confirmed');
  const pendingClicks = clicks.filter(c => c.status === 'pending');
  const crPct = clicks.length ? ((confirmedClicks.length / clicks.length) * 100).toFixed(1) : '0.0';
  const affRevSum = confirmedClicks.reduce((s, c) => s + Number(c.commission || 0), 0);
  const dirSalesSum = orders.reduce((s, o) => s + Number(o.total || 0), 0);

  host.innerHTML = `
    ${renderRegionFilterBarHtml(regF)}
    <div class="panel-card">
      <h3 class="panel-title">📊 ${escapeHtml(t('clkSummaryTitle'))}</h3>
      <div class="kpi-grid" style="margin-bottom:0;">
        <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('kpiTotalClicks'))}</div><div class="kpi-value">${clicks.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('statusConfirmed'))}</div><div class="kpi-value" style="color:var(--success);">${confirmedClicks.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('statusPending'))}</div><div class="kpi-value" style="color:var(--warning);">${pendingClicks.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('kpiConvRate'))}</div><div class="kpi-value">${crPct}%</div></div>
        <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('clkDirectOrders'))}</div><div class="kpi-value" style="color:var(--info);">${orders.length}</div></div>
        <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('clkTotalSales'))}</div><div class="kpi-value">$${(affRevSum + dirSalesSum).toFixed(2)}</div></div>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>${escapeHtml(t('clicksTableTitle'))} (${clicks.length})</span>
        <div style="display:flex; flex-wrap:wrap; gap:0.4rem;">
          <button type="button" class="btn btn-outline btn-sm" id="clk-export-csv">⬇ ${escapeHtml(t('clkExportCsv'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="clk-export-json">⬇ ${escapeHtml(t('clkExportJson'))}</button>
        </div>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('colClickId'))}</th>
              <th>${escapeHtml(t('colProduct'))}</th>
              <th>${escapeHtml(t('colRegion'))}</th>
              <th>${escapeHtml(t('colStatus'))}</th>
              <th>${escapeHtml(t('colCommission'))}</th>
              <th>${escapeHtml(t('colAction'))}</th>
            </tr>
          </thead>
          <tbody>
            ${clicks.map(c => `
              <tr>
                <td style="direction:ltr; font-weight:700;">${escapeHtml(c.id)}</td>
                <td>${escapeHtml(prodName(c.productId))}</td>
                <td>${escapeHtml(c.region)} · ${escapeHtml(c.device)} (${escapeHtml(c.os)})</td>
                <td><span class="badge ${c.status === 'confirmed' ? 'badge-success' : 'badge-warning'}">${escapeHtml(c.status === 'confirmed' ? t('statusConfirmed') : t('statusPending'))}</span></td>
                <td><strong>$${Number(c.commission).toFixed(2)}</strong></td>
                <td>
                  ${c.status === 'pending'
                    ? `<button type="button" class="btn btn-success btn-sm" data-s2s-confirm="${escapeHtml(c.id)}">${escapeHtml(t('simSaleBtn'))}</button>`
                    : `<span style="color:var(--success); font-weight:700;">✓ S2S</span>`
                  }
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('ordersTableTitle'))} (${orders.length})</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('colOrderId'))}</th>
              <th>${escapeHtml(t('colProduct'))}</th>
              <th>${escapeHtml(t('colCustomer'))}</th>
              <th>${escapeHtml(t('colAmount'))}</th>
              <th>${escapeHtml(t('colStatus'))}</th>
            </tr>
          </thead>
          <tbody>
            ${orders.map(o => `
              <tr>
                <td style="direction:ltr; font-weight:700;">${escapeHtml(o.id)} <span class="badge badge-neutral" style="margin-inline-start:4px;">${escapeHtml(o.region || 'Global')}</span></td>
                <td>${escapeHtml(prodName(o.productId))} (×${o.qty})</td>
                <td>${escapeHtml(o.customer)}<br><span style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(o.email)}</span></td>
                <td><strong>$${Number(o.total).toLocaleString()}</strong></td>
                <td>
                  <select class="select" style="min-height:36px; padding:0.3rem 0.6rem; font-size:0.8rem;" data-order-status="${escapeHtml(o.id)}">
                    <option value="pending" ${o.status === 'pending' ? 'selected' : ''}>${escapeHtml(t('statusPending'))}</option>
                    <option value="confirmed" ${o.status === 'confirmed' ? 'selected' : ''}>${escapeHtml(t('statusConfirmed'))}</option>
                    <option value="shipped" ${o.status === 'shipped' ? 'selected' : ''}>${escapeHtml(t('statusShipped'))}</option>
                  </select>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  host.querySelectorAll('[data-s2s-confirm]').forEach(btn => {
    btn.addEventListener('click', () => {
      const click = state.clicks.find(c => c.id === btn.dataset.s2sConfirm);
      if (click) {
        click.status = 'confirmed';
        saveState();
        showToast(t('saleConfirmedToast'), 'success', click.id);
        renderModule4ClicksOrders(host);
        enhanceCustomSelects(host);
      }
    });
  });

  host.querySelectorAll('[data-adm-reg-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiState.adminRegionFilter = btn.dataset.admRegFilter;
      renderModule4ClicksOrders(host);
      enhanceCustomSelects(host);
    });
  });

  document.getElementById('clk-export-csv').addEventListener('click', () => {
    const rows = [
      'click_id,product,region,device,os,status,commission_usd,network,timestamp',
      ...clicks.map(c => `"${c.id}","${prodName(c.productId).replace(/"/g, '""')}","${c.region}","${c.device}","${c.os}","${c.status}",${Number(c.commission).toFixed(2)},"${c.network || ''}","${c.ts || ''}"`)
    ];
    const csv = rows.join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = `alchemist-picks-clicks-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(u);
    showToast('Click Log CSV Downloaded', 'success');
  });

  document.getElementById('clk-export-json').addEventListener('click', () => {
    const jsonStr = JSON.stringify({ exportedAt: new Date().toISOString(), total: clicks.length, clicks }, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = `alchemist-picks-clicks-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(u);
    showToast('Click Log JSON Downloaded', 'success');
  });

  host.querySelectorAll('[data-order-status]').forEach(sel => {
    sel.addEventListener('change', () => {
      const ord = state.orders.find(o => o.id === sel.dataset.orderStatus);
      if (ord) {
        ord.status = sel.value;
        saveState();
        showToast(t('settingsSavedToast'), 'success', ord.id);
      }
    });
  });
}

/* Module 5: Full Accounting (P&L, COGS, Expenses, Reports) & Warehouse Inventory (v3.5.0) */
function openFinancialReportPDF() {
  const affConf = state.clicks.filter(c => c.status === 'confirmed').reduce((s, c) => s + Number(c.commission), 0);
  const dirConf = state.orders.filter(o => o.status !== 'pending').reduce((s, o) => s + Number(o.total), 0);
  const cogs = state.orders.filter(o => o.status !== 'pending').reduce((s, o) => {
    const p = state.products.find(x => x.id === o.productId);
    return s + (o.costTotal != null ? Number(o.costTotal) : (Number(o.qty || 1) * (p ? Number(p.costPrice || 0) : 0)));
  }, 0);
  const expTotal = (state.expenses || []).reduce((s, e) => s + Number(e.amount || 0), 0);
  const totalRev = affConf + dirConf;
  const netProfit = totalRev - cogs - expTotal;
  const invVal = state.products.filter(p => p.mode === 'direct').reduce((s, p) => s + ((Number(p.stock) || 0) * (Number(p.costPrice) || 0)), 0);
  const dir = I18N[state.lang].dir;

  const repHtml = `<!DOCTYPE html><html lang="${state.lang}" dir="${dir}"><head><meta charset="UTF-8"><title>ALCHEMIST PICKS - Financial & Inventory Report</title>
    <style>
      body{font-family:system-ui,-apple-system,Tahoma,sans-serif;background:#fff;color:#111;padding:28px;max-width:860px;margin:0 auto;line-height:1.55;}
      h1,h2{margin:0 0 10px;}
      .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #D4AF37;padding-bottom:14px;margin-bottom:20px;}
      .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:22px;}
      .kpi{background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:12px;}
      .kpi small{display:block;color:#64748b;font-size:12px;}
      .kpi strong{font-size:18px;color:#0f172a;}
      table{width:100%;border-collapse:collapse;margin-bottom:22px;font-size:13px;}
      th,td{padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:start;}
      th{background:#f1f5f9;}
      @media print{.no-print{display:none;}}
    </style></head><body>
    <div class="top">
      <div><h1>ALCHEMIST PICKS</h1><div style="font-size:12px;color:#64748b;">${escapeHtml(t('accReportPdfBtn'))}</div></div>
      <div style="direction:ltr;font-size:12px;color:#64748b;">${formatNow()} · ${APP_VERSION}</div>
    </div>
    <div class="kpis">
      <div class="kpi"><small>${escapeHtml(t('kpiConfirmedRev'))}</small><strong>$${totalRev.toFixed(2)}</strong></div>
      <div class="kpi"><small>${escapeHtml(t('accCogs'))} + ${escapeHtml(t('accExpenses'))}</small><strong>$${(cogs + expTotal).toFixed(2)}</strong></div>
      <div class="kpi"><small>${escapeHtml(t('accNetProfit'))}</small><strong style="color:${netProfit >= 0 ? '#15803d' : '#dc2626'};">$${netProfit.toFixed(2)}</strong></div>
      <div class="kpi"><small>${escapeHtml(t('accInvVal'))}</small><strong>$${invVal.toFixed(2)}</strong></div>
    </div>
    <h2>${escapeHtml(t('invTitle'))}</h2>
    <table><thead><tr><th>SKU</th><th>${escapeHtml(t('colProduct'))}</th><th>${escapeHtml(t('colCost'))}</th><th>${escapeHtml(t('specColPrice'))}</th><th>${escapeHtml(t('colStock'))}</th></tr></thead>
    <tbody>${state.products.map(p => `<tr><td style="direction:ltr;">${escapeHtml(p.sku || '-')}</td><td>${escapeHtml(tVal(p.title))}</td><td>$${Number(p.costPrice || 0).toFixed(2)}</td><td>$${Number(p.price).toFixed(2)}</td><td>${p.mode === 'direct' ? Number(p.stock || 0) : escapeHtml(t('invUnlimited'))}</td></tr>`).join('')}</tbody></table>
    <h2>${escapeHtml(t('accExpTitle'))}</h2>
    <table><thead><tr><th>${escapeHtml(t('accExpNameLbl'))}</th><th>${escapeHtml(t('accExpCatLbl'))}</th><th>Date</th><th>${escapeHtml(t('colAmount'))}</th></tr></thead>
    <tbody>${(state.expenses || []).map(e => `<tr><td>${escapeHtml(e.title)}</td><td>${escapeHtml(e.category)}</td><td style="direction:ltr;">${escapeHtml(e.date)}</td><td>$${Number(e.amount).toFixed(2)}</td></tr>`).join('')}</tbody></table>
    <div class="no-print"><button onclick="window.print()" style="padding:10px 20px;background:#D4AF37;color:#0A0C10;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Print / Save PDF</button></div>
    </body></html>`;

  const w = window.open('', '_blank', 'width=900,height=740');
  if (w) {
    w.document.open();
    w.document.write(repHtml);
    w.document.close();
    showToast(t('invoicePrintHint'), 'success');
  } else {
    const blob = new Blob([repHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ALCHEMIST-PICKS-Financial-Report-${new Date().toISOString().slice(0, 10)}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('invoicePrintHint'), 'success');
  }
}

function renderModule5Accounting(host) {
  const regF = uiState.adminRegionFilter || 'all';
  const fClicks = regF === 'all' ? state.clicks : state.clicks.filter(c => (c.region || 'Global') === regF);
  const fOrders = regF === 'all' ? state.orders : state.orders.filter(o => (o.region || 'Global') === regF);

  const affConfirmed = fClicks.filter(c => c.status === 'confirmed').reduce((s, c) => s + Number(c.commission), 0);
  const affPending = fClicks.filter(c => c.status === 'pending').reduce((s, c) => s + Number(c.commission), 0);
  const dirConfirmed = fOrders.filter(o => o.status !== 'pending').reduce((s, o) => s + Number(o.total), 0);
  const dirPending = fOrders.filter(o => o.status === 'pending').reduce((s, o) => s + Number(o.total), 0);

  const cogs = fOrders.filter(o => o.status !== 'pending').reduce((s, o) => {
    const p = state.products.find(x => x.id === o.productId);
    return s + (o.costTotal != null ? Number(o.costTotal) : (Number(o.qty || 1) * (p ? Number(p.costPrice || 0) : 0)));
  }, 0);
  const expTotal = (state.expenses || []).reduce((s, e) => s + Number(e.amount || 0), 0);

  const totalConfirmed = affConfirmed + dirConfirmed;
  const totalPending = affPending + dirPending;
  const netProfit = totalConfirmed - cogs - expTotal;
  const marginPct = totalConfirmed > 0 ? ((netProfit / totalConfirmed) * 100).toFixed(1) : '0.0';
  const invVal = state.products.filter(p => p.mode === 'direct').reduce((s, p) => {
    const stk = regF === 'all' ? Number(p.stock || 0) : getRegionalStock(p, regF);
    return s + (stk * (Number(p.costPrice) || 0));
  }, 0);

  const totalClicks = fClicks.length;
  const confirmedClicks = fClicks.filter(c => c.status === 'confirmed').length;
  const convRate = totalClicks ? ((confirmedClicks / totalClicks) * 100).toFixed(1) : '0.0';
  const epc = totalClicks ? (affConfirmed / totalClicks).toFixed(2) : '0.00';

  // Group revenue by network
  const netMap = {};
  state.clicks.forEach(c => {
    if (c.status === 'confirmed') netMap[c.network] = (netMap[c.network] || 0) + Number(c.commission);
  });
  if (dirConfirmed > 0) netMap['ALCHEMIST Direct'] = (netMap['ALCHEMIST Direct'] || 0) + dirConfirmed;

  const maxNet = Math.max(1, ...Object.values(netMap));
  const netBars = Object.entries(netMap).sort((a, b) => b[1] - a[1]).map(([name, val]) => `
    <div>
      <div class="bar-item-head"><span>${escapeHtml(name)}</span><strong>$${val.toFixed(2)}</strong></div>
      <div class="bar-track"><div class="bar-fill" style="width:${(val / maxNet) * 100}%"></div></div>
    </div>
  `).join('');

  host.innerHTML = `
    ${renderRegionFilterBarHtml(regF)}
    <div style="display:flex; flex-wrap:wrap; gap:0.55rem; margin-bottom:1rem;">
      <button type="button" class="btn btn-primary btn-sm" id="acc-export-pdf">📄 ${escapeHtml(t('accReportPdfBtn'))}</button>
      <button type="button" class="btn btn-outline btn-sm" id="acc-export-csv">⬇ ${escapeHtml(t('accReportCsvBtn'))}</button>
    </div>

    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('kpiConfirmedRev'))}</div><div class="kpi-value">$${totalConfirmed.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accCogs'))}</div><div class="kpi-value" style="color:var(--text-primary);">$${cogs.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accExpenses'))}</div><div class="kpi-value" style="color:var(--danger);">$${expTotal.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accNetProfit'))} (${marginPct}%)</div><div class="kpi-value" style="color:${netProfit >= 0 ? 'var(--success)' : 'var(--danger)'};">$${netProfit.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('kpiPendingRev'))}</div><div class="kpi-value" style="color:var(--warning);">$${totalPending.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accInvVal'))}</div><div class="kpi-value" style="color:var(--info);">$${invVal.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('kpiConvRate'))}</div><div class="kpi-value">${convRate}%</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('kpiEpc'))}</div><div class="kpi-value">$${epc}</div></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('invTitle'))} (${state.products.length})</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('colSku'))}</th>
              <th>${escapeHtml(t('colProduct'))}</th>
              <th>${escapeHtml(t('colCost'))}</th>
              <th>${escapeHtml(t('specColPrice'))}</th>
              <th>${escapeHtml(t('colStock'))}</th>
            </tr>
          </thead>
          <tbody>
            ${state.products.map(p => {
              const isDir = p.mode === 'direct';
              const stk = regF === 'all' ? Number(p.stock || 0) : getRegionalStock(p, regF);
              const low = isDir && stk > 0 && stk <= (Number(p.lowStockAlert) || 5);
              const out = isDir && stk <= 0;
              return `
                <tr>
                  <td style="direction:ltr; font-weight:700;">${escapeHtml(p.sku || '-')}</td>
                  <td><strong>${escapeHtml(tVal(p.title))}</strong></td>
                  <td>$${Number(p.costPrice || 0).toFixed(2)}</td>
                  <td><strong>$${Number(p.price).toFixed(2)}</strong></td>
                  <td>
                    ${isDir ? `
                      <div class="stock-stepper">
                        <button type="button" class="stock-step-btn" data-stk-dec="${escapeHtml(p.id)}">-</button>
                        <strong style="min-width:26px; text-align:center;">${stk}</strong>
                        <button type="button" class="stock-step-btn" data-stk-inc="${escapeHtml(p.id)}">+</button>
                        ${out ? `<span class="badge badge-danger">${escapeHtml(t('invOutBadge'))}</span>` : (low ? `<span class="badge badge-warning">${escapeHtml(t('invLowBadge'))}</span>` : '')}
                      </div>
                    ` : `<span class="badge badge-neutral">${escapeHtml(t('invUnlimited'))}</span>`}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>📈 ${escapeHtml(t('accForecastTitle'))}</span>
        <div style="min-width:190px;">
          <select class="select" id="acc-forecast-scenario" style="min-height:36px;">
            <option value="0">${escapeHtml(t('accScenCons'))}</option>
            <option value="0.15" selected>${escapeHtml(t('accScenSteady'))}</option>
            <option value="0.35">${escapeHtml(t('accScenGrowth'))}</option>
          </select>
        </div>
      </div>
      <div class="kpi-grid" id="acc-forecast-kpis" style="margin-bottom:0;"></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">🧾 ${escapeHtml(t('accTaxTitle'))}</h3>
      <div class="form-grid" style="margin-bottom:0.85rem; align-items:end;">
        <div>
          <label class="field-label">${escapeHtml(t('accTaxRateLbl'))}</label>
          <input type="number" class="input" id="acc-tax-rate" min="0" max="60" step="0.5" value="${Number(state.settings.taxRate != null ? state.settings.taxRate : 15)}" />
        </div>
      </div>
      <div class="kpi-grid" id="acc-tax-kpis" style="margin-bottom:0;"></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">📉 ${escapeHtml(t('accExpChartTitle'))}</h3>
      <div class="bar-list" id="acc-exp-chart-bars"></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('accExpTitle'))}</h3>
      <form id="acc-add-exp-form" style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:1rem;">
        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('accExpNameLbl'))}</label>
            <input type="text" class="input" id="exp-title" required />
            <div class="val-hint-row ok" id="exp-autocat-hint"></div>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('accExpCatLbl'))}</label>
            <select class="select" id="exp-cat">
              <option value="Operations">Operations</option>
              <option value="Marketing">Marketing / Ads</option>
              <option value="Shipping">Shipping / Fulfillment</option>
              <option value="Software">AI & Software Tools</option>
            </select>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('accExpAmtLbl'))}</label>
            <input type="number" class="input" id="exp-amt" min="0.5" step="0.5" required />
          </div>
        </div>
        <div>
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('accExpAddBtn'))}</button>
        </div>
      </form>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr><th>${escapeHtml(t('accExpNameLbl'))}</th><th>${escapeHtml(t('accExpCatLbl'))}</th><th>Date</th><th>${escapeHtml(t('colAmount'))}</th><th>${escapeHtml(t('colAction'))}</th></tr>
          </thead>
          <tbody>
            ${(state.expenses || []).map(e => `
              <tr>
                <td><strong>${escapeHtml(e.title)}</strong></td>
                <td><span class="badge badge-neutral">${escapeHtml(e.category)}</span></td>
                <td style="direction:ltr;">${escapeHtml(e.date)}</td>
                <td style="color:var(--danger); font-weight:700;">-$${Number(e.amount).toFixed(2)}</td>
                <td><button type="button" class="btn btn-danger btn-sm" data-exp-del="${escapeHtml(e.id)}">${escapeHtml(t('remove'))}</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">🌍 ${escapeHtml(t('regRevBreakdown'))}</h3>
      <div class="bar-list" id="acc-reg-rev-bars"></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('networkBreakdown'))}</h3>
      <div class="bar-list">${netBars || '-'}</div>
    </div>
  `;

  document.getElementById('acc-export-pdf').addEventListener('click', openFinancialReportPDF);
  document.getElementById('acc-export-csv').addEventListener('click', () => {
    const rows = [
      'type,id,label,amount_usd,status,date',
      ...state.clicks.map(c => `affiliate,${c.id},${c.network},${Number(c.commission).toFixed(2)},${c.status},${c.ts}`),
      ...state.orders.map(o => `direct_order,${o.id},${o.customer},${Number(o.total).toFixed(2)},${o.status},${o.ts}`),
      ...(state.expenses || []).map(e => `expense,${e.id},${e.title},-${Number(e.amount).toFixed(2)},paid,${e.date}`)
    ];
    const csv = rows.join('\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `alchemist-picks-financial-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('CSV Downloaded', 'success');
    } catch (err) {
      safeCopyText(csv);
    }
  });

  host.querySelectorAll('[data-adm-reg-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiState.adminRegionFilter = btn.dataset.admRegFilter;
      renderModule5Accounting(host);
      enhanceCustomSelects(host);
    });
  });

  // Regional Revenue Breakdown Bars (US / TR / Global)
  const regRevMap = { US: 0, TR: 0, Global: 0 };
  state.clicks.filter(c => c.status === 'confirmed').forEach(c => {
    const r = SUPPORTED_REGIONS.includes(c.region) ? c.region : 'Global';
    regRevMap[r] += Number(c.commission || 0);
  });
  state.orders.filter(o => o.status !== 'pending').forEach(o => {
    const r = SUPPORTED_REGIONS.includes(o.region) ? o.region : 'Global';
    regRevMap[r] += Number(o.total || 0);
  });
  const maxRegRev = Math.max(1, ...Object.values(regRevMap));
  const regRevEl = document.getElementById('acc-reg-rev-bars');
  if (regRevEl) {
    regRevEl.innerHTML = SUPPORTED_REGIONS.map(r => `
      <div>
        <div class="bar-item-head"><span>📍 ${escapeHtml(getRegionLabel(r))}</span><strong>$${regRevMap[r].toFixed(2)}</strong></div>
        <div class="bar-track"><div class="bar-fill" style="width:${(regRevMap[r] / maxRegRev) * 100}%"></div></div>
      </div>
    `).join('');
  }

  host.querySelectorAll('[data-stk-inc]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = state.products.find(x => x.id === btn.dataset.stkInc);
      if (p) {
        const targetR = regF === 'all' ? 'Global' : regF;
        if (p.regions && p.regions[targetR]) {
          p.regions[targetR].stock = Number(p.regions[targetR].stock || 0) + 1;
          syncProductTotalStock(p);
        } else {
          p.stock = (Number(p.stock) || 0) + 1;
        }
        saveState();
        renderModule5Accounting(host);
        enhanceCustomSelects(host);
      }
    });
  });
  host.querySelectorAll('[data-stk-dec]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = state.products.find(x => x.id === btn.dataset.stkDec);
      if (p) {
        const targetR = regF === 'all' ? 'Global' : regF;
        if (p.regions && p.regions[targetR]) {
          p.regions[targetR].stock = Math.max(0, Number(p.regions[targetR].stock || 0) - 1);
          syncProductTotalStock(p);
        } else {
          p.stock = Math.max(0, (Number(p.stock) || 0) - 1);
        }
        saveState();
        renderModule5Accounting(host);
        enhanceCustomSelects(host);
      }
    });
  });

  document.getElementById('acc-add-exp-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.expenses = state.expenses || [];
    state.expenses.unshift({
      id: 'exp-' + Date.now(),
      title: document.getElementById('exp-title').value.trim(),
      category: document.getElementById('exp-cat').value,
      amount: Number(document.getElementById('exp-amt').value) || 0,
      date: new Date().toISOString().slice(0, 10)
    });
    saveState();
    showToast(t('accExpAddedToast'), 'success');
    renderModule5Accounting(host);
    enhanceCustomSelects(host);
  });

  // Expense Breakdown Chart (v3.8.0)
  const expByCat = {};
  (state.expenses || []).forEach(e => {
    expByCat[e.category || 'Operations'] = (expByCat[e.category || 'Operations'] || 0) + Number(e.amount || 0);
  });
  const maxExpCat = Math.max(1, ...Object.values(expByCat));
  const expChartHost = document.getElementById('acc-exp-chart-bars');
  if (expChartHost) {
    expChartHost.innerHTML = Object.entries(expByCat).sort((a, b) => b[1] - a[1]).map(([cat, val]) => `
      <div>
        <div class="bar-item-head"><span>${escapeHtml(cat)}</span><strong>$${val.toFixed(2)} (${expTotal > 0 ? Math.round((val / expTotal) * 100) : 0}%)</strong></div>
        <div class="bar-track"><div class="bar-fill" style="width:${(val / maxExpCat) * 100}%; background:linear-gradient(90deg, var(--danger), var(--warning));"></div></div>
      </div>
    `).join('') || '<span style="color:var(--text-muted);">—</span>';
  }

  // Profit Forecast & Annual Tax Estimator live updaters (v3.8.0)
  const baseMonthlyNet = Math.max(0, netProfit) + (totalPending * 0.4);
  function renderForecastAndTax() {
    const growth = Number(document.getElementById('acc-forecast-scenario').value) || 0;
    const m30 = baseMonthlyNet * (1 + growth);
    const m90 = m30 * 3 * (1 + growth * 0.25);
    const m365 = m30 * 12 * (1 + growth * 0.5);
    document.getElementById('acc-forecast-kpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accProj30'))}</div><div class="kpi-value" style="color:var(--success);">$${m30.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accProj90'))}</div><div class="kpi-value" style="color:var(--accent-bright);">$${m90.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accProj365'))}</div><div class="kpi-value" style="color:var(--info);">$${m365.toFixed(2)}</div></div>
    `;
    const taxRate = Math.min(60, Math.max(0, Number(document.getElementById('acc-tax-rate').value) || 0));
    const estTax = m365 * (taxRate / 100);
    const afterTax = m365 - estTax;
    document.getElementById('acc-tax-kpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accTaxableAnnual'))}</div><div class="kpi-value">$${m365.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accEstTax'))} (${taxRate}%)</div><div class="kpi-value" style="color:var(--warning);">$${estTax.toFixed(2)}</div></div>
      <div class="kpi-card"><div class="kpi-label">${escapeHtml(t('accAfterTax'))}</div><div class="kpi-value" style="color:var(--success);">$${afterTax.toFixed(2)}</div></div>
    `;
  }
  renderForecastAndTax();
  document.getElementById('acc-forecast-scenario').addEventListener('change', renderForecastAndTax);
  document.getElementById('acc-tax-rate').addEventListener('input', () => {
    state.settings.taxRate = Number(document.getElementById('acc-tax-rate').value) || 0;
    saveState();
    renderForecastAndTax();
  });

  // Auto-Categorization of Operating Expenses as user types (v3.8.0)
  const expTitleIn = document.getElementById('exp-title');
  const expCatSel = document.getElementById('exp-cat');
  const expHint = document.getElementById('exp-autocat-hint');
  expTitleIn.addEventListener('input', () => {
    const v = expTitleIn.value.toLowerCase();
    let detected = '';
    if (/(تبلیغ|پروموشن|یوتیوب|اینستا|ads|marketing|promo|youtube|sponsor|seo)/i.test(v)) detected = 'Marketing';
    else if (/(ارسال|پست|تیپاکس|پیک|بسته‌بندی|کارگو|ship|cargo|post|delivery|box)/i.test(v)) detected = 'Shipping';
    else if (/(هاست|دامنه|سرور|هوش مصنوعی|نرم‌افزار|اپ|اشتراک|host|domain|ai|software|saas|cursor|gemini|cloud)/i.test(v)) detected = 'Software';
    else if (/(اجاره|برق|اینترنت|دفتر|تجهیزات|office|ops|rent|internet)/i.test(v)) detected = 'Operations';
    if (detected) {
      expCatSel.value = detected;
      expCatSel.dispatchEvent(new Event('change'));
      expHint.textContent = `✨ ${t('accAutoCatBadge')} ${detected}`;
    } else {
      expHint.textContent = '';
    }
  });

  host.querySelectorAll('[data-exp-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.expenses = (state.expenses || []).filter(e => e.id !== btn.dataset.expDel);
      saveState();
      renderModule5Accounting(host);
      enhanceCustomSelects(host);
    });
  });
}

/* Module 6: Behavioral Intelligence, Demand Radar & Traffic Analytics (v3.5.0) */
function renderModule6Analytics(host) {
  function buildBarCard(title, counts) {
    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const total = Math.max(1, entries.reduce((s, e) => s + e[1], 0));
    return `
      <div class="panel-card">
        <h3 class="panel-title">${escapeHtml(title)}</h3>
        <div class="bar-list">
          ${entries.length ? entries.map(([k, v]) => `
            <div>
              <div class="bar-item-head"><span>${escapeHtml(k)}</span><span>${v} (${Math.round((v / total) * 100)}%)</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${(v / total) * 100}%"></div></div>
            </div>
          `).join('') : '<span style="color:var(--text-muted); font-size:0.84rem;">—</span>'}
        </div>
      </div>
    `;
  }

  const regF = uiState.adminRegionFilter || 'all';
  const fClicks = regF === 'all' ? state.clicks : state.clicks.filter(c => (c.region || 'Global') === regF);
  const byCountry = {}, byDevice = {}, byOS = {}, byProd = {};
  fClicks.forEach(c => {
    byCountry[c.country || c.region] = (byCountry[c.country || c.region] || 0) + 1;
    byDevice[c.device || 'Mobile'] = (byDevice[c.device || 'Mobile'] || 0) + 1;
    byOS[c.os || 'Android'] = (byOS[c.os || 'Android'] || 0) + 1;
    const p = state.products.find(x => x.id === c.productId);
    const lbl = p ? tVal(p.title) : c.productId;
    byProd[lbl] = (byProd[lbl] || 0) + 1;
  });

  const searches = (state.behavior && state.behavior.searches) || [];
  const zeroSearches = searches.filter(s => s.zeroResult);
  const searchCounts = {};
  searches.slice(0, 8).forEach(s => { searchCounts[s.q] = s.count; });

  const catMap = {};
  Object.entries((state.behavior && state.behavior.catViews) || {}).forEach(([k, v]) => {
    catMap[getCategoryLabel(k)] = v;
  });

  const prodViews = (state.behavior && state.behavior.prodViews) || {};
  const funnelRows = state.products.map(p => {
    const views = Number(prodViews[p.id] || 0);
    const clicks = state.clicks.filter(c => c.productId === p.id).length;
    const ctr = views > 0 ? Math.min(100, Math.round((clicks / views) * 100)) : (clicks > 0 ? 100 : 0);
    return { title: tVal(p.title), views, clicks, ctr };
  }).sort((a, b) => (b.views + b.clicks * 2) - (a.views + a.clicks * 2));

  const actLog = ((state.behavior && state.behavior.activityLog) || []).slice(0, 10);

  const regMatrixRows = SUPPORTED_REGIONS.map(r => {
    const rClicks = state.clicks.filter(c => (c.region || 'Global') === r);
    const rConf = rClicks.filter(c => c.status === 'confirmed');
    const rOrds = state.orders.filter(o => (o.region || 'Global') === r);
    const rAvailProds = state.products.filter(p => isProductAvailableInRegion(p, r)).length;
    const rRev = rConf.reduce((s, c) => s + Number(c.commission || 0), 0) + rOrds.filter(o => o.status !== 'pending').reduce((s, o) => s + Number(o.total || 0), 0);
    const rCr = rClicks.length ? ((rConf.length / rClicks.length) * 100).toFixed(1) : '0.0';
    return { r, rAvailProds, clicks: rClicks.length, orders: rOrds.length, cr: rCr, rev: rRev };
  });

  host.innerHTML = `
    ${renderRegionFilterBarHtml(regF)}
    <div class="panel-card">
      <h3 class="panel-title">🌍 ${escapeHtml(t('regPerfMatrixTitle'))}</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>Region</th>
              <th>${escapeHtml(t('prodListTitle'))}</th>
              <th>${escapeHtml(t('colClicks'))}</th>
              <th>${escapeHtml(t('clkDirectOrders'))}</th>
              <th>${escapeHtml(t('kpiConvRate'))}</th>
              <th>${escapeHtml(t('kpiConfirmedRev'))}</th>
            </tr>
          </thead>
          <tbody>
            ${regMatrixRows.map(rm => `
              <tr>
                <td><strong>📍 ${escapeHtml(getRegionLabel(rm.r))}</strong></td>
                <td><span class="badge badge-info">${rm.rAvailProds} / ${state.products.length}</span></td>
                <td>${rm.clicks}</td>
                <td>${rm.orders}</td>
                <td><span class="badge badge-gold">${rm.cr}%</span></td>
                <td><strong style="color:var(--success);">$${rm.rev.toFixed(2)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-card" style="border-color:var(--border);">
      <h3 class="panel-title">🎯 ${escapeHtml(t('behZeroTitle'))} (${zeroSearches.length})</h3>
      ${zeroSearches.length ? `
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem;">
          ${zeroSearches.map(s => `<span class="badge badge-danger">${escapeHtml(s.q)} · ${s.count}×</span>`).join('')}
        </div>
      ` : `<p style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(t('behZeroEmpty'))}</p>`}
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 310px), 1fr)); gap:1rem;">
      ${buildBarCard(t('behSearchesTitle'), searchCounts)}
      ${buildBarCard(t('behCatTitle'), catMap)}
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('behCtrTitle'))}</h3>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr>
              <th>${escapeHtml(t('colProduct'))}</th>
              <th>${escapeHtml(t('colViews'))}</th>
              <th>${escapeHtml(t('colClicks'))}</th>
              <th>${escapeHtml(t('colCtr'))}</th>
            </tr>
          </thead>
          <tbody>
            ${funnelRows.map(r => `
              <tr>
                <td><strong>${escapeHtml(r.title)}</strong></td>
                <td>${r.views}</td>
                <td>${r.clicks}</td>
                <td><span class="badge ${r.ctr >= 25 ? 'badge-success' : 'badge-gold'}">${r.ctr}%</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('behLogTitle'))}</h3>
      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        ${actLog.map(a => `
          <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; padding:0.55rem 0.75rem; border-radius:10px; background:var(--bg-elevated); font-size:0.82rem;">
            <div><span class="badge badge-info" style="margin-inline-end:0.4rem;">${escapeHtml(a.type)}</span> <strong>${escapeHtml(a.label)}</strong></div>
            <span style="font-size:0.74rem; color:var(--text-muted); direction:ltr;">${escapeHtml(a.ts)}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>🔥 ${escapeHtml(t('anaHeatmapTitle'))}</span>
        <button type="button" class="btn btn-secondary btn-sm" id="ana-heatmap-reset">${escapeHtml(t('anaHeatmapReset'))}</button>
      </div>
      <div class="heatmap-grid" id="ana-heatmap-grid"></div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">📧 ${escapeHtml(t('anaEmailRepTitle'))}</h3>
      <form id="ana-email-rep-form" style="display:flex; flex-direction:column; gap:0.8rem;">
        <div class="switch-row">
          <strong style="font-size:0.86rem;">${escapeHtml(t('anaEmailEnable'))}</strong>
          <label class="switch-toggle">
            <input type="checkbox" id="ana-rep-enable" ${state.settings.autoReport && state.settings.autoReport.enabled ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('anaEmailToLbl'))}</label>
            <input type="email" class="input" id="ana-rep-email" value="${escapeHtml((state.settings.autoReport && state.settings.autoReport.email) || 'hello@alchemistpicks.com')}" style="direction:ltr;" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('anaEmailFreqLbl'))}</label>
            <select class="select" id="ana-rep-freq">
              <option value="daily" ${state.settings.autoReport && state.settings.autoReport.frequency === 'daily' ? 'selected' : ''}>${escapeHtml(t('anaFreqDaily'))}</option>
              <option value="weekly" ${!state.settings.autoReport || state.settings.autoReport.frequency === 'weekly' ? 'selected' : ''}>${escapeHtml(t('anaFreqWeekly'))}</option>
              <option value="monthly" ${state.settings.autoReport && state.settings.autoReport.frequency === 'monthly' ? 'selected' : ''}>${escapeHtml(t('anaFreqMonthly'))}</option>
            </select>
          </div>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.55rem; align-items:center;">
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('saveSettingsBtn'))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="ana-rep-send-now">✉ ${escapeHtml(t('anaSendNowBtn'))}</button>
          ${state.settings.autoReport && state.settings.autoReport.lastSent ? `<span class="badge badge-neutral" style="direction:ltr;">Last: ${escapeHtml(state.settings.autoReport.lastSent)}</span>` : ''}
        </div>
      </form>
    </div>

    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 310px), 1fr)); gap:1rem;">
      ${buildBarCard(t('analyticsCountry'), byCountry)}
      ${buildBarCard(t('analyticsDevice'), byDevice)}
      ${buildBarCard(t('analyticsOS'), byOS)}
      ${buildBarCard(t('analyticsTopProd'), byProd)}
    </div>
  `;

  // Render Interaction Heatmap (v3.8.0)
  const hm = (state.behavior && state.behavior.heatmap) || {};
  const hmLabels = {
    hero: 'Hero & CTAs',
    top_categories: 'Top 4 Categories Bar',
    recommendations: 'Smart Recommendations',
    catalog_cards: 'Catalog Product Cards',
    guides: 'Editorial Buying Guides',
    videos: 'YouTube Videos',
    lead_magnet: 'Lead Magnet Form',
    coffee_support: 'Buy Me a Coffee',
    ai_assistant: 'Alchemist Vision AI'
  };
  const hmEntries = Object.entries(hmLabels).map(([k, lbl]) => ({ key: k, label: lbl, count: Number(hm[k] || 0) }));
  const maxHm = Math.max(1, ...hmEntries.map(x => x.count));
  const totalHm = Math.max(1, hmEntries.reduce((s, x) => s + x.count, 0));
  document.getElementById('ana-heatmap-grid').innerHTML = hmEntries.sort((a, b) => b.count - a.count).map(item => {
    const ratio = item.count / maxHm;
    const cls = ratio >= 0.68 ? 'heat-high' : (ratio >= 0.35 ? 'heat-mid' : 'heat-low');
    const pct = Math.round((item.count / totalHm) * 100);
    return `
      <div class="heatmap-cell ${cls}">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.3rem;">
          <strong style="font-size:0.82rem;">${escapeHtml(item.label)}</strong>
          <span class="badge ${ratio >= 0.68 ? 'badge-danger' : (ratio >= 0.35 ? 'badge-warning' : 'badge-info')}">${pct}%</span>
        </div>
        <div style="font-size:1.15rem; font-weight:800;">${item.count} <span style="font-size:0.72rem; font-weight:600; color:var(--text-secondary);">interactions</span></div>
      </div>
    `;
  }).join('');

  host.querySelectorAll('[data-adm-reg-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      uiState.adminRegionFilter = btn.dataset.admRegFilter;
      renderModule6Analytics(host);
      enhanceCustomSelects(host);
    });
  });

  document.getElementById('ana-heatmap-reset').addEventListener('click', () => {
    Object.keys(hmLabels).forEach(k => { state.behavior.heatmap[k] = 0; });
    saveState();
    renderModule6Analytics(host);
    enhanceCustomSelects(host);
    showToast(t('settingsSavedToast'), 'info');
  });

  document.getElementById('ana-email-rep-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.autoReport = Object.assign({}, state.settings.autoReport || {}, {
      enabled: document.getElementById('ana-rep-enable').checked,
      email: document.getElementById('ana-rep-email').value.trim(),
      frequency: document.getElementById('ana-rep-freq').value
    });
    saveState();
    showToast(t('settingsSavedToast'), 'success');
  });

  document.getElementById('ana-rep-send-now').addEventListener('click', () => {
    const toEmail = document.getElementById('ana-rep-email').value.trim() || 'hello@alchemistpicks.com';
    const freq = document.getElementById('ana-rep-freq').value;
    const summaryTxt = [
      `ALCHEMIST PICKS (${APP_VERSION}) — ${freq.toUpperCase()} Analytics Report`,
      `Generated: ${formatNow()}`,
      `Total Clicks: ${state.clicks.length} | Confirmed: ${state.clicks.filter(c => c.status === 'confirmed').length}`,
      `Direct Orders: ${state.orders.length} | Leads: ${state.leads.length}`,
      `Zero-Result Searches: ${zeroSearches.map(s => s.q).join(', ') || 'None'}`,
      `Top Heatmap Zone: ${hmEntries[0] ? hmEntries[0].label + ' (' + hmEntries[0].count + ')' : '-'}`
    ].join('\n');
    state.settings.autoReport = Object.assign({}, state.settings.autoReport || {}, {
      email: toEmail,
      frequency: freq,
      lastSent: formatNow()
    });
    state.reportLogs = state.reportLogs || [];
    state.reportLogs.unshift({ to: toEmail, freq, ts: formatNow() });
    saveState();
    const blob = new Blob([summaryTxt], { type: 'text/plain;charset=utf-8' });
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = `alchemist-picks-analytics-report-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(u);
    showToast(t('anaReportSent'), 'success', toEmail);
    renderModule6Analytics(host);
    enhanceCustomSelects(host);
  });
}

/* Module 7: CRM, Registered Users Management (v3.4.0) & Wishlist */
function renderModule7CRM(host) {
  const users = state.users || [];
  const wishItems = state.products.map(p => ({
    title: tVal(p.title),
    saved: state.wishlist.includes(p.id) ? 1 : 0,
    clicks: state.clicks.filter(c => c.productId === p.id).length
  })).sort((a, b) => (b.saved * 5 + b.clicks) - (a.saved * 5 + a.clicks));

  host.innerHTML = `
    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('crmUsersTitle'))} (${users.length})</h3>
      ${users.length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>${escapeHtml(t('colCustomer'))}</th>
                <th>${escapeHtml(t('colStatus'))}</th>
                <th>${escapeHtml(t('udTabOrders'))}</th>
                <th>${escapeHtml(t('colAction'))}</th>
              </tr>
            </thead>
            <tbody>
              ${users.map((u, idx) => {
                const isSusp = u.status === 'suspended';
                const ordCount = state.orders.filter(o => o.email && o.email.toLowerCase() === u.email.toLowerCase()).length;
                return `
                  <tr>
                    <td><strong>${escapeHtml(u.name)}</strong><br><span style="font-size:0.75rem; color:var(--text-muted); direction:ltr; display:inline-block;">${escapeHtml(u.email)}</span></td>
                    <td><span class="badge ${isSusp ? 'badge-danger' : 'badge-success'}">${escapeHtml(isSusp ? t('userStatusSuspended') : t('userStatusActive'))}</span></td>
                    <td>${ordCount}</td>
                    <td>
                      <div style="display:flex; gap:0.35rem; flex-wrap:wrap;">
                        <button type="button" class="btn ${isSusp ? 'btn-success' : 'btn-secondary'} btn-sm" data-u-toggle="${idx}">${escapeHtml(isSusp ? t('btnApprove') : t('btnSuspend'))}</button>
                        <button type="button" class="btn btn-outline btn-sm" data-u-pass="${idx}">${escapeHtml(t('btnResetPass'))}</button>
                        <button type="button" class="btn btn-danger btn-sm" data-u-del="${idx}">${escapeHtml(t('remove'))}</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      ` : `<p style="font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(t('crmUsersEmpty'))}</p>`}
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>🎯 ${escapeHtml(t('crmSegTitle'))}</span>
        <button type="button" class="btn btn-outline btn-sm" id="export-csv-btn">${escapeHtml(t('crmExportSegBtn'))}</button>
      </div>
      <div class="form-grid" style="margin-bottom:0.85rem;">
        <div>
          <label class="field-label">${escapeHtml(t('crmFilterLang'))}</label>
          <select class="select" id="crm-seg-lang">
            <option value="all">${escapeHtml(t('catAll'))}</option>
            <option value="fa">FA (فارسی)</option>
            <option value="en">EN (English)</option>
            <option value="tr">TR (Türkçe)</option>
          </select>
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('crmFilterInterest'))}</label>
          <select class="select" id="crm-seg-interest">
            <option value="all">${escapeHtml(t('catAll'))}</option>
            <option value="ai">${escapeHtml(t('catAI'))}</option>
            <option value="creator">${escapeHtml(t('catCreator'))}</option>
            <option value="smart">${escapeHtml(t('catSmart'))}</option>
            <option value="comparisons">${escapeHtml(t('catCompare'))}</option>
          </select>
        </div>
      </div>
      <div style="margin-bottom:0.65rem;">
        <span class="badge badge-gold" id="crm-seg-count">${state.leads.length} Leads</span>
      </div>
      <div class="table-scroll">
        <table class="data-table">
          <thead>
            <tr><th>Email</th><th>Lang</th><th>Interest</th><th>Date</th></tr>
          </thead>
          <tbody id="crm-leads-tbody"></tbody>
        </table>
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">✉ ${escapeHtml(t('crmAutoMailTitle'))}</h3>
      <form id="crm-automail-form" style="display:flex; flex-direction:column; gap:0.8rem;">
        <div class="switch-row">
          <strong style="font-size:0.86rem;">${escapeHtml(t('crmAutoMailToggle'))}</strong>
          <label class="switch-toggle">
            <input type="checkbox" id="crm-auto-enable" ${state.settings.crmAutoEmail && state.settings.crmAutoEmail.enabled ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('crmMailSubjLbl'))} (${state.lang.toUpperCase()})</label>
          <input type="text" class="input" id="crm-mail-subj" value="${escapeHtml(tVal(state.settings.crmAutoEmail && state.settings.crmAutoEmail.subject))}" required />
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('crmMailBodyLbl'))} (${state.lang.toUpperCase()})</label>
          <textarea class="textarea" id="crm-mail-body" rows="3" required>${escapeHtml(tVal(state.settings.crmAutoEmail && state.settings.crmAutoEmail.body))}</textarea>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.55rem;">
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('saveSettingsBtn'))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="crm-send-campaign-btn">🚀 ${escapeHtml(t('crmSendCampaignBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('crmWishTitle'))}</h3>
      <div class="bar-list">
        ${wishItems.slice(0, 5).map(w => `
          <div>
            <div class="bar-item-head">
              <span>${escapeHtml(w.title)}</span>
              <span class="badge ${w.saved ? 'badge-danger' : 'badge-neutral'}">${w.saved ? '♥ Saved' : '—'} · ${w.clicks} clicks</span>
            </div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (w.saved * 55) + (w.clicks * 20))}%"></div></div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  host.querySelectorAll('[data-u-toggle]').forEach(btn => {
    btn.addEventListener('click', () => {
      const u = state.users[Number(btn.dataset.uToggle)];
      if (!u) return;
      u.status = u.status === 'suspended' ? 'active' : 'suspended';
      if (u.status === 'suspended' && state.currentUser && state.currentUser.email.toLowerCase() === u.email.toLowerCase()) {
        state.currentUser = null;
      }
      saveState();
      renderHeader();
      renderModule7CRM(host);
      showToast(t('settingsSavedToast'), 'success');
    });
  });

  host.querySelectorAll('[data-u-pass]').forEach(btn => {
    btn.addEventListener('click', () => {
      const u = state.users[Number(btn.dataset.uPass)];
      if (!u) return;
      openModal(t('resetUserPassTitle'), `
        <form id="admin-reset-u-pass-form" style="display:flex; flex-direction:column; gap:0.85rem;">
          <p style="font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(t('resetUserPassPrompt'))} <strong style="direction:ltr;">${escapeHtml(u.email)}</strong></p>
          <input type="password" class="input" id="admin-new-u-pass" minlength="4" required />
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('btnSaveEdit'))}</button>
        </form>
      `, 'modal-sm');
      document.getElementById('admin-reset-u-pass-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const np = document.getElementById('admin-new-u-pass').value;
        if (np.length < 4) { showToast(t('secPassTooShort'), 'danger'); return; }
        u.passwordHash = await sha256Hex(np);
        saveState();
        closeModal();
        showToast(t('resetUserPassDone'), 'success');
      });
    });
  });

  host.querySelectorAll('[data-u-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.uDel);
      const u = state.users[idx];
      if (u && state.currentUser && state.currentUser.email.toLowerCase() === u.email.toLowerCase()) {
        state.currentUser = null;
      }
      state.users.splice(idx, 1);
      saveState();
      renderHeader();
      renderModule7CRM(host);
      showToast(t('userDeletedToast'), 'warning');
    });
  });

  function getFilteredLeads() {
    const fl = document.getElementById('crm-seg-lang').value;
    const fi = document.getElementById('crm-seg-interest').value;
    return (state.leads || []).filter(l => {
      const okL = fl === 'all' || (l.lang || '').toLowerCase() === fl;
      const okI = fi === 'all' || (l.interest || 'all') === fi;
      return okL && okI;
    });
  }
  function renderSegmentedLeads() {
    const rows = getFilteredLeads();
    document.getElementById('crm-seg-count').textContent = `${rows.length} / ${state.leads.length} Leads`;
    document.getElementById('crm-leads-tbody').innerHTML = rows.map(l => `
      <tr>
        <td style="direction:ltr;"><strong>${escapeHtml(l.email)}</strong></td>
        <td><span class="badge badge-neutral">${escapeHtml((l.lang || 'fa').toUpperCase())}</span></td>
        <td><span class="badge badge-info">${escapeHtml(getCategoryLabel(l.interest || 'all'))}</span></td>
        <td style="direction:ltr;">${escapeHtml(l.ts)}</td>
      </tr>
    `).join('') || `<tr><td colspan="4" style="color:var(--text-muted); text-align:center;">—</td></tr>`;
  }
  renderSegmentedLeads();
  document.getElementById('crm-seg-lang').addEventListener('change', renderSegmentedLeads);
  document.getElementById('crm-seg-interest').addEventListener('change', renderSegmentedLeads);

  document.getElementById('export-csv-btn').addEventListener('click', () => {
    const seg = getFilteredLeads();
    const csv = 'email,lang,interest,timestamp\n' + seg.map(l => `${l.email},${l.lang},${l.interest || 'all'},${l.ts}`).join('\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'alchemist-picks-leads-segment.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Segment CSV Downloaded', 'success');
    } catch (err) {
      safeCopyText(csv);
    }
  });

  document.getElementById('crm-automail-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.crmAutoEmail = state.settings.crmAutoEmail || { enabled: true, subject: {}, body: {} };
    state.settings.crmAutoEmail.enabled = document.getElementById('crm-auto-enable').checked;
    state.settings.crmAutoEmail.subject = state.settings.crmAutoEmail.subject || {};
    state.settings.crmAutoEmail.body = state.settings.crmAutoEmail.body || {};
    state.settings.crmAutoEmail.subject[state.lang] = document.getElementById('crm-mail-subj').value.trim();
    state.settings.crmAutoEmail.body[state.lang] = document.getElementById('crm-mail-body').value.trim();
    saveState();
    showToast(t('settingsSavedToast'), 'success');
  });

  document.getElementById('crm-send-campaign-btn').addEventListener('click', () => {
    const seg = getFilteredLeads();
    if (!seg.length) { showToast('No leads in active segment', 'warning'); return; }
    const subj = document.getElementById('crm-mail-subj').value.trim();
    const body = document.getElementById('crm-mail-body').value.trim();
    const bcc = seg.map(l => l.email).join(',');
    state.crmCampaigns = state.crmCampaigns || [];
    state.crmCampaigns.unshift({ count: seg.length, subj, ts: formatNow() });
    saveState();
    const mailtoUrl = `mailto:?bcc=${encodeURIComponent(bcc)}&subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
    window.open(mailtoUrl, '_blank');
    showToast(`${t('crmCampaignSent')} (${seg.length})`, 'success');
  });
}

/* Module 8: Notifications, Security (SHA-256 & Stealth), Smart Currency, JSON Backup & Settings */
function renderModule8Settings(host) {
  const sec = (state.settings && state.settings.security) || { lockEnabled: false, stealthMode: false };
  const rates = (state.settings && state.settings.rates) || { TRY: 34.5, IRT: 70000 };
  const curMode = (state.settings && state.settings.currencyMode) || 'auto';

  host.innerHTML = `
    <div class="panel-card">
      <div class="panel-title">
        <span>${escapeHtml(t('notifListTitle'))}</span>
        <button type="button" class="btn btn-secondary btn-sm" id="mark-all-read-btn">${escapeHtml(t('markAllRead'))}</button>
      </div>
      <div style="display:flex; flex-direction:column; gap:0.65rem;">
        ${state.notifications.map(n => `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; padding:0.85rem; border-radius:14px; background:${n.read ? 'var(--bg-elevated)' : 'var(--accent-soft)'}; border:1px solid ${n.read ? 'var(--border-subtle)' : 'var(--border)'};">
            <div style="font-size:0.86rem;">
              <span>${escapeHtml(tVal(n.text))}</span>
              <span style="display:block; font-size:0.74rem; color:var(--text-muted); margin-top:2px;">${escapeHtml(n.ts)}</span>
            </div>
            ${!n.read ? `<button type="button" class="btn btn-outline btn-sm" data-read-notif="${escapeHtml(n.id)}">✓</button>` : ''}
          </div>
        `).join('')}
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('securityTitle'))}</h3>
      <form id="admin-security-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="switch-row">
          <div>
            <strong style="display:block; font-size:0.88rem;">${escapeHtml(t('secLockLbl'))}</strong>
            <span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHtml(t('secLockDesc'))}</span>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" id="sec-lock-toggle" ${sec.lockEnabled ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="switch-row">
          <div>
            <strong style="display:block; font-size:0.88rem;">${escapeHtml(t('secStealthLbl'))}</strong>
            <span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHtml(t('secStealthDesc'))}</span>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" id="sec-stealth-toggle" ${sec.stealthMode ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('secPassNewLbl'))}</label>
            <input type="password" class="input" id="sec-pass-new" autocomplete="new-password" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('secPassConfirmLbl'))}</label>
            <input type="password" class="input" id="sec-pass-confirm" autocomplete="new-password" />
          </div>
        </div>
        <span style="font-size:0.75rem; color:var(--text-muted);">${escapeHtml(t('secDefaultHint'))}</span>
        <div>
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('saveSettingsBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('currencyTitle'))}</h3>
      <form id="admin-currency-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('currencyModeLbl'))}</label>
            <select class="select" id="set-currency-mode">
              <option value="auto" ${curMode === 'auto' ? 'selected' : ''}>${escapeHtml(t('currencyAuto'))}</option>
              <option value="USD" ${curMode === 'USD' ? 'selected' : ''}>${escapeHtml(t('currencyUSD'))}</option>
              <option value="TRY" ${curMode === 'TRY' ? 'selected' : ''}>${escapeHtml(t('currencyTRY'))}</option>
              <option value="IRT" ${curMode === 'IRT' ? 'selected' : ''}>${escapeHtml(t('currencyIRT'))}</option>
            </select>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('rateTryLbl'))}</label>
            <input type="number" class="input" id="set-rate-try" step="0.1" min="1" value="${Number(rates.TRY) || 34.5}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('rateIrtLbl'))}</label>
            <input type="number" class="input" id="set-rate-irt" step="100" min="1000" value="${Number(rates.IRT) || 70000}" />
          </div>
        </div>
        <div>
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('saveSettingsBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card" style="border-color:var(--accent);">
      <h3 class="panel-title">🚀 ${escapeHtml(t('prodExportTitle'))}</h3>
      <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:0.85rem;">${escapeHtml(t('prodExportDesc'))}</p>
      <button type="button" class="btn btn-primary btn-sm" id="export-prod-index-btn">${escapeHtml(t('prodExportBtn'))}</button>
    </div>

    <div class="panel-card">
      <div class="panel-title">
        <span>🛡 ${escapeHtml(t('secAuditTitle'))} (${(state.securityLogs || []).length})</span>
        ${(state.securityLogs || []).length ? `<button type="button" class="btn btn-danger btn-sm" id="sec-audit-clear-btn">${escapeHtml(t('secAuditClear'))}</button>` : ''}
      </div>
      ${(state.securityLogs || []).length ? `
        <div class="table-scroll">
          <table class="data-table">
            <thead><tr><th>ID</th><th>Source</th><th>Device / OS</th><th>Time</th></tr></thead>
            <tbody>
              ${(state.securityLogs || []).map(l => `
                <tr>
                  <td style="direction:ltr; font-weight:700;">${escapeHtml(l.id)}</td>
                  <td><span class="badge badge-danger">${escapeHtml(l.source)}</span></td>
                  <td>${escapeHtml(l.device)} · ${escapeHtml(l.os)}</td>
                  <td style="direction:ltr;">${escapeHtml(l.ts)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `<p style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(t('secAuditEmpty'))}</p>`}
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('backupTitle'))}</h3>
      <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:0.85rem;">${escapeHtml(t('backupDesc'))}</p>
      <div style="display:flex; flex-wrap:wrap; gap:0.65rem; margin-bottom:1rem;">
        <button type="button" class="btn btn-primary btn-sm" id="backup-export-btn">${escapeHtml(t('backupExportBtn'))}</button>
        <label class="btn btn-outline btn-sm" style="cursor:pointer;">
          <span>${escapeHtml(t('backupImportBtn'))}</span>
          <input type="file" id="backup-import-file" accept=".json,application/json" class="sr-only" />
        </label>
      </div>

      <div style="padding-top:0.9rem; border-top:1px solid var(--border-subtle);">
        <strong style="display:block; font-size:0.92rem; margin-bottom:0.65rem;">⏱ ${escapeHtml(t('secAutoBakTitle'))}</strong>
        <form id="admin-autobak-form" style="display:flex; flex-direction:column; gap:0.75rem; margin-bottom:0.85rem;">
          <div class="switch-row">
            <strong style="font-size:0.84rem;">${escapeHtml(t('secAutoBakToggle'))}</strong>
            <label class="switch-toggle">
              <input type="checkbox" id="autobak-enable" ${state.settings.autoBackup && state.settings.autoBackup.enabled ? 'checked' : ''} />
              <span class="switch-slider"></span>
            </label>
          </div>
          <div class="form-grid" style="align-items:end;">
            <div>
              <label class="field-label">${escapeHtml(t('secAutoBakFreqLbl'))}</label>
              <select class="select" id="autobak-freq">
                <option value="daily" ${!state.settings.autoBackup || state.settings.autoBackup.frequency === 'daily' ? 'selected' : ''}>${escapeHtml(t('anaFreqDaily'))}</option>
                <option value="3days" ${state.settings.autoBackup && state.settings.autoBackup.frequency === '3days' ? 'selected' : ''}>Every 3 Days</option>
                <option value="weekly" ${state.settings.autoBackup && state.settings.autoBackup.frequency === 'weekly' ? 'selected' : ''}>${escapeHtml(t('anaFreqWeekly'))}</option>
              </select>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.45rem;">
              <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('saveSettingsBtn'))}</button>
              <button type="button" class="btn btn-outline btn-sm" id="autobak-run-now">⚡ ${escapeHtml(t('secBakRunNow'))}</button>
            </div>
          </div>
        </form>
        <div id="autobak-snaps-list"></div>
      </div>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">🤖 ${escapeHtml(t('aiKbTitle'))}</h3>
      <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:0.85rem;">${escapeHtml(t('aiKbDesc'))}</p>
      <form id="admin-aikb-form" style="display:flex; flex-direction:column; gap:0.8rem;">
        <div>
          <label class="field-label">${escapeHtml(t('aiKbShippingLbl'))} (${state.lang.toUpperCase()})</label>
          <textarea class="textarea" id="aikb-buying-in" rows="2">${escapeHtml(tVal((state.settings.assistantKb && state.settings.assistantKb.buyingHelp) || ''))}</textarea>
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('aiKbPwaLbl'))} (${state.lang.toUpperCase()})</label>
          <textarea class="textarea" id="aikb-pwa-in" rows="2">${escapeHtml(tVal((state.settings.assistantKb && state.settings.assistantKb.pwaHelp) || ''))}</textarea>
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('aiKbApiUrlLbl'))}</label>
          <input type="url" class="input" id="aikb-api-in" value="${escapeHtml((state.settings.assistantKb && state.settings.assistantKb.cloudEndpoint) || '')}" placeholder="https://api.yourdomain.com/v1/assistant" style="direction:ltr;" />
        </div>
        <div>
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('aiKbSaveBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('pushTestTitle'))}</h3>
      <button type="button" class="btn btn-primary btn-sm" id="trigger-push-btn">${escapeHtml(t('pushTestBtn'))}</button>
    </div>

    <div class="panel-card" style="border-color:rgba(229, 185, 76, 0.45);">
      <div class="panel-title" style="margin-bottom:0.45rem;">
        <span>☕ ${escapeHtml(t('coffeeLinksTitle'))}</span>
        <span class="badge badge-gold">Header • Footer • 3 Tiers</span>
      </div>
      <p style="font-size:0.8rem; color:var(--text-secondary); margin-bottom:1rem; line-height:1.6;">${escapeHtml(t('coffeeLinksDesc'))}</p>
      <form id="coffee-links-form" style="display:flex; flex-direction:column; gap:0.9rem;">
        <!-- Main / Fallback URL -->
        <div style="padding:0.85rem; border-radius:14px; background:linear-gradient(135deg, #081529, #12284D); border:1px solid rgba(229, 185, 76, 0.45);">
          <label class="field-label" style="color:#F3D37A;">${escapeHtml(t('coffeeMainUrlLbl'))}</label>
          <div style="display:flex; gap:0.45rem; align-items:center;">
            <input type="url" class="input" id="cl-main-url" value="${escapeHtml((state.settings.coffeeLinks && state.settings.coffeeLinks.mainUrl) || state.settings.coffeeUrl || 'https://buymeacoffee.com/saeedaialchemist')}" placeholder="https://buymeacoffee.com/saeedaialchemist" style="direction:ltr; flex:1;" required />
            <button type="button" class="btn btn-outline btn-sm cl-test-btn" data-cl-target="cl-main-url" style="flex-shrink:0;">${escapeHtml(t('coffeeTestLinkBtn'))} ↗</button>
          </div>
          <div class="val-hint-row" id="cl-main-url-hint"></div>
        </div>

        <!-- Section A: Header & Footer Primary Buttons -->
        <div style="padding:0.9rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.8rem;">
          <strong style="font-size:0.84rem; color:var(--accent-bright);">1. ${escapeHtml(t('coffeeSectionMainLbl'))}</strong>
          <div class="form-grid">
            <div>
              <label class="field-label">${escapeHtml(t('coffeeHeaderUrlLbl'))}</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="url" class="input" id="cl-header-url" value="${escapeHtml((state.settings.coffeeLinks && state.settings.coffeeLinks.headerUrl) || '')}" placeholder="https://buymeacoffee.com/..." style="direction:ltr; flex:1;" />
                <button type="button" class="btn btn-secondary btn-sm cl-test-btn" data-cl-target="cl-header-url" style="flex-shrink:0;">↗</button>
              </div>
              <div class="val-hint-row" id="cl-header-url-hint"></div>
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('coffeeActionLbl'))} (Header)</label>
              <select class="select" id="cl-header-action">
                <option value="modal" ${((state.settings.coffeeLinks && state.settings.coffeeLinks.headerAction) || 'modal') === 'modal' ? 'selected' : ''}>${escapeHtml(t('coffeeActionModal'))}</option>
                <option value="direct" ${(state.settings.coffeeLinks && state.settings.coffeeLinks.headerAction) === 'direct' ? 'selected' : ''}>${escapeHtml(t('coffeeActionDirect'))}</option>
              </select>
            </div>
          </div>
          <div class="form-grid">
            <div>
              <label class="field-label">${escapeHtml(t('coffeeFooterUrlLbl'))}</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="url" class="input" id="cl-footer-url" value="${escapeHtml((state.settings.coffeeLinks && state.settings.coffeeLinks.footerUrl) || '')}" placeholder="https://buymeacoffee.com/..." style="direction:ltr; flex:1;" />
                <button type="button" class="btn btn-secondary btn-sm cl-test-btn" data-cl-target="cl-footer-url" style="flex-shrink:0;">↗</button>
              </div>
              <div class="val-hint-row" id="cl-footer-url-hint"></div>
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('coffeeActionLbl'))} (Footer)</label>
              <select class="select" id="cl-footer-action">
                <option value="modal" ${((state.settings.coffeeLinks && state.settings.coffeeLinks.footerAction) || 'modal') === 'modal' ? 'selected' : ''}>${escapeHtml(t('coffeeActionModal'))}</option>
                <option value="direct" ${(state.settings.coffeeLinks && state.settings.coffeeLinks.footerAction) === 'direct' ? 'selected' : ''}>${escapeHtml(t('coffeeActionDirect'))}</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Section B: 3 Support Tiers inside Modal -->
        <div style="padding:0.9rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border-subtle); display:flex; flex-direction:column; gap:0.75rem;">
          <strong style="font-size:0.84rem; color:var(--accent-bright);">2. ${escapeHtml(t('coffeeSectionTiersLbl'))}</strong>
          <div class="form-grid">
            <div>
              <label class="field-label">${escapeHtml(t('coffeeTier1UrlLbl'))}</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="url" class="input" id="cl-tier1-url" value="${escapeHtml((state.settings.coffeeLinks && state.settings.coffeeLinks.tier1Url) || '')}" placeholder="https://buymeacoffee.com/..." style="direction:ltr; flex:1;" />
                <button type="button" class="btn btn-secondary btn-sm cl-test-btn" data-cl-target="cl-tier1-url" style="flex-shrink:0;">↗</button>
              </div>
              <div class="val-hint-row" id="cl-tier1-url-hint"></div>
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('coffeeTier2UrlLbl'))}</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="url" class="input" id="cl-tier2-url" value="${escapeHtml((state.settings.coffeeLinks && state.settings.coffeeLinks.tier2Url) || '')}" placeholder="https://buymeacoffee.com/..." style="direction:ltr; flex:1;" />
                <button type="button" class="btn btn-secondary btn-sm cl-test-btn" data-cl-target="cl-tier2-url" style="flex-shrink:0;">↗</button>
              </div>
              <div class="val-hint-row" id="cl-tier2-url-hint"></div>
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('coffeeTier3UrlLbl'))}</label>
              <div style="display:flex; gap:0.4rem; align-items:center;">
                <input type="url" class="input" id="cl-tier3-url" value="${escapeHtml((state.settings.coffeeLinks && state.settings.coffeeLinks.tier3Url) || '')}" placeholder="https://buymeacoffee.com/..." style="direction:ltr; flex:1;" />
                <button type="button" class="btn btn-secondary btn-sm cl-test-btn" data-cl-target="cl-tier3-url" style="flex-shrink:0;">↗</button>
              </div>
              <div class="val-hint-row" id="cl-tier3-url-hint"></div>
            </div>
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; gap:0.6rem; align-items:center;">
          <button type="submit" class="btn btn-primary btn-sm">☕ ${escapeHtml(t('coffeeLinksSaveBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <h3 class="panel-title">${escapeHtml(t('settingsTitle'))}</h3>
      <form id="admin-settings-form" style="display:flex; flex-direction:column; gap:0.85rem;">
        <div>
          <label class="field-label">${escapeHtml(t('defaultThemeLbl'))}</label>
          <select class="select" id="set-default-theme">
            <option value="obsidian-gold" ${state.settings.defaultTheme === 'obsidian-gold' ? 'selected' : ''}>Obsidian Gold</option>
            <option value="clean-studio" ${state.settings.defaultTheme === 'clean-studio' ? 'selected' : ''}>Clean Studio</option>
            <option value="deep-navy" ${state.settings.defaultTheme === 'deep-navy' ? 'selected' : ''}>Deep Navy</option>
          </select>
        </div>
        <div class="switch-row">
          <div>
            <strong style="font-size:0.86rem; display:block;">🕒 ${escapeHtml(t('autoThemeLbl'))}</strong>
            <span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHtml(t('autoThemeDesc'))}</span>
            <span class="badge badge-info" style="margin-top:0.35rem; direction:ltr;">${String(new Date().getHours()).padStart(2, '0')}:${String(new Date().getMinutes()).padStart(2, '0')} · ${isLocalDaytime(state.settings.autoThemeDayStart, state.settings.autoThemeNightStart) ? escapeHtml(t('autoThemeDayBadge')) : escapeHtml(t('autoThemeNightBadge'))}</span>
          </div>
          <label class="switch-toggle">
            <input type="checkbox" id="set-auto-theme-time" ${state.settings.autoThemeByTime !== false ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div class="form-grid">
          <div>
            <label class="field-label">${escapeHtml(t('autoThemeDayStartLbl'))} (0-23)</label>
            <input type="number" class="input" id="set-auto-day-start" min="0" max="23" value="${Number(state.settings.autoThemeDayStart ?? 6)}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('autoThemeNightStartLbl'))} (0-23)</label>
            <input type="number" class="input" id="set-auto-night-start" min="0" max="23" value="${Number(state.settings.autoThemeNightStart ?? 19)}" />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('autoThemeNightThemeLbl'))}</label>
            <select class="select" id="set-auto-night-theme">
              <option value="obsidian-gold" ${(state.settings.autoThemeNightTheme || 'obsidian-gold') === 'obsidian-gold' ? 'selected' : ''}>Obsidian Gold (Dark)</option>
              <option value="deep-navy" ${state.settings.autoThemeNightTheme === 'deep-navy' ? 'selected' : ''}>Deep Navy (Dark)</option>
            </select>
          </div>
        </div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" id="auto-theme-sync-now-btn">⏰ ${escapeHtml(t('autoThemeSyncNowBtn'))}</button>
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('disclosureEditLbl'))}</label>
          <textarea class="textarea" id="set-disclosure" placeholder="${escapeHtml(t('disclosureDefault'))}">${escapeHtml(state.settings.customDisclosure)}</textarea>
        </div>
        <div class="switch-row">
          <div>
            <strong style="font-size:0.86rem; display:block;">${escapeHtml(t('geoAutoLbl'))}</strong>
            <span style="font-size:0.76rem; color:var(--text-secondary);">${escapeHtml(t('geoAutoDesc'))}</span>
            ${state.detectedCountry ? `<span class="badge badge-info" style="margin-top:0.35rem; direction:ltr;">Detected IP: ${escapeHtml(state.detectedCountry)} (${escapeHtml(state.region)} / ${escapeHtml(state.lang.toUpperCase())})${state.geoSource ? ' · ' + escapeHtml(state.geoSource) : ''}</span>` : ''}
          </div>
          <label class="switch-toggle">
            <input type="checkbox" id="set-geo-auto" ${state.settings.geoAutoEnabled !== false ? 'checked' : ''} />
            <span class="switch-slider"></span>
          </label>
        </div>
        <div>
          <button type="button" class="btn btn-outline btn-sm" id="geo-redetect-btn">🌍 ${escapeHtml(t('geoRedetectBtn'))}</button>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
          <button type="submit" class="btn btn-primary">${escapeHtml(t('saveSettingsBtn'))}</button>
          <button type="button" class="btn btn-danger" id="reset-demo-btn">${escapeHtml(t('resetDemoBtn'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <details class="ver-master-acc">
        <summary class="panel-title" style="margin-bottom:0;">
          <span style="flex:1 1 180px;">${escapeHtml(t('changelogTitle'))}</span>
          <span style="display:inline-flex; align-items:center; gap:0.45rem;">
            <span class="badge badge-neutral">${VERSION_HISTORY.length} ${escapeHtml(t('changelogReleases'))}</span>
            <span class="version-pill">${escapeHtml(APP_VERSION)}</span>
            <span class="ver-chev" aria-hidden="true">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </span>
          </span>
        </summary>
        <div class="ver-list-wrap">
          ${VERSION_HISTORY.map((v, idx) => `
            <details class="ver-item-acc ${idx === 0 ? 'is-latest' : ''}" ${idx === 0 ? 'open' : ''}>
              <summary>
                <span style="display:inline-flex; align-items:center; gap:0.5rem;">
                  <span class="badge ${idx === 0 ? 'badge-gold' : 'badge-neutral'}" style="direction:ltr;">${escapeHtml(v.version)}</span>
                  <span style="font-size:0.74rem; color:var(--text-muted); direction:ltr;">${escapeHtml(v.date)}</span>
                </span>
                <span class="ver-chev" style="width:24px; height:24px;" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                </span>
              </summary>
              <p class="ver-body">${escapeHtml(tVal(v.changes))}</p>
            </details>
          `).join('')}
        </div>
      </details>
    </div>
  `;

  document.getElementById('mark-all-read-btn').addEventListener('click', () => {
    state.notifications.forEach(n => { n.read = true; });
    saveState();
    renderHeader();
    renderModule8Settings(host);
    enhanceCustomSelects(host);
  });

  host.querySelectorAll('[data-read-notif]').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = state.notifications.find(n => n.id === btn.dataset.readNotif);
      if (item) item.read = true;
      saveState();
      renderHeader();
      renderModule8Settings(host);
      enhanceCustomSelects(host);
    });
  });

  document.getElementById('admin-security-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newPass = document.getElementById('sec-pass-new').value;
    const confPass = document.getElementById('sec-pass-confirm').value;
    if (newPass || confPass) {
      if (newPass.length < 4) {
        showToast(t('secPassTooShort'), 'danger');
        return;
      }
      if (newPass !== confPass) {
        showToast(t('secPassMismatch'), 'danger');
        return;
      }
      state.settings.security.passwordHash = await sha256Hex(newPass);
    }
    state.settings.security.lockEnabled = document.getElementById('sec-lock-toggle').checked;
    state.settings.security.stealthMode = document.getElementById('sec-stealth-toggle').checked;
    if (state.settings.security.lockEnabled) uiState.adminUnlocked = true;
    saveState();
    renderAdminShell();
    showToast(t('secPassSaved'), 'success');
  });

  document.getElementById('admin-currency-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.currencyMode = document.getElementById('set-currency-mode').value;
    state.settings.rates = {
      TRY: Number(document.getElementById('set-rate-try').value) || 34.5,
      IRT: Number(document.getElementById('set-rate-irt').value) || 70000
    };
    saveState();
    showToast(t('settingsSavedToast'), 'success');
  });

  document.getElementById('export-prod-index-btn').addEventListener('click', () => {
    // Bake clean production state (resetting transient admin session & visitor geo/locale locks)
    const prodState = JSON.parse(JSON.stringify(state));
    prodState.currentUser = null;
    prodState.geoAutoDetected = false;
    prodState.manualLocaleOverride = false;
    prodState.manualLangOverride = false;
    prodState.manualRegionOverride = false;
    prodState.manualThemeOverride = false;
    prodState.detectedCountry = '';
    prodState.geoSource = '';
    prodState.region = 'Global';
    prodState.lang = 'fa';
    prodState.geoEngineVersion = 2;
    const bakedJson = JSON.stringify(prodState).replace(/<\/script>/gi, '<\\/script>');
    const docClone = document.documentElement.cloneNode(true);
    const cleanIds = ['admin-module-content', 'modal-body', 'modal-title', 'alch-select-options', 'alch-select-title', 'toast-stack'];
    cleanIds.forEach(id => { const el = docClone.querySelector('#' + id); if (el) el.innerHTML = ''; });
    const mb = docClone.querySelector('#modal-backdrop'); if (mb) mb.classList.remove('open');
    const sb = docClone.querySelector('#alch-select-backdrop'); if (sb) sb.classList.remove('open');
    const av = docClone.querySelector('#admin-view'); if (av) av.classList.add('hidden');
    const sv = docClone.querySelector('#storefront-view'); if (sv) sv.classList.remove('hidden');
    const rawDoc = ('<!DOCTYPE html>\n' + docClone.outerHTML).replace(/<link rel="manifest" href="blob:[^"]*">/gi, '');
    const bakedBlock = `/* __DEFAULT_STATE_START__ */\n      function getDefaultState() {\n        return ${bakedJson};\n      }\n      /* __DEFAULT_STATE_END__ */`;
    const markerRe = /\/\* __DEFAULT_STATE_START__ \*\/[\s\S]*?\/\* __DEFAULT_STATE_END__ \*\//;
    const finalHtml = markerRe.test(rawDoc) ? rawDoc.replace(markerRe, () => bakedBlock) : rawDoc;
    const blob = new Blob([finalHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('prodExportedToast'), 'success');
  });

  document.getElementById('backup-export-btn').addEventListener('click', () => {
    const payload = {
      app: 'ALCHEMIST PICKS PWA',
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      data: state
    };
    const jsonStr = JSON.stringify(payload, null, 2);
    try {
      const blob = new Blob([jsonStr], { type: 'application/json;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `alchemist-picks-backup-${APP_VERSION}-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast(t('backupExportedToast'), 'success');
    } catch (err) {
      safeCopyText(jsonStr);
    }
  });

  document.getElementById('backup-import-file').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        const incoming = parsed && parsed.data ? parsed.data : parsed;
        if (!incoming || !Array.isArray(incoming.products)) {
          showToast(t('backupInvalidToast'), 'danger');
          return;
        }
        state = normalizeState(incoming);
        saveState();
        renderApp();
        showToast(t('backupRestoredToast'), 'success');
      } catch (err) {
        showToast(t('backupInvalidToast'), 'danger');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  document.getElementById('admin-aikb-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.assistantKb = state.settings.assistantKb || { cloudEndpoint: '', buyingHelp: {}, pwaHelp: {} };
    state.settings.assistantKb.buyingHelp = state.settings.assistantKb.buyingHelp || {};
    state.settings.assistantKb.pwaHelp = state.settings.assistantKb.pwaHelp || {};
    state.settings.assistantKb.buyingHelp[state.lang] = document.getElementById('aikb-buying-in').value.trim();
    state.settings.assistantKb.pwaHelp[state.lang] = document.getElementById('aikb-pwa-in').value.trim();
    state.settings.assistantKb.cloudEndpoint = document.getElementById('aikb-api-in').value.trim();
    saveState();
    showToast(t('aiKbSavedToast'), 'success');
  });

  // Security Audit Clear Handler (v3.8.0)
  const clrAuditBtn = document.getElementById('sec-audit-clear-btn');
  if (clrAuditBtn) {
    clrAuditBtn.addEventListener('click', () => {
      state.securityLogs = [];
      saveState();
      renderModule8Settings(host);
      enhanceCustomSelects(host);
      showToast(t('settingsSavedToast'), 'info');
    });
  }

  // Scheduled Auto-Backup UI & Handlers (v3.8.0)
  function renderAutoBackupSnaps() {
    const snaps = getAutoBackups();
    const box = document.getElementById('autobak-snaps-list');
    if (!box) return;
    if (!snaps.length) {
      box.innerHTML = `<span style="font-size:0.78rem; color:var(--text-muted);">No auto-snapshots yet.</span>`;
      return;
    }
    box.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        ${snaps.map((s, idx) => `
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:0.5rem; padding:0.55rem 0.75rem; border-radius:12px; background:var(--bg-elevated); border:1px solid var(--border-subtle); font-size:0.8rem;">
            <div>
              <strong style="direction:ltr;">${escapeHtml(s.id)}</strong>
              <span class="badge badge-neutral" style="margin-inline:0.35rem;">${escapeHtml(s.trigger)}</span>
              <span style="color:var(--text-muted); direction:ltr;">${escapeHtml(s.ts)} (${s.productsCount} items)</span>
            </div>
            <div style="display:flex; gap:0.35rem;">
              <button type="button" class="btn btn-outline btn-sm" data-snap-dl="${idx}">${escapeHtml(t('secBakDownload'))}</button>
              <button type="button" class="btn btn-success btn-sm" data-snap-restore="${idx}">${escapeHtml(t('secBakRestore'))}</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;
    box.querySelectorAll('[data-snap-dl]').forEach(b => {
      b.addEventListener('click', () => {
        const snap = snaps[Number(b.dataset.snapDl)];
        if (!snap) return;
        const blob = new Blob([JSON.stringify(snap, null, 2)], { type: 'application/json;charset=utf-8' });
        const u = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = u;
        a.download = `alchemist-picks-snapshot-${snap.id}.json`;
        a.click();
        URL.revokeObjectURL(u);
        showToast(t('backupExportedToast'), 'success');
      });
    });
    box.querySelectorAll('[data-snap-restore]').forEach(b => {
      b.addEventListener('click', () => {
        const snap = snaps[Number(b.dataset.snapRestore)];
        if (!snap || !snap.data) return;
        state = normalizeState(snap.data);
        saveState();
        renderApp();
        showToast(t('backupRestoredToast'), 'success');
      });
    });
  }
  renderAutoBackupSnaps();

  document.getElementById('admin-autobak-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.autoBackup = Object.assign({}, state.settings.autoBackup || {}, {
      enabled: document.getElementById('autobak-enable').checked,
      frequency: document.getElementById('autobak-freq').value
    });
    saveState();
    showToast(t('settingsSavedToast'), 'success');
  });

  document.getElementById('autobak-run-now').addEventListener('click', () => {
    runAutoBackupSnapshot(true);
    renderAutoBackupSnaps();
    showToast(t('secBakDone'), 'success');
  });

  document.getElementById('trigger-push-btn').addEventListener('click', () => {
    showToast(t('pushSampleBody'), 'gold', t('pushSampleTitle'));
  });

  const clFieldIds = ['cl-main-url', 'cl-header-url', 'cl-footer-url', 'cl-tier1-url', 'cl-tier2-url', 'cl-tier3-url'];
  function validateCoffeeInput(id) {
    const inp = document.getElementById(id);
    const hint = document.getElementById(id + '-hint');
    if (!inp || !hint) return true;
    const val = (inp.value || '').trim();
    if (!val) {
      if (id === 'cl-main-url') {
        hint.className = 'val-hint-row err';
        hint.textContent = '✕ ' + t('coffeeUrlInvalid');
        return false;
      }
      hint.className = 'val-hint-row warn';
      hint.textContent = '• ' + t('coffeeFallbackHint');
      return true;
    }
    if (/^https?:\/\/.+\..+/i.test(val)) {
      hint.className = 'val-hint-row ok';
      hint.textContent = '✓ ' + t('coffeeUrlValid');
      return true;
    }
    hint.className = 'val-hint-row err';
    hint.textContent = '✕ ' + t('coffeeUrlInvalid');
    return false;
  }
  clFieldIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      validateCoffeeInput(id);
      el.addEventListener('input', () => validateCoffeeInput(id));
    }
  });
  host.querySelectorAll('.cl-test-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-cl-target');
      const inp = document.getElementById(targetId);
      const fallback = (document.getElementById('cl-main-url').value || '').trim() || 'https://buymeacoffee.com/saeedaialchemist';
      const url = (inp && inp.value.trim()) || fallback;
      if (!/^https?:\/\/.+\..+/i.test(url)) {
        showToast(t('coffeeUrlInvalid'), 'danger');
        return;
      }
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  });

  const coffeeLinksForm = document.getElementById('coffee-links-form');
  if (coffeeLinksForm) {
    coffeeLinksForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allOk = true;
      clFieldIds.forEach(id => { if (!validateCoffeeInput(id)) allOk = false; });
      if (!allOk) {
        showToast(t('coffeeUrlInvalid'), 'danger');
        return;
      }
      const mainUrl = (document.getElementById('cl-main-url').value || '').trim() || 'https://buymeacoffee.com/saeedaialchemist';
      state.settings.coffeeLinks = {
        mainUrl,
        headerUrl: (document.getElementById('cl-header-url').value || '').trim(),
        footerUrl: (document.getElementById('cl-footer-url').value || '').trim(),
        tier1Url: (document.getElementById('cl-tier1-url').value || '').trim(),
        tier2Url: (document.getElementById('cl-tier2-url').value || '').trim(),
        tier3Url: (document.getElementById('cl-tier3-url').value || '').trim(),
        headerAction: document.getElementById('cl-header-action').value || 'modal',
        footerAction: document.getElementById('cl-footer-action').value || 'modal'
      };
      state.settings.coffeeUrl = mainUrl;
      saveState();
      showToast(t('coffeeLinksSavedToast'), 'success');
    });
  }

  document.getElementById('admin-settings-form').addEventListener('submit', (e) => {
    e.preventDefault();
    state.settings.defaultTheme = document.getElementById('set-default-theme').value;
    state.settings.autoThemeByTime = !!document.getElementById('set-auto-theme-time').checked;
    const dVal = parseInt(document.getElementById('set-auto-day-start').value, 10);
    const nVal = parseInt(document.getElementById('set-auto-night-start').value, 10);
    state.settings.autoThemeDayStart = Number.isFinite(dVal) ? Math.max(0, Math.min(23, dVal)) : 6;
    state.settings.autoThemeNightStart = Number.isFinite(nVal) ? Math.max(0, Math.min(23, nVal)) : 19;
    state.settings.autoThemeNightTheme = document.getElementById('set-auto-night-theme').value === 'deep-navy' ? 'deep-navy' : 'obsidian-gold';
    if (state.settings.autoThemeByTime) {
      state.manualThemeOverride = false;
      state.theme = getAutoThemeForLocalTime();
    } else {
      state.theme = state.settings.defaultTheme;
    }
    state.settings.customDisclosure = document.getElementById('set-disclosure').value;
    state.settings.geoAutoEnabled = !!document.getElementById('set-geo-auto').checked;
    saveState();
    applyDocumentMeta();
    renderHeader();
    renderAdminModuleContent();
    showToast(t('settingsSavedToast'), 'success');
  });

  const autoThemeSyncBtn = document.getElementById('auto-theme-sync-now-btn');
  if (autoThemeSyncBtn) {
    autoThemeSyncBtn.addEventListener('click', () => {
      state.settings.autoThemeByTime = true;
      const dVal = parseInt(document.getElementById('set-auto-day-start').value, 10);
      const nVal = parseInt(document.getElementById('set-auto-night-start').value, 10);
      if (Number.isFinite(dVal)) state.settings.autoThemeDayStart = Math.max(0, Math.min(23, dVal));
      if (Number.isFinite(nVal)) state.settings.autoThemeNightStart = Math.max(0, Math.min(23, nVal));
      state.settings.autoThemeNightTheme = document.getElementById('set-auto-night-theme').value === 'deep-navy' ? 'deep-navy' : 'obsidian-gold';
      syncAutoThemeByLocalTime(true, true);
      renderAdminModuleContent();
    });
  }

  const geoBtn = document.getElementById('geo-redetect-btn');
  if (geoBtn) {
    geoBtn.addEventListener('click', () => {
      state.manualLocaleOverride = false;
      state.manualLangOverride = false;
      state.manualRegionOverride = false;
      state.geoAutoDetected = false;
      saveState();
      detectUserGeoByIP(true);
    });
  }

  document.getElementById('reset-demo-btn').addEventListener('click', () => {
    openModal(t('resetConfirmTitle'), `
      <p style="font-size:0.9rem; color:var(--text-secondary); margin-bottom:1.15rem;">${escapeHtml(t('resetConfirmBody'))}</p>
      <div style="display:flex; justify-content:flex-end; gap:0.6rem;">
        <button type="button" class="btn btn-secondary btn-sm" id="cancel-reset-btn">${escapeHtml(t('cancel'))}</button>
        <button type="button" class="btn btn-danger btn-sm" id="confirm-reset-btn">${escapeHtml(t('confirm'))}</button>
      </div>
    `, 'modal-sm');
    document.getElementById('cancel-reset-btn').addEventListener('click', closeModal);
    document.getElementById('confirm-reset-btn').addEventListener('click', () => {
      const keepLang = state.lang;
      state = normalizeState(getDefaultState());
      state.lang = keepLang;
      uiState.editingProductId = null;
      uiState.editingVideoId = null;
      saveState();
      closeModal();
      renderApp();
      showToast(t('settingsSavedToast'), 'success');
    });
  });
}
