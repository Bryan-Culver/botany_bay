import { describe, expect, it } from 'vitest';

import { buildMatrix, parseManualLog, parseSpec, parseTestReport, renderMarkdown } from './matrix.ts';

const spec = `## 5 Updates
- **BB-UPD-001** First.
- **BB-UPD-002** Second.
### 9.1 Search (Phase 2)
- **BB-SRC-001** Later.
`;

describe('traceability matrix', () => {
  it('BB-VER-001 reports a test named with an unknown requirement ID', () => {
    const m = buildMatrix(parseSpec(spec), [{ name: 'BB-UPD-099 made up', outcome: 'passed' }], []);
    expect(m.unknownIds).toEqual([{ id: 'BB-UPD-099', test: 'BB-UPD-099 made up' }]);
    expect(renderMarkdown(m)).toContain('unknown requirement ID');
  });

  it('BB-VER-001 lists tests that carry no requirement ID', () => {
    const m = buildMatrix(parseSpec(spec), [{ name: 'serves the home page', outcome: 'passed' }], []);
    expect(m.untagged).toEqual(['serves the home page']);
  });

  it('BB-VER-002 lists a requirement with no test as a gap and gives each test its latest result', () => {
    const m = buildMatrix(parseSpec(spec), [{ name: 'BB-UPD-001 works', outcome: 'failed' }], []);
    expect(m.rows.find((r) => r.id === 'BB-UPD-001')?.status).toBe('failing');
    expect(m.gaps).toEqual(['BB-UPD-002']);
    expect(renderMarkdown(m)).toContain('| BB-UPD-002 | - | no test |');
  });

  it('BB-VER-002 leaves Phase 2 and 3 requirements out of the gap count', () => {
    const m = buildMatrix(parseSpec(spec), [], []);
    expect(m.deferred).toEqual(['BB-SRC-001']);
    expect(m.gaps).not.toContain('BB-SRC-001');
  });

  it('BB-VER-003 counts a manual verification entry but not a pending one', () => {
    const log = `| Date | Tester | Requirement | Result |
| --- | --- | --- | --- |
| 2026-12-17 | Sam | BB-UPD-001 | Pass |
| 2026-12-17 | Sam | BB-UPD-002 | Pending. Not yet done. |
`;
    const m = buildMatrix(parseSpec(spec), [], parseManualLog(log));
    expect(m.rows.map((r) => r.status)).toEqual(['manual', 'no test', 'deferred (Phase 2 or 3)']);
  });

  it('BB-VER-002 reads Vitest and Jest JSON reports', () => {
    const json = JSON.stringify({
      testResults: [{ assertionResults: [{ fullName: 'BB-UPD-001 ok', status: 'passed' }, { title: 'x', status: 'pending' }] }],
    });
    expect(parseTestReport(json)).toEqual([
      { name: 'BB-UPD-001 ok', outcome: 'passed' },
      { name: 'x', outcome: 'skipped' },
    ]);
  });
});
