# InteractUp Nexus — Digital Community Playground

> **Meet. Connect. Explore. Experience.**

InteractUp Nexus is a playful, tactile, interactive web platform built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Three.js** for **InteractUp** — a 100% free, community-driven ecosystem bringing together students, young professionals, colleges, companies, and aspiring founders across 45+ campuses.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Vision and Mission](#vision-and-mission)
3. [Key Features](#key-features)
4. [Complete Pages and Routes](#complete-pages-and-routes)
5. [Detailed Feature Descriptions](#detailed-feature-descriptions)
6. [UI/UX Design System](#uiux-design-system)
7. [Technology Stack](#technology-stack)
8. [Project Architecture](#project-architecture)
9. [Complete Directory Structure](#complete-directory-structure)
10. [Installation and Setup](#installation-and-setup)
11. [Environment Variables](#environment-variables)
12. [Available Scripts](#available-scripts)
13. [Development Workflow](#development-workflow)
14. [Deployment Instructions](#deployment-instructions)
15. [Current Development Status](#current-development-status)
16. [Future Roadmap](#future-roadmap)
17. [Contributing Guidelines](#contributing-guidelines)
18. [License](#license)

---

## Project Overview

InteractUp is built as a **digital playground and social discovery experience** rather than a conventional corporate SaaS site or static university portal. Visitors can explore all 13 authentic InteractUp initiatives, match with communities by personal interests, practice impromptu speaking in the browser, browse community photo memories, and connect directly with official WhatsApp circles, campus chapters, and brand live-project tracks.

All routes are pre-rendered as static/partial-prefetched Next.js pages backed by structured TypeScript datasets in `src/data/` and client-side interactivity.

---

## Vision and Mission

- **Central Philosophy:** *Meet People. Discover Interests. Explore Experiences. Build Connections. Create Memories.*
- **Vision:** Create a zero-ego, accessible pan-India community ecosystem where students across Engineering, Medical, Law, Management, Commerce, Arts, and Sciences—alongside working professionals and founders—can discover peers, build confidence, and collaborate on real-world opportunities.
- **Mission:**
  - Keep core student participation **100% free** across speaking clubs, mock interviews, and peer circles.
  - Bridge the gap between campuses and industry through structured **Live Projects**, **Start-Up Group** mentoring, and **Mind Nutrients** peer learning.
  - Make community discovery playful, welcoming, and immediate from the first interaction.

---

## Key Features

- **3D & Interactive Hero Playground:** Three.js ambient floating geometry (`HeroPlayground3D`) paired with an auto-advancing, swipeable **Connect Circle Table** photo carousel showcasing real community moments.
- **Mood-Based Discovery (`What Brings You Here?`):** Four interactive pathways (*Meet People*, *Explore Events*, *Find Your Interest*, *Make Something Happen*) with holographic illustrations.
- **13 Authentic Initiatives Showcase:** Editorial bento grid with category tabs, `.mp4` motion-reel hover previews, and dedicated dynamic detail pages (`/initiatives/[slug]`).
- **Find Your Circle Matcher:** Multi-select filter across 12 interest areas; displays all 13 circles by default with no preselected filters, dynamically filters matching circles, and includes a reset & empty-state flow.
- **Speak Booth (Dual-Mode Speaking Lab):**
  - *01 — Practice Room:* Impromptu prompts, 60s/90s/120s countdown timers, and a self-reflection checklist.
  - *02 — 30-Second Challenge:* Browser microphone capture (`MediaDevices` + Web Audio API `AnalyserNode`) with a real-time audio waveform and local diagnostic scorecard.
- **Community Wall & Lightbox:** Asymmetrical Polaroid photo gallery with an accessible modal lightbox.
- **Playground Passport & Icebreaker Generator:** Client-side badge progression (`First Hello`, `Fluency Speaker`, `Circle Builder`, `Live Project Observer`) and a random conversation starter generator.
- **Random Discovery (`SURPRISE ME!`):** Animated spinner that surfaces a random initiative, event, interest, or community action without a backend.
- **National Core Committee Directory:** Complete 15-member leadership and core committee directory with verified roles, photos, and initials avatars for members without photos.
- **Light & Dark Themes:** Independent, high-contrast Light (Warm Cream) and Dark (Deep Aubergine) themes with a persistent navbar toggle and no-flash initialization script.
- **Global Custom Cursor:** Purple (`#7554E8`) and lime-green (`#C9EF72`) circular `CustomCursor` replacing the native pointer on fine-pointer devices while respecting `prefers-reduced-motion` and touchscreens.

---

## Complete Pages and Routes

| Route | Page | Primary Purpose |
| :--- | :--- | :--- |
| `/` | Homepage | Full InteractUp playground journey (Hero, Moods, Community Wall, Events, Find Your Circle, Universe Showcase, Surprise Me, Campus & Brands, Final CTA) |
| `/explore` | Explore / Discover | Searchable discovery playground with mood filters and live project tracks |
| `/immersion` | Immersion Program | New Delhi university immersion overview, 4 experiential pillars, and interactive cohort cost estimator |
| `/find-your-circle` | Find Your Circle | Multi-select interest matcher across 12 interests + Surprise Me randomizer |
| `/community` | Community | Polaroid Community Wall with lightbox, Playground Passport, Icebreaker Generator, and official WhatsApp circles |
| `/events` | Events & Announcements | Category-filtered events (distinguishing active weekly slots from sample schedule formats) and community announcements |
| `/speak-booth` | Speak Booth | Dual-mode speaking lab: Practice Room (timer + prompts) and 30-Second Challenge (live mic waveform + scorecard) |
| `/streak-arena` | Streak Arena | Client-side participation challenge checklist and consistency ladder rules |
| `/initiatives` | Initiatives Index | Complete index of all 13 InteractUp initiatives with category filtering |
| `/initiatives/[slug]` | Initiative Details | Dedicated pages for all 13 initiatives with `.mp4` reels, 3-step participation flows, highlights, and related initiatives |
| `/startup-launchpad` | Start Up Launchpad | Entrepreneurial ecosystem overview (MVP testing, co-founder matchmaking, weekly peer ownership) + interactive MVP checklist |
| `/colleges` | Colleges | Campus chapter partnership benefits across 45+ campuses and 3-step launch timeline |
| `/companies` | Companies & Impact | Pan-India Live Project tracks (*Mystery Audit*, *Fixed Asset Audit*, *Stock Audit*, *Market Research*, *Campus Activation*, *Corporate Collaborations*) and brand impact |
| `/about` | About InteractUp | Brand philosophy, 5-pillar strip, 15-member National Core Committee directory, and official channels |

### Static Initiative Slugs (`/initiatives/[slug]`)

`core-student-community`, `interactup-professionals`, `fluency`, `mind-nutrients`, `connect-circle`, `interactup-social`, `interactup-international`, `live-projects`, `blueprint-syndicate`, `startup-group`, `theatre-group`, `inspire-talk`, `linkedin-personal-branding`.

---

## Detailed Feature Descriptions

### 1. Hero & Connect Circle Carousel (`HeroSection.tsx`, `HeroPlayground3D.tsx`)
- Combines a Three.js canvas of floating geometric shapes with a layered neo-brutalist hero card.
- Inside the **Connect Circle Table** frame, an interactive carousel cycles through authentic community photographs every 4 seconds, pausing on hover and supporting manual prev/next buttons, pagination dots, and mobile touch swipes.

### 2. Find Your Circle (`FindYourCircleWidget.tsx`)
- Opens with **0 filters selected** and renders **all 13 circles** immediately.
- Selecting one or more of the 12 interests (`Technology`, `Gaming`, `Design`, `Photography`, `Public Speaking`, `Entrepreneurship`, `Movies`, `Travel`, `Music`, `Sports`, `Creativity`, `Personal Development`) filters circles matching at least one selected interest, ranked by match count.
- **Reset Selection** clears all filters and restores all 13 circles; zero-match combinations render a clear empty state with a **Clear Filters** action.

### 3. Speak Booth (`speak-booth/page.tsx`, `ThirtySecondChallenge.tsx`)
- **Mode 1 — Practice Room:** Selectable 60s, 90s, or 120s countdown timer, randomized impromptu prompts across categories, and an interactive 4-item self-reflection check.
- **Mode 2 — 30-Second Challenge:** Requests browser microphone permission via `navigator.mediaDevices.getUserMedia`, renders a live frequency waveform using `AudioContext` and `AnalyserNode`, runs a 30-second countdown, and computes local acoustic metrics (speaking activity, volume consistency, and pause estimation). Handles permission denial and unsupported browsers gracefully.

### 4. Join Playground Modal (`JoinModal.tsx`)
- Accessible globally via the navbar **JOIN US!** button and contextual CTAs.
- Provides direct links to the Official WhatsApp Community, Find Your Circle, LinkedIn, and Instagram, plus a live **Your Playground Passport** tracker.
- Styled to preserve consistent warm-cream (`#FFF9F0`) and dark-charcoal (`#24212D`) neo-brutalist framing across both Light and Dark themes.

---

## UI/UX Design System

### Colour Palette & Themes

| Token / Role | Light Theme (Default) | Dark Theme |
| :--- | :--- | :--- |
| Page Background (`--bg-page`) | `#FFF9F0` (Warm Cream) | `#14121D` (Deep Aubergine) |
| Secondary Surface (`--bg-secondary`) | `#F6F0E7` | `#1D1A26` |
| Navigation Surface (`--bg-nav`) | `#FFFFFF` | `#24212D` |
| Primary Text (`--text-primary`) | `#24212D` (Dark Charcoal) | `#FFF9F0` |
| Secondary Text (`--text-secondary`) | `#605C6A` | `#B8B2C8` |
| Outline / Border (`--outline-color`) | `#24212D` | `#17151F` |
| Offset Shadow (`--offset-shadow-color`) | `#24212D` | `#E9E1FF` (Lavender-White) |
| Brand Accents | Purple `#7554E8`, Lime `#C9EF72`, Orange `#FF8057`, Sky `#8CDDF5`, Pink `#FFC6D9` | Preserved on vibrant tiles & CTAs |

- **Theme Persistence:** Stored in `localStorage` (`interactup_theme_v1`) with an inline `<head>` initialization script in `src/app/layout.tsx` to avoid theme flicker on load.

### Typography
- **Display / Headings:** `Space Grotesk` (`--font-space-grotesk`, weights `500`, `600`, `700`) via `next/font/google`.
- **Body / UI:** `Inter` (`--font-inter`, weights `400`, `500`, `600`, `700`) via `next/font/google`.

### Custom Cursor (`CustomCursor.tsx`, `globals.css`)
- Replaces the native cursor via `@media (pointer: fine) and (prefers-reduced-motion: no-preference) { html, body, * { cursor: none !important; } }`.
- Renders a `pointer-events-none` circular cursor at `z-[9999]`: `#7554E8` by default, scaling and shifting to `#C9EF72/60` over interactive elements (`a`, `button`, `[role="button"]`, `input`, `select`, `textarea`).
- Automatically disabled on touchscreens (`pointer: coarse`) and when `prefers-reduced-motion: reduce` is active.

### Interactive Components & Responsive Design
- Tactile neo-brutalist utility classes in `src/app/globals.css`: `.tactile-nav`, `.tactile-card`, `.tactile-card-lg`, `.tactile-card-interactive`, `.tactile-btn`, `.tactile-chip`.
- Responsive from `320px` mobile screens (with a fullscreen mobile navigation drawer and grouped accordions in `Navbar.tsx`) to `max-w-7xl` desktop layouts.

---

## Technology Stack

| Category | Technology | Version |
| :--- | :--- | :--- |
| Framework | Next.js (App Router + Turbopack) | `16.5.1` |
| UI Library | React / React DOM | `19.3.1` |
| Language | TypeScript | `^5` |
| Styling | Tailwind CSS + `@tailwindcss/turbopack` | `4.3.3` |
| Animations | Framer Motion | `^15.0.2` |
| 3D Graphics | Three.js (`@types/three`) | `^0.187.0` |
| Icons | Lucide React | `^1.89.0` |
| Linting | ESLint + `eslint-config-next` | `^10` / `16.5.1` |

---

## Project Architecture

- **Routing (`src/app/`):** App Router pages with `cacheComponents: true` and `partialPrefetching: true` enabled in `next.config.ts`. Dynamic routes (`/initiatives/[slug]`) pre-render all 13 initiatives via `generateStaticParams`.
- **Global Providers (`src/app/layout.tsx`):** Wraps the app in `ThemeProvider` (Light/Dark state) and `PlaygroundProvider` (Join modal state + Playground Passport badge state), alongside persistent `CustomCursor`, `Navbar`, `Footer`, and `JoinModal`.
- **Data Layer (`src/data/`):** Strongly typed static modules (`src/types/index.ts`) separating content from presentation.
- **Media Assets (`public/assets/`):** Authentic InteractUp initiative `.jpg` photographs and `.mp4` motion reels, committee portraits, hologram illustrations, and brand logos.

---

## Complete Directory Structure

```text
.
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json
├── public/
│   └── assets/
│       ├── images/
│       │   ├── committee/          # National Core Committee portraits
│       │   ├── badge.png
│       │   ├── hologram_friends.png
│       │   ├── hologram_networking.png
│       │   ├── hologram_speaking.png
│       │   ├── hologram_stage.png
│       │   └── logo.png
│       └── initiatives/            # 13 initiative .jpg photos + 13 .mp4 reels
└── src/
    ├── app/
    │   ├── globals.css             # Theme tokens, tactile classes, custom cursor CSS
    │   ├── layout.tsx              # Root layout, Google fonts, theme script, providers
    │   ├── page.tsx                # Homepage
    │   ├── about/page.tsx
    │   ├── colleges/page.tsx
    │   ├── community/page.tsx
    │   ├── companies/page.tsx
    │   ├── events/page.tsx
    │   ├── explore/page.tsx
    │   ├── find-your-circle/page.tsx
    │   ├── immersion/page.tsx
    │   ├── initiatives/
    │   │   ├── page.tsx
    │   │   └── [slug]/page.tsx
    │   ├── speak-booth/page.tsx
    │   ├── startup-launchpad/page.tsx
    │   └── streak-arena/page.tsx
    ├── components/
    │   ├── campus/
    │   │   └── CampusAndBrandsSection.tsx
    │   ├── community/
    │   │   ├── CommunityWallSection.tsx
    │   │   └── NationalCoreCommitteeSection.tsx
    │   ├── discovery/
    │   │   ├── FindYourCircleWidget.tsx
    │   │   ├── MoodSelectorSection.tsx
    │   │   └── SurpriseMeSection.tsx
    │   ├── events/
    │   │   └── EventDiscoverySection.tsx
    │   ├── footer/
    │   │   └── Footer.tsx
    │   ├── hero/
    │   │   ├── HeroPlayground3D.tsx
    │   │   └── HeroSection.tsx
    │   ├── initiatives/
    │   │   └── UniverseShowcaseSection.tsx
    │   ├── navigation/
    │   │   └── Navbar.tsx
    │   ├── shared/
    │   │   ├── CustomCursor.tsx
    │   │   ├── FinalCtaSection.tsx
    │   │   ├── JoinModal.tsx
    │   │   ├── PlaygroundContext.tsx
    │   │   └── ThemeProvider.tsx
    │   └── speak-booth/
    │       └── ThirtySecondChallenge.tsx
    ├── data/
    │   ├── committee.ts            # 15 National Core Committee members
    │   ├── events.ts               # Events & announcements data
    │   ├── initiatives.ts          # 13 authentic InteractUp initiatives
    │   ├── interests.ts            # 12 interests, mood cards, gallery, live tracks, badges
    │   └── navigation.ts           # Navbar groups & authentic external links
    ├── lib/
    │   └── accents.ts              # Shared accent color token mappings
    └── types/
        └── index.ts                # Shared TypeScript interfaces
```

---

## Installation and Setup

### Prerequisites
- **Node.js** 20+ (matching `@types/node: ^20`)
- **npm** (comes with Node.js)

### Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd "Interact Hackathon"

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

**No environment variables are currently required.** All pages, interactive tools, themes, and datasets operate statically and client-side.

> Note: `next build` downloads Google Fonts (`Space Grotesk` and `Inter`) via `next/font/google`, so internet access is required during production builds.

---

## Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server (`next dev`) |
| `npm run build` | Builds the optimized production bundle (`next build`) |
| `npm run start` | Runs the production server (`next start`) |
| `npm run lint` | Runs ESLint across the repository (`eslint`) |
| `npx tsc --noEmit` | Runs TypeScript static type checking |

---

## Development Workflow

1. **Content & Data Updates:** Edit typed datasets in `src/data/` (`initiatives.ts`, `events.ts`, `interests.ts`, `committee.ts`, `navigation.ts`) without touching presentation components.
2. **Component & Styling Changes:** Use centralized theme variables from `src/app/globals.css` (`--bg-page`, `--text-primary`, `--outline-color`, `--offset-shadow-color`) so both Light and Dark themes remain consistent.
3. **Pre-Commit Verification:** Run type checking, linting, and a full production build before pushing:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

---

## Deployment Instructions

### Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the **Next.js** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
4. Leave Environment Variables empty (none required).
5. Click **Deploy**.

---

## Current Development Status

### Implemented (Frontend & Client-Interactive)
- All **14 App Router routes** (including 13 pre-rendered `/initiatives/[slug]` pages; 30 static/partial build outputs total).
- Complete **Light & Dark theme system** with persistent toggle and localStorage state.
- Interactive **Connect Circle Table** hero carousel + Three.js background playground.
- **Find Your Circle** multi-select filtering, **Speak Booth** dual-mode speaking lab (including Web Audio API mic waveform), **Community Wall** lightbox, **Surprise Me** randomizer, **Icebreaker Generator**, and **Playground Passport** (`localStorage`).
- **National Core Committee** 15-member directory and **Colleges / Companies / Immersion / Start Up Launchpad** pages.

### Sample / Client-Only Data (No Backend Yet)
- **No backend, database, or user authentication** is connected.
- `src/data/events.ts` includes clearly labeled **sample schedule formats** (`isSampleSchedule: true`) alongside active weekly Fluency batches (`isSampleSchedule: false`).
- **Streak Arena** and **Start Up Launchpad** checklists, **Playground Passport** badges, and **Speak Booth** audio diagnostics run strictly in-browser without server persistence.
- External joins/inquiries route to official InteractUp WhatsApp, LinkedIn, and Instagram links.

---

## Future Roadmap

- Connect a backend database (e.g., Supabase or Postgres) for live event schedules, user accounts, and persistent cross-device Streak Arena & Playground Passport progress.
- Add authenticated submission forms for Campus Chapter requests and Brand Live Project inquiries (currently routed via official WhatsApp/social channels).
- Expand server-side speech analytics or session history for Speak Booth if persistent coaching is introduced.

---

## Contributing Guidelines

1. Fork or branch from the main branch with a descriptive branch name (e.g., `feat/event-filter` or `fix/dark-theme-contrast`).
2. Keep data separate from UI components (`src/data/` vs `src/components/`).
3. Verify changes in **both Light Theme and Dark Theme** across desktop and mobile viewports.
4. Ensure `npx tsc --noEmit`, `npm run lint`, and `npm run build` all pass with zero errors before opening a pull request.

---

## License

This repository is marked `"private": true` in `package.json` and does not currently include an open-source `LICENSE` file. Contact the InteractUp team for usage or distribution permissions.
