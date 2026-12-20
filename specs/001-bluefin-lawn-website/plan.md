# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command. See `.specify/templates/plan-template.md` for the execution workflow.

## Summary

Bluefin Lawn and Outdoor Solutions is a local lawn care and landscaping business with a 5.0-star Google rating across 17 reviews. This project builds a single-page marketing website that showcases services, displays customer reviews, and provides a contact form for quote requests. The site is built with React + Vite + TypeScript, styled with Tailwind CSS and shadcn/ui primitives, animated with Motion for React, and deployed on Vercel free tier. All business content is separated into `/src/data/` TypeScript files so the non-technical owner (Jonathan) can update the site without touching component logic. The entire build operates on a zero-dollar budget with no paid services or subscriptions.

## Technical Context

- **Language/Version**: TypeScript 5.x, React 19, Node 20+
- **Primary Dependencies**: React, Vite, Tailwind CSS, shadcn/ui (Radix UI primitives), Motion for React (`motion/react` import only), React Hook Form, Zod, @hookform/resolvers, clsx, tailwind-merge, lucide-react
- **Storage**: None — static site, no database
- **Testing**: None at launch — no testing framework
- **Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge) on desktop and mobile
- **Project Type**: Single-page marketing website
- **Performance Goals**: Lighthouse score of 90+ on mobile and desktop (Constitution Principle VII)
- **Constraints**: Zero-dollar budget, Vercel free tier only, Motion for React is the only animation library, all business content in `/src/data/`, no hardcoded hex values in JSX, no external CDN except Google Fonts for typography
- **Scale/Scope**: Single page, ~6 sections, 17 hardcoded reviews, 7 service cards, ~200KB gzipped total
- **21st.dev component selection**: Deferred until implementation — components will be sourced from 21st.dev during the implement phase per the constitution's 21st.dev inspired architecture requirement

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Compliance Strategy | Violation? |
|-----------|-------------------|------------|
| I. Locked Technology Stack | React + Vite + TS, Tailwind, shadcn/ui, motion, Vercel free tier — all confirmed | No |
| II. Mobile First | Primary test width 375px; all components styled at base then responsive | No |
| III. Full Dark Mode | Tailwind `dark:` strategy; theme toggle in navbar; localStorage persistence | No |
| IV. Animation Discipline | `motion/react` import only; `whileInView`, opacity 0/y30 → 1/y0, `once: true`, max 0.6s, 0.1s stagger | No |
| V. Placeholder Content Rules | `<!-- PLACEHOLDER — Awaiting owner input -->` in JSX; `// PLACEHOLDER` in TS files | No |
| VI. No Secrets in Code | No hardcoded credentials; `.env` in `.gitignore`; form backend is TODO | No |
| VII. Lighthouse Performance | WebP/AVIF images, no extra animation libs, lazy-load where feasible, preconnect hints for fonts | No |
| Data Separation Law | All business content in `/src/data/reviews.ts` and `/src/data/services.ts` | No |
| Comment Standards | Format A (JSX) and Format B (TS) enforced; grep audit in Phase 4 | No |

**All gates pass. No violations to justify.**

## Project Structure

### Documentation (this feature)

```text
specs/001-bluefin-lawn-website/
├── spec.md                 # Feature specification
├── plan.md                 # This file (/speckit-plan command output)
├── research.md             # Phase 0 output (NEEDS CLARIFICATION resolution)
├── data-model.md           # Phase 1 output (Review, Service, NavSection entities)
├── quickstart.md           # Phase 1 output (local dev setup guide)
├── contracts/              # Phase 1 output (not applicable — no external APIs)
└── tasks.md                # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

### Source Code (repository root)

```text
public/
└── favicon.ico

src/
├── main.tsx                # React entry point
├── App.tsx                 # Page assembly: Navbar + sections
├── index.css               # Tailwind directives, CSS custom properties, Google Fonts import
├── components/
│     ├── ui/               # shadcn/ui primitives (button, card, input, navigation-menu, sheet, select, textarea)
│     └── sections/         # Page sections (Navbar, HeroSection, ServicesSection, ReviewsSection, ContactForm, Footer)
├── data/                  # Business content — constitution Data Separation Law
│     ├── reviews.ts        # All 17 Google reviews (typed array)
│     └── services.ts       # All 7 service cards (typed array)
├── hooks/                 # Custom React hooks
│     └── useScrollAnimation.ts   # Wraps useInView for whileInView animations
├── lib/                   # Utilities
│     └── utils.ts          # cn() helper (clsx + tailwind-merge)
└── contexts/              # App-level state
       └── ThemeContext.tsx         # Dark/light mode with localStorage persistence

