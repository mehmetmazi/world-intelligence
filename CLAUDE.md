# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

- `npm run dev` — Start dev server (Next.js 16 with Turbopack)
- `npm run build` — Production build
- `npm run lint` — ESLint (flat config, no args needed)
- No test framework is configured

## Deployment

Deployed on Netlify using `@netlify/plugin-nextjs`. Config in `netlify.toml`.

## Architecture

Real-time geospatial intelligence dashboard built with Next.js 16, deck.gl (GlobeView), and Zustand. The entire UI is a single-page client-only app (`ssr: false` via `next/dynamic` in `page.tsx`).

### Data Flow Pattern

Each data layer follows a consistent three-part pattern:

1. **API Route** (`src/app/api/<layer>/route.ts`) — Server-side proxy that fetches from an external API, transforms the response, and returns normalized JSON. These proxy external services (OpenSky, USGS, CelesTrak, etc.).
2. **Hook** (`src/hooks/use<Layer>.ts`) — Client-side hook that polls the API route on an interval (configured in `src/lib/constants.ts` → `REFRESH_INTERVALS`), manages loading/error state, and writes data to the Zustand store.
3. **Layer** (`src/components/map/layers/<Layer>Layer.ts`) — Returns deck.gl layer instances that read from the store and render on the globe.

All layers are composed in `GlobeMap.tsx` and initialized in `Dashboard.tsx`.

### State Management

Single Zustand store at `src/store/index.ts`. Entity types defined in `src/store/types.ts`. The store holds all layer data, visibility toggles, UI state (selected entity, cursor position, basemap, distance tool).

### Key Conventions

- Layer colors, refresh intervals, and basemap URLs are centralized in `src/lib/constants.ts`
- All components are `"use client"` — the app has no server-rendered UI
- `satellite.js` and `ws` are listed as `serverExternalPackages` in `next.config.ts`
- The `Dashboard` is dynamically imported with `ssr: false` to avoid WebGL/canvas issues during SSR
- Keyboard shortcuts (1-9, 0, d, Escape) are bound in `Dashboard.tsx`
