<!--
  SYNC IMPACT REPORT — PATCH v1.0.5 (Conflict Resolution C1 C2 Risk 7)
  Version change: 1.0.4 → 1.0.5 (PATCH — background color C1, Framer Motion naming C2, Google Fonts preconnect Risk 7)
  Modified principles: (none — first version)
  Added sections: Core Principles (7), Design System, Handoff Requirements,
    Development Workflow (Data Separation Law, Comment Standards
    subsections), Deployment Rules,
    Governance
  Removed sections: (none)
  Templates requiring updates:
    - .specify/templates/plan-template.md — Constitution Check gate added (⚠ pending)
    - .specify/templates/spec-template.md — No changes needed (⚠ pending)
    - .specify/templates/tasks-template.md — No changes needed (⚠ pending)
  Follow-up TODOs: None
-->

# Bluefin Lawn and Outdoor Solutions Website Constitution

## Core Principles

### I. Locked Technology Stack

The technology stack is confirmed and locked. No library, framework, or tool
may be added or removed without amending this constitution first.

- Framework: React with Vite and TypeScript
- Styling: Tailwind CSS
- Components: shadcn/ui primitives with 21st.dev inspired architecture
- Animations: Motion for React (formerly Framer Motion)
     - npm package: motion
     - Correct import: import { motion } from "motion/react"
     - Incorrect import that must never be used: import { motion } from "framer-motion"
     - No other animation library permitted alongside this one
- Deployment: Vercel or Netlify free tier only
- Local AI tools: Claude Code and Qwen 3.6 via Ollama
- Workflow: GitHub Spec-Kit spec-driven development
- Typography Loading: Google Fonts via preconnect hints and CSS import. Google Fonts is the one explicitly permitted external resource for typography. All other external CDN dependencies remain prohibited. The following preconnect tags must appear in index.html:
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
     Google Fonts import URL:
     https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap

Rationale: The builder is a 15-year-old with zero budget and limited
availability. A minimal, well-understood stack reduces cognitive load,
prevents dependency bloat, and ensures Jonathan can hand off and maintain
the project after launch.

### II. Mobile First

Every line of CSS and every layout decision must target the smallest
supported screen first.

- Primary test width: 375px (iPhone SE / first-generation iPhone 13 mini)
- All component styles must pass visual inspection at 375px before
  responsive breakpoints are added
- Touch targets must be at least 44x44 pixels
- Navigation must use a collapsible drawer on mobile

Rationale: Most local-business website visitors browse on phones.
Mobile-first guarantees the largest audience gets the best experience
by default.

### III. Full Dark Mode

The application MUST support both light and dark themes using Tailwind's
`dark:` variant system.

- A visible dark/light mode toggle MUST appear in the navbar
- Every component, card, section, and surface must define both `dark:`
  and light variants
- No hardcoded color values in JSX or component files — all colors must
  flow through Tailwind's theme configuration

Rationale: Dark mode is a standard expectation. Using Tailwind's built-in
system keeps the implementation simple and maintainable for a solo
builder.

### IV. Animation Discipline

All animation imports must use motion/react as the import path. The framer-motion package name is deprecated and must never appear anywhere in the codebase.

All scroll-triggered animations MUST use Motion for React with strict limits.

- Use `whileInView` for every scroll animation
- Initial state: opacity 0, y 30
- Animated state: opacity 1, y 0
- `viewport={{ once: true }}` on every animated element — animations
  must NOT repeat when scrolling back up
- Maximum animation duration: 0.6 seconds
- Grid card layouts: stagger delay of 0.1 seconds per card

Rationale: Subtle animations improve perceived quality without
complicating the codebase. Strict limits prevent animation creep and
keep performance high.

### V. Placeholder Content Rules

Every placeholder element MUST be marked with an HTML comment:

```
<!-- PLACEHOLDER — Awaiting owner input -->
```

