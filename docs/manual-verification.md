# Manual verification log

Requirements verified by inspection or manual test (BB-VER-003). Add one row per check; never edit past rows.

| Date | Tester | Requirement | Result |
| --- | --- | --- | --- |
| 2026-12-17 | Claude Code (owner to confirm) | BB-ARCH-004, spec 13.7: secret scanning and push protection | Pending. Owner enables both under Settings > Code security, then pushes a fake key on a throwaway branch and records that it was blocked or flagged. |
| 2026-12-17 | Claude Code | Spec 16.4: merges blocked on failure | Ruleset "CI to Master" on the default branch requires a pull request and the check "Lint, type check, test and build". Confirm by opening a pull request with a failing test and checking the merge button is disabled. |
| 2026-12-17 | Claude Code (owner to confirm) | BB-DATA-060, BB-DATA-061 staging deploys on merge to main | Pending. Needs the owner setup in docs/environments.md. Then merge a new migration and confirm the "Deploy database" run applies it to staging. |
| 2026-12-17 | Claude Code (owner to confirm) | BB-DATA-060 production deploys only by manual approval | Pending. Needs the `production` environment with a required reviewer. Then start "Deploy database" by hand and confirm it waits for approval. |
