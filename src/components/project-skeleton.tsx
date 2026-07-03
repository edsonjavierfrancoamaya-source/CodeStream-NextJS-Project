import { Skeleton } from '@/components/ui/skeleton';

export function ProjectDetailSkeleton() {
  return (
    <div className="container py-12 md:py-24">
      <div className="mb-8">
        <Skeleton className="h-10 w-40" />
      </div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <Skeleton className="h-80 md:h-full w-full rounded-lg" />
        <div className="space-y-6">
          <Skeleton className="h-10 w-3/4" />
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-20 rounded-full" />
            ))}
          </div>
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
          <div className="flex gap-4 pt-4">
            <Skeleton className="h-10 w-36" />
            <Skeleton className="h-10 w-36" />
          </div>
        </div>
      </div>
    </div>
  );
}
