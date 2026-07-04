import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import type { Row, Title } from '@/types';
import TitleCard from '@/components/cards/TitleCard';

import 'swiper/css';
import 'swiper/css/free-mode';

interface MovieRowProps {
  row: Row;
  onOpenDetails: (title: Title) => void;
  continueWatchingMap?: Map<string, number>;
}

export default function MovieRow({ row, onOpenDetails, continueWatchingMap }: MovieRowProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const { ref: revealRef, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const isRanked = row.id === 'top-10';

  return (
    <section
      ref={revealRef}
      aria-label={row.heading}
      className={`group/row relative py-2 transition-all duration-700 ease-cinematic ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <h2 className="mb-3 px-4 text-lg font-bold text-bone sm:px-8 sm:text-xl">{row.heading}</h2>

      <div className="relative">
        {!atStart && (
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label={`Scroll ${row.heading} left`}
            className="absolute left-0 top-0 z-10 hidden h-full w-12 items-center justify-center bg-gradient-to-r from-ink-950 to-transparent text-bone opacity-0 transition-opacity duration-200 hover:opacity-100 group-hover/row:opacity-100 sm:flex"
          >
            <ChevronLeft size={28} />
          </button>
        )}

        <Swiper
          modules={[Navigation, FreeMode]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setAtStart(swiper.isBeginning);
            setAtEnd(swiper.isEnd);
          }}
          onReachEnd={() => setAtEnd(true)}
          onReachBeginning={() => setAtStart(true)}
          freeMode={{ enabled: true, momentum: true }}
          slidesPerView="auto"
          spaceBetween={12}
          className="!px-4 sm:!px-8"
          watchOverflow
        >
          {row.titles.map((title) => (
            <SwiperSlide key={title.id} className="!w-[220px] !py-4 sm:!w-[280px]">
              <TitleCard
                title={title}
                rank={isRanked ? title.rank : undefined}
                progressPercent={continueWatchingMap?.get(title.id)}
                onOpenDetails={onOpenDetails}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {!atEnd && (
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label={`Scroll ${row.heading} right`}
            className="absolute right-0 top-0 z-10 hidden h-full w-12 items-center justify-center bg-gradient-to-l from-ink-950 to-transparent text-bone opacity-0 transition-opacity duration-200 hover:opacity-100 group-hover/row:opacity-100 sm:flex"
          >
            <ChevronRight size={28} />
          </button>
        )}
      </div>
    </section>
  );
}
