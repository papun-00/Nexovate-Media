# Nexovate Media — Next-Generation Branding Studio

> **A modular, zero-build-step, security-hardened interactive studio website for Nexovate Media**, featuring a 14-panel horizontal-scroll experience, live analytics & ROI estimator, native `<dialog>` modals, AI strategy simulator, and multilingual support (`English`, `हिन्दी`, `ଓଡ଼ିଆ`).

---

## About This Project

**Nexovate Media** is a futuristic digital marketing, brand strategy, and creative production studio headquartered in **Saheed Nagar, Bhubaneswar, Odisha, India** (launched `01.06.2026`).

This repository began as a single monolithic 2,918-line HTML file (`index.html`) and was analyzed, debugged, hardened, and refactored into a clean component-driven web application with **zero runtime dependencies and zero build tools**. Every section is hydrated safely via ES modules, styled with modular CSS custom properties, and protected by strict browser security policies.

### Key Highlights
- **14 Interactive Horizontal-Scroll Panels** on desktop (with smooth vertical responsive stacking on mobile `<= 768px`).
- **Multilingual Experience (`EN` / `HI` / `OR`)**: Instant client-side switching across **English**, **Hindi (`हिन्दी`)**, and **Odia (`ଓଡ଼ିଆ`)** with `localStorage` persistence.
- **Interactive Analytics & ROI Tools**: Switchable `7D / 30D / 90D / YTD` campaign telemetry and a real-time **Plans & ROI Estimator** supporting `INR (₹)` and `USD ($)`.
- **Native Accessible Modals (`<dialog>`)**: Case study / PR / Studio lightbox modal and a Campaign Brief consultation modal with `:user-invalid` validation, ARIA live announcements, and local brief history.
- **Defense-in-Depth Client Security**: Strict Content Security Policy (`CSP`), Trusted Types (`nexovate-safe`), URL origin allowlisting, bot honeypot, submission cooldown rate-limiting, and zero `innerHTML` DOM sinks.

---

## Coding Languages & Tech Stack

This project is built entirely with native web platform standards—no external UI frameworks or bundlers required:

| Language / Format | Role in This Project | Files |
| :--- | :--- | :--- |
| **HTML5** | Semantic landmarks (`<header>`, `<main>`, `<footer>`), `<canvas>` hero network, native `<dialog>` modals, accessible form controls, CSP & PWA `<meta>`/`<link>` tags | `index.html` |
| **CSS3** | Modular design tokens (`:root` variables), Flexbox & CSS Grid layouts, horizontal scroll-snap panels, 3D card transforms, `:user-invalid` validation styling, `prefers-reduced-motion` media queries | `css/tokens.css`, `css/base.css`, `css/layout.css`, `css/sections.css`, `css/components.css`, `css/responsive.css` |
| **JavaScript (ES6+ Modules)** | Modular application bootstrap, DOM hydration (`textContent` / `createElement`), horizontal scroll/wheel/keyboard/touch engine, HTML5 `<canvas>` particle system, `IntersectionObserver` animations, ROI math, i18n switcher, and client security guards | `js/*.js`, `components/*.js`, `data/*.js` |
| **JSON / Web Manifest** | PWA installation metadata (`manifest.webmanifest`) and convenience dev/check scripts (`package.json`) | `manifest.webmanifest`, `package.json` |
| **SVG** | Scalable vector brand icon and footer decorative wave graphics | `assets/favicon.svg`, `index.html` |
| **YAML** | Automated GitHub Actions CI pipeline for JS syntax, CSP hygiene, and DOM integrity checks | `.github/workflows/verify.yml` |
| **XML & Plain Text** | Search engine indexing (`sitemap.xml`), crawler rules (`robots.txt`), and edge HTTP security headers (`_headers`) | `sitemap.xml`, `robots.txt`, `_headers` |

---

## Website Sections & Interactive Features (14 Panels)

