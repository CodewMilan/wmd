/** Parse an `HH:MM` value (24-hour, zero-padded); returns null when malformed or missing. */
export function parseAtTime(value: string | undefined): string | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value ?? "");
  return match ? match[0] : null;
}

/** The error message when `noteAt` falls outside the shift (before its start or after `now`), else null. */
export function noteTimeError(noteAt: string, startedAt: string, now: string): string | null {
  if (Date.parse(noteAt) < Date.parse(startedAt)) return "note time before shift start";
  if (Date.parse(noteAt) > Date.parse(now)) return "note time in the future";
  return null;
}

/** The UTC timestamp for `HH:MM` on the same day as `now`. */
export function atTimeToday(now: string, hhmm: string): string {
  return `${now.slice(0, 10)}T${hhmm}:00.000Z`;
}