- Hero section image: placeholder background with descriptive overlay text
- Service cards: generic icons and placeholder copy
- Footer: placeholder legal links (Privacy Policy, Terms of Service)
- Social media links: placeholder hrefs with `#`

Rationale: Clear markers let Jonathan identify exactly what needs
replacing at launch without scanning every file.

### VI. No Secrets in Code

No hardcoded passwords, API keys, tokens, or credentials may exist
anywhere in the repository.

- Environment variables go in `.env` files listed in `.gitignore`
- Form submissions use TODO markers, not real endpoints
- If a third-party service is needed later, its API key is stored only
  in the deployment platform's environment settings

Rationale: The builder is 15 years old. Keeping secrets out of the
repo eliminates credential leakage risk entirely.

### VII. Lighthouse Performance

The site MUST achieve a Lighthouse performance score of 90 or above.

- Target score: 90+ on both mobile and desktop
- Image assets: use WebP or AVIF format with appropriate sizing
- No animation library other than Motion for React (to keep bundle small)
- Code-splitting: lazy-load non-critical sections where feasible

Rationale: A fast site signals professionalism for a local business and
ranks better in search results.

## Design System

### Colors

| Role           | Value      | Usage                            |
|---------------|-----------|---------------------------------|
| Primary        | `#1A3C2A` | Deep forest green — headings, navbar, CTA buttons |
| Background     | `#FFF7ED` | Clean white — page background    |
| Accent         | `#D4A017` | Gold amber — highlights, icons, hover states |

All colors MUST be defined in Tailwind's theme configuration. No
hardcoded hex values in JSX.

### Typography

- Headings: Poppins (weights 400, 500, 600, 700)
- Body: Open Sans (weights 300, 400, 500, 600, 700)
- Google Fonts import URL:
  https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap
- Rationale: UI/UX Pro Max skill selected Poppins and Open Sans as the optimal pairing for a professional local service business. Mood: modern, professional, clean, friendly, approachable.

### Spacing

- Use Tailwind's default spacing scale (multiples of 0.25rem / 1px)
- Section padding: minimum `py-16` on mobile, `py-24` on desktop

## Handoff Requirements

### Account Ownership

- All accounts (Vercel/Netlify, domain registrar, analytics) MUST be
  registered under Jonathan's email address
- The builder transfers full account and code ownership to Jonathan at
  launch

### Documentation

- `README.md` MUST contain plain-English instructions for:
   - Installing dependencies (`npm install`)
   - Running the dev server (`npm run dev`)
   - Building for production (`npm run build`)
   - Replacing placeholder content (search for `PLACEHOLDER` comments)
   - Updating service descriptions and pricing
   - Changing hardcoded review text
- No technical jargon without a plain-English explanation

### Post-Launch Markers

- Every unfinished backend connection MUST carry this comment:
   ```
   <!-- TODO — Connect after owner provides input -->
   ```
- The contact form frontend is built first with no backend connection
- Real service pricing, photos, gallery, logo, domain, and social
  links are NOT built until Jonathan provides them

### Out of Scope Until Jonathan Provides Input

- Real service pricing
- Real photos and gallery
- Form backend and notification routing
- Domain connection
- Logo
- Social media links
- About section bio and service area

## Development Workflow

### Spec-Driven Development

All features follow the Spec-Kit workflow:

1. **Specify**: Write a feature spec describing what to build and why
2. **Plan**: Create an implementation plan derived from the spec
3. **Tasks**: Break the plan into discrete, ordered tasks
4. **Implement**: Execute tasks in order, committing after each logical group

### Commit Discipline

- Meaningful commit messages describing what changed and why
- Commit after each task or logical group of related changes
- Use feature branches for all work

### Data Separation Law

All business content must be fully separated from component logic.
This rule is not optional.

- All reviews, service descriptions, service names, pricing
  placeholders, and any other business-facing copy must live
  exclusively inside files located in `/src/data/`
- Component files must import content from `/src/data/` files. They
  must never define business content strings internally
