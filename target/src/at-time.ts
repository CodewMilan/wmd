/** Parse an `HH:MM` value (24-hour, zero-padded); returns null when malformed or missing. */
export function parseAtTime(value: string | undefined): string | null {
  const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(value ?? "");
  return match ? match[0] : null;
}

/** The UTC timestamp for `HH:MM` on the same day as `now`. */
export function atTimeToday(now: string, hhmm: string): string {
  return `${now.slice(0, 10)}T${hhmm}:00.000Z`;
}
