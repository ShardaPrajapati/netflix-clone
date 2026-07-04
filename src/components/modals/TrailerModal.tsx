import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Play, Plus, X } from 'lucide-react';
import type { Title } from '@/types';
import { getMetaLine } from '@/utils/format';
import { useMyList } from '@/context/MyListContext';

interface TrailerModalProps {
  title: Title | null;
  onClose: () => void;
}

export default function TrailerModal({ title, onClose }: TrailerModalProps) {
  const { isSaved, toggle } = useMyList();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!title) return undefined;
    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [title, onClose]);

  return createPortal(
    <AnimatePresence>
      {title && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-start justify-center overflow-y-auto bg-ink-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="trailer-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-none bg-ink-900 shadow-card-hover sm:rounded-xl"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/70 text-bone transition-colors hover:bg-ink-950"
            >
              <X size={18} />
            </button>

            <div className="relative aspect-video w-full">
              <img src={title.backdropUrl} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
            </div>

            <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
              <h2
                id="trailer-modal-title"
                className="font-display text-3xl font-bold tracking-wide text-bone sm:text-4xl"
              >
                {title.name}
              </h2>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-md bg-bone px-5 py-2.5 font-semibold text-ink-950 transition-transform hover:scale-[1.03] active:scale-95"
                >
                  <Play size={16} fill="currentColor" /> Play
                </button>
                <button
                  type="button"
                  onClick={() => toggle(title.id)}
                  aria-pressed={isSaved(title.id)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-bone-faint text-bone transition-colors hover:border-bone"
                  aria-label={isSaved(title.id) ? 'Remove from My List' : 'Add to My List'}
                >
                  {isSaved(title.id) ? <Check size={16} /> : <Plus size={16} />}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-sm text-bone-muted">
                <span className="font-semibold text-marquee">{title.match}% Match</span>
                <span>{getMetaLine(title)}</span>
                <span className="rounded border border-bone-faint px-1.5 py-0.5 text-xs">
                  {title.kind === 'series' ? 'Series' : 'Film'}
                </span>
              </div>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-bone sm:text-base">
                {title.synopsis}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {title.genres.map((genre) => (
                  <span
                    key={genre}
                    className="rounded-full border border-ink-700 px-3 py-1 text-xs text-bone-muted"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
