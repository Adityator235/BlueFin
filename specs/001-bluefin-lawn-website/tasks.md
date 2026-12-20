# Tasks: Bluefin Lawn and Outdoor Solutions Website

**Input**: Design documents from `/specs/001-bluefin-lawn-website/`
**Prerequisites**: plan.md (required), spec.md (required), constitution.md (required)

**Tests**: Not requested in feature specification — no test tasks included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root
- Paths assume single project layout per plan.md

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Scaffold Vite + React + TypeScript project in repository root using `npm create vite@latest . -- --template react-ts`
- [X] T002 Normalize package.json with all required dependencies: `motion`, `tailwindcss`, `@tailwindcss/vite`, `@types/react`, `@types/react-dom`, `typescript`, `eslint`, `prettier`, `react-hook-form`, `zod`, `@hookform/resolvers`, `clsx`, `tailwind-merge`, `lucide-react`
- [X] T003 [P] Install Tailwind CSS with design system tokens — create `tailwind.config.ts` with `content`, `darkMode: "class"`, theme colors (`primary: #1A3C2A`, `secondary: #2D6A4F`, `accent: #D4A017`, `background: #FFF7ED`, `foreground: #0F172A`, `muted: #F5F9F6`, `border: #E2EDE6`, `destructive: #DC2626`, `ring: #1A3C2A`), font families (`poppins`, `open-sans`), and spacing
- [X] T004 [P] Configure TypeScript path aliases for `@/` — edit `tsconfig.json` `compilerOptions.paths`: `"@/*": ["./src/*"]`; ensure `vite.config.ts` has `resolve.alias` mapping `@` to `src`
- [X] T005 [P] Set up ESLint with React and TypeScript rules — create `eslint.config.js` with `@eslint/js`, `typescript-eslint`, and `eslint-plugin-react-hooks`; configure rules for `react-hooks/rules-of-hooks`, `react-hooks/exhaustive-deps`
- [X] T006 [P] Set up Prettier with default settings — create `.prettierrc` with `semi: true`, `trailingComma: "all"`, `singleQuote: true`, `printWidth: 80`, `tabWidth: 2`; create `.prettierignore` to exclude `node_modules/`, `dist/`
- [X] T007 [P] Initialize shadcn/ui with `components.json` — create with `style: "new-york"`, aliases for components, ui, hooks, lib, utils; run `npx shadcn@latest init -d`
- [X] T008 [P] Create `src/` folder structure per plan.md — create directories: `src/components/ui/`, `src/components/sections/`, `src/data/`, `src/hooks/`, `src/lib/`, `src/contexts/`; create placeholder files: `src/lib/utils.ts`, `src/hooks/useScrollAnimation.ts`, `src/contexts/ThemeContext.tsx`
- [X] T009 [P] Add Google Fonts preconnect tags to `index.html` `<head>` — add `<link rel="preconnect" href="https://fonts.googleapis.com">`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`, and `<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">`
- [X] T010 [P] Configure `src/index.css` with Tailwind directives — add `@tailwind base;`, `@tailwind components;`, `@tailwind utilities;`; define CSS custom properties for dark mode (`:root` and `.dark` blocks); add `@layer base` for font-family and base styles
- [X] T011 [P] Configure `vite.config.ts` with `@/` alias and build output — set `build.outDir: "dist"`, `server.port: 5173`, `resolve.alias` for `@` → `src/*`
- [X] T012 Verify dev server starts successfully — run `npm run dev`; confirm Vite dev server starts without errors at `http://localhost:5173`

**Checkpoint**: Dev server running, all configuration files in place, directory structure matches plan.md Project Structure section.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented. Constitution Data Separation Law requires data files to exist before any component imports them.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T013 [P] Create `Review` TypeScript type and export in `src/data/reviews.ts` — fields: `id: number`, `reviewerName: string`, `rating: number` (1-5), `text: string`, `date?: string`, `source: "Google"`
- [X] T014 Populate all 17 Google reviews as typed array in `src/data/reviews.ts` — 17 entries with placeholder names and placeholder text; `reviews.length === 17` (depends on T013)
- [X] T015 [P] Create `Service` TypeScript type and export in `src/data/services.ts` — fields: `id: number`, `name: string`, `description: string`, `icon: string` (Lucide icon name), `placeholderPrice: string`, `category?: string`
- [X] T016 Populate all 7 services with placeholder content in `src/data/services.ts` — lawn mowing, edging, flower bed installation, rock and mulch installation, tree services, property cleanup, garden consultation; each has placeholder description and pricing; `services.length === 7` (depends on T015)
- [X] T017 [P] Create `cn()` utility helper in `src/lib/utils.ts` — exports `cn(...classes: ClassValue[])` using `clsx` and `tailwind-merge`
- [X] T018 [P] Create `useScrollAnimation` hook in `src/hooks/useScrollAnimation.ts` — exports `useScrollAnimation()` returning `{ ref: RefObject, isInView: boolean }`; wraps `useInView` from `motion/react`; enforces constitution animation defaults (opacity 0→1, y 30→0, max 0.6s, `once: true`)
- [X] T019 [P] Create `ThemeContext` with localStorage persistence in `src/contexts/ThemeContext.tsx` — exports `ThemeProvider` component with `useTheme()` hook; persists to `localStorage` as `"theme"` key; returns `{ theme: "light" | "dark", toggleTheme: () => void }`; respects `prefers-reduced-motion`
- [X] T020 Wire `ThemeProvider` into `src/main.tsx` — wrap `<App />` with `<ThemeProvider>`; verify `npm run dev` starts and theme toggle persists across page reloads (depends on T019)

