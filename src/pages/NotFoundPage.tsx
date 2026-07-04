import { Link } from 'react-router-dom';
import { Clapperboard } from 'lucide-react';
import { BRAND_NAME } from '@/constants/app';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ink-950 px-6 text-center">
      <Clapperboard size={48} className="text-marquee" />
      <p className="font-display text-7xl font-black text-bone sm:text-8xl">404</p>
      <h1 className="font-display text-2xl tracking-wide text-bone sm:text-3xl">
        This reel ran out.
      </h1>
      <p className="max-w-sm text-sm text-bone-faint">
        The page you're looking for isn't part of the {BRAND_NAME} catalog. It may have been
        moved, retired, or never existed at all.
      </p>
      <Link
        to="/"
        className="mt-2 rounded-md bg-marquee px-6 py-2.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.03]"
      >
        Back to Home
      </Link>
    </div>
  );
}
