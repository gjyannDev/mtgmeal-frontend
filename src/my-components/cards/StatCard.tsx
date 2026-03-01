import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconClassName?: string;
  isLoading?: boolean;
  isError?: boolean;
}

export function StatCard({
  title,
  value,
  icon: Icon,
  iconClassName = "text-primary",
  isLoading = false,
  isError = false,
}: StatCardProps) {
  return (
    <Card className="flex flex-col gap-0">
      <CardContent className="p-4.5 flex items-center gap-12">
        <div
          className={`shrink-0 rounded-xl bg-background p-3 ${iconClassName}`}
        >
          {isLoading ? (
            <Skeleton className="h-20 w-20 rounded-lg" />
          ) : (
            <Icon className="h-20 w-20" />
          )}
        </div>
        <div className="flex flex-col gap-1 min-w-0">
          {isLoading ? (
            <Skeleton className="h-4 w-3/4 rounded-md" />
          ) : (
            <p className="text-xs font-body text-black-secondary truncate">
              {title}
            </p>
          )}
          {isLoading ? (
            <Skeleton className="h-7 w-full rounded-md" />
          ) : isError ? (
            <p className="text-sm text-destructive font-body">Failed to load</p>
          ) : (
            <p className="font-display text-xl font-semibold truncate">
              {value}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