index.html                  # Vite entry point, Google Fonts preconnect tags
vite.config.ts              # Vite config with @/ path alias
tsconfig.json               # TypeScript config with paths
tailwind.config.ts          # Tailwind config with design system tokens
components.json             # shadcn/ui registry configuration
package.json                # npm dependencies
eslint.config.js            # ESLint configuration
.prettierrc                 # Prettier configuration
vercel.json                 # Vercel deployment config (build: npm run build, output: dist)
```

**Structure Decision**: Single-project web application layout. The `src/components/sections/` directory holds page-level components (Navbar, HeroSection, ServicesSection, ReviewsSection, ContactForm, Footer). The `src/components/ui/` directory holds shadcn/ui primitives installed via `npx shadcn@latest add`. The `src/data/` directory holds all business-facing content per the Data Separation Law. All color tokens are defined in `tailwind.config.ts` and `src/index.css` — no hardcoded hex values in JSX.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |

## Phase 1 — Bootstrap and Foundation

**Purpose**: Initialize the Vite + React + TypeScript project with Tailwind CSS, shadcn/ui, linting, and the full `src/` directory structure.

| ID | Task | Command / File Change | Dependency | Verification |
|----|------|----------------------|------------|--------------|
| TASK-001 | Scaffold Vite + React + TypeScript project | `npm create vite@latest . -- --template react-ts` (in project root) | NONE | `package.json` exists with `react` and `vite` dependencies; `src/main.tsx` and `src/App.tsx` created by Vite |
| TASK-002 | Normalize package.json with all required dependencies | Add to `package.json` dependencies: `motion`, `tailwindcss`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `typescript`, `eslint`, `prettier`, `react-hook-form`, `zod`, `@hookform/resolvers`, `clsx`, `tailwind-merge`, `lucide-react` | TASK-001 | `npm install` succeeds with zero errors; `node_modules/` contains all listed packages |
| TASK-003 | Install Tailwind CSS with design system tokens | Run `npx tailwindcss init -m` to create `tailwind.config.ts`; configure `content`, `darkMode: "class"`, theme colors (`primary: #1A3C2A`, `secondary: #2D6A4F`, `accent: #D4A017`, `background: #FFF7ED`, `foreground: #0F172A`, `muted: #F5F9F6`, `border: #E2EDE6`, `destructive: #DC2626`, `ring: #1A3C2A`), font families (`poppins`, `open-sans`), and spacing | TASK-002 | `tailwind.config.ts` exists with all color tokens; `npx tailwindcss -i ./src/index.css -o ./dist/test.css --minify` produces valid CSS |
| TASK-004 | Configure TypeScript path aliases for @/ | Edit `tsconfig.json` `compilerOptions.paths`: `"@/*": ["./src/*"]`; ensure `vite.config.ts` has `@rollup/plugin-alias` or Vite `resolve.alias` mapping `@` to `src` | TASK-002 | `import { cn } from "@/lib/utils"` resolves without TypeScript errors in a test file |
| TASK-005 | Set up ESLint with React and TypeScript rules | Create `eslint.config.js` with `@eslint/js`, `typescript-eslint`, and `eslint-plugin-react-hooks`; configure rules for `react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps`; add `--ext .ts,.tsx` | TASK-002 | `npx eslint src/` runs with zero errors on scaffolded files |
| TASK-006 | Set up Prettier with default settings | Create `.prettierrc` with defaults: `semi: true`, `trailingComma: "all"`, `singleQuote: true`, `printWidth: 80`, `tabWidth: 2`; create `.prettierignore` to exclude `node_modules/`, `dist/` | TASK-002 | `npx prettier --check src/` runs without errors on scaffolded files |
| TASK-007 | Initialize shadcn/ui with components.json | Create `components.json` with `style: "new-york"` (21st.dev compatible), `aliases: { components: "@/components", ui: "@/components/ui", hooks: "@/hooks", lib: "@/lib", utils: "@/components/ui" }`; run `npx shadcn@latest init -d` | TASK-002, TASK-003 | `src/components/ui/button.tsx` exists after `npx shadcn@latest add button`; `components.json` is valid JSON |
| TASK-008 | Create src/ folder structure per Project Structure | Create directories: `src/components/ui/`, `src/components/sections/`, `src/data/`, `src/hooks/`, `src/lib/`, `src/contexts/`; create empty placeholder files: `src/lib/utils.ts`, `src/hooks/useScrollAnimation.ts`, `src/contexts/ThemeContext.tsx` | TASK-002 | `ls src/components/ui/ src/components/sections/ src/data/ src/hooks/ src/lib/ src/contexts/` shows all directories exist |
| TASK-009 | Add Google Fonts preconnect tags to index.html | Edit `index.html` `<head>`: add `<link rel="preconnect" href="https://fonts.googleapis.com">`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`, `<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">` | TASK-002 | `index.html` contains all three font tags; `npm run dev` starts without console errors |
| TASK-010 | Configure src/index.css with Tailwind directives | Create `src/index.css` with `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`; define CSS custom properties for dark mode (`:root { --background: #FFF7ED; --foreground: #0F172A; --primary: #1A3C2A; --accent: #D4A017; }`, `.dark { --background: #0F172A; --foreground: #FAFAFA; --primary: #2D6A4F; --accent: #D4A017; }`); add `@layer base` for font-family and base styles | TASK-003, TASK-008 | `src/index.css` imports successfully in `main.tsx`; `@tailwind` directives compile without warnings |
| TASK-011 | Configure vite.config.ts with @/ alias and build output | Create `vite.config.ts` with `@rollup/plugin-alias` for `@` → `src/*`; set `build.outDir: "dist"`; set `server.port: 5173`; verify `index.html` is the root entry | TASK-002, TASK-004 | `npm run dev` starts on port 5173; `@/lib/utils` imports resolve |
| TASK-012 | Verify dev server starts successfully | Run `npm run dev`; confirm the Vite dev server starts without errors and serves the scaffolded React app at `http://localhost:5173` | TASK-010, TASK-011 | Browser loads the Vite welcome page; no console errors |

