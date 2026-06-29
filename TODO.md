# TODO - audit & make project work locally

- [x] Step 0: Gather repo info (read env + startup/server scaffold)
- [x] Step 1: Identify local runtime blockers (server env validation throws on missing vars)
- [x] Step 2: Update `src/lib/env.server.ts` so missing Supabase/Gemini vars do not prevent dev server boot (dev-only graceful mode)

- [x] Step 3: Ensure client env parsing doesn\'t throw when VITE_* vars are missing (use defaults / optional schema)

- [ ] Step 4: Add/verify `.env.example` keys match code expectations
- [ ] Step 5: Run `npm run dev` and verify app boot locally
- [ ] Step 6: Run `npm run lint` and `npm run build` (or at least `lint`) to ensure no TS/ESLint errors

