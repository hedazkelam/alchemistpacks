'use strict';
/* ALCHEMIST PICKS v4.0.0 — Inline SVG Art, Version History & Default Catalog State */

/* ======================================================================
   2. INLINE SVG PRODUCT ART GENERATOR (ZERO EXTERNAL IMAGES / ZERO BASE64)
   ====================================================================== */
function getProductArtSVG(artKey) {
  const svgs = {
    ai: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="14" y="14" width="68" height="68" rx="18" fill="rgba(212,175,55,0.14)" stroke="var(--accent)" stroke-width="2.2"/>
      <circle cx="48" cy="48" r="14" stroke="var(--accent-bright)" stroke-width="2.4"/>
      <path d="M48 22v10M48 64v10M22 48h10M64 48h10M30 30l7 7M59 59l7 7M66 30l-7 7M37 59l-7 7" stroke="var(--text-primary)" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="48" cy="48" r="5" fill="var(--accent-bright)"/>
    </svg>`,
    mic: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="34" y="14" width="28" height="44" rx="14" fill="rgba(212,175,55,0.15)" stroke="var(--accent-bright)" stroke-width="2.4"/>
      <path d="M24 46a24 24 0 0 0 48 0" stroke="var(--text-primary)" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M48 70v12M36 82h24" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round"/>
      <line x1="40" y1="28" x2="56" y2="28" stroke="var(--accent)" stroke-width="2"/>
      <line x1="40" y1="36" x2="56" y2="36" stroke="var(--accent)" stroke-width="2"/>
    </svg>`,
    light: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="16" y="20" width="64" height="44" rx="10" fill="rgba(212,175,55,0.14)" stroke="var(--accent-bright)" stroke-width="2.4"/>
      <circle cx="34" cy="36" r="4" fill="var(--accent-bright)"/><circle cx="48" cy="36" r="4" fill="var(--accent-bright)"/><circle cx="62" cy="36" r="4" fill="var(--accent-bright)"/>
      <circle cx="34" cy="49" r="4" fill="var(--text-primary)"/><circle cx="48" cy="49" r="4" fill="var(--text-primary)"/><circle cx="62" cy="49" r="4" fill="var(--text-primary)"/>
      <path d="M48 64v18M34 82h28" stroke="var(--text-secondary)" stroke-width="2.6" stroke-linecap="round"/>
    </svg>`,
    ring: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <circle cx="48" cy="48" r="28" stroke="var(--accent-bright)" stroke-width="9" opacity="0.25"/>
      <circle cx="48" cy="48" r="28" stroke="var(--accent-bright)" stroke-width="3"/>
      <circle cx="48" cy="48" r="20" stroke="var(--text-primary)" stroke-width="1.8" stroke-dasharray="4 4"/>
      <path d="M36 48h6l3-8 6 16 3-8h6" stroke="var(--success)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    charger: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="22" y="18" width="52" height="60" rx="12" fill="rgba(56,189,248,0.12)" stroke="var(--accent-bright)" stroke-width="2.4"/>
      <path d="M51 30 39 50h10l-3 16 12-20H48l3-16z" fill="var(--accent-bright)"/>
      <rect x="36" y="78" width="6" height="6" rx="1.5" fill="var(--text-secondary)"/>
      <rect x="54" y="78" width="6" height="6" rx="1.5" fill="var(--text-secondary)"/>
    </svg>`,
    kit: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="14" y="26" width="68" height="48" rx="12" fill="rgba(212,175,55,0.15)" stroke="var(--accent)" stroke-width="2.4"/>
      <path d="M36 26v-6a4 4 0 0 1 4-4h16a4 4 0 0 1 4 4v6" stroke="var(--text-primary)" stroke-width="2.4"/>
      <path d="M14 48h68" stroke="var(--border)" stroke-width="2"/>
      <rect x="42" y="42" width="12" height="12" rx="3" fill="var(--accent-bright)"/>
    </svg>`,
    compare: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="14" y="50" width="18" height="30" rx="5" fill="var(--accent-soft)" stroke="var(--text-secondary)" stroke-width="2"/>
      <rect x="39" y="22" width="18" height="58" rx="5" fill="rgba(212,175,55,0.28)" stroke="var(--accent-bright)" stroke-width="2.4"/>
      <rect x="64" y="36" width="18" height="44" rx="5" fill="var(--info-soft)" stroke="var(--info)" stroke-width="2"/>
      <polygon points="48 10 51 16 57 17 52 21 53 27 48 24 43 27 44 21 39 17 45 16" fill="var(--accent-bright)"/>
    </svg>`,
    desk: `<svg class="prod-art" viewBox="0 0 96 96" fill="none">
      <rect x="14" y="24" width="68" height="38" rx="8" fill="rgba(212,175,55,0.12)" stroke="var(--accent-bright)" stroke-width="2.4"/>
      <rect x="22" y="32" width="22" height="22" rx="4" stroke="var(--text-primary)" stroke-width="1.8"/>
      <rect x="52" y="32" width="22" height="10" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8"/>
      <rect x="52" y="46" width="22" height="8" rx="3" stroke="var(--info)" stroke-width="1.8"/>
      <path d="M38 62l-4 14h28l-4-14" stroke="var(--text-secondary)" stroke-width="2.2"/>
    </svg>`
  };
  return svgs[artKey] || svgs.ai;
}

/* ======================================================================
   3. DEFAULT DEMO STATE (8 PRODUCTS, 4 VIDEOS, CLICKS, ORDERS, LEADS)
   ====================================================================== */
