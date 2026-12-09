'use strict';
/* ALCHEMIST PICKS v4.0.0 — Product Detail, Auth, Checkout, Rule of 3, Quiz & PWA Modals */

/* ======================================================================
   8. STOREFRONT INTERACTIONS (AFFILIATE TRACKER, DIRECT ORDER, QUIZ, RULE OF 3)
   ====================================================================== */
function buildSmartRegionalUrl(product, clickId) {
  const urls = product.urls || {};
  const regionUrl = (urls[state.region] || '').trim();
  const fallbackUrl = (urls.Global || urls.US || product.url || '').trim();
  const raw = regionUrl || fallbackUrl;
  const base = raw && raw.startsWith('http') ? raw : 'https://alchemistpicks.com/go';
  const sep = base.includes('?') ? '&' : '?';
  const regionTag = state.region === 'TR' ? 'tr-store' : (state.region === 'US' ? 'us-prime' : 'global-best');
  return `${base}${sep}region=${regionTag}&click_id=${clickId}`;
}

/* Deep Product Detail Modal (v3.2.0) */
function openProductDetailModal(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod) return;
  trackProductViewBehavior(productId);
  const award = getAwardLabel(prod.award);
  const regCfg = getProductRegionConfig(prod, state.region);
  const regAvail = isProductAvailableInRegion(prod, state.region);
  const regPrice = getRegionalPrice(prod, state.region);
  const regStock = getRegionalStock(prod, state.region);
  const priceObj = formatSmartPrice(regPrice);
  const isSaved = state.wishlist.includes(prod.id);
  const hasPhoto = !!(prod.image && prod.image.startsWith('data:image/'));
  const specsStr = tVal(prod.specs);
  const specsArr = specsStr ? specsStr.split(/[,،\n]+/).map(s => s.trim()).filter(Boolean) : [];
  const relatedVideos = state.videos.filter(v => (v.linkedProducts || []).includes(prod.id));
  const urls = prod.urls || {};

  openModal(tVal(prod.title), `
    <div class="detail-hero-grid">
      <div class="detail-visual-box ${hasPhoto ? 'has-photo' : ''}">
        ${hasPhoto ? `<img src="${escapeHtml(prod.image)}" alt="${escapeHtml(tVal(prod.title))}" />` : getProductArtSVG(prod.art)}
      </div>
      <div style="display:flex; flex-direction:column; gap:0.75rem;">
        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:0.45rem;">
          <span class="badge ${award.cls}">${escapeHtml(award.text)}</span>
          <span class="badge badge-neutral">${escapeHtml(getCategoryLabel(prod.category))}</span>
          <span class="rating-pill">★ ${Number(prod.rating || 4.8).toFixed(1)}</span>
        </div>
        <div class="price-stack">
          <span class="product-price" style="font-size:1.55rem;">${escapeHtml(priceObj.main)}</span>
          ${priceObj.sub ? `<span class="price-sub">${escapeHtml(priceObj.sub)}</span>` : ''}
        </div>
        <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.65;">${escapeHtml(tVal(prod.subtitle))}</p>
        ${tVal(prod.bestFor) ? `
          <div style="font-size:0.82rem; padding:0.55rem 0.8rem; border-radius:12px; background:var(--info-soft); color:var(--text-primary);">
            <strong style="color:var(--info);">${escapeHtml(t('detailBestFor'))}</strong> ${escapeHtml(tVal(prod.bestFor))}
          </div>
        ` : ''}
        <div class="honesty-box">
          <strong>${escapeHtml(t('whoNotBuy'))}</strong>
          <span>${escapeHtml(tVal(prod.honesty))}</span>
        </div>
      </div>
    </div>

    ${specsArr.length ? `
      <div style="margin-bottom:1.1rem;">
        <strong style="font-size:0.86rem; display:block; margin-bottom:0.4rem;">${escapeHtml(t('detailSpecsTitle'))}</strong>
        <div class="detail-specs-list">
          ${specsArr.map(sp => `<span class="detail-spec-chip">✦ ${escapeHtml(sp)}</span>`).join('')}
        </div>
      </div>
    ` : ''}

    <div style="margin-bottom:1.1rem;">
      <strong style="font-size:0.86rem; display:block; margin-bottom:0.35rem;">${escapeHtml(t('detailRegionsTitle'))}</strong>
      <div class="region-route-row">
        ${SUPPORTED_REGIONS.map(reg => {
          const avail = isProductAvailableInRegion(prod, reg);
          const rPrice = getRegionalPrice(prod, reg);
          const rStk = getRegionalStock(prod, reg);
          const ok = avail && (prod.mode !== 'direct' || rStk > 0);
          return `<button type="button" class="region-route-chip ${state.region === reg ? 'active' : ''}" data-detail-region="${reg}">
            <span style="color:${ok ? 'var(--success)' : 'var(--danger)'};">●</span>
            <span>${reg}</span>
            <span style="font-size:0.7rem; opacity:0.85;">$${rPrice}${prod.mode === 'direct' ? ` · ${rStk}` : ''}</span>
          </button>`;
        }).join('')}
      </div>
      ${regCfg.shippingNote ? `<div style="margin-top:0.45rem; font-size:0.78rem; color:var(--info);">📍 ${escapeHtml(state.region)}: ${escapeHtml(regCfg.shippingNote)}</div>` : ''}
      ${!regAvail ? `<div style="margin-top:0.45rem; font-size:0.78rem; color:var(--danger); font-weight:700;">✕ ${escapeHtml(t('regUnavailIn'))} ${escapeHtml(state.region)}</div>` : ''}
    </div>

    ${(() => {
      const alts = state.products.filter(x => x.id !== prod.id && x.category === prod.category).slice(0, 2);
      if (!alts.length) return '';
      return `
        <div style="margin-bottom:1.1rem;">
          <strong style="font-size:0.86rem; display:block; margin-bottom:0.45rem;">${escapeHtml(t('altPicksTitle'))}</strong>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(min(100%, 220px), 1fr)); gap:0.55rem;">
            ${alts.map(alt => {
              const awAlt = getAwardLabel(alt.award);
              const prAlt = formatSmartPrice(alt.price);
              return `
                <button type="button" class="order-card-item" style="text-align:start; cursor:pointer;" data-alt-open="${escapeHtml(alt.id)}">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem;">
                    <span class="badge ${awAlt.cls}">${escapeHtml(awAlt.text)}</span>
                    <strong style="color:var(--accent-bright); font-size:0.86rem;">${escapeHtml(prAlt.main)}</strong>
                  </div>
                  <strong style="font-size:0.84rem;">${escapeHtml(tVal(alt.title))}</strong>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    })()}

    <div style="margin-bottom:1.1rem; padding:0.85rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border-subtle);">
      <strong style="font-size:0.84rem; display:block; margin-bottom:0.45rem; color:var(--accent-bright);">☑ ${escapeHtml(t('preBuyTitle'))}</strong>
      <div style="display:flex; flex-direction:column; gap:0.35rem; font-size:0.8rem; color:var(--text-secondary);">
        <label style="display:flex; align-items:flex-start; gap:0.45rem; cursor:pointer;"><input type="checkbox" style="margin-top:3px; accent-color:var(--accent);" /><span>${escapeHtml(t('preBuy1'))}</span></label>
        <label style="display:flex; align-items:flex-start; gap:0.45rem; cursor:pointer;"><input type="checkbox" style="margin-top:3px; accent-color:var(--accent);" /><span>${escapeHtml(t('preBuy2'))}</span></label>
        <label style="display:flex; align-items:flex-start; gap:0.45rem; cursor:pointer;"><input type="checkbox" style="margin-top:3px; accent-color:var(--accent);" /><span>${escapeHtml(t('preBuy3'))}</span></label>
      </div>
    </div>

    <div style="margin-bottom:1.1rem;">
      <strong style="font-size:0.86rem; display:block; margin-bottom:0.45rem;">${escapeHtml(t('faqTitle'))}</strong>
      <div style="display:flex; flex-direction:column; gap:0.45rem;">
        ${parseProductFaqs(prod).map((f, i) => `
          <details class="faq-item" ${i === 0 ? 'open' : ''}>
            <summary>❓ ${escapeHtml(f.q)}</summary>
            <p>${escapeHtml(f.a)}</p>
          </details>
        `).join('')}
      </div>
    </div>

    ${relatedVideos.length ? `
      <div style="margin-bottom:1.1rem;">
        <strong style="font-size:0.86rem; display:block; margin-bottom:0.45rem;">${escapeHtml(t('detailVideosTitle'))}</strong>
        <div style="display:flex; flex-direction:column; gap:0.5rem;">
          ${relatedVideos.map(v => `
            <a href="${escapeHtml(v.url)}" target="_blank" rel="noopener noreferrer" class="social-link-card" style="min-height:44px;">
              <span class="badge badge-danger">▶ ${escapeHtml(v.duration)}</span>
              <span style="font-size:0.84rem; font-weight:700;">${escapeHtml(tVal(v.title))}</span>
            </a>
          `).join('')}
        </div>
      </div>
    ` : ''}

    <div style="display:flex; flex-wrap:wrap; gap:0.6rem; padding-top:0.85rem; border-top:1px solid var(--border-subtle);">
      <button type="button" class="btn btn-primary" style="flex:1;" id="detail-buy-btn">${escapeHtml(prod.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))}</button>
      <button type="button" class="btn btn-outline" id="detail-wish-btn">${isSaved ? '♥ ' : '♡ '}${escapeHtml(t('wishlist'))}</button>
      <button type="button" class="btn btn-secondary" id="detail-cmp-btn">${escapeHtml(t('btnCompare'))}</button>
      <button type="button" class="btn btn-secondary" id="detail-share-btn">${escapeHtml(t('detailShareBtn'))}</button>
      <a href="https://wa.me/?text=${encodeURIComponent(tVal(prod.title) + ' — ' + ((state.seo && state.seo.domain) || 'https://alchemistpicks.com') + '/#product-' + prod.id)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="gap:0.4rem;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:#22C55E; flex-shrink:0;" aria-hidden="true"><path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.59 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42zM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.88 9.89zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>
        <span>${escapeHtml(t('shareWaBtn'))}</span>
      </a>
      <a href="https://t.me/share/url?url=${encodeURIComponent(((state.seo && state.seo.domain) || 'https://alchemistpicks.com') + '/#product-' + prod.id)}&text=${encodeURIComponent(tVal(prod.title))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="gap:0.4rem;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:#38BDF8; flex-shrink:0;" aria-hidden="true"><path d="M21.9 3.6 18.6 19.3c-.25 1.1-.92 1.37-1.86.85l-5.13-3.78-2.48 2.38c-.27.27-.5.5-1.03.5l.37-5.23 9.53-8.61c.41-.37-.09-.57-.64-.2L5.58 12.63.5 11.04c-1.1-.35-1.12-1.1.23-1.63L20.6 1.75c.92-.34 1.72.21 1.3 1.85z"/></svg>
        <span>${escapeHtml(t('shareTgBtn'))}</span>
      </a>
    </div>
  `, 'modal-lg');

  document.querySelectorAll('[data-alt-open]').forEach(btn => {
    btn.addEventListener('click', () => openProductDetailModal(btn.dataset.altOpen));
  });
  document.querySelectorAll('[data-detail-region]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.region = btn.dataset.detailRegion;
      saveState();
      renderHeader();
      renderStorefrontStaticCopy();
      renderProductsGrid();
      openProductDetailModal(productId);
    });
  });
  document.getElementById('detail-buy-btn').addEventListener('click', () => { closeModal(); handleProductAction(productId); });
  document.getElementById('detail-wish-btn').addEventListener('click', () => { toggleWishlist(productId); openProductDetailModal(productId); });
  document.getElementById('detail-cmp-btn').addEventListener('click', () => { closeModal(); openCompareModal(prod.category); });
  document.getElementById('detail-share-btn').addEventListener('click', () => {
    const shareUrl = `${window.location.href.split('#')[0]}#product-${prod.id}`;
    safeCopyText(shareUrl);
  });
}