**Checkpoint**: Dev server running, all configuration files in place, directory structure matches Project Structure section.

## Phase 2 — Data and Configuration

**Purpose**: Create all data files, utility hooks, and the theme context that components depend on. Constitution Data Separation Law requires `src/data/reviews.ts` and `src/data/services.ts` to exist before any component that imports them.

| ID | Task | File | Dependency | Verification |
|----|------|------|------------|--------------|
| TASK-013 | Create Review TypeScript type and export | `src/data/reviews.ts` | TASK-012 | File exports `Review` type with fields: `id: number`, `reviewerName: string`, `rating: number` (1-5), `text: string`, `date?: string`, `source: "Google"`; TypeScript compiles with zero errors |
| TASK-014 | Populate all 17 Google reviews as typed array | `src/data/reviews.ts` | TASK-013 | Array contains exactly 17 entries with placeholder names (e.g., "John D.", "Sarah M.") and placeholder text (e.g., "Great service, very professional..."); `reviews.length === 17` |
| TASK-015 | Create Service TypeScript type and export | `src/data/services.ts` | TASK-012 | File exports `Service` type with fields: `id: number`, `name: string`, `description: string`, `icon: string` (Lucide icon name), `placeholderPrice: string`, `category?: string`; TypeScript compiles with zero errors |
| TASK-016 | Populate all 7 services with placeholder content | `src/data/services.ts` | TASK-015 | Array contains all 7 services: lawn mowing, edging, flower bed installation, rock and mulch installation, tree services, property cleanup, garden consultation; each has placeholder description and pricing; `services.length === 7` |
| TASK-017 | Create cn() utility helper | `src/lib/utils.ts` | TASK-012 | Exports `cn(...classes: ClassValue[])` using `clsx` and `tailwind-merge`; `import { cn } from "@/lib/utils"` resolves without errors |
| TASK-018 | Create useScrollAnimation hook | `src/hooks/useScrollAnimation.ts` | TASK-012 | Exports `useScrollAnimation()` returning `{ ref: RefObject, isInView: boolean }`; wraps `useInView` from `motion/react`; enforces constitution animation defaults (opacity 0→1, y 30→0, max 0.6s, once: true) |
| TASK-019 | Create ThemeContext with localStorage persistence | `src/contexts/ThemeContext.tsx` | TASK-012 | Exports `ThemeProvider` component with `useTheme()` hook; persists to `localStorage` as `"theme"` key; returns `{ theme: "light" | "dark", toggleTheme: () => void }`; includes inline script pattern for `index.html` to prevent flash of wrong theme; respects `prefers-reduced-motion` |
| TASK-020 | Wire ThemeProvider into main app entry point | `src/main.tsx` | TASK-019 | Wrap `<App />` with `<ThemeProvider>`; verify `npm run dev` starts and theme toggle persists across page reloads in the browser |

