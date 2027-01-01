import { Skeleton } from "@/components/ui/skeleton";

const Status = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div role="status" aria-busy="true" className={className}>
    <span className="sr-only">Loading</span>
    {children}
  </div>
);

/** Rows that match the list layout used across the app. */
export const ListSkeleton = ({ rows = 4 }: { rows?: number }) => (
  <Status className="space-y-3">
    {Array.from({ length: rows }, (_, i) => (
      <div key={i} className="flex items-start gap-4 rounded-lg border bg-card p-5">
        <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-40" />
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-3/5" />
        </div>
      </div>
    ))}
  </Status>
);

/** Whole-page placeholder while a route or session is loading. */
export const PageSkeleton = () => (
  <Status className="mx-auto w-full max-w-3xl space-y-6 px-5 py-16">
    <Skeleton className="h-10 w-2/3" />
    <Skeleton className="h-4 w-1/2" />
    <Skeleton className="h-44 w-full" />
    <Skeleton className="h-24 w-full" />
  </Status>
);