/* SHA-256 Admin Gatekeeper (v3.2.0) */
function requestAdminAccess() {
  const sec = (state.settings && state.settings.security) || {};
  if (!sec.lockEnabled || uiState.adminUnlocked) {
    uiState.view = 'admin';
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  openModal(t('secModalTitle'), `
    <form id="admin-unlock-form" style="display:flex; flex-direction:column; gap:0.85rem;">
      <p style="font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(t('secModalDesc'))}</p>
      <input type="password" class="input" id="admin-unlock-input" placeholder="${escapeHtml(t('secModalPlaceholder'))}" autocomplete="current-password" required autofocus />
      <div id="admin-unlock-err" style="font-size:0.8rem; color:var(--danger); display:none;"></div>
      <button type="submit" class="btn btn-primary">${escapeHtml(t('secModalUnlock'))}</button>
    </form>
  `, 'modal-sm');

  setTimeout(() => {
    const inp = document.getElementById('admin-unlock-input');
    if (inp) inp.focus();
  }, 50);

  document.getElementById('admin-unlock-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = document.getElementById('admin-unlock-input').value;
    const hashed = await sha256Hex(val);
    if (hashed === sec.passwordHash) {
      uiState.adminUnlocked = true;
      closeModal();
      uiState.view = 'admin';
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      logSecurityEvent('Admin Gatekeeper', 'Wrong SHA-256 passcode');
      const errEl = document.getElementById('admin-unlock-err');
      errEl.textContent = t('secModalWrong');
      errEl.style.display = 'block';
    }
  });
}

