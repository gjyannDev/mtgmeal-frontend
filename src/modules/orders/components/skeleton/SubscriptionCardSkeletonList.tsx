import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export function SubscriptionCardSkeletonList({
  count = 6,
}: {
  count?: number;
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, idx) => (
        <Card key={idx} className="font-body text-black px-4 py-5">
          {/* Header */}
          <CardHeader className="flex flex-col items-start border-none">
            <CardTitle className="text-left w-full m-0 p-0 flex flex-row justify-between text-lg">
              <Skeleton className="h-4 w-40" />
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded-full" />
                <Skeleton className="h-4 w-20" />
              </div>
            </CardTitle>
            <div className="w-full">
              <Skeleton className="h-6 w-3/4" />
            </div>
          </CardHeader>

          {/* Content */}
          <CardContent>
            <div className="flex flex-col gap-8">
              <div className="flex flex-row gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-40" />
              </div>
              <div className="flex flex-row gap-2">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-40" />
              </div>
            </div>
          </CardContent>

          {/* Footer */}
          <CardFooter className="border-none">
            <Skeleton className="h-8 w-24 rounded" />
          </CardFooter>
        </Card>
      ))}
    </>
  );
}