**Checkpoint**: All data files populated, utility hooks functional, theme context wired into app entry point. Components can now import from `/src/data/`, `@/lib/utils`, `@/hooks/useScrollAnimation`, and `@/contexts/ThemeContext`.

---

## Phase 3: User Story 1 - Find and Evaluate the Business (Priority: P1) 🎯 MVP

**Goal**: A visitor can land on the homepage, scroll through services and reviews, and see all content that converts visitors into leads.

**Independent Test**: A visitor can land on the homepage, scroll through the hero, services grid, and reviews sections — all content renders correctly with animations, dark mode, and responsive layout.

### Implementation for User Story 1

- [X] T021 [P] [US1] Create `HeroSection` component in `src/components/sections/HeroSection.tsx` — uses `motion/react` `motion.div` with `initial={{ opacity: 0, y: 30 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true }}`, `transition={{ duration: 0.6 }}`; displays Bluefin branding, tagline, and CTA button that scrolls to contact form; placeholder text per constitution
- [X] T022 [P] [US1] Create `ServicesSection` component in `src/components/sections/ServicesSection.tsx` — imports `services` from `@/data/services`; renders 7 `Card` components (shadcn) in a responsive CSS grid; each card shows Lucide icon, title, description, and "Contact for Pricing"; uses `motion/react` for staggered reveal with 0.1s delay per card
- [X] T023 [P] [US1] Create `ReviewsMarqueeStrip` component in `src/components/sections/ReviewsMarqueeStrip.tsx` — imports `reviews` from `@/data/reviews`; renders a horizontally scrolling marquee of review cards; each card shows `reviewerName`, `rating` stars, `body`, `timeAgo`, and optional `badge`; uses `motion/react` `motion.div` with infinite loop animation; 17 reviews displayed
- [X] T024 [P] [US1] Create `ReviewsMasonryGrid` component in `src/components/sections/ReviewsMasonryGrid.tsx` — imports `reviews` from `@/data/reviews`; renders reviews in a CSS masonry-style layout using `columns` or `grid`; each card shows full review details with tags; uses `motion/react` `whileInView` for scroll-triggered fade-in; 17 reviews displayed; responsive column count (1 mobile, 2 tablet, 3 desktop)
- [X] T025 [P] [US1] Create `Footer` component in `src/components/sections/Footer.tsx` — displays Bluefin Lawn and Outdoor Solutions branding, copyright year, placeholder contact info; uses `motion/react` for subtle fade-in; responsive layout; no hardcoded hex values — uses Tailwind design tokens from `tailwind.config.ts`

**Checkpoint**: At this point, User Story 1 content sections should be fully functional and testable independently. A visitor can scroll through hero, services, reviews, and footer with animations and dark mode working.

---

## Phase 4: User Story 2 - Contact the Business (Priority: P2)

**Goal**: A homeowner who is already interested can fill out the contact form with validation and receive a confirmation message.

**Independent Test**: A visitor can fill out the contact form, see validation feedback for invalid fields, and receive a confirmation message on submit.

### Implementation for User Story 2

- [X] T026 [US2] Create `ContactForm` component in `src/components/sections/ContactForm.tsx` — uses `react-hook-form` with `@hookform/resolvers/zod`; Zod schema validates name, email, phone (optional), service interest, message (required); shadcn `Input`, `Textarea`, `Select`, and `Button` components used; form state managed locally; placeholder backend submission with `// TODO — Connect after owner provides input: Jonathan's preferred email address for form submission notifications`; `npm run dev` shows form; submit triggers validation errors on invalid input

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently. A visitor can scroll through content and submit the contact form.

---

## Phase 5: User Story 3 - Navigate the Site Efficiently (Priority: P3)

**Goal**: A visitor who knows what they want can jump directly to a section using the navigation bar. On mobile, navigation collapses into a drawer.

**Independent Test**: A visitor can click any navigation link and scroll to the correct section. On a phone, the hamburger menu opens a drawer with the same links.

### Implementation for User Story 3