const APP_VERSION = 'v4.1.0';
const VERSION_HISTORY = [
  {
    version: 'v4.1.0',
    date: '2026-12-09',
    changes: {
      fa: 'رفع کامل قفل دکمه نصب PWA در کروم و GitHub Pages: اتصال مستقیم <link rel="manifest" href="./manifest.json"> در index.html، تنظیم استاندارد start_url و id نسبی (./) در manifest.json برای نمایش آیکون نصب داخل آدرس‌بار/جستجوی کروم، افزودن دکمه نصب PWA داخل کادر جستجوی سایت و بنر هوشمند نصب خودکار در اولین ورود، مقاوم‌سازی نصب Service Worker با Promise.allSettled در sw.js و حذف CNAME پیش‌فرض برای اجرای بدون خطای DNS روی github.io.',
      en: 'Full Chrome & GitHub Pages PWA Installability Upgrade: linked static ./manifest.json in index.html, standardized relative id & start_url (./) in manifest.json to unlock Chrome omnibox install icon, added in-search-bar PWA install button + auto first-visit install prompt banner, hardened sw.js pre-caching with Promise.allSettled, and removed default CNAME for clean github.io deployment.',
      tr: 'Chrome ve GitHub Pages PWA Kurulum Güncellemesi: index.html içine ./manifest.json bağlantısı eklendi, adres çubuğu kurulum simgesini etkinleştirmek için manifest.json içinde göreceli id ve start_url (./) ayarlandı, arama çubuğu içi PWA kurulum düğmesi ve ilk ziyarette otomatik kurulum bannerı eklendi, sw.js önbelleklemesi Promise.allSettled ile güçlendirildi ve github.io dağıtımı için varsayılan CNAME kaldırıldı.'
    }
  },
  {
    version: 'v4.0.0',
    date: '2026-12-09',
    changes: {
      fa: 'معماری ماژولار و آماده انتشار روی هاست و GitHub Pages: تفکیک استاندارد به ۴ فایل CSS و ۹ ماژول JS، افزودن manifest.json واقعی و Service Worker آفلاین (sw.js)، موتور ذخیره‌سازی ترکیبی SafeStorage (localStorage + IndexedDB)، آیکون‌های اختصاصی برداری و PNG (تطبیقی و مونوکروم) و فایل‌های سئو (CNAME, robots.txt, sitemap.xml, llms.txt, 404.html).',
      en: 'Modular Production Release for GitHub Pages & Web Hosting: cleanly split into 4 CSS stylesheets and 9 JS modules, added real manifest.json + offline sw.js Service Worker, hybrid SafeStorage (localStorage + IndexedDB mirroring), custom vector/PNG app icons (standard, maskable & monochrome), and full SEO/hosting pack (CNAME, robots.txt, sitemap.xml, llms.txt, 404.html).',
      tr: 'GitHub Pages ve Web Hosting için Modüler Üretim Sürümü: 4 CSS dosyası ve 9 JS modülüne ayrıldı, gerçek manifest.json + çevrimdışı sw.js Service Worker, hibrit SafeStorage (localStorage + IndexedDB), özel vektör/PNG uygulama simgeleri ve tam SEO paketi (CNAME, robots.txt, sitemap.xml, llms.txt, 404.html) eklendi.'
    }
  },
  {
    version: 'v3.9.5',
    date: '2026-11-28',
    changes: {
      fa: 'بازنویسی کامل موتور تشخیص خودکار موقعیت مکانی و زبان (Geo/Locale Engine v2): اتصال مستقیم به لایه لبه کلودفلر (/cdn-cgi/trace و هدرهای CF-IPCountry/X-Country-Code)، آبشار ۴ سرویس IP بدون کش (api.country.is، GeoJS، ipwho.is و ipapi.co)، تشخیص پشتیبان از تایم‌زون و زبان مرورگر/گوشی، پشتیبانی کامل از IP ایران (منطقه Global و زبان فارسی)، تفکیک قفل دستی زبان و منطقه، خواندن پارامترهای ?lang= و ?region= در آدرس، مهاجرت خودکار کاربران نسخه قبلی و اصلاح خروجی نهایی index.html تا وضعیت IP ادمین و DOM پنل مدیریت در فایل تولیدی قفل نشود.',
      en: 'Rebuilt automatic Geolocation & Language Detection Engine (v2): native Cloudflare Edge detection (/cdn-cgi/trace & CF-IPCountry/X-Country-Code headers), 4-provider no-store IP cascade (api.country.is, GeoJS, ipwho.is, ipapi.co), JS Timezone & device browser language fallback, full Iran (IR -> Global/FA) support, independent manual language vs. region overrides, ?lang= & ?region= URL parameter support, automatic state migration for returning visitors, and sanitized Production index.html export so admin IP/locale flags and DOM snapshots are never baked into production.',
      tr: 'Otomatik Konum ve Dil Algılama Motoru (v2) tamamen yenilendi: Cloudflare Edge algılama (/cdn-cgi/trace ve CF-IPCountry/X-Country-Code başlıkları), önbelleksiz 4’lü IP sağlayıcı kaskadı (api.country.is, GeoJS, ipwho.is, ipapi.co), saat dilimi ve cihaz/tarayıcı dili yedeği, İran IP desteği (IR -> Global/FA), dil ve bölge için ayrı manuel kilitler, ?lang= ve ?region= URL desteği, otomatik sürüm geçişi ve temizlenmiş üretim index.html dışa aktarımı.'
    }
  },
  {
    version: 'v3.9.4',
    date: '2026-11-28',
    changes: {
      fa: 'افزودن قابلیت هوشمند تغییر خودکار تم سایت بین حالت روشن (Clean Studio) و تیره (Obsidian Gold / Deep Navy) بر اساس ساعت محلی سیستم کاربر بدون پرش تصویر اولیه (Zero-Flash) و بررسی زنده هر دقیقه، همراه با حفظ اولویت انتخاب دستی کاربر در هدر و کنترل کامل ساعات روز/شب و تم شب در ماژول ۸ پنل مدیریت.',
      en: 'Added Automatic Time-Based Theme switching between Light (Clean Studio) and Dark (Obsidian Gold / Deep Navy) based on the user’s local clock with zero-flash pre-paint detection, live minute checks, smart manual override in the header, and customizable day/night schedule controls in Admin Module 8.',
      tr: 'Kullanıcının yerel saatine göre sıfır parlama (Zero-Flash) ile gündüz açık (Clean Studio) ve gece koyu (Obsidian Gold / Deep Navy) tema arasında otomatik geçiş özelliği eklendi; canlı saat takibi, üst menü manuel geçiş önceliği ve Modül 8’de özelleştirilebilir gündüz/gece saat ayarları dahil.'
    }
  },
  {
    version: 'v3.9.3',
    date: '2026-11-25',
    changes: {
      fa: 'افزودن بخش اختصاصی و حرفه‌ای «مدیریت لینک‌های حمایت مالی (Buy Me a Coffee)» در ماژول ۸ پنل مدیریت شامل فیلدهای مجزا برای لینک دکمه هدر، لینک دکمه کارت حمایت پایین صفحه (فوتر)، لینک‌های جداگانه هر ۳ سطح حمایت (۱ فنجان، ۳ فنجان، حامی ویژه) و لینک صفحه اصلی، همراه با تنظیم رفتار کلیک (باز شدن پنجره سطوح حمایت یا هدایت مستقیم)، اعتبارسنجی زنده URL، دکمه تست فوری لینک و همگام‌سازی با اسکنر لینک‌های شکسته سئو.',
      en: 'Added dedicated Support & Buy Me a Coffee Links Manager in Admin Module 8 with separate URL fields for the Header button, Footer Support Card button, all 3 Support Tiers (1 Coffee, 3 Coffees, Mission Partner), and Main fallback page—complete with click behavior controls (Support Modal vs Direct Redirect), live URL validation, instant link test buttons, and SEO Broken Link Scanner sync.',
      tr: 'Yönetim Paneli Modül 8’e özel "Destek ve Buy Me a Coffee Bağlantı Yöneticisi" eklendi: Üst menü butonu, alt destek kartı (footer), her 3 destek seviyesi (1 Kahve, 3 Kahve, Misyon Ortağı) ve ana sayfa için ayrı URL alanları, tıklama davranışı seçimi (Destek Penceresi veya Doğrudan Yönlendirme), canlı URL doğrulama, anında link testi ve SEO Kırık Link Tarayıcı entegrasyonu.'
    }
  },
  {
    version: 'v3.9.2',
    date: '2026-11-25',
    changes: {
      fa: 'بازطراحی کامل رنگ‌بندی تمام بخش‌های حمایت مالی (دکمه Buy a Coffee در هدر، کارت اصلی حمایت مالی در پایین صفحه، پنجره مودال و کارت‌های سطوح حمایت، و نوارهای یادآور در راهنما و آزمون) به ترکیب سرمه‌ای عمیق با نوشته‌ها، آیکون‌ها و حاشیه‌های طلایی گرم برای افزایش حس اعتماد و اعتبار در هر ۳ تم.',
      en: 'Redesigned all Buy Me a Coffee support touchpoints (Header pill, main Support Card, interactive Support Modal & tier cards, and Guide/Quiz nudges) to Deep Navy with Warm Gold text, icons, and borders for elevated trust and contrast across all 3 themes.',
      tr: 'Tüm Buy Me a Coffee destek alanları (üst çubuk butonu, ana destek kartı, destek penceresi ve rehber/test hatırlatıcıları) tüm 3 temada daha yüksek güven ve profesyonel görünüm için koyu lacivert arka plan ve sıcak altın metin/ikon/kenarlık tasarımına güncellendi.'
    }
  },
  {
    version: 'v3.9.1',
    date: '2026-11-25',
    changes: {
      fa: 'رفع فوری خطای بارگذاری نسخه ۳.۹.۰ (انتقال تعریف SUPPORTED_REGIONS به پیش از اجرای loadState برای لود آنی و بی‌نقص در تمامی مرورگرهای موبایل و دسکتاپ).',
      en: 'Hotfix for v3.9.0 startup load issue (moved SUPPORTED_REGIONS initialization ahead of loadState() for instant boot across all mobile & desktop browsers).',
      tr: 'v3.9.0 açılış yükleme hatası giderildi (SUPPORTED_REGIONS tanımı loadState() çağrısının üzerine alındı).'
    }
  },
  {
    version: 'v3.9.0',
    date: '2026-11-25',
    changes: {
      fa: 'طراحی و پیاده‌سازی کامل سیستم مدیریت محصول چندمنطقه‌ای (آمریکا US، ترکیه TR و نسخه جهانی Global) همگام‌سازی‌شده در سراسر سامانه: افزودن کارت‌های اختصاصی منطقه در ماژول ۱ (لینک اختصاصی هر منطقه با اعتبارسنجی زنده، کلید دسترسی/موجود بودن منطقه‌ای، قیمت اختصاصی منطقه، موجودی انبار هر منطقه و یادداشت ارسال منطقه‌ای)؛ افزودن فیلتر «فقط موجود در منطقه من» و نمایش زنده قیمت، موجودی و وضعیت دسترسی منطقه‌ای در ویترین، جزئیات محصول و پنل کاربری؛ ثبت خودکار منطقه و کسر موجودی منطقه‌ای در سفارش‌های مستقیم و فاکتور PDF؛ و افزودن فیلتر و ماتریس تفکیک منطقه‌ای در ماژول ۴ (کلیک و سفارش‌ها)، ماژول ۵ (حسابداری و انبار منطقه‌ای) و ماژول ۶ (آمار و تحلیل).',
      en: 'Full Multi-Regional Product Management System (US / TR / Global) synced across the entire platform: dedicated per-region cards in Module 1 CMS (regional availability switch, validated regional affiliate URL, regional price override, regional stock, and shipping note); Storefront "Available in My Region" filter and live regional pricing/stock/access badges across cards, detail modal & Member Dashboard; region-tagged Direct Orders with per-region stock deduction & PDF Invoice region display; and Region Filter Bars & Regional Performance/Revenue Matrices in Modules 4, 5, and 6.',
      tr: 'Platform genelinde senkronize Çok Bölgeli Ürün Yönetim Sistemi (ABD / Türkiye / Global): Modül 1 CMS’de her bölge için ayrı kartlar (bölge erişim anahtarı, doğrulamalı affiliate linki, bölgeye özel fiyat, bölgesel stok ve kargo notu); vitrinde "Bölgemde Mevcut" filtresi, canlı bölgesel fiyat/stok rozetleri, bölge etiketli siparişler ve PDF faturalar; Modül 4, 5 ve 6’da bölge filtreleri ve bölgesel performans/gelir matrisleri ile Üye Paneli bölge/dil senkronizasyonu eklendi.'
    }
  },
  {
    version: 'v3.8.0',
    date: '2026-11-25',
    changes: {
      fa: 'انیمیشن دومرحله‌ای دکمه Alchemist Vision AI در هر دو پنل کاربری و ادمین؛ متوازن‌سازی اندازه دکمه‌های هدر و جایگزینی آیکون لوکیشن با پین موقعیت مکانی؛ اصلاح سایه دکمه Buy a Coffee؛ حذف کامل کادر فوکوس (outline/focus ring) از دکمه‌ها، المان‌های تعاملی و لوگوها؛ ارتقای جامع ۸ ماژول پنل مدیریت شامل اعتبارسنجی لینک افیلیت و بازخورد فشرده‌سازی تصویر، دریافت خودکار اطلاعات یوتیوب، اسکن لینک‌های شکسته و پیشنهاد کلمه کلیدی سئو، خلاصه آمار و خروجی لاگ کلیک، پیش‌بینی سود و نمودار و دسته‌بندی خودکار هزینه‌ها و تخمین مالیات، گزارش خودکار ایمیلی و نقشه حرارتی تعامل، سگمنت‌بندی و ایمیل خودکار CRM، و ثبت وقایع امنیتی ورودهای ناموفق و پشتیبان‌گیری زمان‌بندی‌شده خودکار.',
      en: 'Two-stage expand-then-open animation for Alchemist Vision AI FAB (Storefront & Admin); balanced 36px Header Row 2 sizing & Location Pin icon; softer balanced Buy a Coffee header shadow; removed default focus outlines/rings across buttons, interactive elements & logos; comprehensive 8-module Admin upgrade: affiliate URL validation & image compression feedback, YouTube auto-fetch & multi-product picker, SEO broken-link scanner & smart keywords, Click Log export & instant stats, Profit Forecast, expense chart, auto-categorization & tax estimator, automated email reports & heatmap, CRM segmentation & Lead Magnet automation, and Stealth security audit log & scheduled auto-backups.',
      tr: 'Kullanıcı ve yönetici panelleri için iki aşamalı Alchemist Vision AI buton animasyonu; dengeli 36px üst çubuk ve konum pini ikonu; yumuşatılmış Kahve butonu gölgesi; tüm butonlar, etkileşimli öğeler ve logolarda odak çerçevesi (outline) kaldırıldı; tüm 8 yönetim modülünde kapsamlı yükseltmeler (affiliate link doğrulama, görsel sıkıştırma geri bildirimi, YouTube otomatik veri çekme, kırık link tarayıcı & akıllı anahtar kelimeler, tıklama günlüğü dışa aktarma, kâr tahmini & otomatik gider kategorizasyonu & vergi hesaplayıcı, otomatik e-posta raporu & ısı haritası, CRM segmentasyon & e-posta otomasyonu, güvenlik olay günlüğü ve zamanlanmış otomatik yedekleme).'
    }
  },
  {
    version: 'v3.7.8',
    date: '2026-11-25',
    changes: {
      fa: 'تبدیل دکمه‌های انتخاب زبان (FA/EN/TR) و موقعیت مکانی (US/TR/Global) به دکمه‌های تکی و چرخه‌ای دقیقاً هماهنگ با استایل دکمه تغییر تم؛ افزایش ارتفاع و فضای تنفس نوار دوم هدر برای رفع کامل بریدگی و بیرون‌زدگی نشانگر عدد واچ‌لیست و حاشیه آیکون‌ها.',
      en: 'Converted Language (FA/EN/TR) and Region (US/TR/Global) selectors into single-tap cyclic buttons matching the Theme toggle style; increased Header Row 2 height & padding to completely eliminate Wishlist badge and icon border clipping.',
      tr: 'Dil (FA/EN/TR) ve Bölge (US/TR/Global) seçicileri tema butonuyla aynı stilde tek dokunuşlu döngüsel butonlara dönüştürüldü; üst ikinci çubuk yüksekliği artırılarak favori rozeti ve ikon taşmaları tamamen giderildi.'
    }
  },
  {
    version: 'v3.7.7',
    date: '2026-11-25',
    changes: {
      fa: 'فشرده‌سازی خودکار دکمه شناور AI Assistant و Admin Copilot هنگام اسکرول به آیکون جمع‌وجور؛ بازطراحی نوار دوم هدر به صورت شیک، کم‌ارتفاع و آیکون‌محور با چیدمان استاندارد (منوی سریع، زبان، دکمه تغییر تم، منطقه، آیکون واچ‌لیست با نشانگر عدد، قانون ۳ برنده، حمایت با قهوه و نصب PWA)؛ افزودن مودال تعاملی معرفی و نصب PWA مشابه Buy Me a Coffee؛ و افزودن نوار افقی ۴ دسته‌بندی اصلی بلافاصله زیر بخش معرفی (Hero) برای درک سریع موضوع سایت بدون نیاز به اسکرول.',
      en: 'Upgraded floating AI Assistant & Admin Copilot FAB to auto-compact into a sleek icon on scroll; redesigned Header Row 2 into a slim icon-driven utility strip in exact order (Quick Menu, minimal Language pills, Theme toggle icon, Region switch, icon-only Wishlist with badge, Rule of 3, Buy a Coffee, Install PWA); added interactive Install PWA modal with device benefits & install CTA; added dedicated top horizontal 4-category quick bar right beneath the Hero section.',
      tr: 'Kaydırma sırasında AI Asistan ve Admin Copilot butonunun kompakt ikona dönüşmesi; üst ikinci çubuğun şık ve ikon odaklı sıralamayla yenilenmesi (Hızlı Menü, Dil, Tema ikonu, Bölge, ikon Favoriler, 3 Kazanan, Kahve Ismarla, PWA Kur); Buy Me a Coffee tarzı etkileşimli PWA Kurulum penceresi; ve Hero bölümünün hemen altına 4 ana kategori hızlı erişim çubuğu eklendi.'
    }
  },
  {
    version: 'v3.7.6',
    date: '2026-11-24',
    changes: {
      fa: 'تبدیل بخش «نسخه اپلیکیشن و تاریخچه تغییرات» در ماژول ۸ پنل مدیریت به منوی آکاردئونی و جمع‌وجور (منوی اصلی بازشو + آکاردئون مجزا برای هر نسخه) جهت حذف شلوغی و اسکرول طولانی در موبایل و دسکتاپ.',
      en: 'Converted the Admin Module 8 Versioning & Changelog section into a compact nested accordion (collapsible master drawer + individual expandable release rows) to keep mobile and desktop views clean.',
      tr: 'Yönetim Paneli Modül 8 Sürüm Geçmişi bölümü, mobil ve masaüstünde uzun kaydırmayı önlemek için kompakt açılır akordeon menüye dönüştürüldü.'
    }
  },
  {
    version: 'v3.7.5',
    date: '2026-11-24',
    changes: {
      fa: 'جایگزینی ایمیل شخصی با ایمیل رسمی دامنه (hello@alchemistpicks.com) در کارت سازنده و دکمه پشتیبانی دستیار هوشمند؛ حذف لینک اینستاگرام غیرفعال و چیدمان یک‌دست و تمیز برای ۳ مسیر ارتباطی فعال (یوتیوب، تلگرام و ایمیل رسمی).',
      en: 'Replaced personal email with official domain email hello@alchemistpicks.com across Creator Card and AI Support Assistant; removed inactive Instagram link for a focused, balanced 3-channel contact layout (YouTube, Telegram, Official Email).',
      tr: 'Kişisel e-posta yerine resmi alan adı e-postası (hello@alchemistpicks.com) yapımcı kartı ve AI destek asistanına eklendi; aktif olmayan Instagram bağlantısı kaldırılarak 3 kanallı sade iletişim düzenine geçildi.'
    }
  },
  {
    version: 'v3.7.4',
    date: '2026-11-24',
    changes: {
      fa: 'افزودن معرفی واقعی، صمیمی و معتبر سازنده (کارشناسی‌ارشد IT، بیش از ۲۰ سال تجربه کامپیوتر، رسالت تحلیل و آموزش و نگاه انسان‌دوستانه) همراه با نشان‌های تخصصی در ۳ زبان؛ حذف دکمه تکراری قهوه از کارت سازنده؛ بازطراحی فوتر به یک نوار مینیمال، خلوت و بدون تکرار.',
      en: 'Added authentic founder bio & credential pills (M.Sc. in IT, 20+ years in computing, analysis/education & humanitarian mission) in FA/EN/TR; removed duplicate Coffee button from Creator Card; streamlined Footer into a clean, minimalist executive bar.',
      tr: 'Kurucu biyografisi ve uzmanlık rozetleri (IT Yüksek Lisans, 20+ yıl deneyim, analiz/eğitim ve insani misyon) 3 dilde eklendi; yapımcı kartındaki tekrar eden kahve butonu kaldırıldı; footer sade ve minimalist tek satırlı yapıya dönüştürüldü.'
    }
  },
  {
    version: 'v3.7.3',
    date: '2026-11-24',
    changes: {
      fa: 'جابه‌جایی دکمه «حمایت با قهوه» به پیش از دکمه «نصب PWA» در نوار ابزار هدر؛ ساده‌سازی و یکدست‌سازی عنوان دکمه دستیار پنل مدیریت در زبان فارسی به «دستیار مدیر»؛ افزودن نوار یادآور ظریف و محترمانه حمایت با قهوه در انتهای راهنماهای خرید و نتیجه آزمون ۳۰ ثانیه‌ای.',
      en: 'Moved Buy Me a Coffee pill ahead of Install PWA in the header utility bar; simplified Persian Admin Copilot button text to "دستیار مدیر"; added subtle post-value Buy Me a Coffee nudges at the bottom of Buying Guides and 30-Sec Setup Quiz results.',
      tr: 'Üst menüde Kahve Ismarla butonu PWA Kur butonunun önüne alındı; Farsça yönetim asistanı etiketi sadeleştirildi; Satın Alma Rehberleri ve 30 Sn Test sonuçlarının altına zarif destek hatırlatıcısı eklendi.'
    }
  },
  {
    version: 'v3.7.2',
    date: '2026-11-24',
    changes: {
      fa: 'یکپارچه‌سازی کامل نام برند به ALCHEMIST PICKS هم‌نام با دامنه رسمی alchemistpicks.com در هدر، فوتر، مانیفست PWA، متاتگ‌های سئو، JSON-LD، llms.txt، فاکتور PDF، گزارش‌های مالی و خروجی‌های پشتیبان در هر سه زبان؛ همراه با انتقال خودکار داده‌های ذخیره‌شده قبلی بدون هیچ‌گونه افت اطلاعات.',
      en: 'Complete brand unification to ALCHEMIST PICKS aligned with alchemistpicks.com across Header, Footer, PWA Manifest, SEO Meta/OG/JSON-LD, llms.txt, PDF Invoices, Financial Reports, Backup exports & all 3 languages, with automatic seamless migration of legacy localStorage data.',
      tr: 'Resmi alan adı alchemistpicks.com ile tam uyum için marka adı Header, Footer, PWA Manifest, SEO/JSON-LD, llms.txt, PDF fatura ve tüm 3 dilde ALCHEMIST PICKS olarak güncellendi; eski yerel veriler kayıpsız otomatik taşınır.'
    }
  },
  {
    version: 'v3.7.1',
    date: '2026-11-24',
    changes: {
      fa: 'حذف کامل پس‌زمینه و برداری‌سازی دقیق (SVG) لوگوی جدید عینک اختصاصی و جایگزینی آن به عنوان لوگو و آیکون اصلی AI Assistant و Admin Copilot در تمام بخش‌ها؛ به‌روزرسانی کامل دامنه رسمی سایت به alchemistpicks.com در متاتگ‌های سئو، اسکیما، sitemap.xml، llms.txt و لینک‌های اشتراک‌گذاری.',
      en: 'Removed background and vectorized the new custom glasses emblem into a crisp theme-adaptive SVG symbol across AI Assistant & Admin Copilot; migrated the official domain to alchemistpicks.com across SEO meta tags, hreflang, JSON-LD Schema, sitemap.xml, llms.txt, and share links.',
      tr: 'Yeni özel gözlük logosunun arka planı tamamen temizlenip temaya uyumlu vektör SVG olarak AI Assistant ve Admin Copilot bölümlerine entegre edildi; resmi alan adı tüm SEO, Schema, sitemap.xml, llms.txt ve paylaşım linklerinde alchemistpicks.com olarak güncellendi.'
    }
  },
  {
    version: 'v3.7.0',
    date: '2026-11-24',
    changes: {
      fa: 'تبدیل اختصاصی دکمه شناور در پنل مدیریت به «Admin Copilot»؛ گسترش آیکون اختصاصی عینک هوش مصنوعی در تمام بخش‌های هوشمند؛ افزودن زیرساخت و بخش حمایت مالی «Buy Me a Coffee» با رویکرد روان‌شناسی طراحی و لینک قابل ویرایش در ماژول ۸؛ افزودن سیستم تشخیص خودکار موقعیت مکانی بر اساس IP (ترکیه ← TR/ترکی، آمریکا ← US/انگلیسی، سایر مناطق ← Global/انگلیسی) با حفظ کامل دکمه‌های انتخاب دستی در هدر؛ بهینه‌سازی کارت محصولات و ویدیوهای یوتیوب (رفع شلوغی تایم‌ستپ و لوگو، افزودن آیکون‌های اختصاصی تلگرام و واتس‌اپ و نمایش استاندارد قیمت‌ها در همه ارزها).',
      en: 'Transformed floating AI button in Admin Panel into dedicated Admin Copilot; deployed custom AI Glasses vector icon across designated AI sections; added psychology-driven Buy Me a Coffee support experience (focal banner, header pill, impact modal & editable Module 8 URL); added automatic IP-based geolocation routing (TR->TR/tr, US->US/en, Other->Global/en) while keeping all manual header language/region buttons visible; optimized product & YouTube cards with crisp timestamps, Telegram/WhatsApp icons, and aligned multi-currency pricing.',
      tr: 'Yönetim panelindeki AI butonu özel Admin Copilot moduna dönüştürüldü; özel AI Gözlük SVG ikonu ilgili tüm yapay zeka alanlarına eklendi; psikolojik tasarım odaklı Buy Me a Coffee destek altyapısı ve Modül 8 link ayarı eklendi; üst menüdeki manuel seçicileri gizlemeden IP tabanlı otomatik konum/dil yönlendirmesi (TR->TR/tr, US->US/en, Diğer->Global/en) eklendi; ürün ve YouTube kartları Telegram/WhatsApp ikonları ve kusursuz para birimi hizalamasıyla yenilendi.'
    }
  },
  {
    version: 'v3.6.4',
    date: '2026-11-24',
    changes: {
      fa: 'استخراج دقیق فریم عینک اختصاصی پرتره سعید به عنوان لوگوی برداری SVG بدون پس‌زمینه (#alchemist-glasses-logo) برای دکمه شناور و پنجره دستیار هوشمند؛ افزودن حالت «دستیار و مربی مدیر (Admin Copilot)» برای تحلیل لحظه‌ای سود، انبار، سفارش‌های معلق، نیازهای بی‌پاسخ کاربران و آموزش گام‌به‌گام مدیریت پنل.',
      en: 'Extracted Saeed’s signature eyeglass frame from the brand portrait into a standalone transparent vector SVG (#alchemist-glasses-logo) for the AI Assistant widget; added Executive Admin Copilot & Business Coach mode with live store diagnostics (P&L, low stock, pending orders, unmet search demand) and step-by-step workflow coaching.',
      tr: 'Portre logosundaki gözlük çerçevesi şeffaf vektör SVG (#alchemist-glasses-logo) olarak ayrıştırılıp AI Asistan logosu yapıldı; canlı kâr, stok, bekleyen sipariş ve sonuçsuz arama analizi sunan Yönetici Asistanı ve İş Koçu modu eklendi.'
    }
  },
  {
    version: 'v3.6.3',
    date: '2026-11-24',
    changes: {
      fa: 'افزودن دستیار هوشمند جست‌وجو و پشتیبانی سایت (شناور در گوشه صفحه و متصل به کاتالوگ محصولات، راهنماها، سؤالات متداول و بخش «صداقت رادیکال»؛ با کارت‌های قابل کلیک محصول، چیپ‌های سؤال سریع، ثبت خودکار سؤالات بی‌پاسخ در آمار نیازهای کاربران و پنل مدیریت دانش دستیار + آماده اتصال به API ابری در ماژول ۸).',
      en: 'Added Offline-First AI Site Search & Support Assistant Widget (grounded in live catalog products, Radical Honesty disclosures, FAQs & Buying Guides; returns clickable product/guide cards, quick prompt chips, logs unanswered queries into Module 6 Unmet Demand analytics, and includes Admin Support Knowledge Base editor + cloud API endpoint hook in Module 8).',
      tr: 'Canlı ürün kataloğu, Radikal Dürüstlük notları ve rehberlere bağlı çevrimdışı AI Site Arama ve Destek Asistanı eklendi; tıklanabilir ürün kartları sunar, sonuçsuz soruları Modül 6’ya kaydeder ve Modül 8’de bilgi tabanı düzenleyici içerir.'
    }
  },
  {
    version: 'v3.6.2',
    date: '2026-11-24',
    changes: {
      fa: 'پشتیبانی کامل از لینک‌های مستقیم (#product-<id> و #guide-<id>) برای باز شدن آنی محصول یا راهنما هنگام کلیک از یوتیوب، تلگرام و اینستاگرام؛ افزودن «چک‌لیست پیش از خرید» و «جایگزین‌های هوشمند اقتصادی/حرفه‌ای» در پنجره جزئیات محصول؛ و افزودن دکمه «تولید متن آماده کپشن یوتیوب» با لینک‌های مستقیم در ماژول ۲ ادمین.',
      en: 'Added Deep-Link URL routing (#product-<id> & #guide-<id>) so links shared on YouTube, Telegram & Instagram open directly to that item; added Pre-Buy Verification Checklist & Smart Category Alternatives inside Product Detail modal; added one-click YouTube Video Description & Gear Links Generator in Admin Module 2.',
      tr: 'YouTube, Telegram ve Instagram paylaşımlarından doğrudan ürün veya rehber açan derin bağlantı (#product-<id> / #guide-<id>) yönlendirmesi, ürün detayında Satın Alma Öncesi Kontrol Listesi ve Akıllı Alternatifler ve Modül 2’de tek tıkla YouTube Açıklama Oluşturucu eklendi.'
    }
  },
  {
    version: 'v3.6.1',
    date: '2026-11-24',
    changes: {
      fa: 'افزودن استاندارد سئوی هوش مصنوعی (تولیدکننده خودکار فایل llms.txt در ماژول ۳ برای شناسایی دقیق سایت توسط Gemini، ChatGPT، Claude و Perplexity)، افزودن لایه ضدربات نامرئی (Honeypot) روی فرم‌های ثبت‌نام، سفارش و خبرنامه، و افزودن قابلیت ورود سریع کاربران با کد یک‌بارمصرف ایمیل (OTP) در پنجره ورود.',
      en: 'Added AI Search & LLM Discovery standard (one-click llms.txt generator in Module 3 SEO Studio for Gemini, ChatGPT, Claude & Perplexity), silent anti-spam Honeypot guards on public forms (Lead Magnet, Registration, Direct Checkout), and Email One-Time Code (OTP) login mode in the Auth modal.',
      tr: 'Yapay Zeka SEO standardı (Gemini, ChatGPT, Claude ve Perplexity için Modül 3’te tek tıkla llms.txt oluşturucu), genel formlarda sessiz anti-bot Honeypot koruması ve giriş penceresinde E-posta Tek Kullanımlık Kod (OTP) seçeneği eklendi.'
    }
  },
  {
    version: 'v3.6.0',
    date: '2026-11-24',
    changes: {
      fa: 'ارتقای سئو به استاندارد جهانی (اسکیمای کامل Product + Review + AggregateRating + FAQPage، متاتگ‌های Open Graph، Twitter/X و hreflang، امتیاز سلامت سئوی محصولات و دانلود آماده sitemap.xml و robots.txt)، افزودن بخش راهنماهای خرید و آموزش (Editorial Guides) + مدیریت آن در ادمین، افزودن سؤالات متداول (FAQ) و مقایسه‌گر دو به دو (Versus)، کارت‌های دسته‌بندی سریع و دکمه «خروجی نهایی index.html آماده آپلود روی هاست» در ماژول ۸.',
      en: 'Upgraded SEO to global enterprise standards (Product + Review + AggregateRating + FAQPage JSON-LD, Open Graph, Twitter/X Cards, hreflang, SEO Health Audit Score, one-click sitemap.xml & robots.txt generators), added Editorial Buying Guides & Tutorials section + Admin Guides CMS, Product FAQs & 2-Product Versus Comparator, Quick Pillar Cards, and One-Click Production index.html Bake/Export in Module 8.',
      tr: 'Küresel SEO standartları (Product + Review + AggregateRating + FAQPage JSON-LD, Open Graph, Twitter/X, hreflang, SEO Sağlık Puanı, tek tıkla sitemap.xml ve robots.txt indirme), Satın Alma Rehberleri bölümü + Yönetim CMS, Ürün SSS, İkili Karşılaştırıcı (Versus) ve Modül 8’de tek tıkla canlı index.html dışa aktarma eklendi.'
    }
  },
  {
    version: 'v3.5.2',
    date: '2026-11-24',
    changes: {
      fa: 'رفع کامل مشکل سیاه شدن صفحه در ماژول ۴ (کلیک و سفارش‌ها) و حذف جابه‌جایی افقی در حالت راست‌به‌چپ (RTL) با اصلاح نحوه مخفی‌سازی منوهای کشویی داخل جداول و افزودن محافظ خطا در رندر ماژول‌های ادمین.',
      en: 'Fixed black/blank screen & RTL horizontal shift in Admin Module 4 (Clicks & Orders) by hiding enhanced table selects cleanly with display:none and adding defensive guards in admin module rendering.',
      tr: 'Modül 4 (Tıklama ve Siparişler) siyah ekran ve RTL yatay kayma sorunu giderildi; tablo içi seçim kutuları ve yönetici modül korumaları iyileştirildi.'
    }
  },
  {
    version: 'v3.5.1',
    date: '2026-11-24',
    changes: {
      fa: 'فشرده‌سازی استاندارد دکمه ورود/ثبت‌نام و دکمه بازگشت به سایت به حالت آیکون‌محور در موبایل برای نمایش کامل نام برند در زبان‌های فارسی و ترکی، طراحی آیکون آواتار اختصاصی ALCHEMIST برای کاربران و مدیر، و قفل کامل عرض صفحه (overflow-x: clip) در پنل مدیریت و کاربری.',
      en: 'Compact icon-only Auth & Site buttons on mobile viewports so the full brand name stays clear across FA/EN/TR; custom Alchemist-branded SVG avatars for Members & Admin; strict horizontal viewport lock (overflow-x: clip) across Admin & Member panels.',
      tr: 'Mobilde tam marka adı görünürlüğü için kompakt ikon tabanlı Giriş ve Site butonları, Üyeler ve Yönetici için özel Alchemist SVG avatarları ve yönetim/üye panellerinde tam yatay ekran kilidi (overflow-x: clip) eklendi.'
    }
  },
  {
    version: 'v3.5.0',
    date: '2026-11-24',
    changes: {
      fa: 'افزودن موتور پیشنهاد هوشمند رفتاری (مشابه آمازون و دیجی‌کالا بر اساس جست‌وجو، فیلتر، بازدید و آزمون)، داشبورد تحلیل رفتار و نیازهای بی‌پاسخ کاربران در ماژول ۶، سیستم حسابداری کامل (سود خالص، بهای تمام‌شده، هزینه‌های جاری و گزارش PDF/CSV) + انبارداری و کسر خودکار موجودی در ماژول ۵، و رفع خطای لود نسخه ۳.۴.۰.',
      en: 'Added Smart Behavioral Recommendation Engine (Amazon/Digikala style live picks from searches, filters, views & quiz), Deep Behavioral & Zero-Result Demand Analytics in Module 6, Full Accounting (P&L, COGS, Operating Expenses, Net Profit, PDF/CSV Reports) & Warehouse Inventory Management in Module 5, and fixed v3.4.0 CSV syntax bug.',
      tr: 'Davranışsal Akıllı Öneri Motoru (Amazon tarzı canlı öneriler), Modül 6’da kullanıcı davranışları ve sonuçsuz aramalar analizi, Modül 5’te tam muhasebe (Net Kâr, COGS, gider defteri, PDF/CSV rapor) ve depo/stok yönetimi eklendi; v3.4.0 yükleme hatası giderildi.'
    }
  },
  {
    version: 'v3.4.0',
    date: '2026-11-24',
    changes: {
      fa: 'افزودن پنل کاربری کامل (سفارش‌های من، صدور فاکتور رسمی PDF، کتابخانه دیجیتال، علاقه‌مندی و نتیجه آزمون، ویرایش پروفایل و رمز عبور)، افزودن مدیریت کاربران ثبت‌نام‌شده در ماژول ۷ ادمین (تأیید/تعلیق، تغییر رمز SHA-256 و حذف)، بهینه‌سازی گوشی‌های تاشو (<=380px) و Safe-Area آیفون، و ارتقای فشرده‌سازی تصاویر محصول به کیفیت Retina (800px).',
      en: 'Added full Member Dashboard (My Orders, branded PDF Invoice generator, Digital Library, Wishlist & Quiz history, Profile & password settings), Admin User Management in Module 7 (Approve/Suspend, SHA-256 password reset, Delete), Foldable (<=380px) & iOS Safe-Area polish, and 800px Retina-ready image compression.',
      tr: 'Tam Üye Paneli (Siparişlerim, PDF Fatura oluşturucu, Dijital Kütüphane, Favori/Test geçmişi, Profil ayarları), Modül 7 Kullanıcı Yönetimi (Onayla/Askıya Al, SHA-256 şifre sıfırlama, Sil), katlanabilir telefon (<=380px) / Safe-Area uyumu ve 800px Retina görsel sıkıştırma eklendi.'
    }
  },
  {
    version: 'v3.3.1',
    date: '2026-11-24',
    changes: {
      fa: 'رفع کامل بهم‌ریختگی و بیرون‌زدگی بنر ادمین و هدر در صفحات موبایل، فشرده‌سازی هوشمند دکمه‌های هدر در حالت ورود، و حذف راهنمای عمومی ورود مدیر از پنجره لاگین برای حفظ کامل حریم Stealth Mode.',
      en: 'Fixed mobile Admin banner badge overflow & Header Row 1 squeezing on narrow viewports; removed public Admin credential hint from the Login modal for true Stealth Mode privacy.',
      tr: 'Mobil yönetim paneli üst kart taşması ve dar ekran başlık sıkışması tamamen giderildi; gerçek Gizli Mod (Stealth Mode) için genel giriş penceresindeki yönetici ipucu kaldırıldı.'
    }
  },
  {
    version: 'v3.3.0',
    date: '2026-11-24',
    changes: {
      fa: 'همگام‌سازی کامل تمامی عناصر مرورگر با تم سایت (جایگزینی منوهای کشویی سفید اندروید و مرورگر با کامپوننت اختصاصی همگام با ۳ تم، تنظیم color-scheme، اسکرول‌بار و autofill) و افزودن دکمه استاندارد «ورود / ثبت‌نام» در بالای هدر با پشتیبانی یکپارچه از حساب کاربری اعضا و ورود مستقیم مدیر (SHA-256).',
      en: 'Full browser UI theme synchronization (custom theme-synced dropdowns replacing native white OS/Android select dialogs, color-scheme, scrollbars & autofill) plus standard global "Sign In / Register" header button supporting both Member accounts and SHA-256 Admin login.',
      tr: 'Tüm tarayıcı arayüz öğeleri site temasıyla tam senkronize edildi (Android/tarayıcı beyaz açılır menüleri yerine 3 temayla uyumlu özel seçim menüsü, color-scheme, kaydırma çubuğu) ve üst menüye üye + SHA-256 yönetici girişini birleştiren standart "Giriş / Kayıt" butonu eklendi.'
    }
  },
  {
    version: 'v3.2.0',
    date: '2026-11-24',
    changes: {
      fa: 'افزودن فرم ویرایش کامل چندزبانه (فارسی/انگلیسی/ترکی) برای محصولات و ویدیوها، پشتیبانی از ۳ لینک منطقه‌ای مجزا (US/TR/Global)، آپلود و فشرده‌سازی خودکار تصاویر سبک محصول، صفحه جزئیات عمیق محصول، نمایش هوشمند ارزها (دلار/لیر/تومان)، قفل امنیتی SHA-256 و حالت مخفی پنل مدیریت (Stealth Mode)، و پشتیبان‌گیری و بازیابی کامل JSON.',
      en: 'Added full multilingual (FA/EN/TR) Edit & Create forms for products & videos, 3 separate regional links (US/TR/Global) per product, lightweight auto-compressed image uploads, Deep Product Detail view, Smart Currency Display (USD/TRY/IRT), SHA-256 Admin Security Lock & Stealth Mode, and full JSON Backup & Restore.',
      tr: 'Ürünler ve videolar için çok dilli (FA/EN/TR) tam düzenleme formları, ürün başına 3 ayrı bölge linki (US/TR/Global), hafif görsel yükleme, derin ürün detay sayfası, akıllı para birimi gösterimi (USD/TRY/IRT), SHA-256 yönetim kilidi, Gizli Mod (Stealth Mode) ve tam JSON yedekleme/geri yükleme eklendi.'
    }
  },
  {
    version: 'v3.1.0',
    date: '2026-11-23',
    changes: {
      fa: 'تبدیل تصویر پرتره به لوگوی برداری SVG بدون پس‌زمینه سفید، جایگذاری به عنوان لوگو و فاوایکون در کل سایت، پنل مدیریت و مانیفست PWA، و افزودن سیستم ورژن‌گذاری و تاریخچه تغییرات.',
      en: 'Converted portrait to background-free vector SVG logo, deployed as unified logo, adaptive favicon & PWA manifest icon across storefront and admin, and added semantic versioning & changelog.',
      tr: 'Portre fotoğrafı beyaz arka plansız vektör SVG logoya dönüştürüldü; tüm site, yönetim paneli, favicon ve PWA manifest ikonlarına eklendi; sürüm takibi ve değişiklik geçmişi oluşturuldu.'
    }
  },
  {
    version: 'v3.0.0',
    date: '2026-11-22',
    changes: {
      fa: 'نسخه پایه کامل PWA تک‌فایلی شامل ۳ تم اختصاصی، ۳ زبان (FA/EN/TR)، قانون ۳ برنده، آزمون ۳۰ ثانیه‌ای و مرکز مدیریت ۸ ماژوله.',
      en: 'Complete single-file PWA baseline with 3 signature themes, 3 languages (FA/EN/TR), Rule of 3 Winners, 30-sec quiz & 8-module live Admin Center.',
      tr: '3 tema, 3 dil (FA/EN/TR), 3 Kazanan Kuralı, 30 sn test ve 8 modüllü canlı Yönetim Paneli ile temel tek dosyalı PWA sürümü.'
    }
  }
];
const STORAGE_KEY = 'alchemist_picks_pwa_v3';
const LEGACY_STORAGE_KEY = 'alchemist_gear_pwa_v3';

