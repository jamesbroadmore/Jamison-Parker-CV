# PRD — Jamison Parker Portfolio (cdxi ventures)

## Original Problem Statement
Build a landing page: redesign and polish the website https://jamisonparker.runable.site/ —
a one-page personal portfolio for Jamison Parker, Brand Principal at cdxi ventures (Perth, WA).

## Architecture
- Frontend: React 19 (CRA + craco), Tailwind, framer-motion, sonner. Single page at `/`.
- Backend: FastAPI + MongoDB (motor). Contact form persistence.
- Design system: `/app/design_guidelines.json` — "Industrial Chic / Neon Noir". Dark obsidian
  (#040404) base, electric lime (#CCFF00) accent. Fonts: Cabinet Grotesk (display),
  Outfit (body), JetBrains Mono (mono).

## User Personas
- Recruiters / founders / partners evaluating Jamison for strategic roles, advisory, ventures.

## Core Requirements (static)
- Faithful, polished one-page redesign keeping the brand's Neon Noir identity.
- Sections: Hero, Stats, Why Hire Me, Career (timeline), Skills, Ventures & Clients,
  Education, Points of Interest, Marquee, Contact (working form), Footer.

## Implemented (2026-06-22)
- Full responsive landing page with all 7 sections + sticky nav + mobile menu.
- Animated stat counters, scroll-reveal (framer-motion), expandable career timeline,
  skills tag clusters, owned/client venture grid, kinetic marquee.
- Working contact form -> POST /api/contact (MongoDB), success/error toasts, Download CV.
- Fixed env-level webpack-dev-server v5 vs CRA v4 devServer config incompatibility in craco.config.js.

## Backlog / Remaining
- P1: Email notification on new contact (Resend/SendGrid) instead of DB-only.
- P2: Real PDF CV download (currently a .txt placeholder).
- P2: Light/dark toggle, individual venture detail pages.

## Next Tasks
- Await user feedback on visual direction; iterate per requests.
