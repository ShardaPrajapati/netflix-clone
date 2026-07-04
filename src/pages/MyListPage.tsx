import { useMemo } from 'react';
import { Bookmark } from 'lucide-react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Link } from 'react-router-dom';
import TrailerModal from '@/components/modals/TrailerModal';
import { useMyList } from '@/context/MyListContext';
import { useTitleModal } from '@/hooks/useTitleModal';
import { getAllTitles } from '@/services/titleService';
import { getMetaLine } from '@/utils/format';

export default function MyListPage() {
  const { titleIds } = useMyList();
  const { activeTitle, openDetails, closeDetails } = useTitleModal();

  const savedTitles = useMemo(
    () => getAllTitles().filter((t) => titleIds.has(t.id)),
    [titleIds],
  );

  return (
    <div className="mx-auto max-w-[1600px] px-4 pb-16 pt-28 sm:px-8">
      <h1 className="mb-8 font-display text-3xl font-bold tracking-wide text-bone sm:text-4xl">
        My List
      </h1>

      {savedTitles.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-lg border border-dashed border-ink-700 py-24 text-center">
          <Bookmark size={40} className="text-ink-600" />
          <div>
            <p className="font-display text-xl text-bone">Your list is empty</p>
            <p className="mt-1 text-sm text-bone-faint">
              Tap the plus icon on any title to save it here for later.
            </p>
          </div>
          <Link
            to="/"
            className="mt-2 rounded-md bg-marquee px-5 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
          >
            Browse titles
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {savedTitles.map((title) => (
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
