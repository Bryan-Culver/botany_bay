import { describe, expect, it } from 'vitest';

import {
  canChangeStatus,
  DEFAULT_VISIBILITY,
  GREEN_STATUSES,
  isValidUpdateContent,
  MAX_COMMENT_LENGTH,
} from './index';

describe('update content', () => {
  it('BB-UPD-001 accepts a note, photos, or both', () => {
    expect(isValidUpdateContent({ note: 'First bloom', photoCount: 0 })).toBe(true);
    expect(isValidUpdateContent({ note: '', photoCount: 1 })).toBe(true);
    expect(isValidUpdateContent({ note: 'First bloom', photoCount: 3 })).toBe(true);
  });

  it('BB-UPD-001 rejects an empty update', () => {
    expect(isValidUpdateContent({ note: '  \n', photoCount: 0 })).toBe(false);
  });

  it('BR-10 an update holds at most 10 photos', () => {
    expect(isValidUpdateContent({ note: '', photoCount: 10 })).toBe(true);
    expect(isValidUpdateContent({ note: '', photoCount: 11 })).toBe(false);
  });

  it('rejects a photo count that is not a whole, positive number', () => {
    expect(isValidUpdateContent({ note: 'x', photoCount: -1 })).toBe(false);
    expect(isValidUpdateContent({ note: 'x', photoCount: 1.5 })).toBe(false);
  });
});

it('BB-CMT-004 comments are limited to 2,000 characters', () => {
  expect(MAX_COMMENT_LENGTH).toBe(2000);
});

it('BB-GREEN-002 a new Green is public by default', () => {
  expect(DEFAULT_VISIBILITY).toBe('public');
});

it('Section 5.3 allows exactly the status changes in the state model', () => {
  const allowed = GREEN_STATUSES.flatMap((from) =>
    GREEN_STATUSES.filter((to) => canChangeStatus(from, to)).map((to) => `${from} > ${to}`),
  );
  expect(allowed).toEqual([
    'active > dormant',
    'active > finished',
    'active > failed',
    'dormant > active',
    'dormant > finished',
    'dormant > failed',
    'finished > active',
    'failed > active',
  ]);
});
