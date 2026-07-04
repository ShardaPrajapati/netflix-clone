import type { Title } from '@/types';

/** Formats minutes as "1h 42m" or "48m" for sub-hour runtimes. */
export function formatRuntime(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}m`;
  return mins === 0 ? `${hours}h` : `${hours}h ${mins}m`;
}

/** Short meta line used under titles: "2024 · 1h 42m · 15" or "2024 · 3 Seasons · 15" */
export function getMetaLine(title: Title): string {
  const duration =
    title.kind === 'series'
      ? `${title.seasons} Season${title.seasons === 1 ? '' : 's'}`
      : formatRuntime(title.runtimeMinutes);
  return `${title.year} · ${duration} · ${title.maturityRating}`;
}

export function clampPercent(value: number): number {
  return Math.min(100, Math.max(0, value));
}
