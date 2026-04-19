# Portfolio site — full construction & content spec (for AI / Claude prompts)

Use this document to understand how the site is built, what it says about Sebastian Pinto, and where to change things. Paste relevant sections into Claude when asking for copy, UX, or code improvements.

---

## 1. Purpose

Single-page portfolio: **one screen (`100vh`), no page scroll**. Dark UI (`#0a0a0a`), monospace + sans typography, hover-driven navigation with animated “cards” (panels) and a subtle **background tint** per section.

**Goal (content):** Position Sebastian as a **junior data analyst** candidate: mechanical engineering → data/analytics, hands-on **SQL / Python / Power BI / SAP**, **US Green Card**, Miami / remote US. **Internship work at a bank** is framed as **confidential** (not a public case study).

---

## 2. Tech stack

| Layer | Choice |
|--------|--------|
| Framework | **Next.js 14** (App Router) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS** 3.4 |
| Animation | **Framer Motion** (`AnimatePresence`, `motion.div`) |
| Fonts | **next/font/google**: Inter (300, 400) → `--font-sans`; JetBrains Mono (400) → `--font-mono` |
| Package manager | npm (see `package.json`) |

**Scripts:** `npm run dev`, `npm run build`, `npm run start`, `npm run lint`

**Path alias:** `@/*` → project root (`tsconfig.json`).

---

## 3. Repository layout (main files)

```
Portfolio/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata, bg-shift overlay
│   ├── page.tsx            # Home: TopBar + NavCore + BottomBar
│   ├── globals.css         # Tailwind + :root --bg-shift default
│   ├── favicon.ico
│   └── components/
│       ├── TopBar.tsx
│       ├── BottomBar.tsx
│       ├── NavCore.tsx     # "use client" — nav state + bg-shift
│       └── Panel.tsx       # Four content cards + Framer Motion
├── lib/
│   └── site.ts             # Name, links, location, optional email, CV path
├── public/
│   └── SEBASTIAN_PINTO_CV_US.pdf   # Expected résumé filename (served at /SEBASTIAN_PINTO_CV_US.pdf)
├── tailwind.config.ts
├── next.config.mjs
├── package.json
└── tsconfig.json
```

---

## 4. Page structure (`app/page.tsx`)

- Root `<div>`: `h-screen`, `overflow-hidden`, `flex flex-col justify-between`, background `#0a0a0a`, padding **mobile** `28px 24px` (`py-7 px-6`), **desktop** `40px 48px` (`md:py-10 md:px-12`), `relative z-10`.
- **Three regions (vertical):**
  1. **TopBar** — top
  2. **NavCore** — `flex-1` (fills middle)
  3. **BottomBar** — bottom

No routing beyond `/`; no other pages in this spec.

---

## 5. Root layout (`app/layout.tsx`)

- **HTML:** `lang="en"`, `bg-[#0a0a0a]`, `text-[#e8e8e8]`, font CSS variables on `<html>`.
- **Body:** `relative`, `font-sans`, `antialiased`.
- **Full-screen tint layer (behind content):** `fixed inset-0 z-0`, `pointer-events-none`, `style={{ background: "var(--bg-shift, rgba(0,0,0,0))" }}`, `transition-[background_600ms_ease]`.
- **Children wrapper:** `relative z-10 min-h-0` so all interactive UI sits above the tint.

**Metadata (SEO / link previews):**

- **title:** `Sebastian Pinto — Data analyst`
- **description:** `Mechanical engineer turned data analyst. SQL, Python, Power BI, ETL. US Green Card. Seeking junior data analyst roles — Miami, remote, or hybrid US.`

---

## 6. Global CSS (`app/globals.css`)

- Tailwind layers: `@tailwind base/components/utilities`.
- **`:root { --bg-shift: rgba(0, 0, 0, 0); }`** — default before JS runs.
- Utility `.text-balance` (optional).

---

## 7. Tailwind (`tailwind.config.ts`)

- **Content:** `app/`, `components/`, `pages/` globs.
- **fontFamily.extend:**
  - `sans`: `var(--font-sans)`, fallbacks
  - `mono`: `var(--font-mono)`, fallbacks

---

