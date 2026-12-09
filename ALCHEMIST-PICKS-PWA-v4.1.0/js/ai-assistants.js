'use strict';
/* ALCHEMIST PICKS v4.0.0 — Grounded AI Site Search & Admin Copilot */

/* ======================================================================
   8B. GROUNDED AI SITE SEARCH & SUPPORT ASSISTANT (v3.6.3)
   ====================================================================== */
let aiChatHistory = [];

function queryLocalSiteAssistant(rawQuery) {
  const q = (rawQuery || '').trim();
  const qLow = q.toLowerCase();
  const kb = (state.settings && state.settings.assistantKb) || {};

  // 1. Check Support / Site Operation Intents
  const isPwaIntent = /pwa|نصب|آفلاین|offline|install|home screen|kurulum|çevrimdışı/i.test(qLow);
  if (isPwaIntent) {
    return {
      text: tVal(kb.pwaHelp) || t('pwaDesc'),
      products: [],
      guides: [],
      showSupport: false
    };
  }

  const isBuyingIntent = /افیلیت|خرید|ارسال|سفارش|پرداخت|affiliate|shipping|order|region|sipariş|ödeme|kargo/i.test(qLow);

  // 2. Token-based Grounded Search across Products, Honesty notes, FAQs & Guides
  const tokens = qLow.split(/[\s،,؟?!.]+/).filter(w => w.length >= 2);
  const scoredProducts = state.products.map(p => {
    const blob = `${tVal(p.title)} ${getLangVal(p.title, 'en')} ${tVal(p.subtitle)} ${tVal(p.honesty)} ${tVal(p.bestFor)} ${p.category} ${p.network}`.toLowerCase();
    let score = 0;
    if (qLow.length >= 2 && blob.includes(qLow)) score += 10;
    tokens.forEach(tok => {
      if (blob.includes(tok)) score += 3;
    });
    // Category keyword boosts
    if (/میکروفون|صدا|نور|یوتیوب|ویدیو|mic|audio|light|video|creator|ses|ışık/.test(qLow) && p.category === 'creator') score += 4;
    if (/هوش|مصنوعی|کد|تحقیق|ai|research|code|cursor|perplexity|yapay/.test(qLow) && p.category === 'ai') score += 4;
    if (/شارژ|سفر|حلقه|ساعت|گجت|charger|gan|ring|travel|smart|şarj/.test(qLow) && p.category === 'smart') score += 4;
    return { p, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

  const scoredGuides = (state.guides || []).map(g => {
    const blob = `${tVal(g.title)} ${tVal(g.summary)} ${tVal(g.body)} ${g.category}`.toLowerCase();
    let score = 0;
    if (qLow.length >= 2 && blob.includes(qLow)) score += 8;
    tokens.forEach(tok => { if (blob.includes(tok)) score += 2; });
    return { g, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 2);

  // Log search into Behavioral Analytics (Unmet Demand if 0 hits)
  trackSearchBehavior(q, scoredProducts.length + scoredGuides.length);

  if (scoredProducts.length > 0 || scoredGuides.length > 0) {
    const topP = scoredProducts[0] ? scoredProducts[0].p : null;
    let reply = '';
    if (topP) {
      if (state.lang === 'fa') {
        reply = `بر اساس کاتالوگ سایت، بهترین گزینه مرتبط **${tVal(topP.title)}** است: ${tVal(topP.subtitle)}\n\n⚠️ نکته صداقت رادیکال: ${tVal(topP.honesty)}`;
      } else if (state.lang === 'tr') {
        reply = `Kataloğumuza göre en uygun seçenek **${tVal(topP.title)}**: ${tVal(topP.subtitle)}\n\n⚠️ Radikal Dürüstlük notu: ${tVal(topP.honesty)}`;
      } else {
        reply = `Based on our curated catalog, the top match is **${tVal(topP.title)}**: ${tVal(topP.subtitle)}\n\n⚠️ Radical Honesty note: ${tVal(topP.honesty)}`;
      }
    } else {
      reply = tVal(scoredGuides[0].g.summary);
    }
    if (isBuyingIntent) {
      reply += `\n\nℹ️ ${tVal(kb.buyingHelp)}`;
    }
    return {
      text: reply,
      products: scoredProducts.map(x => x.p),
      guides: scoredGuides.map(x => x.g),
      showSupport: false
    };
  }

  if (isBuyingIntent) {
    return {
      text: tVal(kb.buyingHelp),
      products: [],
      guides: [],
      showSupport: true
    };
  }

  return {
    text: t('aiNoMatchMsg'),
    products: [],
    guides: [],
    showSupport: true
  };
}

function openAiAssistantModal() {
  if (!aiChatHistory.length) {
    aiChatHistory.push({
      role: 'bot',
      text: t('aiWelcome'),
      products: [],
      guides: [],
      showSupport: false
    });
  }

  function renderChat() {
    const msgsHtml = aiChatHistory.map(m => {
      if (m.role === 'user') {
        return `<div class="ai-msg user">${escapeHtml(m.text)}</div>`;
      }
      const formattedText = escapeHtml(m.text)
        .replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--accent-bright);">$1</strong>')
        .replace(/\n/g, '<br>');
      const prodCards = (m.products || []).map(p => {
        const pr = formatSmartPrice(p.price);
        return `
          <div class="ai-rec-mini">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <strong style="font-size:0.84rem;">${escapeHtml(tVal(p.title))}</strong>
              <span class="badge badge-gold">${escapeHtml(pr.main)}</span>
            </div>
            <div style="display:flex; gap:0.4rem; flex-wrap:wrap; margin-top:0.2rem;">
              <button type="button" class="btn btn-primary btn-sm" data-ai-detail="${escapeHtml(p.id)}">${escapeHtml(t('btnDetails'))}</button>
              <button type="button" class="btn btn-outline btn-sm" data-ai-buy="${escapeHtml(p.id)}">${escapeHtml(p.mode === 'direct' ? t('ctaDirect') : t('ctaAffiliate'))}</button>
            </div>
          </div>
        `;
      }).join('');
      const guideCards = (m.guides || []).map(g => `
        <div class="ai-rec-mini">
          <strong style="font-size:0.82rem;">📘 ${escapeHtml(tVal(g.title))}</strong>
          <div><button type="button" class="btn btn-secondary btn-sm" data-ai-guide="${escapeHtml(g.id)}">${escapeHtml(t('guideReadBtn'))}</button></div>
        </div>
      `).join('');
      const supportRow = m.showSupport ? `
        <div style="display:flex; flex-wrap:wrap; gap:0.45rem; margin-top:0.6rem;">
          <a href="mailto:hello@alchemistpicks.com" class="btn btn-outline btn-sm">✉ ${escapeHtml(t('aiSupportEmailBtn'))}</a>
          <a href="https://t.me/saeedaistudio" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">✈ ${escapeHtml(t('aiSupportTgBtn'))}</a>
        </div>
      ` : '';
      return `<div class="ai-msg bot">${formattedText}${prodCards}${guideCards}${supportRow}</div>`;
    }).join('');

    openModal(t('aiModalTitle'), `
      <div>
        <div style="display:flex; align-items:center; gap:0.65rem; padding:0.6rem 0.85rem; margin-bottom:0.75rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border);">
          <span style="width:44px; height:32px; border-radius:10px; background:linear-gradient(135deg, var(--accent), var(--accent-bright)); color:#0A0C10; display:grid; place-items:center; flex-shrink:0;">
            <svg width="36" height="15" viewBox="0 0 260 105.3" aria-hidden="true"><use href="#alchemist-glasses-logo"></use></svg>
          </span>
          <div style="font-size:0.78rem; color:var(--text-secondary); line-height:1.45;">
            <strong style="color:var(--accent-bright); display:block;">ALCHEMIST VISION AI</strong>
            <span>${escapeHtml(t('tagline'))}</span>
          </div>
        </div>
        <div class="ai-chips-row">
          <button type="button" class="ai-chip-btn" data-ai-chip="${escapeHtml(t('aiChip1'))}">${escapeHtml(t('aiChip1'))}</button>
          <button type="button" class="ai-chip-btn" data-ai-chip="${escapeHtml(t('aiChip2'))}">${escapeHtml(t('aiChip2'))}</button>
          <button type="button" class="ai-chip-btn" data-ai-chip="${escapeHtml(t('aiChip3'))}">${escapeHtml(t('aiChip3'))}</button>
          <button type="button" class="ai-chip-btn" data-ai-chip="${escapeHtml(t('aiChip4'))}">${escapeHtml(t('aiChip4'))}</button>
        </div>
        <div class="ai-chat-feed" id="ai-chat-feed">${msgsHtml}</div>
        <form id="ai-chat-form" style="display:flex; gap:0.5rem; margin-top:0.75rem; padding-top:0.75rem; border-top:1px solid var(--border-subtle);">
          <input type="text" class="input" id="ai-chat-input" placeholder="${escapeHtml(t('aiPlaceholder'))}" autocomplete="off" required />
          <button type="submit" class="btn btn-primary">${escapeHtml(t('aiSendBtn'))}</button>
        </form>
      </div>
    `, 'modal-sm');

    const feed = document.getElementById('ai-chat-feed');
    if (feed) feed.scrollTop = feed.scrollHeight;

    const submitQuestion = (qText) => {
      const clean = (qText || '').trim();
      if (!clean) return;
      aiChatHistory.push({ role: 'user', text: clean });
      const res = queryLocalSiteAssistant(clean);
      aiChatHistory.push({
        role: 'bot',
        text: res.text,
        products: res.products,
        guides: res.guides,
        showSupport: res.showSupport
      });
      renderChat();
    };

    document.querySelectorAll('[data-ai-chip]').forEach(btn => {
      btn.addEventListener('click', () => submitQuestion(btn.dataset.aiChip));
    });
    document.querySelectorAll('[data-ai-detail]').forEach(btn => {
      btn.addEventListener('click', () => { closeModal(); openProductDetailModal(btn.dataset.aiDetail); });
    });
    document.querySelectorAll('[data-ai-buy]').forEach(btn => {
      btn.addEventListener('click', () => { closeModal(); handleProductAction(btn.dataset.aiBuy); });
    });
    document.querySelectorAll('[data-ai-guide]').forEach(btn => {
      btn.addEventListener('click', () => { closeModal(); openGuideModal(btn.dataset.aiGuide); });
    });

    document.getElementById('ai-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = document.getElementById('ai-chat-input');
      submitQuestion(inp.value);
    });
  }

  renderChat();
}

/* ======================================================================
   8C. ADMIN COPILOT & BUSINESS COACH (v3.6.4)
   ====================================================================== */
let adminChatHistory = [];

function queryAdminCopilot(rawQ) {
  const q = (rawQ || '').trim();
  const qLow = q.toLowerCase();

  // Live business metrics
  const confRev = state.clicks.filter(c => c.status === 'confirmed').reduce((s, c) => s + Number(c.commission || 0), 0)
    + state.orders.filter(o => o.status !== 'pending').reduce((s, o) => s + Number(o.total || 0), 0);
  const pendClicks = state.clicks.filter(c => c.status === 'pending').length;
  const pendOrders = state.orders.filter(o => o.status === 'pending').length;
  const lowStockProds = state.products.filter(p => p.mode === 'direct' && Number(p.stock || 0) <= Number(p.lowStockAlert || 5));
  const zeroSearches = ((state.behavior && state.behavior.searches) || []).filter(s => s.zeroResult);
  const totalExp = (state.expenses || []).reduce((s, e) => s + Number(e.amount || 0), 0);

  if (/وضعیت|گزارش|سود|فروش|انبار|موجودی|health|status|profit|stock|durum|rapor|kâr|stok/.test(qLow)) {
    if (state.lang === 'fa') {
      return {
        text: `📊 **خلاصه لحظه‌ای کسب‌وکار شما:**\n• محصولات فعال ویترین: **${state.products.length}** محصول | راهنماها: **${(state.guides || []).length}** مقاله\n• درآمد تاییدشده: **$${confRev.toFixed(2)}** | هزینه‌های ثبت‌شده: **$${totalExp.toFixed(2)}**\n• موارد در انتظار بررسی: **${pendClicks}** کلیک افیلیت و **${pendOrders}** سفارش مستقیم\n• هشدار موجودی انبار: **${lowStockProds.length}** کالا (${lowStockProds.map(p => tVal(p.title)).join('، ') || 'همه موجودی‌ها سالم است'})\n\n💡 **پیشنهاد اقدام بعدی:** به ماژول ۴ بروید و سفارش‌ها یا کلیک‌های تاییدشده را به‌روزرسانی کنید.`,
        jumpMod: 4
      };
    }
    return {
      text: `📊 **Live Business Snapshot:**\n• Active Catalog: **${state.products.length}** products | Guides: **${(state.guides || []).length}**\n• Confirmed Revenue: **$${confRev.toFixed(2)}** | Operating Expenses: **$${totalExp.toFixed(2)}**\n• Pending Review: **${pendClicks}** affiliate clicks & **${pendOrders}** direct orders\n• Low Stock Alerts: **${lowStockProds.length}** items\n\n💡 **Next Best Action:** Open Module 4 to review and confirm pending clicks/orders.`,
      jumpMod: 4
    };
  }

  if (/بی‌پاسخ|ایده|ویدیو|جستجو|demand|idea|video|search|fikir|arama/.test(qLow)) {
    const listStr = zeroSearches.length
      ? zeroSearches.map(z => `«${z.q}» (${z.count}×)`).join('، ')
      : (state.lang === 'fa' ? 'فعلاً جست‌وجوی بی‌پاسخی ثبت نشده است.' : 'No zero-result searches logged yet.');
    if (state.lang === 'fa') {
      return {
        text: `🎯 **تحلیل نیاز کاربران و ایده محتوا:**\nعبارت‌هایی که کاربران جست‌وجو کرده‌اند ولی در کاتالوگ نبوده:\n• ${listStr}\n\n💡 **پیشنهاد عملی:** اگر یکی از این موارد جزو تجهیزات تخصصی توست، در **ماژول ۱** اضافه‌اش کن و در **ماژول ۲** با دکمه «تولید متن آماده کپشن یوتیوب» لینک مستقیمش را زیر ویدیوی جدید بگذار.`,
        jumpMod: 6
      };
    }
    return {
      text: `🎯 **Unmet User Demand & Video Ideas:**\nQueries users searched with zero catalog matches:\n• ${listStr}\n\n💡 **Actionable Tip:** Add high-demand items in **Module 1**, link them to a video in **Module 2**, and copy the ready YouTube description.`,
      jumpMod: 6
    };
  }

  if (/هاست|دامنه|انتشار|خروجی|index|deploy|hosting|export|sitemap|llms/.test(qLow)) {
    if (state.lang === 'fa') {
      return {
        text: `🚀 **چک‌لیست انتشار آنلاین روی هاست و دامنه:**\n۱. در **ماژول ۳ (مرکز سئو)** آدرس دامنه اختصاصی را ثبت و فایل‌های \`sitemap.xml\`، \`robots.txt\` و \`llms.txt\` را دانلود کن.\n۲. در **ماژول ۸ (تنظیمات)** روی دکمه **«خروجی فایل نهایی index.html (آماده آپلود)»** بزن تا کل محصولات، تصاویر و تنظیماتت داخل یک فایل آماده پخته شود.\n۳. فایل \`index.html\` و فایل‌های سئو را در پوشه \`public_html\` هاست آپلود کن و گواهی SSL (HTTPS) را فعال کن.`,
        jumpMod: 8
      };
    }
    return {
      text: `🚀 **Production Hosting Launch Checklist:**\n1. Set your custom domain in **Module 3 (SEO Studio)** and download \`sitemap.xml\`, \`robots.txt\`, and \`llms.txt\`.\n2. Click **Export Production index.html** in **Module 8** to bake all products, images & settings into one deploy-ready file.\n3. Upload \`index.html\` and the SEO files to your host's \`public_html\` folder with SSL enabled.`,
      jumpMod: 8
    };
  }

  // Default step-by-step Admin coaching
  if (state.lang === 'fa') {
    return {
      text: `🧭 **نقشه سریع یادگیری پنل مدیریت ALCHEMIST:**\n• **ماژول ۱:** افزودن/ویرایش محصول چندزبانه، عکس سبک، قیمت خرید و موجودی انبار.\n• **ماژول ۲:** اتصال ویدیوهای یوتیوب به محصولات و کپی کپشن آماده.\n• **ماژول ۳:** سئوی گوگل و هوش مصنوعی (\`llms.txt\` و \`sitemap.xml\`).\n• **ماژول ۴ و ۵:** تایید سفارش‌ها، محاسبه خودکار سود خالص و خروجی PDF حسابداری.\n• **ماژول ۸:** بکاپ کامل \`JSON\` و خروجی نهایی \`index.html\` برای هاست.`,
      jumpMod: 1
    };
  }
  return {
    text: `🧭 **Quick Admin Panel Coaching Map:**\n• **Module 1:** Add/edit multilingual products, compressed images, unit costs & stock.\n• **Module 2:** Link YouTube videos to gear & copy formatted video descriptions.\n• **Module 3:** Google & AI Search SEO (\`llms.txt\`, \`sitemap.xml\`).\n• **Modules 4 & 5:** Confirm orders, track Net Profit & export PDF financial reports.\n• **Module 8:** Full \`JSON\` backup & one-click \`index.html\` production export.`,
    jumpMod: 1
  };
}

function openAdminCopilotModal() {
  if (!adminChatHistory.length) {
    adminChatHistory.push({ role: 'bot', text: t('admCopilotIntro'), jumpMod: null });
  }

  function renderAdminChat() {
    const msgsHtml = adminChatHistory.map(m => {
      if (m.role === 'user') return `<div class="ai-msg user">${escapeHtml(m.text)}</div>`;
      const formatted = escapeHtml(m.text)
        .replace(/\*\*(.+?)\*\*/g, '<strong style="color:var(--accent-bright);">$1</strong>')
        .replace(/\n/g, '<br>');
      const jumpBtn = m.jumpMod
        ? `<div style="margin-top:0.55rem;"><button type="button" class="btn btn-outline btn-sm" data-copilot-mod="${m.jumpMod}">↗ ${escapeHtml(t('mod' + m.jumpMod))}</button></div>`
        : '';
      return `<div class="ai-msg bot">${formatted}${jumpBtn}</div>`;
    }).join('');

    openModal(t('admCopilotTitle'), `
      <div>
        <div style="display:flex; align-items:center; gap:0.65rem; padding:0.6rem 0.85rem; margin-bottom:0.75rem; border-radius:14px; background:var(--bg-elevated); border:1px solid var(--border);">
          <span style="width:44px; height:32px; border-radius:10px; background:linear-gradient(135deg, var(--accent), var(--accent-bright)); color:#0A0C10; display:grid; place-items:center; flex-shrink:0;">
            <svg width="36" height="15" viewBox="0 0 260 105.3" aria-hidden="true"><use href="#alchemist-glasses-logo"></use></svg>
          </span>
          <div style="font-size:0.78rem; color:var(--text-secondary); line-height:1.45;">
            <strong style="color:var(--accent-bright); display:block;">ALCHEMIST ADMIN COPILOT</strong>
            <span>${escapeHtml(t('adminBadge'))}</span>
          </div>
        </div>
        <div class="ai-chips-row">
          <button type="button" class="ai-chip-btn" data-adm-chip="${escapeHtml(t('admChipStatus'))}">${escapeHtml(t('admChipStatus'))}</button>
          <button type="button" class="ai-chip-btn" data-adm-chip="${escapeHtml(t('admChipDemand'))}">${escapeHtml(t('admChipDemand'))}</button>
          <button type="button" class="ai-chip-btn" data-adm-chip="${escapeHtml(t('admChipGuide'))}">${escapeHtml(t('admChipGuide'))}</button>
          <button type="button" class="ai-chip-btn" data-adm-chip="${escapeHtml(t('admChipDeploy'))}">${escapeHtml(t('admChipDeploy'))}</button>
        </div>
        <div class="ai-chat-feed" id="adm-chat-feed">${msgsHtml}</div>
        <form id="adm-chat-form" style="display:flex; gap:0.5rem; margin-top:0.75rem; padding-top:0.75rem; border-top:1px solid var(--border-subtle);">
          <input type="text" class="input" id="adm-chat-input" placeholder="${escapeHtml(t('admCopilotPh'))}" autocomplete="off" required />
          <button type="submit" class="btn btn-primary">${escapeHtml(t('aiSendBtn'))}</button>
        </form>
      </div>
    `, 'modal-sm');

    const feed = document.getElementById('adm-chat-feed');
    if (feed) feed.scrollTop = feed.scrollHeight;

    const askCopilot = (txt) => {
      const clean = (txt || '').trim();
      if (!clean) return;
      adminChatHistory.push({ role: 'user', text: clean });
      const res = queryAdminCopilot(clean);
      adminChatHistory.push({ role: 'bot', text: res.text, jumpMod: res.jumpMod });
      renderAdminChat();
    };

    document.querySelectorAll('[data-adm-chip]').forEach(b => b.addEventListener('click', () => askCopilot(b.dataset.admChip)));
    document.querySelectorAll('[data-copilot-mod]').forEach(b => {
      b.addEventListener('click', () => {
        uiState.adminModule = Number(b.dataset.copilotMod);
        closeModal();
        renderAdminShell();
      });
    });
    document.getElementById('adm-chat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      askCopilot(document.getElementById('adm-chat-input').value);
    });
  }

  renderAdminChat();
}
