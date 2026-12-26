# Finako — Portfolio & Interactive Live Demo Hub (`finako.me`)

Official landing page for **Finako**, showcasing **4 interconnected Enterprise AI Systems** and **Sarapan Kilat POS** (live multi-branch operational SaaS), engineered with **Next.js 15 (static export)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Recharts**.

---

## Highlights

- **Warm Editorial Studio + Refined Dark Graphite:** Adaptive official `finako` SVG wordmark (`#429887` + `currentColor`/`--logo-ink`), self-hosted `Plus Jakarta Sans Variable` & `JetBrains Mono Variable` fonts, zero generic purple/neon AI slop.
- **Default Bahasa Indonesia with Instant `ID | EN` Toggle:** Complete bilingual copy persisted in `localStorage`.
- **Interactive Hero Telemetry Stage:** 5 live animated scenarios (`AI Gateway`, `RFP → BoQ`, `AccountPilot`, `Data → Deck`, `Sarapan Kilat POS`).
- **Scroll-Driven Architecture Topology:** Interactive SVG data-flow map connecting Apps #1–#3 → **Enterprise AI Gateway** → Upstream LLMs + Shared **Supabase Cloud** with clickable node inspector.
- **Live Browser Simulators:**
  - **UU PDP Privacy Redactor** (Law No. 27/2022): real 7-entity client-side scanner (`NIK`, `NPWP`, `BANK_OR_CARD`, `EMAIL`, `PHONE_ID`, `IPV4`, `API_SECRET`) with `Auto-Redact`, `Hard Block`, and `Audit Only` modes.
  - **Rupiah FinOps & Cache Simulator**: interactive Recharts projection comparing uncached LLM traffic vs smart routing & prompt caching.
- **Sticky Split Suite Showcase & Mobile POS Frame:** Dedicated interactive preview switcher for `Mode Kasir Cabang` vs `Mode Owner BI` on **Sarapan Kilat POS**.

---

## Local Development

```powershell
npm install
npm run dev
```

Runs at **http://localhost:3005**.

---

## Cloudflare Pages Deployment (`finako.me`)

| Setting | Value |
| :--- | :--- |
| Framework preset | `Next.js (Static HTML Export)` |
| Build command | `npm run build` |
| Build output directory | `out` |
| Node version | `20` or `22` |
| Custom domain | `finako.me` (and `www.finako.me`) |

No backend runtime or secret environment variables are required for `finako-web`.
