# Botany Bay

A great place to grow yourself.

Botany Bay is a mobile social network for gardeners, built around documented plants ("Greens") rather than isolated posts. The requirements are in [docs/spec.md](docs/spec.md).

## Layout

| Path | What it holds |
| --- | --- |
| [apps/mobile](apps/mobile) | iOS and Android app: React Native, Expo, TypeScript |
| [apps/web](apps/web) | Read-only public pages on Cloudflare Workers |
| [packages/shared](packages/shared) | Types, limits and rules used by both apps |
| [supabase](supabase) | Database migrations, Edge Functions and database tests |
| [docs](docs) | Product specification and architecture decision records |

## Set up

You need Node 22.13 or later.

    npm install

## Run

    npm run mobile    # Expo development server for the iOS and Android app
    npm run web       # public pages on your machine

## Check

    npm run lint
    npm run typecheck
    npm test

Each covers every package. Name every test that proves a requirement with that requirement's ID, for example `BR-10 an update holds at most 10 photos`.

## At the end of each sprint

1. Run a security scan: `npm audit`, plus the repository's Dependabot and secret scanning alerts.
2. Go through the open Dependabot pull requests. Rebase and merge the ones that still apply, and close the ones that don't.
3. Fix critical findings within 7 days and high findings within 30 (spec Section 13.7).

## License

Proprietary. You may read this code and run it for noncommercial research. Any other use needs written permission. See [LICENSE](LICENSE).
