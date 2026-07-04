import { memo } from 'react';
import { LazyLoadImage } from 'react-lazy-load-image-component';
import { Play, Plus, Check, Info } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Title } from '@/types';
import { getMetaLine } from '@/utils/format';
import { useMyList } from '@/context/MyListContext';

interface TitleCardProps {
  title: Title;
  rank?: number;
  progressPercent?: number;
  onOpenDetails: (title: Title) => void;
}

function TitleCard({ title, rank, progressPercent, onOpenDetails }: TitleCardProps) {
  const { isSaved, toggle } = useMyList();
  const saved = isSaved(title.id);

  return (
    <motion.div
      className="group relative w-[220px] shrink-0 snap-start sm:w-[280px]"
      whileHover={{ scale: 1.08, zIndex: 20 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
    >
      {rank && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-3 -top-4 z-10 select-none font-display text-[5.5rem] font-black leading-none text-ink-950"
          style={{ WebkitTextStroke: '3px #3A3A41' }}
        >
          {rank}
        </span>
      )}

      <button
        type="button"
        onClick={() => onOpenDetails(title)}
        className="relative block w-full overflow-hidden rounded-md bg-ink-800 text-left shadow-card transition-shadow duration-300 group-hover:shadow-card-hover"
        aria-label={`View details for ${title.name}`}
      >
        <div className="relative aspect-video overflow-hidden">
          <LazyLoadImage
            src={title.backdropUrl}
            alt=""
            effect="opacity"
            width="100%"
            height="100%"
            wrapperClassName="!block h-full w-full"
            className="h-full w-full object-cover"
          />
          {/* Signature projector-light sweep on hover */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-marquee/25 to-transparent opacity-0 group-hover:animate-sweep" />
          </div>

          {title.isNew && (
            <span className="absolute left-2 top-2 rounded bg-marquee px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-ink-950">
              New
            </span>
          )}

          {typeof progressPercent === 'number' && (
            <div className="absolute inset-x-0 bottom-0 h-1 bg-ink-950/60">
              <div
                className="h-full bg-curtain"
                style={{ width: `${progressPercent}%` }}
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${title.name} watched ${progressPercent}%`}
              />
            </div>
          )}
        </div>

        <div className="opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="p-3">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bone text-ink-950 transition-transform hover:scale-110">
                <Play size={14} fill="currentColor" />
              </span>
              <span
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(title.id);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.stopPropagation();
                    toggle(title.id);
                  }
                }}
                aria-label={saved ? `Remove ${title.name} from My List` : `Add ${title.name} to My List`}
                aria-pressed={saved}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-bone-faint text-bone transition-colors hover:border-bone"
              >
                {saved ? <Check size={14} /> : <Plus size={14} />}
              </span>
              <span className="ml-auto flex h-8 w-8 items-center justify-center rounded-full border border-bone-faint text-bone transition-colors hover:border-bone">
                <Info size={14} />
              </span>
            </div>
            <p className="truncate text-sm font-semibold text-bone">{title.name}</p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-bone-faint">
              {getMetaLine(title)}
            </p>
            <p className="mt-0.5 truncate text-[11px] font-semibold text-marquee">
              {title.match}% Match
            </p>
          </div>
        </div>
      </button>
    </motion.div>
  );
}

export default memo(TitleCard);