/* __DEFAULT_STATE_START__ */
function getDefaultState() {
  return {"lang":"fa","theme":"obsidian-gold","region":"Global","products":[{"image":"","specs":null,"faqs":null,"sku":"AG-101","costPrice":0,"stock":999,"lowStockAlert":5,"id":"p-perplexity","category":"ai","mode":"affiliate","award":"overall","price":20,"rating":4.9,"network":"PartnerStack","commissionPct":20,"art":"ai","url":"https://www.perplexity.ai/?ref=alchemistpicks","quizTags":["ai","low","home","mobile"],"title":{"fa":"Perplexity Pro — موتور تحقیق هوشمند","en":"Perplexity Pro — AI Research Engine","tr":"Perplexity Pro — Yapay Zeka Araştırma Motoru"},"subtitle":{"fa":"جست‌وجوی زنده با منبع دقیق، سوئیچ بین مدل‌های برتر و خلاصه‌سازی PDF در چند ثانیه.","en":"Live web citations, multi-model switching, and instant PDF synthesis.","tr":"Canlı kaynaklı arama, çoklu model geçişi ve saniyeler içinde PDF özeti."},"honesty":{"fa":"اگر فقط برای چت ساده روزمره یا کدنویسی سنگین می‌خواهید، نسخه رایگان یا ابزارهای اختصاصی کدنویسی به‌صرفه‌تر است.","en":"Skip if you only need casual chat or heavy IDE coding—free tiers or dedicated code editors fit better.","tr":"Sadece günlük sohbet veya yoğun kodlama arıyorsanız ücretsiz sürüm veya kod editörleri daha uygundur."},"bestFor":{"fa":"پژوهشگران، تولیدکنندگان محتوا و تحلیل‌گران","en":"Researchers, creators & analysts","tr":"Araştırmacılar ve içerik üreticileri"},"urls":{"US":"https://www.perplexity.ai/?ref=alchemistpicks","TR":"https://www.perplexity.ai/?ref=alchemistpicks","Global":"https://www.perplexity.ai/?ref=alchemistpicks"},"regions":{"US":{"enabled":true,"url":"https://www.perplexity.ai/?ref=alchemistpicks","price":null,"stock":999,"shippingNote":""},"TR":{"enabled":true,"url":"https://www.perplexity.ai/?ref=alchemistpicks","price":null,"stock":999,"shippingNote":""},"Global":{"enabled":true,"url":"https://www.perplexity.ai/?ref=alchemistpicks","price":null,"stock":999,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-102","costPrice":0,"stock":999,"lowStockAlert":5,"id":"p-cursor","category":"ai","mode":"affiliate","award":"pro","price":20,"rating":4.9,"network":"Direct Partner","commissionPct":18,"art":"desk","url":"https://www.cursor.com/?via=alchemistpicks","quizTags":["ai","mid","home"],"title":{"fa":"Cursor AI Pro — محیط توسعه هوشمند","en":"Cursor AI Pro — AI-Native Code Studio","tr":"Cursor AI Pro — Yapay Zeka Kod Stüdyosu"},"subtitle":{"fa":"بازنویسی چندفایلی پروژه، درک کامل معماری کد و افزایش ۳ برابری سرعت ساخت اپلیکیشن.","en":"Multi-file edits, full codebase awareness, and 3x faster app shipping.","tr":"Çoklu dosya düzenleme, tam kod tabanı anlayışı ve 3 kat hızlı geliştirme."},"honesty":{"fa":"اگر هیچ تجربه‌ای در کدنویسی ندارید، ممکن است کنترل تغییرات کد برایتان گیج‌کننده باشد.","en":"Not ideal if you never touch code—no-code builders will be less intimidating.","tr":"Hiç kodlama deneyiminiz yoksa kod değişikliklerini yönetmek zor gelebilir."},"bestFor":{"fa":"برنامه‌نویسان و سازندگان محصول دیجیتال","en":"Developers & indie makers","tr":"Geliştiriciler ve dijital ürün kurucuları"},"urls":{"US":"https://www.cursor.com/?via=alchemistpicks","TR":"https://www.cursor.com/?via=alchemistpicks","Global":"https://www.cursor.com/?via=alchemistpicks"},"regions":{"US":{"enabled":true,"url":"https://www.cursor.com/?via=alchemistpicks","price":null,"stock":999,"shippingNote":""},"TR":{"enabled":true,"url":"https://www.cursor.com/?via=alchemistpicks","price":null,"stock":999,"shippingNote":""},"Global":{"enabled":true,"url":"https://www.cursor.com/?via=alchemistpicks","price":null,"stock":999,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-103","costPrice":0,"stock":999,"lowStockAlert":5,"id":"p-mv7","category":"creator","mode":"affiliate","award":"overall","price":279,"rating":4.8,"network":"Amazon Associates","commissionPct":6,"art":"mic","url":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20","quizTags":["creator","high","studio","home"],"title":{"fa":"میکروفون Shure MV7+ (USB-C / XLR)","en":"Shure MV7+ Podcast & Studio Mic","tr":"Shure MV7+ Podcast ve Stüdyo Mikrofonu"},"subtitle":{"fa":"حذف نویز هوشمند در اتاق‌های بدون آکوستیک با خروجی همزمان USB-C و XLR.","en":"Real-time denoiser for untreated rooms with dual USB-C and XLR outputs.","tr":"Akustiksiz odalarda akıllı gürültü engelleme ve çift USB-C / XLR çıkışı."},"honesty":{"fa":"اگر بودجه زیر ۱۰۰ دلار دارید یا خارج از اتاق ضبط می‌کنید، میکروفون یقه بی‌سیم انتخاب منطقی‌تری است.","en":"Skip if your budget is under $100 or you film outdoors—get a compact wireless lav mic instead.","tr":"Bütçeniz 100$ altındaysa veya dış mekan çekimi yapıyorsanız kablosuz yaka mikrofonu alın."},"bestFor":{"fa":"یوتیوبرها، پادکسترها و مدرسان آنلاین","en":"YouTubers, podcasters & educators","tr":"YouTuberlar ve podcast yayıncıları"},"urls":{"US":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20","TR":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20","Global":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20"},"regions":{"US":{"enabled":true,"url":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""},"TR":{"enabled":true,"url":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""},"Global":{"enabled":true,"url":"https://www.amazon.com/dp/B0CTJ74821?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-104","costPrice":0,"stock":999,"lowStockAlert":5,"id":"p-elgato","category":"creator","mode":"affiliate","award":"budget","price":129,"rating":4.7,"network":"Amazon Associates","commissionPct":6,"art":"light","url":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20","quizTags":["creator","mid","home","studio"],"title":{"fa":"نور رومیزی Elgato Key Light Air","en":"Elgato Key Light Air Studio LED","tr":"Elgato Key Light Air Stüdyo Işığı"},"subtitle":{"fa":"نور نرم بدون خیرگی چشم با کنترل دقیق دمای رنگ از طریق گوشی و کامپیوتر.","en":"Eye-friendly soft diffused lighting with Wi-Fi color temperature control.","tr":"Göz yormayan yumuşak difüzör ışık ve uygulama üzerinden renk sıcaklığı kontrolü."},"honesty":{"fa":"برای نورپردازی استودیوهای بزرگ و فاصله بیش از ۲ متر، قدرت خروجی آن کافی نیست.","en":"Not bright enough for large rooms or camera setups farther than 2 meters.","tr":"Büyük stüdyolar ve 2 metreden uzak çekimler için ışık gücü yetersiz kalabilir."},"bestFor":{"fa":"میز کار خانگی، استریم و جلسات ویدیویی","en":"Desk setups, streaming & video calls","tr":"Ev stüdyosu, yayın ve video toplantılar"},"urls":{"US":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20","TR":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20","Global":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20"},"regions":{"US":{"enabled":true,"url":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""},"TR":{"enabled":true,"url":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""},"Global":{"enabled":true,"url":"https://www.amazon.com/dp/B082QHRZFW?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-105","costPrice":0,"stock":999,"lowStockAlert":5,"id":"p-anker","category":"smart","mode":"affiliate","award":"budget","price":89,"rating":4.9,"network":"Amazon Associates","commissionPct":5,"art":"charger","url":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20","quizTags":["smart","low","mobile","home"],"title":{"fa":"شارژر رومیزی Anker Prime 100W GaN","en":"Anker Prime 100W GaN Compact Charger","tr":"Anker Prime 100W GaN Kompakt Şarj Cihazı"},"subtitle":{"fa":"شارژ همزمان مک‌بوک، گوشی پرچمدار و تبلت با ابعاد جیبی و محافظ حرارتی ActiveShield.","en":"Powers laptop, flagship phone, and tablet simultaneously in a pocket-sized body.","tr":"Laptop, amiral gemisi telefon ve tableti cep boyutunda aynı anda hızla şarj eder."},"honesty":{"fa":"اگر فقط یک گوشی دارید و سفر نمی‌روید، شارژر ۴۵ واتی ارزان‌تر کارتان را کاملاً راه می‌اندازد.","en":"Overkill if you only charge one phone at home—a basic 45W adapter saves money.","tr":"Sadece tek telefon şarj ediyorsanız standart 45W adaptör çok daha ekonomiktir."},"bestFor":{"fa":"مسافران، فریلنسرها و کاربران چنددیوایس","en":"Travelers & multi-device users","tr":"Gezginler ve çoklu cihaz kullanıcıları"},"urls":{"US":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20","TR":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20","Global":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20"},"regions":{"US":{"enabled":true,"url":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""},"TR":{"enabled":true,"url":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""},"Global":{"enabled":true,"url":"https://www.amazon.com/dp/B0C4DGBHY2?tag=alchemistpicks-20","price":null,"stock":999,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-106","costPrice":0,"stock":999,"lowStockAlert":5,"id":"p-ring","category":"smart","mode":"affiliate","award":"pro","price":349,"rating":4.6,"network":"Impact Tech","commissionPct":10,"art":"ring","url":"https://ouraring.com/?utm_source=alchemistpicks","quizTags":["smart","high","mobile"],"title":{"fa":"حلقه هوشمند Oura Ring Gen 4","en":"Oura Ring Gen 4 Titanium Tracker","tr":"Oura Ring Gen 4 Akıllı Yüzük"},"subtitle":{"fa":"پایش دقیق خواب، ریکاوری و استرس بدون صفحه نمایش مزاحم با شارژدهی ۷ روزه.","en":"Screen-free sleep, readiness, and HRV tracking with 7-day battery life.","tr":"Ekransız, 7 gün pilli gelişmiş uyku, toparlanma ve stres takibi."},"honesty":{"fa":"نیازمند اشتراک ماهانه است و برای تمرینات سنگین وزنه‌برداری خط و خش می‌گیرد.","en":"Requires a monthly membership fee and scratches easily during heavy barbell lifting.","tr":"Aylık abonelik gerektirir ve ağır ağırlık antrenmanlarında çizilebilir."},"bestFor":{"fa":"مدیران، ورزشکاران و علاقه‌مندان به بهینه‌سازی خواب","en":"Executives & sleep-optimization enthusiasts","tr":"Uyku ve sağlık verisi takipçileri"},"urls":{"US":"https://ouraring.com/?utm_source=alchemistpicks","TR":"https://ouraring.com/?utm_source=alchemistpicks","Global":"https://ouraring.com/?utm_source=alchemistpicks"},"regions":{"US":{"enabled":true,"url":"https://ouraring.com/?utm_source=alchemistpicks","price":null,"stock":999,"shippingNote":""},"TR":{"enabled":true,"url":"https://ouraring.com/?utm_source=alchemistpicks","price":null,"stock":999,"shippingNote":""},"Global":{"enabled":true,"url":"https://ouraring.com/?utm_source=alchemistpicks","price":null,"stock":999,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-107","costPrice":18,"stock":18,"lowStockAlert":5,"id":"p-blueprint-kit","category":"comparisons","mode":"direct","award":"overall","price":39,"rating":5,"network":"ALCHEMIST Direct","commissionPct":100,"art":"compare","url":"#direct-checkout","quizTags":["ai","creator","low","home","studio"],"title":{"fa":"پکیج تخصصی ماتریس انتخاب ستاپ کیمیاگر (نسخه ۲۰۲۶)","en":"Alchemist 2026 Gear Matrix & Workflow Kit","tr":"Alchemist 2026 Ekipman Matrisi ve İş Akışı Paketi"},"subtitle":{"fa":"مقایسه عددی ۶۰ گجت و ابزار هوش مصنوعی + قالب نوشن مدیریت پروژه و بودجه‌بندی خرید.","en":"Data-backed matrix of 60+ tools & gear plus Notion setup planner templates.","tr":"60+ araç ve ekipmanın veriye dayalı matrisi + Notion kurulum şablonları."},"honesty":{"fa":"این یک پکیج دیجیتال آموزشی و مقایسه‌ای است؛ اگر صرفاً دنبال خرید سخت‌افزار فیزیکی هستید نیازی به آن ندارید.","en":"This is a digital blueprint & comparison kit—skip if you only want physical hardware.","tr":"Dijital rehber ve karşılaştırma paketidir; sadece fiziksel ürün arıyorsanız gerek yoktur."},"bestFor":{"fa":"کسانی که می‌خواهند قبل از هزینه بالا بهترین ستاپ را بچینند","en":"Smart buyers planning a full setup upgrade","tr":"Yüksek bütçe harcamadan önce plan yapanlar"},"urls":{"US":"#direct-checkout","TR":"#direct-checkout","Global":"#direct-checkout"},"regions":{"US":{"enabled":true,"url":"#direct-checkout","price":null,"stock":6,"shippingNote":""},"TR":{"enabled":true,"url":"#direct-checkout","price":null,"stock":6,"shippingNote":""},"Global":{"enabled":true,"url":"#direct-checkout","price":null,"stock":6,"shippingNote":""}}},{"image":"","specs":null,"faqs":null,"sku":"AG-108","costPrice":67,"stock":18,"lowStockAlert":5,"id":"p-creator-box","category":"creator","mode":"direct","award":"pro","price":149,"rating":4.9,"network":"ALCHEMIST Direct","commissionPct":100,"art":"kit","url":"#direct-checkout","quizTags":["creator","smart","mid","mobile","studio"],"title":{"fa":"کیف نظم‌دهنده و کیت کابل حرفه‌ای Alchemist Desk Kit","en":"Alchemist Executive Cable & Creator Desk Kit","tr":"Alchemist Profesyonel Masa ve Kablo Organizer Kiti"},"subtitle":{"fa":"کیف ضدضربه مگنتی + کابل ۲۴۰ واتی بافته + آداپتور کارت‌خوان SD/USB-C پرسرعت.","en":"Magnetic hard-shell organizer, 240W braided cable & high-speed SD/USB-C hub.","tr":"Manyetik sert çanta, 240W örgülü kablo ve yüksek hızlı SD/USB-C okuyucu."},"honesty":{"fa":"اگر همیشه پشت یک میز ثابت هستید و تجهیزاتتان را جابه‌جا نمی‌کنید، کیت پرتابل برایتان اضافی است.","en":"Unnecessary if your gear stays permanently plugged into one fixed desk.","tr":"Ekipmanlarınız hep sabit masada duruyorsa taşınabilir organizer gereksiz olabilir."},"bestFor":{"fa":"تولیدکنندگان محتوای سیار و عاشقان نظم میز کار","en":"Mobile creators & minimalist desk lovers","tr":"Mobil içerik üreticileri ve düzen tutkunları"},"urls":{"US":"#direct-checkout","TR":"#direct-checkout","Global":"#direct-checkout"},"regions":{"US":{"enabled":true,"url":"#direct-checkout","price":null,"stock":6,"shippingNote":""},"TR":{"enabled":true,"url":"#direct-checkout","price":null,"stock":6,"shippingNote":""},"Global":{"enabled":true,"url":"#direct-checkout","price":null,"stock":6,"shippingNote":""}}}],"videos":[{"id":"v-1","duration":"12:48","url":"https://youtube.com/@saeedaialchemist","linkedProducts":["p-mv7","p-elgato"],"title":{"fa":"چطور با اتاق معمولی صدای استودیویی و تصویر سینمایی بگیریم؟","en":"Studio Audio & Clean Lighting in an Untreated Room","tr":"Akustiksiz Odada Stüdyo Sesi ve Temiz Işık Kurulumu"}},{"id":"v-2","duration":"09:35","url":"https://youtube.com/@saeedaialchemist","linkedProducts":["p-perplexity","p-cursor"],"title":{"fa":"مقایسه واقعی ابزارهای هوش مصنوعی ۲۰۲۶: کدام اشتراک ارزش دارد؟","en":"2026 AI Stack Showdown: Which Subscriptions Are Worth It?","tr":"2026 Yapay Zeka Araçları Karşılaştırması: Hangisi Değer?"}},{"id":"v-3","duration":"10:15","url":"https://youtube.com/@saeedaialchemist","linkedProducts":["p-anker","p-ring","p-creator-box"],"title":{"fa":"گجت‌های هوشمند روزمره که واقعاً در کیف من ماندگار شدند","en":"Everyday Smart Tech That Actually Stayed in My Bag","tr":"Çantamda Gerçekten Kalan Günlük Akıllı Teknoloji Ürünleri"}}],"wishlist":["p-perplexity","p-mv7"],"clicks":[{"id":"AG-910421","productId":"p-mv7","region":"US","country":"US","device":"Mobile","os":"Android","status":"confirmed","commission":16.74,"network":"Amazon Associates","ts":"2026-11-22 14:20"},{"id":"AG-910538","productId":"p-perplexity","region":"Global","country":"IR","device":"Desktop","os":"Windows","status":"confirmed","commission":4,"network":"PartnerStack","ts":"2026-11-22 18:05"},{"id":"AG-910612","productId":"p-ring","region":"TR","country":"TR","device":"Mobile","os":"iOS","status":"pending","commission":34.9,"network":"Impact Tech","ts":"2026-11-23 09:42"},{"id":"AG-910744","productId":"p-anker","region":"US","country":"US","device":"Tablet","os":"iOS","status":"pending","commission":4.45,"network":"Amazon Associates","ts":"2026-11-23 11:15"},{"id":"AG-910819","productId":"p-cursor","region":"Global","country":"IR","device":"Desktop","os":"macOS","status":"confirmed","commission":3.6,"network":"Direct Partner","ts":"2026-11-23 13:50"}],"orders":[{"region":"Global","lang":"fa","id":"ORD-5021","productId":"p-blueprint-kit","customer":"آرمان رضایی","email":"arman@studio.io","qty":1,"total":39,"status":"confirmed","note":"ارسال فوری لینک دانلود","ts":"2026-11-22 20:10"},{"region":"TR","lang":"fa","id":"ORD-5022","productId":"p-creator-box","customer":"Elif Kaya","email":"elif.kaya@mail.tr","qty":1,"total":149,"status":"shipped","note":"Istanbul / Kadikoy","ts":"2026-11-23 10:05"}],"users":[],"currentUser":null,"lastQuizIds":[],"expenses":[{"id":"exp-1","title":"هاست، دامنه و ابزارهای AI","category":"Operations","amount":24,"date":"2026-11-20"},{"id":"exp-2","title":"پروموشن و تولید محتوای یوتیوب","category":"Marketing","amount":35,"date":"2026-11-22"}],"behavior":{"searches":[{"q":"میکروفون","count":4,"zeroResult":false,"ts":"2026-11-23 11:20"},{"q":"هوش مصنوعی","count":3,"zeroResult":false,"ts":"2026-11-23 15:05"},{"q":"دوربین ولاگ سونی","count":2,"zeroResult":true,"ts":"2026-11-24 09:10"}],"catViews":{"ai":5,"creator":7,"smart":3,"comparisons":2},"prodViews":{"p-mv7":6,"p-perplexity":5,"p-anker":3,"p-blueprint-kit":4},"activityLog":[{"type":"search","label":"میکروفون","ts":"2026-11-23 11:20"},{"type":"view","label":"Shure MV7+","ts":"2026-11-23 11:22"},{"type":"search","label":"دوربین ولاگ سونی (0)","ts":"2026-11-24 09:10"}],"heatmap":{"hero":14,"top_categories":19,"recommendations":11,"catalog_cards":28,"guides":9,"videos":15,"lead_magnet":6,"coffee_support":7,"ai_assistant":19}},"leads":[{"interest":"creator","welcomeSent":true,"email":"sara.creator@gmail.com","lang":"fa","ts":"2026-11-21 16:40"},{"interest":"smart","welcomeSent":true,"email":"mert.tech@outlook.com","lang":"tr","ts":"2026-11-22 11:25"},{"interest":"ai","welcomeSent":true,"email":"alex.dev@proton.me","lang":"en","ts":"2026-11-23 08:15"}],"securityLogs":[],"crmCampaigns":[],"reportLogs":[],"notifications":[{"id":"n-1","read":false,"text":{"fa":"فروش جدید افیلیت برای Shure MV7+ با کمیسیون $16.74 تایید شد.","en":"Affiliate sale confirmed for Shure MV7+ ($16.74 commission).","tr":"Shure MV7+ için $16.74 komisyonlu affiliate satışı onaylandı."},"ts":"2h"},{"id":"n-2","read":false,"text":{"fa":"سفارش مستقیم جدید #ORD-5022 ثبت و آماده پردازش است.","en":"New direct order #ORD-5022 received.","tr":"Yeni doğrudan sipariş #ORD-5022 alındı."},"ts":"5h"},{"id":"n-3","read":false,"text":{"fa":"کاربر جدید در لیست Lead Magnet عضو شد.","en":"New subscriber joined the Lead Magnet CRM.","tr":"Lead Magnet listesine yeni abone katıldı."},"ts":"8h"}],"guides":[{"id":"g-1","category":"ai","readTime":"5","linkedProductId":"p-perplexity","title":{"fa":"راهنمای جامع انتخاب بهترین هوش مصنوعی ۲۰۲۶: پژوهش، کدنویسی یا تولید محتوا؟","en":"2026 AI Stack Buyer Guide: Research, Coding, or Content Creation?","tr":"2026 Yapay Zeka Seçim Rehberi: Araştırma, Kodlama mı İçerik Üretimi mi?"},"summary":{"fa":"به جای پرداخت چندین اشتراک ماهانه، ببینید دقیقاً کدام ابزار هوش مصنوعی برای جریان کاری روزانه شما بیشترین بازدهی را دارد.","en":"Stop paying for overlapping subscriptions—see which AI engine fits your exact daily workflow.","tr":"Birden fazla aboneliğe para ödemek yerine iş akışınıza en uygun yapay zeka aracını seçin."},"body":{"fa":"بسیاری از کاربران همزمان چند اشتراک هوش مصنوعی می‌خرند در حالی که ۸۰٪ نیازشان با یک ابزار دقیق حل می‌شود. اگر کار شما تحقیق، تحلیل مقاله و جست‌وجوی منبع‌دار است، Perplexity Pro بهترین گزینه است. اما اگر در حال ساخت اپلیکیشن و ویرایش پروژه‌های چندفایلی هستید، Cursor AI Pro سرعت شما را چند برابر می‌کند. قانون طلایی کیمیاگر: همیشه ابتدا نسخه رایگان را تست کنید و فقط زمانی اشتراک بخرید که محدودیت روزانه واقعاً سرعت کارتان را می‌گیرد.","en":"Most creators overpay for multiple AI subscriptions when one focused tool covers 80% of daily needs. Choose Perplexity Pro for cited live research and synthesis, or Cursor AI Pro for multi-file software shipping. Alchemist Rule: test free tiers first and upgrade only when daily limits slow down real output.","tr":"Çoğu kullanıcı günlük ihtiyacının %80’ini tek bir araçla çözebilecekken birden fazla aboneliğe ödeme yapar. Kaynaklı araştırma için Perplexity Pro, çoklu dosya yazılım geliştirme için Cursor AI Pro en doğru seçimdir."}},{"id":"g-2","category":"creator","readTime":"6","linkedProductId":"p-mv7","title":{"fa":"چطور در یک اتاق معمولی بدون آکوستیک، صدای استودیویی و تصویر حرفه‌ای ضبط کنیم؟","en":"How to Get Studio Audio & Clean Lighting in an Untreated Room","tr":"Akustiksiz Bir Odada Stüdyo Sesi ve Temiz Işık Nasıl Elde Edilir?"},"summary":{"fa":"قبل از هزینه کردن برای پنل‌های آکوستیک گران، این ۳ اصل فیزیکی صدا و نور را روی میز کارتان اجرا کنید.","en":"Before buying expensive foam panels, apply these 3 acoustic and lighting rules at your desk.","tr":"Pahalı akustik paneller almadan önce masanızda bu 3 temel ses ve ışık kuralını uygulayın."},"body":{"fa":"بزرگ‌ترین اشتباه یوتیوبرهای تازه‌کار خرید دوربین گران‌قیمت در اتاق پر از پژواک است. مخاطب تصویر متوسط را تحمل می‌کند اما صدای بد را در ۵ ثانیه می‌بندد. استفاده از میکروفون داینامیک نزدیک به دهان (مثل Shure MV7+ یا میکروفون‌های بی‌سیم نسل جدید DJI) همراه با یک نور نرم با زاویه ۴۵ درجه (مثل Elgato Key Light Air) کیفیت ویدیوهای شما را به سطح استودیوهای حرفه‌ای می‌رساند.","en":"The biggest beginner mistake is buying an expensive camera in an echoey room. Viewers forgive average video, but click away from bad audio in 5 seconds. Pair a close-range dynamic mic (like Shure MV7+) with a soft 45-degree key light (like Elgato Key Light Air) for instant studio authority.","tr":"Yeni başlayanların en büyük hatası yankılı bir odada pahalı kamera almaktır. İzleyiciler ortalama görüntüyü affeder ama kötü seste 5 saniyede videoyu kapatır. Yakın mesafeli dinamik mikrofon ve 45 derecelik yumuşak ışık ile stüdyo kalitesi yakalayın."}},{"id":"g-3","category":"smart","readTime":"4","linkedProductId":"p-anker","title":{"fa":"ستاپ سبک سفر و کار از راه دور: چگونه کل تجهیزات شارژ را در یک کیف جیبی جمع کنیم؟","en":"Minimalist Remote Work & Travel Power Kit Guide","tr":"Minimalist Uzaktan Çalışma ve Seyahat Şarj Kiti Rehberi"},"summary":{"fa":"خداحافظی با آداپتورهای سنگین و کابل‌های درهم در سفرهای کاری و دانشجویی.","en":"Replace bulky laptop bricks and tangled cables with one compact GaN power hub.","tr":"Ağır adaptörlere ve karışık kablolara tek bir kompakt GaN şarj merkeziyle veda edin."},"body":{"fa":"وقتی بین خانه، دانشگاه، کافه و سفر در حرکت هستید، وزن کیف شما مستقیماً روی انرژی روزانه‌تان اثر می‌گذارد. یک شارژر ۱۰۰ واتی GaN با سه خروجی همزمان، کل شارژرهای مک‌بوک، گوشی و پاوربانک را جایگزین می‌کند و دمای کاری بسیار پایین‌تری دارد.","en":"When moving between home, campus, cafes, and flights, bag weight drains your energy. A single 100W multi-port GaN charger replaces separate laptop and phone bricks while running cooler and safer.","tr":"Ev, kampüs, kafe ve seyahat arasında hareket ederken çanta ağırlığı enerjinizi etkiler. Tek bir 100W GaN şarj cihazı laptop ve telefon adaptörlerinin tamamının yerini alır."}}],"seo":{"domain":"https://alchemistpicks.com","title":"ALCHEMIST PICKS | مرجع ابزارهای هوش مصنوعی و تجهیزات تولید محتوا","description":"مرجع تخصصی انتخاب، مقایسه و خرید ابزارهای هوش مصنوعی، تجهیزات تولید محتوا و گجت‌های هوشمند روزمره با قانون ۳ برنده و صداقت رادیکال."},"geoAutoDetected":false,"manualLocaleOverride":false,"detectedCountry":"","settings":{"defaultTheme":"obsidian-gold","customDisclosure":"","coffeeUrl":"https://buymeacoffee.com/saeedaialchemist","coffeeLinks":{"mainUrl":"https://buymeacoffee.com/saeedaialchemist","headerUrl":"","footerUrl":"","tier1Url":"","tier2Url":"","tier3Url":"","headerAction":"modal","footerAction":"modal"},"geoAutoEnabled":true,"currencyMode":"auto","rates":{"TRY":34.5,"IRT":70000},"taxRate":15,"autoReport":{"enabled":false,"email":"hello@alchemistpicks.com","frequency":"weekly","lastSent":""},"crmAutoEmail":{"enabled":true,"subject":{"fa":"هدیه رایگان ALCHEMIST PICKS — چک‌لیست طلایی ۲۰۲۶","en":"Your Free ALCHEMIST PICKS 2026 Blueprint Inside","tr":"ALCHEMIST PICKS 2026 Ücretsiz Kurulum Rehberiniz Hazır"},"body":{"fa":"سلام دوست عزیز! از عضویت شما در ALCHEMIST PICKS سپاسگزاریم. لیست ابزارهای هوش مصنوعی، تجهیزات تست‌شده بدون اسپانسر و تخفیف‌های منطقه‌ای شما آماده استفاده است.","en":"Welcome to ALCHEMIST PICKS! Your curated 2026 AI & Creator blueprint with unsponsored Radical Honesty picks is ready.","tr":"ALCHEMIST PICKS’a hoş geldiniz! Sponsorsuz ve radikal dürüstlükle seçilmiş 2026 ekipman rehberiniz hazır."}},"autoBackup":{"enabled":true,"frequency":"daily","lastRun":"2026-11-28T07:09:08.898Z"},"security":{"lockEnabled":true,"stealthMode":false,"passwordHash":"c039b727b93c729752da81af54994f838de4040ea56e881a55cec7af0b34e3f9"},"assistantKb":{"cloudEndpoint":"","buyingHelp":{"fa":"محصولات دارای برچسب «افیلیت هوشمند» بر اساس منطقه انتخابی شما (US / TR / Global) به فروشگاه رسمی متصل می‌شوند و هیچ هزینه اضافی ندارند. محصولات «خرید مستقیم» نیز از طریق فرم سفارش سایت ثبت و فاکتور PDF صادر می‌شود.","en":"Items marked \"Smart Affiliate\" route automatically to official stores for your selected region (US / TR / Global) at zero extra cost. \"Direct Store\" items checkout right here with an instant PDF invoice.","tr":"\"Akıllı Affiliate\" ürünleri seçtiğiniz bölgeye (US / TR / Global) göre ek maliyet olmadan resmi mağazalara yönlendirilir. \"Doğrudan Satış\" ürünleri ise anında PDF fatura ile buradan sipariş edilir."},"pwaHelp":{"fa":"برای نصب آفلاین PWA: در اندروید منوی سه‌نقطه مرورگر را بزنید و Add to Home screen / Install app را انتخاب کنید. در آیفون دکمه Share را بزنید و Add to Home Screen را انتخاب کنید.","en":"To install offline PWA: on Android tap browser menu (⋮) -> \"Install app\" or \"Add to Home screen\". On iPhone/iPad tap Share -> \"Add to Home Screen\".","tr":"Çevrimdışı PWA kurulumu için: Android’de tarayıcı menüsü (⋮) -> \"Uygulamayı yükle\", iPhone/iPad’de Paylaş -> \"Ana Ekrana Ekle\" seçeneğini kullanın."}},"autoThemeByTime":true,"autoThemeDayStart":6,"autoThemeNightStart":19,"autoThemeNightTheme":"obsidian-gold"},"manualThemeOverride":false,"manualLangOverride":false,"manualRegionOverride":false,"geoSource":"","geoEngineVersion":2};
}
/* __DEFAULT_STATE_END__ */
