# Environments and keys

Spec 16.3. Staging and production are separate Supabase projects (US region) with separate storage buckets. Production data is never copied to staging.

| Environment | Where | Data | How it gets migrations |
| --- | --- | --- | --- |
| Local | `supabase start` in Docker | Synthetic only | `supabase db reset` applies `supabase/migrations/` and `supabase/seed.sql` |
| CI | A fresh local database per run | Synthetic only | `database` job: start, reset, `supabase test db` (pgTAP) |
| Staging | Supabase project "botany-bay-staging" | Synthetic and test accounts | Automatic on merge to `main` (`deploy-database.yml`) |
| Production | Supabase project "botany-bay-production" | Real data | Manual run of `deploy-database.yml`, held until a reviewer approves the `production` environment |

## Migrations

New file in `supabase/migrations/` named `<timestamp>_<name>.sql`, created with `supabase migration new <name>`. Never edit a migration that has merged (BB-DATA-060). Each must work for app versions still in use (BB-DATA-061): add before you remove, and remove only after the forced-update threshold.

## Who needs which key

Never commit a key. Never put the service-role key in the mobile app, the public web pages or `packages/shared` (BB-ARCH-004). CI fails if one appears in a built bundle.

| Secret or variable | Kind | Where it lives | Who and what needs it |
| --- | --- | --- | --- |
| `SUPABASE_ACCESS_TOKEN` | Secret | GitHub repository secret | The deploy workflow, to link and push migrations. Owner creates it at supabase.com/dashboard/account/tokens |
| `SUPABASE_DB_PASSWORD` | Secret | GitHub environment secret, once for `staging` and once for `production` | The deploy workflow, to connect to that project's database |
| `SUPABASE_PROJECT_REF` | Variable | GitHub environment variable, once per environment | The deploy workflow. Not secret |
| Supabase URL and anon key | Public | Expo environment variables per build profile (from S01-7) | The mobile app. The anon key is meant for clients; row-level security protects the data |
| Service-role key | Secret | Supabase Edge Function secrets only, per project | Edge Functions that need elevated access. Nothing else |

## Owner setup (once)

1. Create two Supabase projects in a US region: staging and production.
2. In GitHub, Settings > Environments, create `staging` and `production`. On `production`, add yourself under Required reviewers and restrict deployment branches to `main`.
3. Add the secrets and variables in the table above.
4. Record the result in `docs/manual-verification.md`.