/* Branded Printable / Save-as-PDF Order Invoice Generator (v3.4.0) */
function openOrderInvoicePDF(orderId) {
  const ord = state.orders.find(o => o.id === orderId);
  if (!ord) return;
  const prod = state.products.find(p => p.id === ord.productId);
  const prodTitle = prod ? tVal(prod.title) : ord.productId;
  const priceObj = formatSmartPrice(ord.total);
  const dir = I18N[state.lang].dir;
  const statusText = ord.status === 'shipped' ? t('statusShipped') : (ord.status === 'confirmed' ? t('statusConfirmed') : t('statusPending'));
  const invHtml = `<!DOCTYPE html><html lang="${state.lang}" dir="${dir}"><head><meta charset="UTF-8"><title>${escapeHtml(t('invoiceTitle'))} - ${escapeHtml(ord.id)}</title>
    <style>
      body{font-family:system-ui,-apple-system,Tahoma,sans-serif;background:#fff;color:#111;padding:32px;max-width:760px;margin:0 auto;line-height:1.6;}
      .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #D4AF37;padding-bottom:16px;margin-bottom:24px;}
      .brand{font-size:22px;font-weight:800;letter-spacing:0.04em;}
      .badge{display:inline-block;padding:4px 12px;border-radius:999px;background:#fef3c7;color:#92400e;font-weight:700;font-size:12px;}
      .grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px;background:#f8fafc;padding:16px;border-radius:12px;}
      table{width:100%;border-collapse:collapse;margin-bottom:24px;}
      th,td{padding:12px;border-bottom:1px solid #e2e8f0;text-align:start;}
      th{background:#f1f5f9;font-size:13px;}
      .total{font-size:20px;font-weight:800;color:#b3801a;text-align:end;}
      .foot{margin-top:32px;padding-top:14px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;display:flex;justify-content:space-between;}
      @media print{.no-print{display:none;}}
    </style></head><body>
    <div class="top">
      <div><div class="brand">ALCHEMIST PICKS</div><div style="font-size:12px;color:#64748b;">${escapeHtml(t('invoiceTitle'))}</div></div>
      <div style="text-align:end;"><div style="font-weight:800;direction:ltr;">${escapeHtml(ord.id)}</div><span class="badge">${escapeHtml(statusText)}</span></div>
    </div>
    <div class="grid">
      <div><strong>${escapeHtml(t('invoiceCustomer'))}:</strong><br>${escapeHtml(ord.customer)}<br><span style="direction:ltr;display:inline-block;">${escapeHtml(ord.email)}</span></div>
      <div><strong>${escapeHtml(t('invoiceDate'))}:</strong><br><span style="direction:ltr;display:inline-block;">${escapeHtml(ord.ts)}</span><br>${escapeHtml(ord.note || '')}</div>
    </div>
    <table><thead><tr><th>${escapeHtml(t('colProduct'))}</th><th>${escapeHtml(t('directQty'))}</th><th>${escapeHtml(t('colAmount'))}</th></tr></thead>
    <tbody><tr><td><strong>${escapeHtml(prodTitle)}</strong></td><td>${ord.qty}</td><td><strong>${escapeHtml(priceObj.main)}</strong> ${priceObj.sub ? '(' + escapeHtml(priceObj.sub) + ')' : ''}</td></tr></tbody></table>
    <div class="total">${escapeHtml(t('directTotal'))} ${escapeHtml(priceObj.main)}</div>
    <div style="margin-top:20px;" class="no-print"><button onclick="window.print()" style="padding:10px 20px;background:#D4AF37;color:#0A0C10;border:none;border-radius:8px;font-weight:700;cursor:pointer;">Print / Save PDF</button></div>
    <div class="foot"><span>ALCHEMIST PICKS PWA ${APP_VERSION}</span><span>Saeed ai alchemist &amp; Gemini</span></div>
    </body></html>`;
  const w = window.open('', '_blank', 'width=820,height=720');
  if (w) {
    w.document.open();
    w.document.write(invHtml);
    w.document.close();
    showToast(t('invoicePrintHint'), 'success', ord.id);
  } else {
    const blob = new Blob([invHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ALCHEMIST-PICKS-Invoice-${ord.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('invoicePrintHint'), 'success', ord.id);
  }
}

/* Complete 4-Tab Member Dashboard Modal (v3.4.0) */
function openUserDashboardModal(initialTab = 'orders') {
  const isAdmin = !!uiState.adminUnlocked;
  const userRecord = state.currentUser ? (state.users || []).find(u => u.email.toLowerCase() === state.currentUser.email.toLowerCase()) : null;
  const displayName = isAdmin ? 'Admin' : ((userRecord && userRecord.name) || (state.currentUser && state.currentUser.name) || 'Member');
  const displayEmail = isAdmin ? 'ALCHEMIST PICKS Command Center' : ((state.currentUser && state.currentUser.email) || '');
  let activeTab = initialTab;

  function renderDash() {
    const myOrders = isAdmin
      ? state.orders
      : state.orders.filter(o => o.email && o.email.toLowerCase() === displayEmail.toLowerCase());
    const myDigital = myOrders.filter(o => {
      const p = state.products.find(x => x.id === o.productId);
      return p && (p.category === 'comparisons' || p.id === 'p-blueprint-kit');
    });
    const quizProds = (state.lastQuizIds || []).map(id => state.products.find(p => p.id === id)).filter(Boolean);

    let tabBody = '';
    if (activeTab === 'orders') {
      tabBody = myOrders.length ? `<div style="display:flex; flex-direction:column; gap:0.65rem;">` + myOrders.map(o => {
        const p = state.products.find(x => x.id === o.productId);
        const priceObj = formatSmartPrice(o.total);
        const stCls = o.status === 'shipped' ? 'badge-info' : (o.status === 'confirmed' ? 'badge-success' : 'badge-warning');
        const stTxt = o.status === 'shipped' ? t('statusShipped') : (o.status === 'confirmed' ? t('statusConfirmed') : t('statusPending'));
        return `
          <div class="order-card-item">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <span style="display:inline-flex; align-items:center; gap:0.4rem;">
                <strong style="direction:ltr;">${escapeHtml(o.id)}</strong>
                <span class="badge badge-neutral">📍 ${escapeHtml(o.region || 'Global')}</span>
              </span>
              <span class="badge ${stCls}">${escapeHtml(stTxt)}</span>
            </div>
            <div style="font-size:0.86rem;">${escapeHtml(p ? tVal(p.title) : o.productId)} (×${o.qty})</div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
              <strong style="color:var(--accent-bright);">${escapeHtml(priceObj.main)}</strong>
              <button type="button" class="btn btn-outline btn-sm" data-inv-pdf="${escapeHtml(o.id)}">📄 ${escapeHtml(t('udInvoiceBtn'))}</button>
            </div>
          </div>
        `;
      }).join('') + `</div>` : `<p style="text-align:center; color:var(--text-secondary); padding:1.25rem 0;">${escapeHtml(t('udNoOrders'))}</p>`;
    } else if (activeTab === 'library') {
      tabBody = myDigital.length ? `<div style="display:flex; flex-direction:column; gap:0.65rem;">` + myDigital.map(o => {
        const p = state.products.find(x => x.id === o.productId);
        return `
          <div class="order-card-item">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <strong>${escapeHtml(p ? tVal(p.title) : o.productId)}</strong>
              <span class="badge badge-success">${escapeHtml(t('udLibraryReady'))}</span>
            </div>
            <div><button type="button" class="btn btn-primary btn-sm" data-inv-pdf="${escapeHtml(o.id)}">${escapeHtml(t('udLibraryOpen'))}</button></div>
          </div>
        `;
      }).join('') + `</div>` : `<p style="text-align:center; color:var(--text-secondary); padding:1.25rem 0;">${escapeHtml(t('udLibraryEmpty'))}</p>`;
    } else if (activeTab === 'saved') {
      tabBody = `
        <div style="display:flex; flex-direction:column; gap:0.9rem;">
          <div>
            <button type="button" class="btn btn-secondary btn-sm" id="ud-open-wish-btn">♥ ${escapeHtml(t('wishlist'))} (${state.wishlist.length})</button>
          </div>
          <div>
            <strong style="display:block; font-size:0.88rem; margin-bottom:0.5rem;">${escapeHtml(t('udQuizLastTitle'))}</strong>
            ${quizProds.length ? `<div style="display:flex; flex-direction:column; gap:0.5rem;">` + quizProds.map(p => `
              <div class="order-card-item" style="flex-direction:row; align-items:center; justify-content:space-between; flex-wrap:wrap;">
                <div>
                  <strong style="font-size:0.85rem; display:block;">${escapeHtml(tVal(p.title))}</strong>
                  <span style="font-size:0.74rem; color:${isProductAvailableInRegion(p, state.region) ? 'var(--success)' : 'var(--danger)'};">
                    ${isProductAvailableInRegion(p, state.region) ? `✓ ${escapeHtml(t('regAvailIn'))} ${escapeHtml(state.region)} · ${escapeHtml(formatSmartPrice(getRegionalPrice(p, state.region)).main)}` : `✕ ${escapeHtml(t('regUnavailIn'))} ${escapeHtml(state.region)}`}
                  </span>
                </div>
                <button type="button" class="btn btn-outline btn-sm" data-ud-jump="${escapeHtml(p.id)}">${escapeHtml(t('viewProduct'))}</button>
              </div>
            `).join('') + `</div>` : `<p style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(t('udQuizNone'))}</p>`}
          </div>
        </div>
      `;
    } else {
      const locBox = `
        <div style="padding:0.85rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border-subtle); margin-bottom:0.85rem;">
          <strong style="display:block; font-size:0.85rem; margin-bottom:0.6rem;">📍 ${escapeHtml(t('udRegionLangTitle'))}</strong>
          <div class="form-grid">
            <div>
              <label class="field-label">${escapeHtml(t('udRegionLbl'))}</label>
              <select class="select" id="ud-pref-region">
                <option value="US" ${state.region === 'US' ? 'selected' : ''}>${escapeHtml(t('regUSName'))}</option>
                <option value="TR" ${state.region === 'TR' ? 'selected' : ''}>${escapeHtml(t('regTRName'))}</option>
                <option value="Global" ${state.region === 'Global' ? 'selected' : ''}>${escapeHtml(t('regGlobalName'))}</option>
              </select>
            </div>
            <div>
              <label class="field-label">${escapeHtml(t('udLangLbl'))}</label>
              <select class="select" id="ud-pref-lang">
                <option value="fa" ${state.lang === 'fa' ? 'selected' : ''}>فارسی (FA)</option>
                <option value="en" ${state.lang === 'en' ? 'selected' : ''}>English (EN)</option>
                <option value="tr" ${state.lang === 'tr' ? 'selected' : ''}>Türkçe (TR)</option>
              </select>
            </div>
          </div>
        </div>
      `;
      tabBody = locBox + (!isAdmin && userRecord ? `
        <form id="ud-profile-form" style="display:flex; flex-direction:column; gap:0.8rem;">
          <div>
            <label class="field-label">${escapeHtml(t('authNameLbl'))}</label>
            <input type="text" class="input" id="ud-name" value="${escapeHtml(userRecord.name || '')}" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('udAddressLbl'))}</label>
            <textarea class="textarea" id="ud-addr" rows="2">${escapeHtml(userRecord.address || '')}</textarea>
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('udNewPassLbl'))}</label>
            <input type="password" class="input" id="ud-pass" autocomplete="new-password" minlength="4" />
          </div>
          <button type="submit" class="btn btn-primary btn-sm">${escapeHtml(t('udSaveProfileBtn'))}</button>
        </form>
      ` : `<p style="font-size:0.84rem; color:var(--text-secondary);">${escapeHtml(t('authRoleAdmin'))}</p>`);
    }

    openModal(t('authProfileTitle'), `
      <div style="display:flex; flex-direction:column; gap:0.9rem;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; padding:0.85rem; border-radius:16px; background:var(--bg-elevated); border:1px solid var(--border);">
          <div style="display:flex; align-items:center; gap:0.75rem; min-width:0;">
            <span class="alch-avatar-badge">${getAlchemistAvatarSVG(isAdmin ? 'admin' : 'member')}</span>
            <div style="min-width:0;">
              <strong style="display:block; font-size:0.95rem;">${escapeHtml(displayName)}</strong>
              <span style="font-size:0.76rem; color:var(--text-secondary); direction:ltr; display:block;">${escapeHtml(displayEmail)}</span>
            </div>
          </div>
          <div style="display:flex; gap:0.45rem; flex-wrap:wrap;">
            ${isAdmin ? `<button type="button" class="btn btn-primary btn-sm" id="prof-open-admin">${escapeHtml(t('authOpenAdminBtn'))}</button>` : ''}
            <button type="button" class="btn btn-danger btn-sm" id="prof-logout-btn">${escapeHtml(t('authLogoutBtn'))}</button>
          </div>
        </div>

        <div class="user-dash-tabs no-scrollbar">
          <button type="button" class="user-dash-tab ${activeTab === 'orders' ? 'active' : ''}" data-ud-tab="orders">${escapeHtml(t('udTabOrders'))} (${myOrders.length})</button>
          <button type="button" class="user-dash-tab ${activeTab === 'library' ? 'active' : ''}" data-ud-tab="library">${escapeHtml(t('udTabLibrary'))}</button>
          <button type="button" class="user-dash-tab ${activeTab === 'saved' ? 'active' : ''}" data-ud-tab="saved">${escapeHtml(t('udTabSaved'))}</button>
          ${!isAdmin ? `<button type="button" class="user-dash-tab ${activeTab === 'settings' ? 'active' : ''}" data-ud-tab="settings">${escapeHtml(t('udTabSettings'))}</button>` : ''}
        </div>

        <div>${tabBody}</div>
      </div>
    `);

    enhanceCustomSelects(document.getElementById('modal-body'));
    const udRegSel = document.getElementById('ud-pref-region');
    if (udRegSel) {
      udRegSel.addEventListener('change', () => {
        state.region = udRegSel.value;
        state.manualRegionOverride = true;
        saveState();
        renderApp();
        renderDash();
      });
    }
    const udLangSel = document.getElementById('ud-pref-lang');
    if (udLangSel) {
      udLangSel.addEventListener('change', () => {
        state.lang = udLangSel.value;
        state.manualLangOverride = true;
        saveState();
        renderApp();
        renderDash();
      });
    }
    document.querySelectorAll('[data-ud-tab]').forEach(b => b.addEventListener('click', () => { activeTab = b.dataset.udTab; renderDash(); }));
    document.querySelectorAll('[data-inv-pdf]').forEach(b => b.addEventListener('click', () => openOrderInvoicePDF(b.dataset.invPdf)));
    document.querySelectorAll('[data-ud-jump]').forEach(b => b.addEventListener('click', () => { closeModal(); jumpToProduct(b.dataset.udJump); }));
    if (document.getElementById('ud-open-wish-btn')) document.getElementById('ud-open-wish-btn').addEventListener('click', () => { closeModal(); openWishlistModal(); });
    if (document.getElementById('prof-open-admin')) document.getElementById('prof-open-admin').addEventListener('click', () => { closeModal(); uiState.view = 'admin'; renderApp(); });
    if (document.getElementById('prof-logout-btn')) {
      document.getElementById('prof-logout-btn').addEventListener('click', () => {
        uiState.adminUnlocked = false;
        state.currentUser = null;
        if (uiState.view === 'admin') uiState.view = 'storefront';
        saveState();
        closeModal();
        renderApp();
        showToast(t('authLoggedOutToast'), 'warning');
      });
    }
    const profForm = document.getElementById('ud-profile-form');
    if (profForm && userRecord) {
      profForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        userRecord.name = document.getElementById('ud-name').value.trim();
        userRecord.address = document.getElementById('ud-addr').value.trim();
        const np = document.getElementById('ud-pass').value;
        if (np) {
          if (np.length < 4) { showToast(t('secPassTooShort'), 'danger'); return; }
          userRecord.passwordHash = await sha256Hex(np);
        }
        state.currentUser.name = userRecord.name;
        saveState();
        renderHeader();
        showToast(t('udProfileSavedToast'), 'success');
        renderDash();
      });
    }
  }
  renderDash();
}

