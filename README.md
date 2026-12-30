<div align="center">

<img src="./public/favicon.svg" alt="MIHORA.TECH Emblem" width="96" height="96" />

# MIHORA.TECH
### Dispatch Roles, Permanent Roles & IT Support
**State your IT support requirement. MIHORA dispatches a related engineer available in your area to do the work onsite.**

[![React](https://img.shields.io/badge/React-19.0-blue?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4.0-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![IndexNow](https://img.shields.io/badge/IndexNow-Verified-22c55e?style=flat-square)](https://www.bing.com/indexnow)
[![License](https://img.shields.io/badge/License-Proprietary-red?style=flat-square)](#intellectual-property--governance)

[Official Website](https://mihora.tech) • [Services](https://mihora.tech/services) • [How It Works](https://mihora.tech/how-it-works) • [FAQ](https://mihora.tech/faq) • [Contact](https://mihora.tech/contact)

</div>

---

## About MIHORA

**MIHORA** is a service-based B2B company in the United States, co-founded by **M. Matti ul Hasnain** and **Omema Iqbal**. MIHORA provides:

* **Dispatch Roles** — field engineer dispatch. A client states its IT support requirement, and MIHORA dispatches a related engineer available in the area to do the work onsite.
* **Permanent Roles** — permanent placement for IT roles a business needs filled on a permanent basis.
* **IT Support** — IT support delivered in person by an engineer onsite, and closely related staffing and support.

The engineers are people providing a service. MIHORA has **a ready network of vetted dispatch engineers**.

### How dispatch works

1. The client states its IT support requirement — email [dispatch@mihora.tech](mailto:dispatch@mihora.tech).
2. MIHORA dispatches a related engineer available in the area.
3. The engineer attends the client's site and does the work onsite.

For permanent roles, email [hr@mihora.tech](mailto:hr@mihora.tech). For IT support enquiries, email [support@mihora.tech](mailto:support@mihora.tech).

---

## This Repository

This repository contains the [mihora.tech](https://mihora.tech) website.

* **Framework:** [React 19](https://react.dev/) + [TypeScript 5.8](https://www.typescriptlang.org/)
* **Bundler & Tooling:** [Vite 6.2](https://vitejs.dev/) with native ES Modules
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with dark/light theme switching
* **Motion:** [Motion (Framer Motion v12)](https://motion.dev/)
* **Routing:** [React Router v7](https://reactrouter.com/) with static multi-page pre-rendering
* **Icons:** [Lucide React](https://lucide.dev/)
* **SEO:** Schema.org (JSON-LD), OpenGraph, Twitter Cards, `robots.txt`, `sitemap.xml`, `llms.txt` and `llms-full.txt`

---

## Repository Structure

```tree
mihora-tech/
├── public/                     # Static assets served at domain root
│   ├── favicon.svg             # MIHORA emblem
│   ├── mihora-icon.svg         # Standalone vector emblem
│   ├── og-image.svg            # OpenGraph 1200x630 social share card
│   ├── robots.txt              # Bot directives
│   ├── sitemap.xml             # Canonical URL index
│   ├── llms.txt                # Machine-readable company index
│   ├── llms-full.txt           # Machine-readable company corpus
│   ├── indexnow.txt            # IndexNow protocol verification
│   └── e4b3c2d1a0...txt        # Bing IndexNow API key verification
│
├── scripts/                    # Build-time automation & search indexing
│   ├── generate-routes.js      # Pre-renders static HTML for all sub-routes
│   └── submit-to-bing-indexnow.js # Instant URL push to Microsoft Bing & IndexNow
│
├── src/                        # Application source code
│   ├── components/             # Reusable UI modules & layouts
│   ├── pages/                  # Route-level views (dispatch roles, permanent roles, IT support)
│   ├── App.tsx                 # Root application wrapper & route matrix
│   ├── main.tsx                # Client entry point
│   └── index.css               # Tailwind CSS v4 design tokens & styling
│
├── index.html                  # Entry HTML: meta, OpenGraph, JSON-LD, analytics tags
├── metadata.json               # Project manifest
├── package.json                # Dependencies, build scripts, and engine configs
└── tsconfig.json               # Strict TypeScript configuration
```

---

## Getting Started (Local Development)

### Prerequisites
* **Node.js:** `v20.0.0` or higher
* **npm:** `v10.0.0` or higher

### 1. Installation
```bash
npm install
```

### 2. Run Development Server
Launches the Vite dev server with Hot Module Replacement on `http://localhost:3000`:
```bash
npm run dev
```

### 3. Production Build & Static Route Pre-rendering
Compiles the React application and triggers `scripts/generate-routes.js` to produce static HTML snapshots for deep routes (`/company`, `/services`, `/how-it-works`, `/faq`, etc.):
```bash
npm run build
```

### 4. Type Checking & Verification
```bash
npm run lint
```

---

## Search Engine Optimization & Indexing

1. **Schema.org JSON-LD:** Defines MIHORA, its co-founders, and its dispatch, permanent-role and IT support services.
2. **Microsoft Bing IndexNow:** To re-submit all site URLs to Bing's index:
   ```bash
   node scripts/submit-to-bing-indexnow.js
   ```
3. **Pre-rendered content:** Each route is pre-rendered with its title, description and page content so crawlers that do not run JavaScript still see the dispatch/permanent/IT-support framing.
4. **Machine-readable indexes:** `llms.txt`, `llms-full.txt`, `ai.txt` and `humans.txt` carry the same company facts.

---

## Contact

* **Dispatch requests:** [dispatch@mihora.tech](mailto:dispatch@mihora.tech)
* **IT support:** [support@mihora.tech](mailto:support@mihora.tech)
* **Permanent roles & careers:** [hr@mihora.tech](mailto:hr@mihora.tech)
* **Official Website:** [https://mihora.tech](https://mihora.tech)
* **Area:** United States

---

## Intellectual Property & Governance

© 2026 **MIHORA.TECH**. All rights reserved.
Founded by **M. Matti ul Hasnain** & **Omema Iqbal**.
