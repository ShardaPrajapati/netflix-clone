import rawTitles from '@/constants/titles.json';
import type { ContinueWatchingEntry, Genre, Row, Title } from '@/types';

const ALL_TITLES = rawTitles as Title[];

/** Simulated network latency so skeleton loaders have something real to show. */
const NETWORK_DELAY_MS = 550;

function delay<T>(value: T, ms = NETWORK_DELAY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function getAllTitles(): Title[] {
  return ALL_TITLES;
}

export function getTitleById(id: string): Title | undefined {
  return ALL_TITLES.find((t) => t.id === id);
}

export function getFeaturedTitle(): Title {
  // Deterministic "featured" pick: highest match score.
  return [...ALL_TITLES].sort((a, b) => b.match - a.match)[0];
}

/** A handful of in-progress titles to power the "Continue Watching" rail. */
const CONTINUE_WATCHING_SEED: ContinueWatchingEntry[] = [
  { titleId: 't003', progressPercent: 62 },
  { titleId: 't009', progressPercent: 21 },
  { titleId: 't014', progressPercent: 84 },
  { titleId: 't021', progressPercent: 8 },
];

export async function fetchHomeRows(): Promise<Row[]> {
  const continueWatching: Row = {
    id: 'continue-watching',
    heading: 'Continue Watching',
    titles: CONTINUE_WATCHING_SEED.map((e) => getTitleById(e.titleId)).filter(
      Boolean,
    ) as Title[],
  };

  const top10: Row = {
    id: 'top-10',
    heading: 'Top 10 Today',
    titles: ALL_TITLES.filter((t) => t.rank).sort(
      (a, b) => (a.rank ?? 0) - (b.rank ?? 0),
    ),
  };

  const trending: Row = {
    id: 'trending',
    heading: 'Trending Now',
    titles: ALL_TITLES.filter((t) => t.trending),
  };

  const newReleases: Row = {
    id: 'new-releases',
    heading: 'New Releases',
    titles: ALL_TITLES.filter((t) => t.isNew),
  };

  const popular: Row = {
    id: 'popular',
    heading: 'Popular on astutebuilds',
    titles: [...ALL_TITLES].sort((a, b) => b.match - a.match).slice(0, 12),
  };

  const genreRows: Row[] = (['Sci-Fi', 'Drama', 'Thriller'] as Genre[]).map(
    (genre) => ({
      id: `genre-${genre.toLowerCase()}`,
      heading: genre,
      titles: ALL_TITLES.filter((t) => t.genres.includes(genre)),
    }),
  );

  const rows = [
    continueWatching,
    top10,
    trending,
    newReleases,
    ...genreRows,
    popular,
  ].filter((row) => row.titles.length > 0);

  return delay(rows);
}

export async function searchTitles(query: string): Promise<Title[]> {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return delay([], 200);

  const results = ALL_TITLES.filter(
    (t) =>
      t.name.toLowerCase().includes(normalized) ||
      t.genres.some((g) => g.toLowerCase().includes(normalized)),
  );
  return delay(results, 350);
}

export async function fetchTitlesByGenre(genre: Genre): Promise<Title[]> {
  return delay(ALL_TITLES.filter((t) => t.genres.includes(genre)));
}

export async function fetchAllForBrowse(kind?: 'movie' | 'series'): Promise<Title[]> {
  const filtered = kind ? ALL_TITLES.filter((t) => t.kind === kind) : ALL_TITLES;
  return delay(filtered);
}