/* Unified Global Auth Modal (Member Login/Register + SHA-256 Admin Login) */
function openAuthModal(defaultTab = 'login') {
  // If already signed in as Admin or Member, open Full Member / Admin Dashboard
  if (uiState.adminUnlocked || state.currentUser) {
    openUserDashboardModal();
    return;
  }

  let tab = defaultTab;
  let loginMethod = 'password'; // 'password' | 'otp'
  let pendingOtp = null; // { email, code, expires }

  function renderAuthView() {
    openModal(t('authModalTitle'), `
      <div class="auth-tabs-bar">
        <button type="button" class="auth-tab-btn ${tab === 'login' ? 'active' : ''}" data-auth-tab="login">${escapeHtml(t('authTabLogin'))}</button>
        <button type="button" class="auth-tab-btn ${tab === 'register' ? 'active' : ''}" data-auth-tab="register">${escapeHtml(t('authTabRegister'))}</button>
      </div>

      ${tab === 'login' ? (loginMethod === 'password' ? `
        <form id="auth-login-form" style="display:flex; flex-direction:column; gap:0.85rem;">
          <input type="text" id="auth-hp-login" name="company" tabindex="-1" autocomplete="off" class="sr-only" aria-hidden="true" />
          <div>
            <label class="field-label">${escapeHtml(t('authEmailOrAdminLbl'))}</label>
            <input type="text" class="input" id="auth-login-id" placeholder="${escapeHtml(t('authEmailOrAdminPh'))}" autocomplete="username" style="direction:ltr;" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('authPassLbl'))}</label>
            <input type="password" class="input" id="auth-login-pass" autocomplete="current-password" required />
          </div>
          <div id="auth-err-msg" style="font-size:0.8rem; color:var(--danger); display:none;"></div>
          <button type="submit" class="btn btn-primary">${escapeHtml(t('authLoginSubmit'))}</button>
          <button type="button" class="btn btn-outline btn-sm" id="switch-to-otp-btn">✉ ${escapeHtml(t('authOtpModeBtn'))}</button>
        </form>
      ` : `
        <form id="auth-otp-form" style="display:flex; flex-direction:column; gap:0.85rem;">
          <div>
            <label class="field-label">${escapeHtml(t('directEmail'))}</label>
            <input type="email" class="input" id="auth-otp-email" value="${escapeHtml(pendingOtp ? pendingOtp.email : '')}" placeholder="you@example.com" style="direction:ltr;" required />
          </div>
          ${pendingOtp ? `
            <div>
              <label class="field-label">${escapeHtml(t('authOtpCodeLbl'))}</label>
              <input type="text" inputmode="numeric" maxlength="6" class="input" id="auth-otp-code" placeholder="123456" style="direction:ltr; letter-spacing:0.25em; font-weight:800; text-align:center;" required />
            </div>
          ` : ''}
          <div id="auth-err-msg" style="font-size:0.8rem; color:var(--danger); display:none;"></div>
          <button type="submit" class="btn btn-primary">${escapeHtml(pendingOtp ? t('authOtpVerifyBtn') : t('authSendOtpBtn'))}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="switch-to-pass-btn">${escapeHtml(t('authPassModeBtn'))}</button>
        </form>
      `) : `
        <form id="auth-register-form" style="display:flex; flex-direction:column; gap:0.85rem;">
          <input type="text" id="auth-hp-reg" name="website" tabindex="-1" autocomplete="off" class="sr-only" aria-hidden="true" />
          <div>
            <label class="field-label">${escapeHtml(t('authNameLbl'))}</label>
            <input type="text" class="input" id="auth-reg-name" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('directEmail'))}</label>
            <input type="email" class="input" id="auth-reg-email" style="direction:ltr;" required />
          </div>
          <div>
            <label class="field-label">${escapeHtml(t('authPassLbl'))}</label>
            <input type="password" class="input" id="auth-reg-pass" autocomplete="new-password" minlength="4" required />
          </div>
          <div id="auth-err-msg" style="font-size:0.8rem; color:var(--danger); display:none;"></div>
          <button type="submit" class="btn btn-primary">${escapeHtml(t('authRegisterSubmit'))}</button>
        </form>
      `}
    `, 'modal-sm');

    document.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        tab = btn.dataset.authTab;
        renderAuthView();
      });
    });

    if (document.getElementById('switch-to-otp-btn')) {
      document.getElementById('switch-to-otp-btn').addEventListener('click', () => {
        loginMethod = 'otp';
        pendingOtp = null;
        renderAuthView();
      });
    }
    if (document.getElementById('switch-to-pass-btn')) {
      document.getElementById('switch-to-pass-btn').addEventListener('click', () => {
        loginMethod = 'password';
        pendingOtp = null;
        renderAuthView();
      });
    }

    const otpForm = document.getElementById('auth-otp-form');
    if (otpForm) {
      otpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('auth-otp-email').value.trim().toLowerCase();
        const errEl = document.getElementById('auth-err-msg');
        if (!pendingOtp || pendingOtp.email !== email) {
          const code = String(Math.floor(100000 + Math.random() * 900000));
          pendingOtp = { email, code, expires: Date.now() + 5 * 60 * 1000 };
          renderAuthView();
          showToast(`${t('authOtpSentToast')} ${code}`, 'info', 'OTP');
          return;
        }
        const entered = (document.getElementById('auth-otp-code').value || '').trim();
        if (entered !== pendingOtp.code || Date.now() > pendingOtp.expires) {
          errEl.textContent = t('authOtpInvalid');
          errEl.style.display = 'block';
          return;
        }
        state.users = state.users || [];
        let user = state.users.find(u => u.email.toLowerCase() === email);
        if (!user) {
          const autoName = email.split('@')[0];
          user = { name: autoName, email, passwordHash: '', status: 'active', address: '', ts: formatNow() };
          state.users.unshift(user);
        }
        if (user.status === 'suspended') {
          errEl.textContent = t('authSuspendedMsg');
          errEl.style.display = 'block';
          return;
        }
        state.currentUser = { name: user.name, email: user.email };
        saveState();
        closeModal();
        renderHeader();
        showToast(t('authWelcomeUser'), 'success', user.name);
      });
    }

    const loginForm = document.getElementById('auth-login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const hpLogin = document.getElementById('auth-hp-login');
        if (hpLogin && hpLogin.value) return;
        const idRaw = document.getElementById('auth-login-id').value.trim().toLowerCase();
        const passRaw = document.getElementById('auth-login-pass').value;
        const hashed = await sha256Hex(passRaw);
        const errEl = document.getElementById('auth-err-msg');
        const sec = (state.settings && state.settings.security) || {};

        // 1. Check Admin login
        if (idRaw === 'admin' || idRaw === 'admin@alchemistpicks.com' || idRaw === 'admin@alchemistgear.store') {
          if (hashed === sec.passwordHash) {
            uiState.adminUnlocked = true;
            closeModal();
            uiState.view = 'admin';
            renderApp();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showToast(t('authWelcomeAdmin'), 'success');
            return;
          }
        }

        // 2. Check Member login
        const user = (state.users || []).find(u => u.email.toLowerCase() === idRaw && u.passwordHash === hashed);
        if (user) {
          if (user.status === 'suspended') {
            errEl.textContent = t('authSuspendedMsg');
            errEl.style.display = 'block';
            return;
          }
          state.currentUser = { name: user.name, email: user.email };
          saveState();
          closeModal();
          renderHeader();
          showToast(t('authWelcomeUser'), 'success', user.name);
          return;
        }

        if (idRaw === 'admin') {
          logSecurityEvent('Auth Modal (admin)', 'Invalid admin credentials');
        }
        errEl.textContent = t('authInvalidCreds');
        errEl.style.display = 'block';
      });
    }

    const regForm = document.getElementById('auth-register-form');
    if (regForm) {
      regForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const hpReg = document.getElementById('auth-hp-reg');
        if (hpReg && hpReg.value) return;
        const name = document.getElementById('auth-reg-name').value.trim();
        const email = document.getElementById('auth-reg-email').value.trim().toLowerCase();
        const pass = document.getElementById('auth-reg-pass').value;
        const errEl = document.getElementById('auth-err-msg');

        if (pass.length < 4) {
          errEl.textContent = t('secPassTooShort');
          errEl.style.display = 'block';
          return;
        }
        state.users = state.users || [];
        if (state.users.some(u => u.email.toLowerCase() === email)) {
          errEl.textContent = t('authEmailExists');
          errEl.style.display = 'block';
          return;
        }

        const passwordHash = await sha256Hex(pass);
        state.users.unshift({ name, email, passwordHash, status: 'active', address: '', ts: formatNow() });
        state.currentUser = { name, email };
        if (!state.leads.some(l => l.email.toLowerCase() === email)) {
          state.leads.unshift({ email, lang: state.lang, ts: formatNow() });
        }
        state.notifications.unshift({
          id: 'n-' + Date.now(),
          read: false,
          text: {
            fa: `کاربر جدید ثبت‌نام کرد: ${name} (${email})`,
            en: `New user registered: ${name} (${email})`,
            tr: `Yeni üye kaydoldu: ${name} (${email})`
          },
          ts: 'Now'
        });
        saveState();
        closeModal();
        renderHeader();
        showToast(t('authRegisteredToast'), 'success', name);
      });
    }
  }

  renderAuthView();
}

