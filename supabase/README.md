# Backend

The system of record: Postgres, sign-in and server logic on Supabase. Nothing runs here yet; issue S01-5 adds the local, staging and production environments.

| Folder | What goes in it |
| --- | --- |
| `migrations/` | Versioned SQL, applied by script to every environment (BB-DATA-060) |
| `functions/` | Edge Functions for work that spans records or needs elevated access (BB-ARCH-001) |
| `tests/` | Database tests, including every visibility rule (BB-ARCH-002) |

Visibility rules live only in row-level security policies. Clients never receive the service key.
