# AnimeOrbit V3 Architecture

## High-Level Overview

TanStack Start application with server functions for data fetching and AI calls.

### Layers

1. **Presentation (src/routes, src/components)**
   - File-based routing with TanStack Router
   - Reusable UI components (AnimeCard, WatchButton, etc.)
   - Layouts with Navbar, Footer, Providers

2. **Business Logic (src/lib)**
   - `jikan.functions.ts` - Server functions for Jikan API (cached, throttled)
   - `providers.config.ts` - **Single source of truth** for all streaming providers (official first)
   - `provider-checker.ts` - Domain health checking, preference persistence
   - `media.functions.ts` - AI-powered WhereToWatch
   - Supabase client and types

3. **Data & State**
   - React Query for client caching
   - Supabase for user data (favorites, watchlist, profiles)
   - LocalStorage fallback for offline

4. **AI Layer**
   - Gemini primary for recommendations and provider URL validation
   - Structured outputs with Zod
   - Graceful fallback to rule-based or OpenAI

5. **Streaming Integration**
   - WatchButton + ProviderSelectorModal
   - Automatic mirror selection with health checks (cached 24h)
   - Preference memory per provider

## Key Improvements in V3 (vs Final)

- Consolidated provider logic into dedicated `src/lib/provider-system/`
- Stronger typing for all anime and provider data
- Unified error boundary and loading skeleton system
- Better code splitting and lazy loading
- Removed any duplicated search/recommendation code
- Enhanced security (no secrets in client, RLS enforced)

## Folder Structure (Target)

```
src/
├── components/
│   ├── ui/           # Radix + custom primitives
│   ├── skeletons/    # Reusable loading states
│   ├── reels/        # ReelsFeed, ReelPlayer, etc.
│   ├── AnimeCard.tsx
│   ├── WatchButton.tsx
│   ├── WhereToWatch.tsx
│   └── ...
├── lib/
│   ├── jikan.functions.ts
│   ├── providers.config.ts
│   ├── provider-checker.ts
│   ├── provider-system.ts (barrel)
│   ├── supabase.ts
│   ├── analytics.ts
│   └── env.server.ts
├── routes/
│   ├── __root.tsx
│   ├── index.tsx
│   ├── anime.$id.tsx
│   ├── search.tsx
│   ├── my-list.tsx
│   ├── reels.tsx
│   ├── genre/$name.tsx
│   ├── studio/$name.tsx
│   ├── seasonal.tsx
│   └── ...
├── hooks/
│   └── use-provider.tsx
├── types/
│   └── index.ts
└── server.ts (error wrapper)
```

## Data Flow Example (Anime Detail)

User visits /anime/16498
→ Route loads → useQuery for anime detail (Jikan)
→ WhereToWatch calls server function fetchStreamingProviders(title)
→ AI validates URLs or falls back
→ WatchButton uses provider system for quick links
→ User can add to watchlist (Supabase or local)

## Performance Targets
- Time to interactive < 2s on 4G
- Image lazy loading + WebP
- React Query staleTime tuned per content type
- Provider domain checks cached client-side 24h

This architecture ensures maintainability and scalability for future features like premium player, user sync, etc.