function handleProductAction(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (!prod) return;
  if (!isProductAvailableInRegion(prod, state.region)) {
    showToast(t('regUnavailToast'), 'warning');
    openProductDetailModal(prod.id);
    return;
  }

  if (prod.mode === 'direct') {
    if (getRegionalStock(prod, state.region) <= 0) {
      showToast(t('regOutOfStockToast'), 'danger');
      return;
    }
    openDirectCheckoutModal(prod);
    return;
  }

  // Affiliate click generation & live sync to Admin
  const clickId = 'AG-' + Math.floor(100000 + Math.random() * 900000);
  const env = detectClientEnv();
  const regPrice = getRegionalPrice(prod, state.region);
  const estComm = Number(((regPrice * (prod.commissionPct || 8)) / 100).toFixed(2));
  const country = state.region === 'Global' ? (state.lang === 'fa' ? 'IR' : 'Global') : state.region;

  state.clicks.unshift({
    id: clickId,
    productId: prod.id,
    region: state.region,
    country,
    device: env.device,
    os: env.os,
    status: 'pending',
    commission: estComm,
    network: prod.network || 'Affiliate',
    ts: formatNow()
  });
  saveState();

  const trackedUrl = buildSmartRegionalUrl(prod, clickId);
  openModal(t('affModalTitle'), `
    <div style="display:flex; flex-direction:column; gap:0.9rem;">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem; flex-wrap:wrap;">
        <strong style="font-size:1rem;">${escapeHtml(tVal(prod.title))}</strong>
        <span class="badge badge-gold">$${Number(prod.price).toLocaleString()}</span>
      </div>
      <p style="font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(t('affClickLogged'))}</p>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:0.65rem;">
        <div class="kpi-card">
          <div class="kpi-label">Click ID</div>
          <div class="kpi-value" style="font-size:1.1rem; direction:ltr;">${escapeHtml(clickId)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${escapeHtml(t('affRegionRoute'))}</div>
          <div class="kpi-value" style="font-size:1.1rem;">${escapeHtml(state.region)}</div>
        </div>
      </div>
      <div>
        <span class="field-label">${escapeHtml(t('affTrackedUrl'))}</span>
        <div class="code-box" style="white-space:normal; word-break:break-all;">${escapeHtml(trackedUrl)}</div>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
        <a href="${escapeHtml(trackedUrl)}" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-primary" style="flex:1;">${escapeHtml(t('affOpenStore'))}</a>
        <button type="button" class="btn btn-secondary" id="copy-aff-url-btn">${escapeHtml(t('affCopyUrl'))}</button>
      </div>
    </div>
  `, 'modal-sm');

  document.getElementById('copy-aff-url-btn').addEventListener('click', () => safeCopyText(trackedUrl));
}

function openDirectCheckoutModal(prod) {
  const uRec = state.currentUser ? (state.users || []).find(u => u.email.toLowerCase() === state.currentUser.email.toLowerCase()) : null;
  const preName = (uRec && uRec.name) || (state.currentUser && state.currentUser.name) || '';
  const preEmail = (state.currentUser && state.currentUser.email) || '';
  const preAddr = (uRec && uRec.address) || '';
  const regPrice = getRegionalPrice(prod, state.region);
  const regStock = getRegionalStock(prod, state.region);
  const smartP = formatSmartPrice(regPrice);
  openModal(t('directModalTitle'), `
    <form id="direct-checkout-form" style="display:flex; flex-direction:column; gap:0.85rem;">
      <input type="text" id="dc-hp-field" name="fax" tabindex="-1" autocomplete="off" class="sr-only" aria-hidden="true" />
      <div style="padding:0.85rem; border-radius:14px; background:var(--bg-elevated); display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <div>
          <strong>${escapeHtml(tVal(prod.title))}</strong>
          <div style="font-size:0.74rem; color:var(--text-secondary); margin-top:2px;">📍 ${escapeHtml(state.region)} · ${regStock} ${escapeHtml(t('regStockLeft'))} ${escapeHtml(state.region)}</div>
        </div>
        <span class="badge badge-gold">${escapeHtml(smartP.main)}${smartP.sub ? ` (${escapeHtml(smartP.sub)})` : ''}</span>
      </div>
      <div>
        <label class="field-label">${escapeHtml(t('directName'))}</label>
        <input type="text" class="input" id="dc-name" value="${escapeHtml(preName)}" required />
      </div>
      <div class="form-grid">
        <div>
          <label class="field-label">${escapeHtml(t('directEmail'))}</label>
          <input type="email" class="input" id="dc-email" value="${escapeHtml(preEmail)}" required />
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('directQty'))}</label>
          <input type="number" class="input" id="dc-qty" min="1" max="${Math.max(1, Math.min(20, regStock))}" value="1" required />
        </div>
      </div>
      <div>
        <label class="field-label">${escapeHtml(t('directNote'))}</label>
        <textarea class="textarea" id="dc-note" rows="2">${escapeHtml(preAddr)}</textarea>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding:0.75rem 0.9rem; border-radius:12px; background:var(--accent-soft); border:1px solid var(--border);">
        <span>${escapeHtml(t('directTotal'))} (${escapeHtml(state.region)})</span>
        <strong id="dc-total" style="font-size:1.15rem; color:var(--accent-bright);">${escapeHtml(smartP.main)}</strong>
      </div>
      <button type="submit" class="btn btn-primary">${escapeHtml(t('directSubmit'))}</button>
    </form>
  `, 'modal-sm');

  const qtyInput = document.getElementById('dc-qty');
  const totalEl = document.getElementById('dc-total');
  qtyInput.addEventListener('input', () => {
    const qty = Math.max(1, Math.min(regStock || 1, parseInt(qtyInput.value || '1', 10)));
    const totObj = formatSmartPrice(qty * regPrice);
    totalEl.textContent = totObj.main + (totObj.sub ? ` (${totObj.sub})` : '');
  });

  document.getElementById('direct-checkout-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const dcHp = document.getElementById('dc-hp-field');
    if (dcHp && dcHp.value) return;
    const qty = Math.max(1, parseInt(qtyInput.value || '1', 10));
    if (qty > getRegionalStock(prod, state.region)) {
      showToast(t('regOutOfStockToast'), 'danger');
      return;
    }
    const orderId = 'ORD-' + Math.floor(5100 + Math.random() * 4800);
    state.orders.unshift({
      id: orderId,
      productId: prod.id,
      region: state.region,
      lang: state.lang,
      customer: document.getElementById('dc-name').value.trim(),
      email: document.getElementById('dc-email').value.trim(),
      qty,
      total: qty * regPrice,
      costTotal: qty * (Number(prod.costPrice) || 0),
      status: 'pending',
      note: document.getElementById('dc-note').value.trim() || '-',
      ts: formatNow()
    });
    if (prod.mode === 'direct') {
      if (prod.regions && prod.regions[state.region]) {
        prod.regions[state.region].stock = Math.max(0, Number(prod.regions[state.region].stock || 0) - qty);
        syncProductTotalStock(prod);
      } else {
        prod.stock = Math.max(0, (Number(prod.stock) || 0) - qty);
      }
      if (prod.stock <= (Number(prod.lowStockAlert) || 5)) {
        state.notifications.unshift({
          id: 'n-stk-' + Date.now(),
          read: false,
          text: {
            fa: `هشدار موجودی انبار: کالای ${tVal(prod.title)} فقط ${prod.stock} عدد باقی مانده است.`,
            en: `Low stock alert: ${tVal(prod.title)} has only ${prod.stock} units left.`,
            tr: `Düşük stok uyarısı: ${tVal(prod.title)} için yalnızca ${prod.stock} adet kaldı.`
          },
          ts: 'Now'
        });
      }
    }
    state.notifications.unshift({
      id: 'n-' + Date.now(),
      read: false,
      text: {
        fa: `سفارش مستقیم جدید ${orderId} به مبلغ $${qty * prod.price} ثبت شد.`,
        en: `New direct order ${orderId} ($${qty * prod.price}) submitted.`,
        tr: `Yeni doğrudan sipariş ${orderId} ($${qty * prod.price}) alındı.`
      },
      ts: 'Now'
    });
    saveState();
    renderHeader();
    closeModal();
    showToast(t('directSuccess'), 'success', orderId);
  });
}

