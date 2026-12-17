# @botany-bay/traceability

Generates the requirements traceability matrix (BB-VER-002) and flags tests that break BB-VER-001.

```
npm run traceability     # from the repository root
```

It runs every workspace's `test:json` script, then reads:

- requirement IDs from `docs/spec.md` (lines like `- **BB-XXX-000** ...`);
- test names and results from the JSON reports in `traceability/results/` (Vitest and Jest);
- manual checks from `docs/manual-verification.md` (BB-VER-003). A row whose result starts with "Pending" does not count.

Output is `traceability/matrix.md` (git-ignored). CI uploads it as the `traceability-matrix` artifact and shows it in the run summary.

- A requirement with no test or manual entry is listed as a gap. Gaps do not fail the build yet.
- A requirement under a heading, or on a line, that mentions "Phase 2" or "Phase 3" is deferred and not counted as a gap.
- A test naming an ID that is not in the spec is listed under "unknown requirement ID". A test with no ID is listed too.

Add a `test:json` script to any new test workspace so its results are included.
