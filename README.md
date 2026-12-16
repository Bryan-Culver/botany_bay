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
| [docs](docs) | Product specification |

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
