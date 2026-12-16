/** BR-10, BB-UPD-001: an update holds up to 10 photos. */
export const MAX_PHOTOS_PER_UPDATE = 10;

/** BB-CMT-004 */
export const MAX_COMMENT_LENGTH = 2000;

/** BB-UPD-001: an update needs a note, at least one photo, or both. */
export function isValidUpdateContent(content: { note: string; photoCount: number }): boolean {
  const { note, photoCount } = content;
  if (!Number.isInteger(photoCount) || photoCount < 0 || photoCount > MAX_PHOTOS_PER_UPDATE) {
    return false;
  }
  return photoCount > 0 || note.trim().length > 0;
}
