# AnimeOrbit V3

**AI-Powered Anime Discovery & Streaming Platform**

Production-grade rebuild of AnimeOrbit with modern best practices, strict engineering standards from Netflix, HiAnime, Crunchyroll, and AniList.

## Vision

The world's best open-source anime discovery and streaming companion — fast, beautiful, reliable, and extensible.

## Tech Stack

- **Framework**: TanStack Start (Vite + React 19 + TypeScript)
- **Routing**: TanStack Router (file-based)
- **Data**: React Query + Jikan API (MyAnimeList)
- **Backend**: Supabase (Auth, Database, RLS)
- **AI**: Gemini 2.0 Flash (primary) + OpenAI fallback
- **UI**: Tailwind CSS 4 + Radix UI + Framer Motion
- **Streaming Providers**: Intelligent multi-provider system with health checking

## Key Features (Preserved & Enhanced)

- Intelligent "Where to Watch" with AI-validated provider URLs
- Premium WatchButton + Provider mirror selection
- Reels / Shorts feed (TikTok-style anime clips)
- AI Starter Pack recommendations
- Advanced search with debounce + genre filtering
- My List (Favorites, Watchlist statuses)
- Full SEO: sitemap, robots, structured data, OG tags
- Monetag ad integration (non-intrusive)
- Seasonal, Genre, Studio hub pages
- Dark premium UI with galaxy/neon aesthetics

## Project Principles (V3)

- Clean architecture, no mechanical copies from V2
- Single source of truth for providers (`src/lib/providers.config.ts`)
- Strict TypeScript, no any
- Modular, reusable components
- Graceful error handling + retry logic everywhere
- Performance: lazy loading, caching, code splitting
- Accessibility & mobile-first
- Production-ready deployment (Vercel ready)

## Getting Started (Local)

```bash
cp .env.example .env
# Fill Supabase + optional GEMINI_API_KEY
npm install
npm run dev
```

## Deployment

See `DEPLOYMENT.md` (to be added in Phase 2).

## Status

**Current Phase**: Phase 1 - Repository Initialization & Architecture

See `PROJECT_STATUS.md` for detailed progress.

---

Built with ❤️ for the anime community. Following the highest engineering standards.