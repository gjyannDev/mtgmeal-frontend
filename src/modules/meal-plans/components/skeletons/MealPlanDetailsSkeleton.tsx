import { Skeleton } from "@/components/ui/skeleton";

export function MealPlanDetailsSkeleton() {
  return (
    <div className="flex flex-col gap-8 lg:gap-12 md:mb-32">
      <Skeleton className="h-7 w-7 rounded-md" />
      <section className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 xl:gap-40">
        {/* Left - Image Gallery */}
        <div className="flex flex-col gap-3">
          <Skeleton className="w-full max-w-[756px] h-[496px] rounded-2xl" />
          <div className="flex gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="w-24 h-16 rounded-lg" />
            ))}
          </div>
        </div>
        {/* Right - Form */}
        <div className="flex flex-col gap-8 xl:max-w-md">
          <div className="flex flex-col gap-3">
            <Skeleton className="h-8 w-3/4 rounded-md" />
            <Skeleton className="h-4 w-1/4 rounded-md" />
            <Skeleton className="h-4 w-full rounded-md" />
            <Skeleton className="h-4 w-5/6 rounded-md" />
            <Skeleton className="h-6 w-28 rounded-md mt-1" />
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-9 w-24 rounded-md" />
              ))}
            </div>
            <div className="flex gap-2">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-9 w-20 rounded-md" />
              ))}
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-36 rounded-md" />
              <Skeleton className="h-9 w-36 rounded-md" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-36 rounded-md" />
              <Skeleton className="h-9 w-36 rounded-md" />
            </div>
            <Skeleton className="h-9 w-full rounded-md" />
            <Skeleton className="h-9 w-full rounded-md" />
            <div className="flex gap-2 mt-4">
              <Skeleton className="h-10 flex-3 rounded-md" />
              <Skeleton className="h-10 flex-1 rounded-md" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-12 w-full rounded-md" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
