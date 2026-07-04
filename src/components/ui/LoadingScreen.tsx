import { BRAND_NAME } from '@/constants/app';

export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-4 bg-ink-950"
      role="status"
      aria-live="polite"
    >
      <span className="font-display text-4xl tracking-[0.2em] text-marquee animate-flicker">
        {BRAND_NAME}
      </span>
      <div className="h-0.5 w-32 overflow-hidden rounded-full bg-ink-800">
        <div className="h-full w-1/3 animate-[sweep_1.1s_ease-in-out_infinite] rounded-full bg-marquee" />
      </div>
      <span className="sr-only">Loading astutebuilds…</span>
    </div>
  );
}
