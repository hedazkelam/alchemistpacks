# ALCHEMIST PICKS — Modular Executive PWA (`v4.1.0`)

Production-ready, zero-build modular Progressive Web App for **alchemistpicks.com**.

## Project Structure

```text
/
├── index.html                 # Main PWA entry shell (SEO, JSON-LD, Zero-Flash Theme)
├── manifest.json              # Standalone PWA manifest (any, maskable & monochrome icons)
├── sw.js                      # Offline-first Service Worker (v4.1.0)
├── 404.html                   # SPA deep-link redirector (#product-..., #guide-...)
├── robots.txt                 # Search & AI crawler rules
├── sitemap.xml                # Multilingual sitemap (FA / EN / TR)
├── llms.txt                   # AI / LLM discovery summary
├── logo.svg                   # Adaptive gold vector emblem
├── logo-transparent.png       # 512x512 transparent gold emblem
├── icon-192.png               # 192x192 Obsidian Gold app icon
├── icon-512.png               # 512x512 Obsidian Gold app icon
├── icon-maskable-512.png      # 512x512 Android adaptive maskable icon
├── apple-touch-icon.png       # 180x180 iOS Home Screen icon
├── icon-monochrome.svg        # Monochrome vector icon (Material You / PWABuilder)
├── icon-monochrome-192.png    # 192x192 monochrome icon
├── icon-monochrome-512.png    # 512x512 monochrome icon
├── css/
│   ├── tokens.css             # Design tokens & 3 themes (Obsidian Gold, Clean Studio, Deep Navy)
│   ├── layout.css             # Responsive grid, two-row sticky header & safe-area rules
│   ├── components.css         # Cards, modals, custom theme-synced selects & drawers
│   └── admin.css              # 8-Module Live Admin Center styles
└── js/
    ├── i18n.js                # Full FA / EN / TR dictionary
    ├── data.js                # Inline SVG product art, version history & default catalog
    ├── storage.js             # SafeStorage (localStorage + IndexedDB mirroring) & helpers
    ├── ui-core.js             # Toast, modal, custom select, auto-theme, SEO & SW registration
    ├── storefront.js          # Header, catalog, guides, videos & smart recommendations
    ├── modals.js              # Detail modal, auth, direct checkout, quiz & PWA install
    ├── ai-assistants.js       # Grounded AI site assistant & Admin Copilot
    ├── admin.js               # 8-Module Live Admin Center
    └── app.js                 # Master render, event delegation, Geo Engine v2 & bootstrap
```

## Direct Upload Instructions

1. **GitHub Pages:** Upload all files and folders (`css/`, `js/`, icons, `index.html`, etc.) directly to the root of your repository (`main` branch, `/` root folder).
2. **cPanel / DirectAdmin (Hostinger / Namecheap):** Upload and extract all files directly inside `public_html/`.
3. **Android TWA APK (Optional):** After publishing online, enter `https://alchemistpicks.com` in **PWABuilder.com** to package a native Android APK with Material You adaptive icons.


## GitHub Pages Note (`v4.1.0`)
- `CNAME` is intentionally omitted from the root archive so `https://hedazke1am.github.io/alchemist-picks/` deploys immediately with zero custom-domain DNS errors. Add a `CNAME` file containing `alchemistpicks.com` only after pointing your domain DNS records to GitHub Pages.
