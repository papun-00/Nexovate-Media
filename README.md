# Nexovate Media — Next-Generation Branding Studio

A modular, zero-build-step, security-hardened web experience for **Nexovate Media**, refactored from a monolithic 2,918-line single HTML file into clean ES modules, separated stylesheets, structured data, multilingual support (`EN` / `HI` / `OR`), interactive modals, and an ROI estimator.

---

## Project Analysis Summary

| Area | Original `index.html` | Current Modular Architecture |
| :--- | :--- | :--- |
| **Structure** | Single 2,918-line HTML file | Modular `css/`, `data/`, `components/`, `js/`, `assets/` |
| **Interactivity** | Static CTAs (`href="#"`), orphaned marquee CSS/JS | Working Consultation & Detail `<dialog>` modals, ROI Estimator, AI Prompt Simulator, Client Marquee |
| **Analytics** | Launch date `01.06.2026` bugged into `1.6M` | Separate date vs. numeric KPIs + `7D / 30D / 90D / YTD` filter tabs |
| **Languages** | English only | Multi-language switcher (`English`, `हिन्दी`, `ଓଡ଼ିଆ`) |
| **Security** | Raw `innerHTML` chat sink, no CSP or anti-spam | Strict CSP, Trusted Types (`nexovate-safe`), URL allowlisting, honeypot + rate-limiting, `_headers` |
| **Accessibility** | `<div class="nav-toggle">`, empty image `alt`s | Semantic landmarks, `<button>` controls, `:user-invalid` ARIA sync, `prefers-reduced-motion` |

---

## Directory Structure

```text
Nexovate-Media/
├── index.html                      # Semantic HTML shell with CSP & native <dialog> modals
├── manifest.webmanifest            # PWA web manifest
├── robots.txt                      # Search crawler directives
├── sitemap.xml                     # XML sitemap
├── package.json                    # Convenience dev & syntax check scripts
├── _headers                        # Edge HTTP security headers (HSTS, XFO, CSP, CORP/COOP)
├── .github/workflows/verify.yml    # Automated CI syntax & security hygiene checks
├── assets/
│   └── favicon.svg                 # Brand vector icon
├── css/
│   ├── tokens.css                  # Design tokens (palette, gradients, typography)
│   ├── base.css                    # Reset, buttons, accessibility & focus utilities
│   ├── layout.css                  # Horizontal panel wrapper, navbar, dots, progress bar
│   ├── sections.css                # 14 panel sections + ROI estimator + analytics controls
│   ├── components.css              # Modals, validation states, chatbot, marquee, motion
│   └── responsive.css              # Breakpoints (<=1024px, <=768px, <=480px)
├── data/
│   ├── siteData.js                 # Structured content, KPIs, cases, plans, PR, awards
│   └── i18n.js                     # English, Hindi, and Odia translations
├── components/
│   ├── renderSections.js           # Safe DOM section hydration
│   ├── consultationModal.js        # Campaign brief <dialog> with validation & rate-limit
│   ├── detailModal.js              # Case Study / PR / Studio detail <dialog>
│   ├── estimator.js                # Currency & monthly spend ROI + pricing plans
│   ├── chatbot.js                  # XSS-safe AI assistant + showcase prompt simulator
│   ├── marquee.js                  # Client trust marquee with Play/Pause toggle
│   └── languageSwitcher.js         # Navbar EN / HI / OR switcher
└── js/
    ├── main.js                     # Application bootstrap
    ├── security.js                 # Trusted Types, URL allowlist, sanitization, anti-spam
    ├── navigation.js               # Horizontal scroll, wheel, keyboard & touch engine
    ├── effects.js                  # Loader, neon cursor, spotlight, 3D tilt, parallax
    ├── particles.js                # Hero canvas network (visibility & motion aware)
    └── animations.js               # Reveal observers, KPI counters & chart bar entrance
```

---

## Local Development & Verification

Because the project uses native ES modules (`<script type="module">`), serve it over HTTP:

```sh
npm start
# or
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open **http://127.0.0.1:4173/**.

Run syntax verification:

```sh
npm run check
```