function openWishlistModal() {
  const savedProducts = state.wishlist
    .map(id => state.products.find(p => p.id === id))
    .filter(Boolean);

  if (!savedProducts.length) {
    openModal(t('wishlistTitle'), `<p style="text-align:center; color:var(--text-secondary); padding:1.5rem 0;">${escapeHtml(t('wishlistEmpty'))}</p>`, 'modal-sm');
    return;
  }

  const html = `<div style="display:flex; flex-direction:column; gap:0.75rem;">` + savedProducts.map(p => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap; padding:0.85rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border-subtle);">
      <div style="min-width:0; flex:1;">
        <strong style="display:block; font-size:0.92rem;">${escapeHtml(tVal(p.title))}</strong>
        <span style="font-size:0.8rem; color:var(--accent-bright); font-weight:700;">$${Number(p.price).toLocaleString()}</span>
      </div>
      <div style="display:flex; gap:0.45rem;">
        <button type="button" class="btn btn-primary btn-sm" data-wish-go="${escapeHtml(p.id)}">${escapeHtml(t('viewProduct'))}</button>
        <button type="button" class="btn btn-danger btn-sm" data-wish-del="${escapeHtml(p.id)}">${escapeHtml(t('remove'))}</button>
      </div>
    </div>
  `).join('') + `</div>`;

  openModal(t('wishlistTitle'), html, 'modal-sm');

  document.querySelectorAll('[data-wish-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleWishlist(btn.dataset.wishDel);
      openWishlistModal();
    });
  });
  document.querySelectorAll('[data-wish-go]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal();
      jumpToProduct(btn.dataset.wishGo);
    });
  });
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) state.wishlist.splice(idx, 1);
  else state.wishlist.push(productId);
  saveState();
  renderHeader();
  if (uiState.view === 'storefront') renderProductsGrid();
}

function jumpToProduct(productId) {
  if (uiState.view !== 'storefront') {
    uiState.view = 'storefront';
    renderApp();
  }
  uiState.activeCategory = 'all';
  uiState.searchQuery = '';
  document.getElementById('search-input').value = '';
  renderCategoryTabs();
  renderProductsGrid();
  setTimeout(() => {
    const card = document.getElementById('card-' + productId);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.remove('highlight-pulse');
      void card.offsetWidth;
      card.classList.add('highlight-pulse');
    }
  }, 60);
}

/* Rule of 3 Winners Professional Comparison Modal */
function openCompareModal(filterCat = 'all') {
  const pool = filterCat === 'all' ? state.products : state.products.filter(p => p.category === filterCat);
  const list = pool.length >= 3 ? pool : state.products;

  const pickByAward = (awardKey, excludeIds) =>
    list.find(p => p.award === awardKey && !excludeIds.includes(p.id)) ||
    list.find(p => !excludeIds.includes(p.id));

  const chosen = [];
  ['overall', 'budget', 'pro'].forEach(a => {
    const item = pickByAward(a, chosen.map(x => x.id));
    if (item) chosen.push(Object.assign({ displayAward: a }, item));
  });

  const cardsHtml = chosen.map(p => {
    const aw = getAwardLabel(p.displayAward);
    return `
      <div class="rule3-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <span class="badge ${aw.cls}">${escapeHtml(aw.text)}</span>
          <strong style="color:var(--accent-bright);">$${Number(p.price).toLocaleString()}</strong>
        </div>
        <strong style="font-size:0.96rem;">${escapeHtml(tVal(p.title))}</strong>
        <p style="font-size:0.8rem; color:var(--text-secondary);">${escapeHtml(tVal(p.subtitle))}</p>
        <div class="honesty-box" style="margin-top:auto;">
          <strong>${escapeHtml(t('whoNotBuy'))}</strong>
          <span>${escapeHtml(tVal(p.honesty))}</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-modal-buy="${escapeHtml(p.id)}">
          ${escapeHtml(p.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))}
        </button>
      </div>
    `;
  }).join('');

  const tableRows = chosen.map(p => {
    const aw = getAwardLabel(p.displayAward);
    return `
      <tr>
        <td><strong>${escapeHtml(tVal(p.title))}</strong></td>
        <td><span class="badge ${aw.cls}">${escapeHtml(aw.text)}</span></td>
        <td><strong>$${Number(p.price).toLocaleString()}</strong></td>
        <td>★ ${Number(p.rating || 4.8).toFixed(1)}</td>
        <td>${escapeHtml(tVal(p.bestFor || p.subtitle))}</td>
        <td>${escapeHtml(p.mode === 'direct' ? t('typeDirect') : t('typeAffiliate'))}</td>
      </tr>
    `;
  }).join('');

  openModal(t('compareModalTitle'), `
    <div class="rule3-grid">${cardsHtml}</div>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>${escapeHtml(t('specColProduct'))}</th>
            <th>${escapeHtml(t('specColAward'))}</th>
            <th>${escapeHtml(t('specColPrice'))}</th>
            <th>${escapeHtml(t('specColRating'))}</th>
            <th>${escapeHtml(t('specColBestFor'))}</th>
            <th>${escapeHtml(t('specColMode'))}</th>
          </tr>
        </thead>
        <tbody>${tableRows}</tbody>
      </table>
    </div>
  `, 'modal-lg');

  document.querySelectorAll('[data-modal-buy]').forEach(btn => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.modalBuy;
      closeModal();
      handleProductAction(pid);
    });
  });
}

/* Side-by-Side 2-Product Head-to-Head Versus Comparator (v3.6.0) */
function openVersusModal() {
  let idA = state.products[0] ? state.products[0].id : '';
  let idB = state.products[1] ? state.products[1].id : idA;

  function renderVersus() {
    const pA = state.products.find(p => p.id === idA) || state.products[0];
    const pB = state.products.find(p => p.id === idB) || state.products[1] || pA;
    if (!pA || !pB) return;

    const cardCol = (p, label) => {
      const pr = formatSmartPrice(p.price);
      const aw = getAwardLabel(p.award);
      return `
        <div class="rule3-card">
          <span class="badge badge-neutral">${escapeHtml(label)}</span>
          <strong style="font-size:1rem;">${escapeHtml(tVal(p.title))}</strong>
          <div style="display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
            <span class="badge ${aw.cls}">${escapeHtml(aw.text)}</span>
            <strong style="color:var(--accent-bright); font-size:1.15rem;">${escapeHtml(pr.main)}</strong>
          </div>
          <div style="font-size:0.82rem;">★ ${Number(p.rating || 4.8).toFixed(1)} · ${escapeHtml(getCategoryLabel(p.category))}</div>
          <p style="font-size:0.8rem; color:var(--text-secondary);">${escapeHtml(tVal(p.subtitle))}</p>
          <div style="font-size:0.78rem; padding:0.5rem 0.7rem; border-radius:10px; background:var(--info-soft);">
            <strong style="color:var(--info);">${escapeHtml(t('detailBestFor'))}</strong> ${escapeHtml(tVal(p.bestFor || p.subtitle))}
          </div>
          <div class="honesty-box" style="margin-top:auto;">
            <strong>${escapeHtml(t('whoNotBuy'))}</strong>
            <span>${escapeHtml(tVal(p.honesty))}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-vs-buy="${escapeHtml(p.id)}">${escapeHtml(p.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))}</button>
        </div>
      `;
    };

    openModal(t('versusTitle'), `
      <div class="form-grid" style="margin-bottom:1rem;">
        <div>
          <label class="field-label">${escapeHtml(t('versusProdA'))}</label>
          <select class="select" id="vs-sel-a">
            ${state.products.map(p => `<option value="${escapeHtml(p.id)}" ${p.id === pA.id ? 'selected' : ''}>${escapeHtml(tVal(p.title))}</option>`).join('')}
          </select>
        </div>
        <div>
          <label class="field-label">${escapeHtml(t('versusProdB'))}</label>
          <select class="select" id="vs-sel-b">
            ${state.products.map(p => `<option value="${escapeHtml(p.id)}" ${p.id === pB.id ? 'selected' : ''}>${escapeHtml(tVal(p.title))}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="versus-grid">
        ${cardCol(pA, 'A')}
        ${cardCol(pB, 'B')}
      </div>
    `, 'modal-lg');

    enhanceCustomSelects(document.getElementById('modal-body'));
    document.getElementById('vs-sel-a').addEventListener('change', (e) => { idA = e.target.value; renderVersus(); });
    document.getElementById('vs-sel-b').addEventListener('change', (e) => { idB = e.target.value; renderVersus(); });
    document.querySelectorAll('[data-vs-buy]').forEach(b => b.addEventListener('click', () => { closeModal(); handleProductAction(b.dataset.vsBuy); }));
  }

  renderVersus();
}

