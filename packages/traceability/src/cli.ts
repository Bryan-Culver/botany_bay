// Usage: node src/cli.ts [resultsDir] [outFile]. Never fails the build on gaps (S01-4).
import { appendFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

import { buildMatrix, parseManualLog, parseSpec, parseTestReport, renderMarkdown } from './matrix.ts';

const root = resolve(import.meta.dirname, '../../..');
const resultsDir = resolve(process.argv[2] ?? join(root, 'traceability/results'));
const outFile = resolve(process.argv[3] ?? join(root, 'traceability/matrix.md'));

const files = existsSync(resultsDir) ? readdirSync(resultsDir).filter((f) => f.endsWith('.json')) : [];
const tests = files.flatMap((f) => parseTestReport(readFileSync(join(resultsDir, f), 'utf8')));
const manualPath = join(root, 'docs/manual-verification.md');

const matrix = buildMatrix(
  parseSpec(readFileSync(join(root, 'docs/spec.md'), 'utf8')),
  tests,
  existsSync(manualPath) ? parseManualLog(readFileSync(manualPath, 'utf8')) : [],
);
const markdown = renderMarkdown(matrix);

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, markdown);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown);
console.log(`Traceability: ${files.length} result files, ${tests.length} tests, ${matrix.gaps.length} gaps -> ${outFile}`);
