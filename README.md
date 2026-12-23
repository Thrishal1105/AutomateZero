# AutomateZero — Next.js (App Router) Web Application

Official website for **AutomateZero** (`automatezero-web`) — *"Your Digital Growth Partner."* Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Motion** (`motion/react`) with React Server Components, local WebP/AVIF assets, and static site generation.

---

## Tech Stack & Dependencies

| Layer | Package / Implementation | Version / Details |
| :--- | :--- | :--- |
| **Framework** | `next` (App Router + Turbopack) | `16.5.0` |
| **UI Library** | `react`, `react-dom` | `^19.0.1` |
| **Language** | `typescript` | `^5.7.0` (`strict: true`, `@/*` → `./src/*`) |
| **Styling** | `tailwindcss`, `@tailwindcss/postcss` | `^4.0.0` (`@import "tailwindcss";` + `@theme inline`) |
| **Animations** | `motion` (`motion/react`) | `^12.23.24` (`MotionConfig reducedMotion="user"`) |
| **Icons** | `lucide-react` | `^0.546.0` |
| **Fonts** | `next/font/local` | Self-hosted `.woff2` (`Bricolage Grotesque`, `Plus Jakarta Sans`, `IBM Plex Mono`) |
| **Linting** | `eslint`, `eslint-config-next` | `16.5.0` (`core-web-vitals` + `typescript` flat config) |

---

## Architecture & Folder Structure

```text
├── public/
│   ├── favicon.ico                   # Multi-size (16/32/48) brand favicon
│   └── assets/
│       ├── brand/                    # Transparent WebP logo, symbol PNG icon & optimized 1200x1200 OG image
│       └── founders/                 # Local WebP founder portraits
├── src/
│   ├── app/
│   │   ├── fonts/                    # Self-hosted .woff2 files for next/font/local
│   │   ├── globals.css               # Tailwind v4 tokens, base styles, marquee keyframes, reduced-motion & focus rings
│   │   ├── layout.tsx                # Root Server Layout: fonts, Metadata API, Viewport, JSON-LD Organization, AppShell
│   │   ├── page.tsx                  # Static route (/): Home metadata + HomeView
│   │   ├── work/
│   │   │   ├── page.tsx              # Static route (/work): Portfolio metadata + WorkArchiveView
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # SSG route (/work/[slug]): generateStaticParams, generateMetadata, WorkDetailView
│   │   ├── not-found.tsx             # Static 404 page (noindex)
│   │   ├── error.tsx                 # Client error boundary
│   │   ├── sitemap.ts                # Native XML sitemap (/sitemap.xml)
│   │   └── robots.ts                 # Native robots.txt (/robots.txt)
│   ├── components/
│   │   ├── AppShell.tsx              # Client shell: LazyMotion, UIStateProvider, skip link, Header, Footer, WhatsAppWidget
│   │   ├── Header.tsx                # Floating obsidian pill navigation + mobile drawer
│   │   ├── Footer.tsx                # 12-column footer + oversized gradient wordmark
│   │   ├── BrandLogo.tsx             # Next/Image brand logo wrapper (horizontal & symbol variants)
│   │   ├── HomeView.tsx              # Server Component: Hero, Services, Selected Work, Why AutomateZero, About, Contact
│   │   ├── HeroSection.tsx           # Client Hero section with scroll-activated zoom-out choreography
│   │   ├── HeroFloatingCards.tsx     # 4 CSS-animated capability cards on desktop/laptop with scroll parallax
│   │   ├── CapabilityMarquee.tsx     # Scroll-reactive infinite capability ticker
│   │   ├── ServicesSection.tsx       # Interactive service tabs with keyboard arrow navigation
│   │   ├── ProjectPreviewFrame.tsx   # Interactive Desktop/Mobile project showcase frame
│   │   ├── AboutSection.tsx          # Server Component: brand narrative & founder profile cards
│   │   ├── ContactFormSection.tsx    # Validated enquiry form + optional POST endpoint / WhatsApp / mailto / copy fallbacks
│   │   ├── WhatsAppWidget.tsx        # Floating quick-chat widget with topic presets
│   │   ├── WorkArchiveView.tsx       # Filterable /work archive page
│   │   ├── WorkDetailView.tsx        # Server Component: project case-breakdown page
│   │   ├── NotFoundView.tsx          # 404 UI view
│   │   └── ui/
│   │       ├── Button.tsx            # Polymorphic Next Link / external anchor / button
│   │       ├── OffsetCard.tsx        # Server-safe offset coral-pink layered shadow + gradient-rim card
│   │       ├── ScrollMotion.tsx      # SectionBadge, HighlightWipe, LineReveal, Reveal, ScrollCard
│   │       ├── useHasScrolled.ts     # Defers scroll tracker activation until first scroll
│   │       └── menu-toggle-icon.tsx  # Animated mobile menu toggle SVG
│   ├── context/
│   │   └── UIStateContext.tsx        # Client UI state for service tab selection, form preselection & smooth hash scroll
│   └── data/
│       └── siteContent.ts            # Typed brand, services, portfolio projects, team & SEO configuration
├── next.config.ts                    # Image formats (AVIF/WebP), redirects & HTTP security headers
├── eslint.config.mjs                 # ESLint 9 flat config
├── postcss.config.mjs                # Tailwind v4 PostCSS plugin
├── tsconfig.json                     # TypeScript config (strict, @/* -> ./src/*)
├── AGENTS.md                         # Next.js agent guidance (auto-synced by next dev)
└── .env.example                      # Safe placeholder environment variable template
```