- [X] T027 [US3] Create `Navbar` component in `src/components/sections/Navbar.tsx` — renders navigation links in a `NavigationMenu` (shadcn); hamburger icon opens a `Sheet` (shadcn) drawer on viewports below 768px; theme toggle button calls `useTheme().toggleTheme()`; smooth scroll to sections on link click using `document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })`

**Checkpoint**: All user stories should now be independently functional. The full page renders with navigation, content, contact form, and footer.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Integration, lazy loading, dark mode verification, mobile-first testing, performance and accessibility audits

- [X] T028 Wire all components into `src/App.tsx` — render Navbar + HeroSection + ServicesSection + ReviewsMarqueeStrip + ReviewsMasonryGrid + ContactForm + Footer in order; `npm run dev` loads full page with all sections visible; no console errors; theme toggle persists across section navigation (depends on T021-T027)
- [X] T029 [P] Lazy-load below-fold sections with `React.lazy` and `Suspense` in `src/App.tsx` — replace direct imports of ServicesSection, ReviewsMarqueeStrip, ReviewsMasonryGrid, ContactForm, and Footer with `React.lazy(() => import("@/components/sections/..."))` and wrap each in `<Suspense fallback={<div className="h-64 flex items-center justify-center"><span className="animate-pulse">Loading…</span></div>)>`; HeroSection remains eagerly imported (depends on T028)
- [X] T030 [P] Add smooth scroll anchor behavior — add `scroll-behavior: smooth` to the `html` element in `src/index.css`; verify smooth scroll works on navbar link clicks for "Services", "Reviews", "Contact" sections (depends on T028)
- [X] T031 Verify and fix dark mode across all sections in `src/components/sections/*.tsx` and `src/index.css` — toggle dark mode in browser; every section uses `bg-background`/`bg-muted` for backgrounds, `text-foreground`/`text-muted-foreground` for text, `border-border` for borders; no section falls back to light-mode-only values; no text is unreadable against its background (depends on T028)
- [X] T032 Verify mobile-first layout at key breakpoints (375px, 768px, 1024px) in all components in `src/components/sections/` — no horizontal scroll, all text readable, buttons meet 44px minimum tap target, grid layouts collapse correctly (1 col at 375px, 2 at 768px, 3+ at 1024px), navbar Sheet drawer works below 768px (depends on T028)
- [X] T033 Run Lighthouse audit targeting 90+ — run `npx lighthouse http://localhost:5173 --output html --output-path lighthouse-report.html`; verify 90+ across Performance, Accessibility, Best Practices, and SEO for both mobile and desktop emulations (depends on T029)
- [X] T034 Verify WCAG 2.1 AA compliance checklist — manual audit of `src/components/sections/*.tsx` + live browser testing; all 5 criteria pass: contrast ratios >= 4.5:1 (normal text) and >= 3:1 (large text), visible focus indicators on all interactive elements, ARIA labels on icon-only buttons, full keyboard navigation through navbar and forms, alt text on all images (depends on T028)
- [X] T035 Audit PLACEHOLDER comments for owner input — grep `<!-- PLACEHOLDER` in JSX and `// PLACEHOLDER` in TS files; all PLACEHOLDER comments use constitution-compliant format (`<!-- PLACEHOLDER — Awaiting owner input -->` in JSX, `// PLACEHOLDER — Awaiting owner input` in TS); no orphaned or informal placeholders found (depends on T028)
- [X] T036 Audit TODO comments and ensure they are actionable — grep `TODO` in `src/**/*.ts` and `src/**/*.tsx`; every TODO comment is actionable (not vague), has an associated next step, and none are stale or already-resolved (depends on T028)

**Checkpoint**: All below-fold sections lazy-loaded, smooth scroll working, dark mode verified across every section, mobile-first layout confirmed at three breakpoints, Lighthouse 90+ achieved, WCAG 2.1 AA compliance verified, and all PLACEHOLDER/TODO comments audited.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — May integrate with US1 but should be independently testable
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) — May integrate with US1/US2 but should be independently testable

### Within Each User Story

- Models before services (not applicable — no backend models)
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T003-T011)
- All Foundational tasks marked [P] can run in parallel (T013, T015, T017, T018, T019)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- All US1 component tasks marked [P] can run in parallel (T021-T025)
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all US1 component tasks together (different files, no dependencies):
Task: "Create HeroSection component in src/components/sections/HeroSection.tsx"
Task: "Create ServicesSection component in src/components/sections/ServicesSection.tsx"
Task: "Create ReviewsMarqueeStrip component in src/components/sections/ReviewsMarqueeStrip.tsx"
Task: "Create ReviewsMasonryGrid component in src/components/sections/ReviewsMasonryGrid.tsx"
Task: "Create Footer component in src/components/sections/Footer.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1
   - Developer B: User Story 2
   - Developer C: User Story 3
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All business content must live in `/src/data/` per Constitution Data Separation Law
- All animations must use `motion/react` import path per Constitution Animation Discipline
- All placeholder content must use constitution-compliant comment formats per Constitution Comment Standards