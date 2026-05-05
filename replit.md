# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### Varolyn Healthcare Website (`artifacts/varolyn-website`)
- **Type**: react-vite, frontend-only (no backend needed)
- **Preview Path**: `/`
- **Stack**: React + Vite, TailwindCSS, Framer Motion, Wouter, React Hook Form + Zod
- **Logo**: `/public/varolyn-logo.png` (from attached_assets)
- **Pages**: Home, Services, About, Gallery, Contact Us, Blogs
- **Features**:
  - Sticky top CTA bar (WhatsApp + Call)
  - Animated 3D service cards with mouse-tilt effect
  - Glassmorphism cards throughout
  - Framer Motion scroll animations
  - Contact form with honeypot anti-spam
  - LocalBusiness JSON-LD schema on home page
  - FAQ schema on home + services pages
  - Per-page SEO (title, description, OG tags)
  - Google Maps embed on Contact page
  - Mobile-first responsive design
  - No login, no registration, no pricing
- **Brand**: Teal primary (#0d9488 equivalent), Indigo secondary, Playfair Display headings, Inter body
