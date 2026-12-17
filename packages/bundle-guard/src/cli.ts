// Usage: node src/cli.ts <dir>... Exits 1 if any built file holds an elevated key.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

import { scanText } from './scan.ts';

const TEXT = /\.(js|mjs|cjs|json|html|map|txt|bundle|hbc)$/;

function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* walk(path);
    else if (TEXT.test(name)) yield path;
  }
}

const dirs = process.argv.slice(2).map((d) => resolve(d));
if (dirs.length === 0) {
  console.error('Give at least one built directory to scan.');
  process.exit(2);
}
let files = 0;
const findings = dirs.flatMap((dir) =>
  [...walk(dir)].flatMap((file) => {
    files += 1;
    return scanText(file, readFileSync(file, 'latin1'));
  }),
);
for (const f of findings) console.error(`FOUND ${f.reason}: ${f.file}`);
console.log(`Scanned ${files} files in ${dirs.length} folders, ${findings.length} findings.`);
process.exit(findings.length > 0 ? 1 : 0);
