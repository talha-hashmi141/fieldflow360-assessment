import Skeleton from "./Skeleton";

const SHIMMER_ROWS = 10;

function RowSkeleton() {
  return (
    <div className="flex items-center gap-3 px-4 h-[68px] border-b border-zinc-100/80">
      <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
      <div className="flex-1 space-y-2.5">
        <Skeleton className="h-3.5 w-3/5" />
        <Skeleton className="h-2.5 w-2/5" />
      </div>
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <aside className="flex h-full w-full flex-col border-r border-zinc-200/60 bg-white shadow-sm md:w-[340px] lg:w-[400px]">
      <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-brand-600 to-brand-700">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-lg bg-white/20" />
          <div className="h-4 w-12 rounded bg-white/20" />
        </div>
        <div className="h-5 w-16 rounded-full bg-white/20" />
      </div>
      <div className="px-3 py-3 border-b border-zinc-100 bg-zinc-50/50">
        <Skeleton className="h-9 w-full rounded-lg" />
      </div>
      <div className="flex-1 overflow-hidden">
        {Array.from({ length: SHIMMER_ROWS }, (_, i) => (
          <RowSkeleton key={i} />
        ))}
      </div>
    </aside>
  );
}

export function MapSkeleton() {
  return (
    <div className="relative h-full w-full bg-gradient-to-br from-zinc-100 to-zinc-200 overflow-hidden">
      <div className="absolute inset-0 animate-shimmer" />
    </div>
  );
}

export default function DashboardSkeleton() {
  return (
    <div className="flex h-dvh w-full overflow-hidden flex-col md:flex-row">
      <div className="order-2 h-[50dvh] md:order-1 md:h-full">
        <SidebarSkeleton />
      </div>
      <div className="order-1 flex-1 relative min-h-[50dvh] md:order-2">
        <MapSkeleton />
      </div>
    </div>
  );
}
