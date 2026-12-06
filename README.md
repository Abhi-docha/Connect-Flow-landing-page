# ConnectFlow Official Production Website (v26.2)

Zero-dependency, static, PWA-ready production website bundle for **ConnectFlow**.

## Included Files (16 Production Files)
- `index.html` — Flagship landing page with Blue Install Notification bar, 4-tab Interactive Phone Sandbox, 24-Feature Searchable Catalog, Comparison Matrix, 4-Level Account Safety & Ban Matrix, 16 FAQs, and 11-Document In-Page Legal Reader Drawer.
- `styles.css` — Modern white & emerald glassmorphism design system with 120 FPS GPU animations and responsive mobile layout.
- `app.js` — Interactive frontend engine (PWA install prompt, HTML5 Canvas Scratch-Off foil, Web Worker Crypto Lab, search/filter, FAQ accordion, in-page legal reader).
- `legal-content.js` — Complete 11-document legal & regulatory compliance suite (India DPDP Act 2023 & DPDP Rules 2025, IT Act 2000 & IT Rules 2021, GDPR, CCPA/CPRA, Play Store & App Store compliance).
- `worker.js` — Dedicated Web Worker for off-main-thread Web Crypto SHA-256 60-digit Safety Number computation.
- `sw.js` — Offline-first Progressive Web App Service Worker.
- `manifest.json` — Full PWA manifest with app shortcuts.
- `privacy-policy.html`, `terms-of-usage.html`, `safety-and-ban-policy.html`, `security-whitepaper.html`, `account-deletion.html` — Direct crawlable standalone compliance URLs required for Google Play Console & Apple App Store submissions.
- `404.html`, `robots.txt`, `sitemap.xml`, `.well-known/security.txt` — SEO, security disclosure (RFC 9116), and error handling.

## Deploy Free in 60 Seconds (GitHub Pages / Netlify / Cloudflare Pages)
1. Upload all extracted files (including `.well-known/security.txt`) to your repository root (e.g., `connectflow-web`).
2. In GitHub → **Settings → Pages**, set **Branch** to `main` / `/ (root)` and click **Save**.
3. Your live HTTPS website URL will go live automatically with full PWA support.
