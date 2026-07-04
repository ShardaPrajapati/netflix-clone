import { useEffect, useState } from 'react';
import { Info, Play, Plus, Check, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Title } from '@/types';
import { getMetaLine } from '@/utils/format';
import { useMyList } from '@/context/MyListContext';

interface HeroBannerProps {
  title: Title;
  onOpenDetails: (title: Title) => void;
}

export default function HeroBanner({ title, onOpenDetails }: HeroBannerProps) {
  const { isSaved, toggle } = useMyList();
  const [offsetY, setOffsetY] = useState(0);
  const [muted, setMuted] = useState(true);
  const saved = isSaved(title.id);

  // Gentle parallax: the backdrop drifts slower than the page scroll.
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setOffsetY(window.scrollY * 0.35);
        ticking = false;
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      aria-label={`Featured: ${title.name}`}
      className="relative h-[62vw] max-h-[760px] min-h-[460px] w-full overflow-hidden"
    >
      <div
        className="absolute inset-0 scale-110"
        style={{ transform: `translateY(${offsetY}px) scale(1.1)` }}
      >
        <img src={title.backdropUrl} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="absolute inset-0 bg-hero-fade" />
      <div className="absolute inset-0 bg-hero-side" />
      <div className="absolute inset-0 bg-marquee-glow" />

      <div className="relative flex h-full max-w-[1600px] flex-col justify-end px-4 pb-16 sm:mx-auto sm:px-8 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.3em] text-marquee">
            astutebuilds Original
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.95] tracking-wide text-bone sm:text-7xl">
            {title.name}
          </h1>
          <p className="mt-4 font-mono text-sm text-bone-muted">{getMetaLine(title)}</p>
          <p className="mt-4 line-clamp-3 max-w-md text-sm text-bone sm:text-base">
            {title.synopsis}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenDetails(title)}
              className="flex items-center gap-2 rounded-md bg-bone px-6 py-2.5 font-semibold text-ink-950 transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            >
              <Play size={18} fill="currentColor" /> Play
            </button>
            <button
              type="button"
              onClick={() => onOpenDetails(title)}
              className="flex items-center gap-2 rounded-md border border-bone-faint/60 bg-ink-900/60 px-6 py-2.5 font-semibold text-bone backdrop-blur-sm transition-colors hover:border-bone"
            >
              <Info size={18} /> More Info
            </button>
            <button
              type="button"
              onClick={() => toggle(title.id)}
              aria-pressed={saved}
              aria-label={saved ? 'Remove from My List' : 'Add to My List'}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-bone-faint/60 bg-ink-900/60 text-bone backdrop-blur-sm transition-colors hover:border-bone"
            >
              {saved ? <Check size={18} /> : <Plus size={18} />}
            </button>
          </div>
        </motion.div>
      </div>

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? 'Unmute preview' : 'Mute preview'}
        className="absolute bottom-16 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-bone-faint/50 bg-ink-950/50 text-bone backdrop-blur-sm sm:right-8 sm:bottom-24"
      >
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </section>
  );
}