### Routing, SSG & Redirects

- **`/`** (`src/app/page.tsx`) — Statically pre-rendered Home page.
- **`/work`** (`src/app/work/page.tsx`) — Statically pre-rendered Portfolio archive with client-side category filters.
- **`/work/[slug]`** (`src/app/work/[slug]/page.tsx`) — Statically generated via `generateStaticParams` (`dynamicParams = false`) for:
  - `/work/chithrika-digital-studio`
  - `/work/vastraa`
  - `/work/jewellery-website-concept`
- **`/services`**, **`/about`**, **`/contact`** — Configured as permanent (`308`) redirects in `next.config.ts` to `/#services`, `/#about`, and `/#contact`.
- **`/sitemap.xml`** & **`/robots.txt`** — Generated natively by `src/app/sitemap.ts` and `src/app/robots.ts`.

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (verified with `v24.16.0`)
- **npm** `10+` (verified with `11.13.0`)

### Installation

```bash
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and configure values as needed:

| Variable | Description | Default / Behavior When Unset |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Production canonical base URL (e.g. `https://yourdomain.com`). | Falls back to `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, or `http://localhost:3000`. |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | Optional `POST` JSON endpoint for `ContactFormSection`. | Form validates input and provides direct WhatsApp, `mailto:`, and copy-to-clipboard fallbacks. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional digits-only international WhatsApp override (min 7 digits). | Defaults to `919347521582` (`+91 93475 21582`). |

### Development & Verification Commands

```bash
# Start local development server
npm run dev

# Type-check with TypeScript
npx tsc --noEmit

# Run ESLint
npm run lint

# Create production build
npm run build

# Start production server locally
npm run start
```

---

## Deployment (Vercel)

1. Initialize Git (if not yet initialized), push the repository to your Git provider (GitHub, GitLab, or Bitbucket), and import it in **Vercel** using the default **Next.js** framework preset (`npm run build`).
2. Initial deployment works immediately on Vercel's `.vercel.app` domain via `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` fallback (System Environment Variables enabled by default).
3. Once your custom domain is connected, configure **Vercel Project Settings → Environment Variables** and trigger a redeploy so static metadata, canonicals, JSON-LD, and `sitemap.xml` / `robots.txt` use it:
   - `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`)
   - `NEXT_PUBLIC_ENQUIRY_ENDPOINT` *(optional)*
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` *(optional)*
4. Verify after deploy:
   - `/`, `/work`, `/work/chithrika-digital-studio`, `/work/vastraa`, `/work/jewellery-website-concept`
   - `/services`, `/about`, `/contact` redirects (`308`)
   - `/favicon.ico`, `/sitemap.xml`, and `/robots.txt`
   - An unknown route (e.g. `/does-not-exist`) returning HTTP `404` with `noindex`
