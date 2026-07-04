import { useEffect, useMemo, useState } from 'react';
import HeroBanner from '@/components/home/HeroBanner';
import MovieRow from '@/components/home/MovieRow';
import TrailerModal from '@/components/modals/TrailerModal';
import { RowSkeleton } from '@/components/ui/Skeleton';
import { fetchHomeRows, getFeaturedTitle } from '@/services/titleService';
import { useTitleModal } from '@/hooks/useTitleModal';
import type { Row } from '@/types';

const CONTINUE_WATCHING_PROGRESS: Record<string, number> = {
  t003: 62,
  t009: 21,
  t014: 84,
  t021: 8,
};

export default function HomePage() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const { activeTitle, openDetails, closeDetails } = useTitleModal();
  const featured = useMemo(() => getFeaturedTitle(), []);

  useEffect(() => {
    let cancelled = false;
    fetchHomeRows().then((data) => {
      if (!cancelled) setRows(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const progressMap = useMemo(
    () => new Map(Object.entries(CONTINUE_WATCHING_PROGRESS)),
    [],
  );

  return (
    <div>
      <HeroBanner title={featured} onOpenDetails={openDetails} />

      <div className="film-divider mx-4 sm:mx-8" />

      <div className="relative z-10 -mt-6 space-y-2 pb-16 sm:-mt-10">
        {rows === null
          ? Array.from({ length: 4 }).map((_, i) => <RowSkeleton key={i} />)
          : rows.map((row) => (
              <MovieRow
                key={row.id}
                row={row}
                onOpenDetails={openDetails}
                continueWatchingMap={row.id === 'continue-watching' ? progressMap : undefined}
              />
            ))}
      </div>

      <TrailerModal title={activeTitle} onClose={closeDetails} />
    </div>
  );
}