## 8. Site config (`lib/site.ts`)

Central constants (edit here for global name/links):

| Key | Value / behavior |
|-----|------------------|
| `name` | `"Sebastian Pinto"` |
| `title` | `"Junior data analyst"` (not always shown in UI; available for future use) |
| `linkedIn` | `https://www.linkedin.com/in/sebastianpipa` |
| `github` | `https://github.com/sebxspipa` |
| `cvPath` | `"/SEBASTIAN_PINTO_CV_US.pdf"` |
| `email` | `null` — if set to a string, contact panel shows `mailto:` |
| `location` | `"Miami · US (remote / hybrid)"` |

---

## 9. Components — behavior & styling

### 9.1 `TopBar.tsx`

- **Left:** Label `portfolio` (mono 10px, `#444`, uppercase, tracking). **Name** from `SITE.name` (Inter 28px light, `#e8e8e8`). Subline: `mechanical engineer → data & analytics` (mono 11px `#555`).
- **Right:** Lime dot + `seeking junior data analyst roles` (mono 11px `#555`). Then `SITE.location` (10px `#2a2a2a`). Then `US Green Card · work authorized` (10px `#333`).
- `relative z-10`, flex space-between.

### 9.2 `BottomBar.tsx`

- **Left:** Links **LinkedIn**, **GitHub**, **CV** → `SITE.linkedIn`, `SITE.github`, `SITE.cvPath`. Mono 10px, uppercase, tracking, `#333`, hover `#e8e8e8` / 200ms.
- **Right (desktop only):** `hover a word →` — `hidden md:block`, `#2a2a2a`.

### 9.3 `NavCore.tsx` (`"use client"`)

- **State:** `active: string | null` — `"work" | "about" | "skills" | "contact" | null`.
- **Nav items:** Four buttons; each shows `01`–`04` + word. Numbers mono 10px; words Inter light **28px mobile / 42px desktop**; default word color `#2a2a2a`, active/hover `#e8e8e8`; numbers `#333` → active/hover `#c8f542`. **Group hover** so hovering the row highlights both number and word.
- **Events:** `onMouseEnter` on each button → `setActive(id)` + `applyBgShift(id)`.
- **Wrapper** around nav + panel: `onMouseLeave` → `setActive(null)` + reset `--bg-shift` to transparent.
- **Unmount:** `useEffect` cleanup resets `--bg-shift`.

**Background tint (`--bg-shift`) map:**

| `active` | Value |
|----------|--------|
| `work` | `rgba(30, 40, 80, 0.15)` |
| `about` | `rgba(60, 40, 80, 0.15)` |
| `skills` | `rgba(20, 50, 40, 0.12)` |
| `contact` | `rgba(80, 60, 20, 0.12)` |
| `null` | `rgba(0,0,0,0)` |

**Layout:** Outer: `flex-1`, `w-full`, `items-center`, `justify-start` (content aligned from the left, not centered as a block). Inner row: `max-w-[90rem]`, `flex-row`, `items-start`, `gap-5 md:gap-7 lg:gap-9`, nav column `shrink-0`, then `<Panel />`.

### 9.4 `Panel.tsx`

- Receives `active`. Renders **one card** at a time with **Framer Motion**: `AnimatePresence mode="wait"`, `motion.div` with `key={active}`, `initial/animate/exit` opacity + x, `duration: 0.15`.
- **Panel chrome:** `max-w-[min(400px,calc(100vw-8rem))]`, `self-start`, `rounded-lg`, `border-[0.5px] border-[#1f1f1f]`, `bg-[#111]`, `p-6 md:p-7`.
- **Tag helper:** Inline pills — accent (lime border/text) vs neutral; optional `href` renders `<a target="_blank" rel="noopener noreferrer">`.

**Card labels (mono 9px, uppercase, `#444`, tracking):**

1. work → `internship — financial sector`
2. about → `the crossover`
3. skills → `stack`
4. contact → `let's talk`

**Body text:** Generally `13px`, `#888`, `leading-[1.75]`; `<strong>` uses `#e8e8e8` / `font-normal` where emphasized in JSX.

---

## 10. Full copy currently shown (verbatim themes)

### Top bar

