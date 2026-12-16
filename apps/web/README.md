# Public web pages

Read-only pages on Cloudflare Workers for people without the app. It currently serves a home page and one generic "not available" page. Shared Greens arrive in Sprint 10 and the showcase in Sprint 12.

**Interface:** `src/index.ts` exports the Worker's `fetch` handler.

**Rule:** this site may read public data only, and never holds a Supabase service key (BB-ARCH-004).

    npm run web                                # from the repository root
    npm test --workspace @botany-bay/web
    npm run build --workspace @botany-bay/web  # bundle without deploying