/* Interactive 30-Second Setup Quiz */
function openQuizModal() {
  const answers = { goal: '', budget: '', env: '' };
  const steps = [
    {
      key: 'goal',
      q: t('quizQ1'),
      opts: [
        { val: 'ai', label: { fa: 'هوش مصنوعی و بهره‌وری', en: 'AI & Productivity', tr: 'Yapay Zeka & Verimlilik' }, sub: { fa: 'تحقیق، کدنویسی و اتوماسیون', en: 'Research, coding & automation', tr: 'Araştırma, kod ve otomasyon' } },
        { val: 'creator', label: { fa: 'تولید محتوا و یوتیوب', en: 'Content Creation & YouTube', tr: 'İçerik Üretimi & YouTube' }, sub: { fa: 'صدا، نور و نظم استودیو', en: 'Audio, lighting & desk flow', tr: 'Ses, ışık ve stüdyo düzeni' } },
        { val: 'smart', label: { fa: 'گجت‌های هوشمند روزمره', en: 'Everyday Smart Tech', tr: 'Günlük Akıllı Teknoloji' }, sub: { fa: 'سلامت، شارژ سریع و سفر', en: 'Health, GaN power & travel', tr: 'Sağlık, hızlı şarj ve seyahat' } }
      ]
    },
    {
      key: 'budget',
      q: t('quizQ2'),
      opts: [
        { val: 'low', label: { fa: 'اقتصادی (زیر ۱۰۰ دلار)', en: 'Smart Budget (Under $100)', tr: 'Ekonomik (100$ Altı)' }, sub: { fa: 'بیشترین ارزش نسبت به قیمت', en: 'Maximum value per dollar', tr: 'En yüksek fiyat/performans' } },
        { val: 'mid', label: { fa: 'میان‌رده (۱۰۰ تا ۲۵۰ دلار)', en: 'Sweet Spot ($100 – $250)', tr: 'Orta Segment (100$ – 250$)' }, sub: { fa: 'تعادل کیفیت و قیمت', en: 'Balanced pro quality', tr: 'Dengeli kalite ve fiyat' } },
        { val: 'high', label: { fa: 'حرفه‌ای (بالای ۲۵۰ دلار)', en: 'Pro Grade ($250+)', tr: 'Profesyonel (250$+)' }, sub: { fa: 'بدون مصالحه در کیفیت', en: 'No-compromise flagship picks', tr: 'Tavizsiz en üst seviye' } }
      ]
    },
    {
      key: 'env',
      q: t('quizQ3'),
      opts: [
        { val: 'home', label: { fa: 'اتاق خانگی / میز کار', en: 'Home Desk / Office', tr: 'Ev Ofisi / Çalışma Masası' }, sub: { fa: 'محیط ثابت بدون آکوستیک', en: 'Fixed everyday workspace', tr: 'Sabit çalışma ortamı' } },
        { val: 'studio', label: { fa: 'استودیوی تولید محتوا', en: 'Dedicated Creator Studio', tr: 'İçerik Stüdyosu' }, sub: { fa: 'ضبط ویدیو و پادکست حرفه‌ای', en: 'Regular filming & podcasting', tr: 'Düzenli çekim ve podcast' } },
        { val: 'mobile', label: { fa: 'در سفر و سیار', en: 'On-the-Go / Mobile', tr: 'Seyahat / Mobil' }, sub: { fa: 'سبک، کم‌حجم و پرقدرت', en: 'Compact, light & portable', tr: 'Hafif ve taşınabilir' } }
      ]
    }
  ];

  let stepIdx = 0;

  function renderStep() {
    if (stepIdx < steps.length) {
      const cur = steps[stepIdx];
      openModal(t('quizTitle'), `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.65rem;">
            <span class="badge badge-gold">${escapeHtml(t('quizStep'))} ${stepIdx + 1} ${escapeHtml(t('quizOf'))} ${steps.length}</span>
            <div class="bar-track" style="max-width:160px;">
              <div class="bar-fill" style="width:${((stepIdx + 1) / steps.length) * 100}%"></div>
            </div>
          </div>
          <h4 style="font-size:1.08rem; font-weight:800;">${escapeHtml(cur.q)}</h4>
          <div class="quiz-options">
            ${cur.opts.map(o => `
              <button type="button" class="quiz-option" data-quiz-val="${o.val}">
                <strong style="font-size:0.94rem;">${escapeHtml(tVal(o.label))}</strong>
                <span style="font-size:0.78rem; color:var(--text-secondary);">${escapeHtml(tVal(o.sub))}</span>
              </button>
            `).join('')}
          </div>
        </div>
      `, 'modal-sm');

      document.querySelectorAll('[data-quiz-val]').forEach(btn => {
        btn.addEventListener('click', () => {
          answers[cur.key] = btn.dataset.quizVal;
          stepIdx++;
          renderStep();
        });
      });
    } else {
      // Score catalog products against quiz selections
      const scored = state.products.map(p => {
        let score = 0;
        const tags = p.quizTags || [];
        if (p.category === answers.goal || tags.includes(answers.goal)) score += 3;
        if (tags.includes(answers.budget)) score += 2;
        if (tags.includes(answers.env)) score += 1;
        return { p, score };
      }).sort((a, b) => b.score - a.score).slice(0, 3);
      state.lastQuizIds = scored.map(s => s.p.id);
      saveState();

      openModal(t('quizTitle'), `
        <div style="display:flex; flex-direction:column; gap:0.85rem;">
          <h4 style="font-size:1rem; font-weight:800; color:var(--accent-bright);">${escapeHtml(t('quizResultTitle'))}</h4>
          ${scored.map(({ p }) => `
            <div style="padding:0.9rem; border-radius:16px; background:var(--bg-elevated); border:1px solid var(--border); display:flex; flex-direction:column; gap:0.5rem;">
              <div style="display:flex; justify-content:space-between; gap:0.5rem; align-items:center;">
                <strong>${escapeHtml(tVal(p.title))}</strong>
                <span class="badge badge-gold">$${Number(p.price).toLocaleString()}</span>
              </div>
              <p style="font-size:0.82rem; color:var(--text-secondary);">${escapeHtml(tVal(p.subtitle))}</p>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <button type="button" class="btn btn-primary btn-sm" data-q-buy="${escapeHtml(p.id)}">${escapeHtml(p.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))}</button>
                <button type="button" class="btn btn-secondary btn-sm" data-q-jump="${escapeHtml(p.id)}">${escapeHtml(t('viewProduct'))}</button>
              </div>
            </div>
          `).join('')}
          <button type="button" class="btn btn-outline btn-sm" id="quiz-restart-btn">${escapeHtml(t('quizRestart'))}</button>
          <div style="padding:0.75rem 0.9rem; border-radius:14px; background:linear-gradient(135deg, #0B1B36, #13294B); border:1px solid rgba(229,185,76,0.45); display:flex; align-items:center; justify-content:space-between; gap:0.65rem; flex-wrap:wrap;">
            <span style="font-size:0.76rem; color:#DCE7F7; flex:1 1 180px;">${escapeHtml(t('coffeeNudgeText'))}</span>
            <button type="button" class="coffee-header-pill" id="quiz-coffee-nudge-btn" style="min-height:34px; padding-inline:0.75rem; font-size:0.74rem;">${escapeHtml(t('coffeeNudgeBtn'))}</button>
          </div>
        </div>
      `, 'modal-sm');

      document.querySelectorAll('[data-q-buy]').forEach(b => b.addEventListener('click', () => { closeModal(); handleProductAction(b.dataset.qBuy); }));
      document.querySelectorAll('[data-q-jump]').forEach(b => b.addEventListener('click', () => { closeModal(); jumpToProduct(b.dataset.qJump); }));
      document.getElementById('quiz-restart-btn').addEventListener('click', () => { stepIdx = 0; renderStep(); });
      const qCoffee = document.getElementById('quiz-coffee-nudge-btn');
      if (qCoffee) qCoffee.addEventListener('click', () => openCoffeeSupportModal());
    }
  }

  renderStep();
}