| Panel | Section | Capabilities |
| :--- | :--- | :--- |
| **01** | **Hero** (`#hero`) | HTML5 `<canvas>` particle network, aurora gradient overlay, floating KPI cards, primary CTA |
| **02** | **Services** (`#services`) | Interactive 4-discipline selector updating a 3D mouse-tilt preview card |
| **03** | **Brand Story** (`#story`) | Alternating milestone timeline from `01.06.2026` through `2027+` |
| **04** | **Analytics** (`#analytics`) | `7D / 30D / 90D / YTD` window switcher, animated bar chart, channel mix pills, KPI counters |
| **05** | **Process** (`#process`) | 5-step campaign workflow (`Research` → `Performance Opt.`) |
| **06** | **Cases & Marquee** (`#cases`) | Sector filter chips (`All`, `SaaS & AI`, `Luxury & E-com`, `Brand Growth`), 4 case studies + client trust marquee with Play/Pause button |
| **07** | **PR Showcase** (`#pr`) | Press features (`Forbes`, `TechCrunch`, `Vogue`, `Bloomberg`, `AdWeek`) opening the detail modal |
| **08** | **Creative Studio** (`#studio`) | Masonry portfolio grid (`Nexus Rebrand`, `Elements of Motion`, `Pixel Perfect`, `Viral Engine`, `Immersive Launch`) |
| **09** | **AI Marketing** (`#ai`) | Live AI strategy simulator with clickable quick-prompt chips and custom prompt input |
| **10** | **Social Wall** (`#social`) | Viral social proof grid (`2.4M views`, `89K likes`, `12K comments`, `340% engagement`) |
| **11** | **Awards** (`#awards`) | Industry awards showcase (`2024–2025`) |
| **12** | **Plans & ROI** (`#estimator`) | Monthly ad spend slider (`₹1L–₹25L` / USD equivalent), objective selector, 3 retainer tiers, and one-click brief pre-fill |
| **13** | **Contact CTA** (`#contact`) | Multi-intent triggers opening the Campaign Brief consultation modal |
| **14** | **Footer** | Panel navigation links, Bhubaneswar contact info (`hello@nexovatemedia.com`), security badge, social links |

---

## Project Analysis Summary (Before vs. After)

| Area | Original `index.html` | Current Modular Architecture |
| :--- | :--- | :--- |
| **Structure** | Single 2,918-line HTML file | Modular `css/`, `data/`, `components/`, `js/`, `assets/` |
| **Interactivity** | Static CTAs (`href="#"`), orphaned marquee CSS/JS | Consultation & Detail `<dialog>` modals, ROI Estimator, AI Prompt Simulator, Client Marquee |
| **Analytics** | Launch date `01.06.2026` bugged into `1.6M` | Separate date vs. numeric KPIs + `7D / 30D / 90D / YTD` filter tabs |
| **Languages** | English only | Multi-language switcher (`English`, `हिन्दी`, `ଓଡ଼ିଆ`) |
| **Security** | Raw `innerHTML` chat sink, no CSP or anti-spam | Strict CSP, Trusted Types (`nexovate-safe`), URL allowlisting, honeypot + rate-limiting, `_headers` |
| **Accessibility** | `<div class="nav-toggle">`, empty image `alt`s | Semantic landmarks, `<button>` controls, `:user-invalid` ARIA sync, `prefers-reduced-motion` |

---

## Security & Accessibility Architecture

- **Strict Content Security Policy**: Blocks inline `<script>` / `style=` execution, restricts object embeds (`object-src 'none'`), locks form actions (`form-action 'self'`), and enforces Trusted Types (`require-trusted-types-for 'script'; trusted-types nexovate-safe`).
- **XSS-Free DOM Construction**: All dynamic content (chat bubbles, case cards, saved briefs, AI responses) uses `document.createElement` and `.textContent`—zero `innerHTML` sinks.
- **Anti-Spam & Input Guards** ([js/security.js](js/security.js)): Control-character stripping, length bounds, image URL origin allowlisting (`getSafeImageUrl`), hidden honeypot trap (`#consultWebsite`), minimum human timing check, and 15-second submission cooldown.
- **Edge HTTP Headers** ([_headers](_headers)): Configures `Strict-Transport-Security`, `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Resource-Policy`.
- **Accessibility**: Native `<dialog>` focus containment and `Esc`/backdrop dismissal, `:focus-visible` outlines, WCAG 2.2.2 marquee Play/Pause toggle, and `prefers-reduced-motion` support.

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

---

## Repository

- **GitHub**: [papun-00/Nexovate-Media](https://github.com/papun-00/Nexovate-Media)
- **License**: MIT
