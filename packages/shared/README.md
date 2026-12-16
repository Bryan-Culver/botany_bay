# Shared rules

Types, limits and business rules that the mobile app, public web pages and tests use together.

**Interface:** everything exported from `src/index.ts`, imported as `@botany-bay/shared`. The package ships TypeScript source and has no build step or runtime dependencies.

These rules give people quick feedback. They do not enforce anything: the database must apply the same rule (BB-DATA-013).

    npm test --workspace @botany-bay/shared
