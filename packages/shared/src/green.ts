export const VISIBILITIES = ['public', 'followers', 'private'] as const;
export type Visibility = (typeof VISIBILITIES)[number];

/** BB-GREEN-002 */
export const DEFAULT_VISIBILITY: Visibility = 'public';

export const GREEN_STATUSES = ['active', 'dormant', 'finished', 'failed'] as const;
export type GreenStatus = (typeof GREEN_STATUSES)[number];

/** Spec Section 5.3. "finished" covers finished and harvested. */
const TRANSITIONS: Record<GreenStatus, readonly GreenStatus[]> = {
  active: ['dormant', 'finished', 'failed'],
  dormant: ['active', 'finished', 'failed'],
  finished: ['active'],
  failed: ['active'],
};

export function canChangeStatus(from: GreenStatus, to: GreenStatus): boolean {
  return TRANSITIONS[from].includes(to);
}
