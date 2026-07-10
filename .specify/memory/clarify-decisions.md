# Clarify Phase — Resolved Decisions

## Repository Baseline

**Decision:** The current repository is intentionally a bare spec-driven repo with tooling and memory files only. There is no existing React/Vite application to preserve or migrate. The only runtime dependency currently installed is `motion` at the project root. No `src/` directory, Vite config, Tailwind config, TypeScript config, `public/` directory, or HTML entry point exists yet.

**Implications:**
- The implementation phase must bootstrap the application from scratch.
- No existing frontend files are at risk of being overwritten.
- The first implementation block in the eventual plan must cover:
  1. Scaffolding Vite + React + TypeScript
  2. Normalizing `package.json` dependencies
  3. Configuring Tailwind CSS
  4. Configuring path aliases
  5. Setting up the initial `src/` structure
  6. Integrating Motion for React using `motion/react` imports only

**Date Resolved:** 2026-07-10
