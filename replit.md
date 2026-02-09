# HARA FOODS & NUTRITION - Company Website

## Overview

This is the company website for **HARA FOODS & NUTRITION Pvt. Ltd.**, an Indian nutrition company building a daily nutrition platform starting with affordable healthy snacking under its consumer brand **HSnack**. The website serves as a brand presence to build trust and credibility with consumers, partners, and potential investors. It features product showcases (flavored Makhana snacks), company information, partnership inquiries, contact forms, and newsletter signups.

The app follows a full-stack TypeScript monorepo pattern with a React frontend (Vite) and an Express backend, using PostgreSQL via Drizzle ORM for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript (no SSR, client-side rendering only)
- **Build Tool**: Vite with HMR support for development
- **Routing**: Wouter (lightweight client-side router) — NOT React Router
- **State/Data Fetching**: TanStack React Query for server state management
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite` plugin) with CSS custom properties for theming
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives. Components live in `client/src/components/ui/`
- **Animations**: Framer Motion for scroll-based and page animations
- **Typography**: Google Fonts — Lora (serif headings) and Manrope (sans body)
- **Theme**: Dark mode by default with an earthy, natural color palette (forest greens, warm stones, golden accents)

### Pages
- `/` — Home (hero with video background, product showcase, newsletter signup)
- `/about` — Company story and values
- `/products` — Product catalog with nutrition details
- `/why-hsnack` — Brand differentiators and trust signals
- `/partnerships` — B2B partnership and bulk order information
- `/contact` — Contact form

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript, compiled with tsx for development and esbuild for production
- **API Pattern**: RESTful JSON API under `/api/*` prefix
- **Endpoints**:
  - `POST /api/contact` — Submit contact form inquiry
  - `POST /api/newsletter` — Subscribe to newsletter (with duplicate check)
- **Validation**: Zod schemas generated from Drizzle table definitions via `drizzle-zod`
- **Storage Layer**: `IStorage` interface with `DatabaseStorage` implementation for clean abstraction

### Database
- **Database**: PostgreSQL (required, connection via `DATABASE_URL` environment variable)
- **ORM**: Drizzle ORM with `node-postgres` driver
- **Schema Location**: `shared/schema.ts` (shared between frontend and backend)
- **Tables**:
  - `contact_inquiries` — id (serial), name (text), email (text), message (text), created_at (timestamp)
  - `newsletter_signups` — id (serial), email (text, unique), created_at (timestamp)
- **Migrations**: Use `npm run db:push` (drizzle-kit push) to sync schema to database

### Build & Development
- **Dev mode**: `npm run dev` starts the Express server with Vite middleware for HMR (`server/vite.ts`)
- **Production build**: `npm run build` runs the custom `script/build.ts` which builds the client with Vite and bundles the server with esbuild into `dist/`
- **Production start**: `npm start` runs `dist/index.cjs`
- **Static serving**: In production, Express serves the built client from `dist/public/` with SPA fallback

### Project Structure
```
client/               # Frontend React application
  src/
    components/       # Custom components (navigation-menu.tsx)
      ui/             # shadcn/ui components
    pages/            # Route page components
    hooks/            # Custom React hooks
    lib/              # Utilities (queryClient, cn helper)
    assets/           # Static assets (videos)
  public/             # Public static files (images)
  index.html          # HTML entry point
server/               # Backend Express application
  index.ts            # Server entry point
  routes.ts           # API route definitions
  storage.ts          # Database access layer
  db.ts               # Database connection setup
  vite.ts             # Vite dev middleware setup
  static.ts           # Production static file serving
shared/               # Shared code between frontend and backend
  schema.ts           # Drizzle database schema + Zod validation
script/
  build.ts            # Production build script
migrations/           # Drizzle migration files
```

### Path Aliases
- `@/*` → `client/src/*`
- `@shared/*` → `shared/*`
- `@assets` → `attached_assets/`

## External Dependencies

### Database
- **PostgreSQL** — Primary database, connected via `DATABASE_URL` environment variable. Required for the application to start.

### Key NPM Packages
- **drizzle-orm** + **drizzle-kit** — Database ORM and migration tooling
- **express** v5 — HTTP server framework
- **@tanstack/react-query** — Client-side data fetching and caching
- **framer-motion** — Animation library for React
- **wouter** — Lightweight client-side routing
- **zod** + **drizzle-zod** — Schema validation
- **shadcn/ui** ecosystem — Radix UI primitives, class-variance-authority, clsx, tailwind-merge
- **connect-pg-simple** — PostgreSQL session store (available but not currently used for sessions)

### Replit-Specific
- `@replit/vite-plugin-runtime-error-modal` — Runtime error overlay in development
- `@replit/vite-plugin-cartographer` — Development tooling (dev only)
- `@replit/vite-plugin-dev-banner` — Dev environment banner (dev only)
- Custom `vite-plugin-meta-images` — Updates OpenGraph meta tags with Replit deployment URL