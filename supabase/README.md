# Backend

The system of record: Postgres, sign-in and server logic on Supabase. Local, staging and production environments, and the keys each needs, are in [`docs/environments.md`](../docs/environments.md). No product tables yet.

| Folder | What goes in it |
| --- | --- |
| `migrations/` | Versioned SQL, applied by script to every environment (BB-DATA-060) |
| `functions/` | Edge Functions for work that spans records or needs elevated access (BB-ARCH-001) |
| `tests/` | Database tests, including every visibility rule (BB-ARCH-002) |

Visibility rules live only in row-level security policies. Clients never receive the service key.

## Working locally

Needs Docker and the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started).

```
supabase start        # whole local stack
supabase db reset     # clean database: all migrations, then seed.sql
supabase test db      # pgTAP tests in tests/database/
supabase migration new <name>
```

Name each database test with the requirement ID it verifies (BB-VER-001). `config.jsonc` holds the local settings; set `DO_NOT_TRACK=1` to turn off CLI telemetry.
