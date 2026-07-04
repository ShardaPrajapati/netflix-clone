import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import TrailerModal from '@/components/modals/TrailerModal';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from './BrowsePage';
import { searchTitles } from '@/services/titleService';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { useTitleModal } from '@/hooks/useTitleModal';
import { getMetaLine } from '@/utils/format';
import type { Title } from '@/types';

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebouncedValue(query, 300);
  const [results, setResults] = useState<Title[] | null>(null);
  const [loading, setLoading] = useState(false);
  const { activeTitle, openDetails, closeDetails } = useTitleModal();

  useEffect(() => {
    setSearchParams(debouncedQuery ? { q: debouncedQuery } : {}, { replace: true });
    if (!debouncedQuery) {
      setResults(null);
      return;
    }
    setLoading(true);
    searchTitles(debouncedQuery).then((data) => {
      setResults(data);
      setLoading(false);
    });
    // setSearchParams identity is stable enough for this effect's purpose.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery]);

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-28 sm:px-8">
      <div className="relative mb-8 max-w-lg">
        <SearchIcon
          size={18}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-bone-faint"
        />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title or genre…"
          aria-label="Search by title or genre"
          className="w-full rounded-md border border-ink-700 bg-ink-900 py-3 pl-11 pr-4 text-bone placeholder:text-bone-faint focus:border-marquee"
        />
      </div>

      {!debouncedQuery && (
        <EmptyState message="Search for a series, film, or genre to get started." />
      )}

      {debouncedQuery && loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="aspect-[2/3] w-full" />
          ))}
        </div>
      )}

      {debouncedQuery && !loading && results !== null && results.length === 0 && (
        <EmptyState message={`No matches for "${debouncedQuery}". Try a different title or genre.`} />
      )}

      {debouncedQuery && !loading && results && results.length > 0 && (
        <>
          <p className="mb-4 text-sm text-bone-faint">
            {results.length} result{results.length === 1 ? '' : 's'} for “{debouncedQuery}”
          </p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {results.map((title) => (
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
        </>
      )}

      <TrailerModal title={activeTitle} onClose={closeDetails} />
    </div>
  );
}
