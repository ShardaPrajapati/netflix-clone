interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return <div className={`skeleton rounded-md ${className}`} aria-hidden="true" />;
}

export function RowSkeleton() {
  return (
    <div className="px-4 py-4 sm:px-8">
      <Skeleton className="mb-4 h-6 w-48" />
      <div className="flex gap-3 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="aspect-video w-[220px] shrink-0 sm:w-[280px]" />
        ))}
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return <Skeleton className="h-[56vw] max-h-[720px] min-h-[380px] w-full rounded-none" />;
}
