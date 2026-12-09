/** Fixed locale/options so SSR and client never disagree when this runs on both. */
export function formatPollDate(isoDateString: string): string {
  return new Date(isoDateString).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}