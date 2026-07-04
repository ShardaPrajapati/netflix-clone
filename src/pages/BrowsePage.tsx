import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import TrailerModal from '@/components/modals/TrailerModal';
import { Skeleton } from '@/components/ui/Skeleton';
import { GENRES } from '@/constants/app';
import { fetchAllForBrowse } from '@/services/titleService';
import { useTitleModal } from '@/hooks/useTitleModal';
import { getMetaLine } from '@/utils/format';
import type { Genre, Title } from '@/types';

const KIND_HEADINGS: Record<string, string> = {
  movies: 'Movies',
  series: 'Series',
  new: 'New & Popular',
};

export default function BrowsePage() {
  const { kind = 'movies' } = useParams<{ kind: string }>();
  const [titles, setTitles] = useState<Title[] | null>(null);
  const [activeGenre, setActiveGenre] = useState<Genre | 'All'>('All');
  const { activeTitle, openDetails, closeDetails } = useTitleModal();

  useEffect(() => {
    setTitles(null);
    const filterKind = kind === 'movies' ? 'movie' : kind === 'series' ? 'series' : undefined;
    fetchAllForBrowse(filterKind).then(setTitles);
    setActiveGenre('All');
  }, [kind]);

  const filtered = useMemo(() => {
    if (!titles) return null;
    if (activeGenre === 'All') return titles;
    return titles.filter((t) => t.genres.includes(activeGenre));
  }, [titles, activeGenre]);

  const heading = KIND_HEADINGS[kind] ?? 'Browse';

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-28 sm:px-8">
      <h1 className="mb-6 font-display text-3xl font-bold tracking-wide text-bone sm:text-4xl">
        {heading}
      </h1>

      <div
        className="mb-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter by genre"
      >
        {(['All', ...GENRES] as const).map((genre) => (
          <button
            key={genre}
            type="button"
            role="tab"
            aria-selected={activeGenre === genre}
            onClick={() => setActiveGenre(genre)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              activeGenre === genre
                ? 'border-marquee bg-marquee text-ink-950'
                : 'border-ink-700 text-bone-muted hover:border-bone-faint hover:text-bone'
            }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {filtered === null ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 15 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[2/3] w-full" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState message="Nothing matches this genre yet. Try another filter." />
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((title) => (
            <button
              key={title.id}
              type="button"
              onClick={() => openDetails(title)}
              className="group text-left"
              aria-label={`View details for ${title.name}`}
            >
              <div className="overflow-hidden rounded-md shadow-card transition-shadow group-hover:shadow-card-hover">
                <LazyLoadImage
                  src={title.posterUrl}
                  alt=""
                  effect="opacity"
                  wrapperClassName="!block"
                  className="aspect-[2/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="mt-2 truncate text-sm font-medium text-bone">{title.name}</p>
              <p className="truncate font-mono text-xs text-bone-faint">{getMetaLine(title)}</p>
            </button>
          ))}
        </div>
      )}

      <TrailerModal title={activeTitle} onClose={closeDetails} />
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-ink-700 py-20 text-center">
      <p className="font-display text-xl text-bone-muted">{message}</p>
    </div>
  );
}
