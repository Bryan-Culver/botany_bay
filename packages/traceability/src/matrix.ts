// Builds the requirements traceability matrix (BB-VER-002) from the spec,
// test results and the manual verification log (BB-VER-003). Pure functions only.

export type Outcome = 'passed' | 'failed' | 'skipped';

export interface TestResult {
  name: string;
  outcome: Outcome;
}

export interface Requirement {
  id: string;
  /** True when the spec places it in Phase 2 or 3, so it is not counted as a gap. */
  deferred: boolean;
}

export interface ManualEntry {
  requirement: string;
  date: string;
  result: string;
}

export interface Matrix {
  rows: { id: string; tests: TestResult[]; manual: ManualEntry[]; status: string }[];
  /** Tests whose name carries an ID that is not in the spec. */
  unknownIds: { id: string; test: string }[];
  /** Tests whose name carries no requirement ID at all (BB-VER-001). */
  untagged: string[];
  gaps: string[];
  deferred: string[];
}

const ID = /\bBB-[A-Z]+-\d{3}\b/g;
const PHASE = /\bPhase [23]\b/;

export const idsIn = (text: string): string[] => [...new Set(text.match(ID) ?? [])];

/** Reads every requirement ("- **BB-XXX-000** ...") and marks Phase 2 and 3 ones. */
export function parseSpec(spec: string): Requirement[] {
  const found = new Map<string, Requirement>();
  let heading = '';
  for (const line of spec.split('\n')) {
    if (/^#{1,6} /.test(line)) heading = line;
    const m = /^\s*- \*\*(BB-[A-Z]+-\d{3})\*\*(.*)$/.exec(line);
    if (m?.[1] && !found.has(m[1])) {
      found.set(m[1], { id: m[1], deferred: PHASE.test(heading) || PHASE.test(m[2] ?? '') });
    }
  }
  return [...found.values()];
}

/** Reads table rows of docs/manual-verification.md: date, tester, requirement, result. */
export function parseManualLog(log: string): ManualEntry[] {
  const entries: ManualEntry[] = [];
  for (const line of log.split('\n')) {
    if (!line.startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 4 || !/^\d{4}-\d{2}-\d{2}/.test(cells[0] ?? '')) continue;
    for (const requirement of idsIn(cells[2] ?? '')) {
      entries.push({ requirement, date: cells[0] ?? '', result: cells[3] ?? '' });
    }
  }
  return entries;
}

/** Reads Vitest and Jest JSON reports; both list `testResults[].assertionResults[]`. */
export function parseTestReport(json: string): TestResult[] {
  const report = JSON.parse(json) as {
    testResults?: { assertionResults?: { fullName?: string; title?: string; status?: string }[] }[];
  };
  const results: TestResult[] = [];
  for (const file of report.testResults ?? []) {
    for (const t of file.assertionResults ?? []) {
      const status = t.status === 'passed' ? 'passed' : t.status === 'failed' ? 'failed' : 'skipped';
      results.push({ name: t.fullName ?? t.title ?? '', outcome: status });
    }
  }
  return results;
}

const manualVerified = (e: ManualEntry) => !/^pending/i.test(e.result);

export function buildMatrix(reqs: Requirement[], tests: TestResult[], manual: ManualEntry[]): Matrix {
  const known = new Set(reqs.map((r) => r.id));
  const byReq = new Map<string, TestResult[]>();
  const unknownIds: Matrix['unknownIds'] = [];
  const untagged: string[] = [];
  for (const t of tests) {
    const ids = idsIn(t.name);
    if (ids.length === 0) untagged.push(t.name);
    for (const id of ids) {
      if (!known.has(id)) unknownIds.push({ id, test: t.name });
      else byReq.set(id, [...(byReq.get(id) ?? []), t]);
    }
  }
  const rows = reqs.map((r) => {
    const ts = byReq.get(r.id) ?? [];
    const ms = manual.filter((m) => m.requirement === r.id);
    let status: string;
    if (r.deferred) status = 'deferred (Phase 2 or 3)';
    else if (ts.some((t) => t.outcome === 'failed')) status = 'failing';
    else if (ts.some((t) => t.outcome === 'passed')) status = 'passing';
    else if (ts.length > 0) status = 'skipped';
    else if (ms.some(manualVerified)) status = 'manual';
    else status = 'no test';
    return { id: r.id, tests: ts, manual: ms, status };
  });
  return {
    rows,
    unknownIds,
    untagged,
    gaps: rows.filter((r) => r.status === 'no test' || r.status === 'skipped').map((r) => r.id),
    deferred: reqs.filter((r) => r.deferred).map((r) => r.id),
  };
}

const cell = (s: string) => s.replace(/\|/g, '\\|');

export function renderMarkdown(m: Matrix): string {
  const count = (s: string) => m.rows.filter((r) => r.status === s).length;
  const out = [
    '# Requirements traceability',
    '',
    `${m.rows.length} requirements: ${count('passing')} passing, ${count('failing')} failing, ` +
      `${count('manual')} verified manually, ${m.gaps.length} gaps, ${m.deferred.length} deferred (Phase 2 or 3, not counted as gaps).`,
    '',
  ];
  if (m.unknownIds.length > 0) {
    out.push('## Tests naming an unknown requirement ID', '');
    for (const u of m.unknownIds) out.push(`- \`${u.id}\` in "${cell(u.test)}"`);
    out.push('');
  }
  if (m.untagged.length > 0) {
    out.push(`## Tests with no requirement ID (BB-VER-001): ${m.untagged.length}`, '');
    for (const t of m.untagged) out.push(`- ${cell(t)}`);
    out.push('');
  }
  out.push('## Matrix', '', '| Requirement | Tests | Latest result |', '| --- | --- | --- |');
  for (const r of m.rows) {
    const names = [
      ...r.tests.map((t) => `${cell(t.name)} (${t.outcome})`),
      ...r.manual.map((e) => `manual ${e.date}: ${cell(e.result)}`),
    ];
    out.push(`| ${r.id} | ${names.join('<br>') || '-'} | ${r.status} |`);
  }
  return out.join('\n') + '\n';
}
