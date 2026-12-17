# Working rules for Claude Code

`docs/spec.md` is the source of truth for requirements (spec Section 16.13). Architecture decisions are in `docs/decisions/`.

## Before you write code

1. Read the issue you were given in full.
2. Read every spec section the issue cites, and the requirements it names.
3. If the issue and the spec disagree, stop and ask the owner. Do not change a requirement, scope or threshold without an owner decision recorded in the decision log.

## Rules

- Business rules live in the database (constraints and row-level security) or Edge Functions, never only in the client (BB-ARCH-001, BB-ARCH-002). Client checks are for quick feedback only.
- Never put service keys or other elevated credentials in a client: not in the mobile app, the public web pages or `packages/shared` (BB-ARCH-004). Secrets stay in GitHub, Expo, Supabase and Cloudflare secret stores. Never commit `.env` files.
- Every test name carries the ID of the requirement it verifies, for example `BB-UPD-005 queued update syncs once after retry` (BB-VER-001).
- All interface text comes from translation files. Never hard-code it.
- Schema changes are versioned migrations that work with supported app versions (BB-DATA-060). Edge Function breaking changes need a new version (BB-ARCH-003).
- Prefer managed services with free or low tiers. Add no advertising, attribution or tracking SDKs (BB-DATA-030).
- Requirement IDs are stable and never reused.

## Definition of done

Work is done only when all of these hold:

- [ ] Every acceptance criterion has a test named with its requirement ID, or an entry in `docs/manual-verification.md`.
- [ ] CI is green, including the row-level security tests.
- [ ] Any schema change is a versioned migration that works with supported app versions.
- [ ] The module README is current.

## Commands

    npm install
    npm run lint
    npm run typecheck
    npm test

CI (`.github/workflows/ci.yml`) runs these plus the web and mobile builds on every pull request. Keep it passing when you add packages or scripts.

## Pull requests

Use the pull request template. List requirement IDs, tests added and migration notes. Do not merge on a failing check.
