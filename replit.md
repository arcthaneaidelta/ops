# Ops Studio Demo

A production-grade interactive frontend demo of the Ops Studio platform — an AI-assisted operational conversion and deployment architecture system built for hotel operations management (HotelHub / OperationsHub).

## Run & Operate

- `pnpm --filter @workspace/ops-studio run dev` — run the demo (port auto-assigned)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- React + Vite (frontend only, no backend)
- Tailwind CSS v4 + CSS custom properties for the design system
- wouter — client-side routing
- framer-motion — page transitions and panel animations
- vaul — mobile bottom sheet drawers
- lucide-react — icons
- Google Fonts: DM Serif Display, Inter, JetBrains Mono

## Where things live

- `artifacts/ops-studio/src/pages/` — 5 pages: LandingPage, Dashboard, ConversionEngine, DeploymentPrep, GovernanceAudit
- `artifacts/ops-studio/src/components/` — shared components (Sidebar, TopNav, StatusBadge, LoadingScreen, FlowDiagram, OrgTree, etc.)
- `artifacts/ops-studio/src/data/index.ts` — all hardcoded demo data
- `artifacts/ops-studio/src/hooks/` — useTheme, useScrollAnimation, useSkeletonLoader
- `artifacts/ops-studio/src/index.css` — full design system (colors, fonts, shadows, radius)

## Architecture decisions

- Frontend-only demo — no backend, no API calls, all data hardcoded in `src/data/`
- Design system uses CSS custom properties with space-separated HSL values (no hsl() wrapper in variable definitions)
- Dark mode toggled via `.dark` class on `document.documentElement`, persisted in localStorage
- wouter router base set to `import.meta.env.BASE_URL` (stripped trailing slash) for proxy compatibility
- framer-motion AnimatePresence used for page transitions and panel slide-ins

## Product

5-page interactive demo of Ops Studio:
1. **Landing Page** — Marketing page with animated hero, architecture flow diagram, governance pillars, milestone roadmap, and footer
2. **Dashboard** — Overview with stat cards, conversion table (row click opens drawer), CSS bar chart, quick actions
3. **Conversion Engine** — 4-method input selector, 2.5s AI processing simulation with typewriter status lines, editable draft preview with flagged field resolution
4. **Deployment Prep** — Queue table, deployment detail side panel with governance checklist, propagation org tree
5. **Governance & Audit** — Immutable audit log with inline expand, governance rules accordion, milestone progress tracker

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- `History` icon from lucide-react must be explicitly imported in LandingPage.tsx — it's used in the governance pillars card array but is easy to miss in the import list
- Google Fonts `@import url(...)` must be the very first line of `index.css` — before `@import "tailwindcss"` — or PostCSS will fail silently
- All CSS custom property values are space-separated HSL numbers without the `hsl()` wrapper: `--accent-blue: 213 49% 33%`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