- The following data files are required and must exist before any
  component that depends on them is built:
     - `/src/data/reviews.ts` — contains all 17 hardcoded Google
       reviews as a typed array
     - `/src/data/services.ts` — contains all placeholder service
       cards as a typed array
- If a component needs to display text that came from the business
  owner, that text lives in a data file. No exceptions.
- Rationale: Jonathan is a non-technical owner. Keeping all editable
  content in isolated data files means he or any future maintainer
  can update the site by editing one clearly named file without
  touching component logic.

### Comment Standards

Two comment formats are required throughout the codebase. Using the
wrong format in the wrong context is a constitution violation.

Format A — Use inside JSX return blocks only:
<!-- PLACEHOLDER — Awaiting owner input -->
<!-- TODO — Connect after owner provides input: [description of what is needed] -->

Format B — Use inside TypeScript and JavaScript files, outside of
JSX return blocks:
// PLACEHOLDER — Awaiting owner input
// TODO — Connect after owner provides input: [description of what is needed]

Rules:

- Every piece of content waiting on Jonathan must carry a PLACEHOLDER
  comment immediately above it
- Every unfinished backend connection or integration must carry a
  TODO comment immediately above it
- The [description] field in TODO comments is not optional. It must
  name exactly what Jonathan needs to provide before that line can
  be completed. For example:
    // TODO — Connect after owner provides input:
    // Jonathan's preferred email address for form
    // submission notifications
- A global search for the word PLACEHOLDER must return every single
  unfinished content item in the codebase
- A global search for the word TODO must return every single
  unfinished integration point in the codebase
- Rationale: At handoff, Jonathan or any future maintainer can run
  two searches and instantly know the complete list of everything
  that still needs real content or a real backend connection.

### Builder Constraints

- The builder is 15 years old and works on this project during summer
  only
- The site cannot be maintained by the builder during the school year
- All work must be done in focused summer sprints
- Code must be simple enough for a non-technical owner to update

## Deployment Rules

### Free Tier Only

- Deployment platform: Vercel or Netlify free tier
- No paid services, subscriptions, or credit card entries
- Zero-dollar budget for the entire project

### Repository

- Hosted on GitHub
- Main branch protected: only force-push after owner approval
- All code owned by Jonathan — builder retains no proprietary rights

## Governance

This constitution is the supreme authority for the project. Every
decision — architecture, styling, component choice, animation, deployment
— must comply with these rules.

### Compliance

- Every `/speckit-plan` output includes a Constitution Check gate
- Before any implementation phase begins, verify compliance with all
  seven core principles
- Violations must be documented and justified in the plan's
  Complexity Tracking table

### Amendment Process

This constitution can only be changed under the following conditions:

1. **Owner Request**: Jonathan (the business owner) requests a change.
   The amendment must be documented in the constitution file itself with
   the date, the principle being modified, the old text, and the new
   text.

2. **Builder Departure**: If the current builder can no longer work on
   the project, the incoming maintainer may propose amendments to adapt
   the constitution to new constraints. The amendment must be committed
   with a message explaining the reason.

3. **Technical Impossibility**: If a rule cannot be followed due to a
   technical limitation (e.g., a library no longer supports a required
   feature), the rule may be amended with a commit message documenting
   the limitation and the replacement approach.

Amendments follow this process:

1. Write the proposed change as a comment block above the section to
   be amended, explaining the reason
2. Commit the change with a descriptive message
3. Update the `Last Amended` date at the bottom of this document
4. Update the version number per semantic versioning:
    - MAJOR: Backward-incompatible principle removal or redefinition
    - MINOR: New principle or section added
    - PATCH: Clarification, wording fix, or non-semantic refinement

No other conditions justify changing this constitution. If a rule
conflicts with a business goal, the rule changes through amendment —
not by silent violation.

**Version**: 1.0.5 | **Ratified**: 2026-07-09 | **Last Amended**: 2026-07-10