**Checkpoint**: All data files populated, utility hooks functional, theme context wired into the app entry point. Components can now import from `/src/data/`, `@/lib/utils`, `@/hooks/useScrollAnimation`, and `@/contexts/ThemeContext`.

## Phase 3 — Component Build

**Purpose**: Build all page-level UI components — Navbar, Hero, Services, Reviews, Contact Form, and Footer — consuming the data layer from Phase 2. Component selection from 21st.dev happens during implementation, not during planning; this phase defines the component boundaries, props, and integration points only.

| ID | Task | Exact file(s) to create or modify | Dependency | Verification |
|----|------|-------------------------------------|------------|--------------|
| TASK-021 | Create Navbar component with mobile Sheet drawer and theme toggle | `src/components/sections/Navbar.tsx` | TASK-019 | Renders navigation links in a `NavigationMenu` (shadcn); hamburger icon opens a `Sheet` (shadcn) drawer on viewports below 768px; theme toggle button calls `useTheme().toggleTheme()`; `npm run dev` shows navbar on all breakpoints |
| TASK-022 | Create HeroSection component with motion/react animations | `src/components/sections/HeroSection.tsx` | TASK-021 | Uses `motion/react` `motion.div` with `initial={{ opacity: 0, y: 30 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `once: true`, `transition={{ duration: 0.6 }}`; displays Bluefin branding, tagline, and CTA button; placeholder text per constitution; Lighthouse performance check passes |
| TASK-023 | Create ServicesSection component with card grid | `src/components/sections/ServicesSection.tsx` | TASK-021, TASK-016 | Imports `services` from `@/data/services`; renders 7 `Card` components (shadcn) in a responsive CSS grid; each card shows Lucide icon, title, description, and "Contact for Pricing"; uses `motion/react` for staggered reveal; `services.length === 7` verified |
| TASK-024 | Create ReviewsMarqueeStrip component | `src/components/sections/ReviewsMarqueeStrip.tsx` | TASK-021, TASK-014 | Imports `reviews` from `@/data/reviews`; renders a horizontally scrolling marquee of review cards; each card shows `reviewerName`, `rating` stars, `body`, `timeAgo`, and optional `badge`; uses `motion/react` `motion.div` with infinite loop animation; 17 reviews displayed; `npm run dev` shows continuous scroll |
| TASK-025 | Create ReviewsMasonryGrid component | `src/components/sections/ReviewsMasonryGrid.tsx` | TASK-021, TASK-014 | Imports `reviews` from `@/data/reviews`; renders reviews in a CSS masonry-style layout (using `columns` or `grid`); each card shows full review details with tags; uses `motion/react` `whileInView` for scroll-triggered fade-in; 17 reviews displayed; responsive column count (1 mobile, 2 tablet, 3 desktop) |
| TASK-026 | Create ContactForm component with React Hook Form and Zod validation | `src/components/sections/ContactForm.tsx` | TASK-021 | Uses `react-hook-form` with `@hookform/resolvers/zod`; Zod schema validates name, email, phone (optional), message (required); shadcn `Input`, `Textarea`, `Select`, and `Button` components used; form state managed locally; placeholder backend submission (TODO); `npm run dev` shows form; submit triggers validation errors on invalid input |
| TASK-027 | Create Footer component | `src/components/sections/Footer.tsx` | TASK-021 | Displays Bluefin Lawn and Outdoor Solutions branding, copyright year, placeholder contact info; uses `motion/react` for subtle fade-in; responsive layout; no hardcoded hex values — uses Tailwind design tokens from `tailwind.config.ts` |
| TASK-028 | Wire all components into App.tsx and verify full page render | `src/App.tsx` | TASK-021, TASK-022, TASK-023, TASK-024, TASK-025, TASK-026, TASK-027 | `App.tsx` renders Navbar + HeroSection + ServicesSection + ReviewsMarqueeStrip + ReviewsMasonryGrid + ContactForm + Footer in order; `npm run dev` loads full page with all sections visible; no console errors; theme toggle persists across section navigation |

**Notes for implementation**:
- **21st.dev component selection**: Tasks TASK-021 through TASK-027 defer component variant selection to implementation time. The implementer will source matching components from 21st.dev (e.g., `navigation-menu`, `sheet`, `card`, `marquee`, `form`, `footer`) and adapt them to the props defined above.
- **motion/react imports**: All components must import exclusively from `motion/react` (not `framer-motion`). Animation props follow constitution defaults: `whileInView`, opacity 0→1, y 30→0, max duration 0.6s, `once: true`, 0.1s stagger where applicable.
- **Theme persistence**: All components consume theme via `useTheme()` from `@/contexts/ThemeContext`; no inline theme state.
- **Data Separation Law**: No component hardcodes business content. All reviews come from `@/data/reviews`, all services from `@/data/services`.

**Checkpoint**: All seven page sections built, wired into `App.tsx`, and rendering correctly with theme toggle, animations, and responsive layouts.

## Phase 4 — Integration and Polish

**Purpose**: Integrate lazy-loaded components, polish interactions, verify dark mode and mobile-first responsiveness, and run quality audits (Lighthouse, WCAG, placeholder/TODO). No new components — only integration, verification, and audit.

| ID | Task | Exact file(s) to create or modify, or command to run | Dependency | Verification |
|----|------|--------------------------------------------------------|------------|--------------|
| TASK-029 | Lazy-load below-fold sections with React.lazy and Suspense | `src/App.tsx` | TASK-028 | Replace direct imports of ServicesSection, ReviewsMarqueeStrip, ReviewsMasonryGrid, ContactForm, and Footer with `React.lazy(() => import("@/components/sections/..."))` and wrap each in `<Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>)>`; HeroSection remains eagerly imported; `npm run dev` loads full page with all sections rendering; no console errors |
| TASK-030 | Add smooth scroll anchor behavior to navbar links | `src/components/sections/Navbar.tsx`, `src/index.css` | TASK-028 | Add `scroll-behavior: smooth` to the `html` element in `index.css`; add a `scrollToSection` handler in Navbar that calls `document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })` on nav link clicks; click "Services", "Reviews", "Contact" and verify smooth scroll to each section |
| TASK-031 | Verify and fix dark mode across all sections | `src/components/sections/Navbar.tsx`, `HeroSection.tsx`, `ServicesSection.tsx`, `ReviewsMarqueeStrip.tsx`, `ReviewsMasonryGrid.tsx`, `ContactForm.tsx`, `Footer.tsx`, `src/index.css` | TASK-028 | Toggle dark mode in browser; every section uses `bg-background`/`bg-muted` for backgrounds, `text-foreground`/`text-muted-foreground` for text, `border-border` for borders; no section falls back to light-mode-only values; no text is unreadable against its background |
| TASK-032 | Verify mobile-first layout at key breakpoints | All components in `src/components/sections/` | TASK-028 | Use DevTools device toolbar at 375px, 768px, and 1024px; no horizontal scroll, all text readable, buttons meet 44px minimum tap target, grid layouts collapse correctly (1 col at 375px, 2 at 768px, 3+ at 1024px), navbar Sheet drawer works below 768px |
| TASK-033 | Run Lighthouse audit targeting 90+ | `npx lhci autorun` (with `npm run dev` running) or `npx lighthouse http://localhost:5173 --output html --output-path lighthouse-report.html` | TASK-029 | Lighthouse report shows 90+ across Performance, Accessibility, Best Practices, and SEO for both mobile and desktop emulations |
| TASK-034 | Verify WCAG 2.1 AA compliance checklist | Manual audit of `src/components/sections/*.tsx` + live browser testing | TASK-028 | All 5 criteria pass: contrast ratios >= 4.5:1 (normal text) and >= 3:1 (large text), visible focus indicators on all interactive elements, ARIA labels on icon-only buttons, full keyboard navigation through navbar and forms, alt text on all images |
| TASK-035 | Audit PLACEHOLDER comments for owner input | Grep `<!-- PLACEHOLDER` in JSX and `// PLACEHOLDER` in TS files | TASK-028 | All PLACEHOLDER comments use constitution-compliant format (`<!-- PLACEHOLDER — Awaiting owner input -->` in JSX, `// PLACEHOLDER — Awaiting owner input` in TS); no orphaned or informal placeholders found |
| TASK-036 | Audit TODO comments and ensure they are actionable | Grep `TODO` in `src/**/*.ts` and `src/**/*.tsx` | TASK-028 | Every TODO comment is actionable (not vague), has an associated next step, and none are stale or already-resolved |

**Checkpoint**: All below-fold sections lazy-loaded, smooth scroll working, dark mode verified across every section, mobile-first layout confirmed at three breakpoints, Lighthouse 90+ achieved, WCAG 2.1 AA compliance verified, and all PLACEHOLDER/TODO comments audited.
