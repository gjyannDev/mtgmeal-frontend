import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function CustomerCardSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      {/* Image area — matches w-full h-full object-cover inside rounded-xl shadow-lg */}
      <Skeleton className="w-full aspect-2/3 rounded-xl" />
      {/* Footer row — plan name + arrow icon */}
      <div className="flex items-center justify-between gap-8 px-1">
        <Skeleton className="h-5 w-2/3 rounded-md" />
        <Skeleton className="h-5 w-5 rounded-sm shrink-0" />
      </div>
    </div>
  );
}

function AdminCardSkeleton() {
  return (
    <Card>
      {/* CardHeader: title + badge */}
      <CardHeader className="flex flex-row items-center justify-between">
        <Skeleton className="h-5 w-32 rounded-md" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </CardHeader>
      {/* CardContent: description lines */}
      <CardContent className="space-y-2">
        <Skeleton className="h-3 w-full rounded-md" />
        <Skeleton className="h-3 w-5/6 rounded-md" />
        <Skeleton className="h-3 w-2/3 rounded-md" />
      </CardContent>
      {/* CardFooter: Edit + Delete buttons */}
      <CardFooter className="flex gap-16 justify-end">
        <Skeleton className="h-8 w-14 rounded-md" />
        <Skeleton className="h-8 w-16 rounded-md" />
      </CardFooter>
    </Card>
  );
}

interface MealPlanSkeletonListProps {
  count?: number;
  variant?: "customer" | "admin";
}

export function MealPlanSkeletonList({
  count = 3,
  variant = "customer",
}: MealPlanSkeletonListProps) {
  const isAdmin = variant === "admin";

  return (
    <div
      className={
        isAdmin
          ? "grid gap-32 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
          : "grid gap-24 md:grid-cols-2 lg:grid-cols-3"
      }
    >
      {Array.from({ length: count }).map((_, i) =>
        isAdmin ? (
          <AdminCardSkeleton key={i} />
        ) : (
          <CustomerCardSkeleton key={i} />
        ),
      )}
    </div>
  );
}