- portfolio / Sebastian Pinto / mechanical engineer → data & analytics  
- seeking junior data analyst roles · Miami · US (remote / hybrid) · US Green Card · work authorized  

### Bottom bar links

- LinkedIn → `https://www.linkedin.com/in/sebastianpipa`  
- GitHub → `https://github.com/sebxspipa`  
- CV → `/SEBASTIAN_PINTO_CV_US.pdf`  

### Card: work (`01 work`)

- Frames experience as **internship at a bank**, **confidential**, not a public portfolio piece.  
- Describes **shape** of work: SAP-adjacent → Python & SQL → Power BI; stakeholders; trusted numbers.  
- Second paragraph: extraction, cleaning, modeling, reporting; messy data; **“real pipelines, real constraints”** vs Kaggle.  
- Disclaimer (mono, `#333`): not open source / not for redistribution; employer IP stays with bank; can discuss role/skills in interviews at high level.  
- Tags — accent: SAP, Python, SQL, Power BI · regular: VBA, ETL, Stakeholder delivery  

### Card: about (`02 about`)

- Mechanical engineering → analytics; **data, not fuel**.  
- Messy sources, KPI definitions, trust; **US Green Card**; **junior data analyst**; real deliverables vs toy datasets.  

### Card: skills (`03 skills`)

- Intro: **SQL → Python → BI** loop; SAP/ERP context.  
- Tags — accent: SQL, Python, Power BI, SAP ERP · regular: Excel/VBA, ETL design, Data modeling, Reporting & KPIs, Documentation  
- Footer line: actively building → dbt · Pandas · Tableau  

### Card: contact (`04 contact`)

- **Green Card** / work **without sponsorship**; **junior data analyst**; `SITE.location`; full-time or contract if real analytics.  
- Second paragraph: fastest on **LinkedIn**; résumé/GitHub below; internship discussed as **how I worked** + stack — not internal data/deliverables (former employer).  
- Tag links: LinkedIn ↗, GitHub ↗, CV.pdf ↗  

---

## 11. What is *not* in the codebase (good to know for prompts)

- No blog, no `/work/[slug]` routes, no CMS.  
- **Email** not displayed until `SITE.email` is set.  
- **No public repo** requirement for the internship (explicitly confidential).  
- GitHub profile may be sparse; site still links to it.  
- **Universidad de la Sabana / Colombia** and other org names were removed from public copy for confidentiality; bank internship is genericized.  

---

## 12. Suggested prompt snippets for Claude (improvements)

Paste and adapt:

1. **Copy / positioning:** “Read `PORTFOLIO_SITE_SPEC.md`. Improve panel copy for a junior data analyst job search in the US, keep confidentiality of internship, keep Green Card and location, tighten to recruiter-scannable bullets where appropriate.”

2. **UX:** “Same spec. The layout is single-screen with nav words on the left and a panel on the right. Suggest improvements for readability, mobile, and hover-only interaction (touch devices).”

3. **Technical:** “Same stack (Next 14 App Router, Tailwind, Framer Motion). Propose accessible patterns (keyboard focus, `aria-expanded`, reduced motion) without breaking the one-screen design.”

4. **SEO / sharing:** “Suggest `metadata` Open Graph and Twitter fields consistent with the spec.”

5. **Portfolio depth:** “Suggest one **public** project (synthetic or open data) to complement confidential internship — where in the UI should it live without adding a second page?”

---

## 13. File change cheat sheet

| Goal | Where to edit |
|------|----------------|
| Name, links, location, email, CV path | `lib/site.ts` |
| Page padding / single-screen shell | `app/page.tsx` |
| Fonts, meta description, bg overlay | `app/layout.tsx` |
| Top / bottom chrome copy | `app/components/TopBar.tsx`, `BottomBar.tsx` |
| Nav labels, hover colors, bg-shift map | `app/components/NavCore.tsx` |
| All four cards’ text and tags | `app/components/Panel.tsx` |
| Default `--bg-shift` | `app/globals.css` |
| Tailwind font families | `tailwind.config.ts` |

---

*Generated to match the repository state at the time of writing. After edits, re-export or update this file if you rely on it for AI prompts.*