function openPwaGuideModal() {
  openModal(t('pwaGuideTitle'), `
    <div style="display:flex; flex-direction:column; gap:1rem;">
      <div class="kpi-card">
        <strong style="display:block; margin-bottom:0.4rem; color:var(--accent-bright);">${escapeHtml(t('pwaAndroidTitle'))}</strong>
        <p style="white-space:pre-line; font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(t('pwaAndroidSteps'))}</p>
      </div>
      <div class="kpi-card">
        <strong style="display:block; margin-bottom:0.4rem; color:var(--info);">${escapeHtml(t('pwaIosTitle'))}</strong>
        <p style="white-space:pre-line; font-size:0.86rem; color:var(--text-secondary);">${escapeHtml(t('pwaIosSteps'))}</p>
      </div>
    </div>
  `, 'modal-sm');
}

async function triggerPwaInstall() {
  if (uiState.deferredInstallPrompt) {
    uiState.deferredInstallPrompt.prompt();
    await uiState.deferredInstallPrompt.userChoice;
    uiState.deferredInstallPrompt = null;
    return true;
  }
  return false;
}

function openPwaInstallModal() {
  openModal(t('pwaModalTitle'), `
    <div style="display:flex; flex-direction:column; gap:0.9rem;">
      <div style="display:flex; align-items:center; gap:0.75rem; padding:0.85rem; border-radius:16px; background:linear-gradient(135deg, var(--accent-soft), var(--bg-elevated)); border:1px solid var(--border);">
        <span style="width:46px; height:46px; border-radius:14px; background:linear-gradient(135deg, var(--accent), var(--accent-bright)); color:var(--accent-ink); display:grid; place-items:center; flex-shrink:0;">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="5" y="2" width="14" height="20" rx="2.5" ry="2.5"/>
            <path d="M12 7v6"/>
            <path d="m9.5 10.5 2.5 2.5 2.5-2.5"/>
            <line x1="10" y1="18" x2="14" y2="18"/>
          </svg>
        </span>
        <p style="font-size:0.85rem; color:var(--text-primary); line-height:1.65;">${escapeHtml(t('pwaModalIntro'))}</p>
      </div>

      <div class="pwa-benefits-row">
        <div class="pwa-benefit-card">
          <strong>${escapeHtml(t('pwaBen1Title'))}</strong>
          <span>${escapeHtml(t('pwaBen1Desc'))}</span>
        </div>
        <div class="pwa-benefit-card">
          <strong>${escapeHtml(t('pwaBen2Title'))}</strong>
          <span>${escapeHtml(t('pwaBen2Desc'))}</span>
        </div>
        <div class="pwa-benefit-card">
          <strong>${escapeHtml(t('pwaBen3Title'))}</strong>
          <span>${escapeHtml(t('pwaBen3Desc'))}</span>
        </div>
      </div>

      <button type="button" class="btn btn-primary" id="modal-pwa-install-trigger" style="width:100%;">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
          <polyline points="7 10 12 15 17 10"/>
          <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        <span>${escapeHtml(t('pwaModalInstallBtn'))}</span>
      </button>

      <details id="modal-pwa-guide-details" style="border:1px solid var(--border-subtle); border-radius:14px; background:var(--bg-elevated); padding:0.7rem 0.9rem;">
        <summary style="cursor:pointer; font-size:0.8rem; font-weight:700; color:var(--accent-bright); list-style:none; display:flex; align-items:center; justify-content:space-between; gap:0.5rem;">
          <span>${escapeHtml(t('pwaModalGuideToggle'))}</span>
          <span aria-hidden="true">▾</span>
        </summary>
        <div style="display:flex; flex-direction:column; gap:0.65rem; margin-top:0.75rem; padding-top:0.7rem; border-top:1px solid var(--border-subtle);">
          <div>
            <strong style="display:block; font-size:0.8rem; color:var(--accent-bright); margin-bottom:0.2rem;">${escapeHtml(t('pwaAndroidTitle'))}</strong>
            <p style="white-space:pre-line; font-size:0.78rem; color:var(--text-secondary); line-height:1.55;">${escapeHtml(t('pwaAndroidSteps'))}</p>
          </div>
          <div>
            <strong style="display:block; font-size:0.8rem; color:var(--info); margin-bottom:0.2rem;">${escapeHtml(t('pwaIosTitle'))}</strong>
            <p style="white-space:pre-line; font-size:0.78rem; color:var(--text-secondary); line-height:1.55;">${escapeHtml(t('pwaIosSteps'))}</p>
          </div>
          <div>
            <strong style="display:block; font-size:0.8rem; color:var(--success); margin-bottom:0.2rem;">${escapeHtml(t('pwaDesktopTitle'))}</strong>
            <p style="white-space:pre-line; font-size:0.78rem; color:var(--text-secondary); line-height:1.55;">${escapeHtml(t('pwaDesktopSteps'))}</p>
          </div>
        </div>
      </details>
    </div>
  `, 'modal-sm');

  const trig = document.getElementById('modal-pwa-install-trigger');
  if (trig) {
    trig.addEventListener('click', async () => {
      const prompted = await triggerPwaInstall();
      if (!prompted) {
        const det = document.getElementById('modal-pwa-guide-details');
        if (det) {
          det.open = true;
          det.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
        showToast(t('pwaPromptUnavailable'), 'info');
      }
    });
  }
}

function openQuickMenuModal() {
  openModal(t('quickMenuTitle'), `
    <div style="display:flex; flex-direction:column; gap:1rem;">
      <div>
        <div style="font-size:0.76rem; font-weight:800; color:var(--text-muted); margin-bottom:0.5rem;">${escapeHtml(t('quickMenuCats'))}</div>
        <div class="qmenu-grid">
          <button type="button" class="qmenu-item" data-qm-cat="ai">
            <svg width="22" height="9" viewBox="0 0 260 105.3" style="color:var(--accent-bright); flex-shrink:0;" aria-hidden="true"><use href="#alchemist-glasses-logo"></use></svg>
            <span>${escapeHtml(t('catAI'))}</span>
          </button>
          <button type="button" class="qmenu-item" data-qm-cat="creator">
            <span>🎙️</span><span>${escapeHtml(t('catCreator'))}</span>
          </button>
          <button type="button" class="qmenu-item" data-qm-cat="smart">
            <span>⚡</span><span>${escapeHtml(t('catSmart'))}</span>
          </button>
          <button type="button" class="qmenu-item" data-qm-cat="comparisons">
            <span>📊</span><span>${escapeHtml(t('catCompare'))}</span>
          </button>
        </div>
      </div>
      <div>
        <div style="font-size:0.76rem; font-weight:800; color:var(--text-muted); margin-bottom:0.5rem;">${escapeHtml(t('quickMenuSections'))}</div>
        <div class="qmenu-grid">
          <button type="button" class="qmenu-item" data-qm-action="quiz"><span>✨</span><span>${escapeHtml(t('heroQuiz'))}</span></button>
          <button type="button" class="qmenu-item" data-qm-action="versus"><span>⚖️</span><span>${escapeHtml(t('versusBtn'))}</span></button>
          <button type="button" class="qmenu-item" data-qm-jump="guides-section"><span>📘</span><span>${escapeHtml(t('guidesKicker'))}</span></button>
          <button type="button" class="qmenu-item" data-qm-jump="videos-section"><span>▶️</span><span>${escapeHtml(t('socialYT'))}</span></button>
          <button type="button" class="qmenu-item" data-qm-jump="about-section"><span>👤</span><span>${escapeHtml(t('creatorKicker'))}</span></button>
        </div>
      </div>
    </div>
  `, 'modal-sm');

  const mb = document.getElementById('modal-body');
  if (mb) {
    mb.querySelectorAll('[data-qm-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.view = 'storefront';
        uiState.activeCategory = btn.dataset.qmCat;
        trackCategoryBehavior(uiState.activeCategory);
        closeModal();
        renderApp();
        setTimeout(() => {
          const el = document.getElementById('catalog-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
    });
    mb.querySelectorAll('[data-qm-jump]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.view = 'storefront';
        closeModal();
        renderApp();
        setTimeout(() => {
          const el = document.getElementById(btn.dataset.qmJump);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      });
    });
    mb.querySelectorAll('[data-qm-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.qmAction;
        closeModal();
        if (act === 'quiz') openQuizModal();
        else if (act === 'versus') openVersusModal();
      });
    });
  }
}
