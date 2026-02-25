import { TrendingUp, AlertCircle } from "lucide-react";
import { Pie, PieChart } from "recharts";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type PieChartData = {
  name: string;
  value: number | string;
  fill?: string;
};

export type ChartPieLabelProps = {
  chartData: PieChartData[];
  chartConfig: ChartConfig;
  title?: string;
  description?: string;
  dataKey?: string;
  nameKey?: string;
  showFooter?: boolean;
  footerTrend?: {
    percentage: number;
    isPositive: boolean;
  };
  footerDescription?: string;
  className?: string;
  showLegend?: boolean;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  noDataMessage?: string;
};

export function ChartPieLabel({
  chartData,
  chartConfig,
  title,
  description,
  dataKey = "value",
  nameKey = "name",
  showFooter = false,
  footerTrend,
  footerDescription,
  className,
  showLegend,
  isLoading = false,
  isError = false,
  errorMessage,
  noDataMessage,
}: ChartPieLabelProps) {
  if (isLoading) {
    return (
      <Card className={`flex flex-col ${className || ""}`}>
        {(title || description) && (
          <CardHeader className="items-center pb-0">
            {title && <Skeleton className="h-5 w-32" />}
            {description && <Skeleton className="mt-1 h-4 w-48" />}
          </CardHeader>
        )}
        <CardContent className="flex-1 pb-0 flex items-center justify-center py-6">
          <Skeleton className="h-172 w-172 rounded-full" />
        </CardContent>
        {showLegend && (
          <div className="flex flex-wrap justify-center gap-3 px-4 pb-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-3 w-20 rounded-md" />
            ))}
          </div>
        )}
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className={`flex flex-col ${className || ""}`}>
        {(title || description) && (
          <CardHeader className="items-center pb-0">
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
        )}
        <CardContent className="flex-1 pb-0 py-4">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {errorMessage ?? "Failed to load chart data. Please try again."}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (!chartData || chartData.length === 0) {
    return (
      <Card className={`flex flex-col ${className || ""}`}>
        {(title || description) && (
          <CardHeader className="items-center pb-0">
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
        )}
        <CardContent className="flex items-center justify-center py-12">
          <p className="text-sm text-muted-foreground">
            {noDataMessage ?? "No data available to display."}
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={`flex flex-col ${className || ""}`}>
      {(title || description) && (
        <CardHeader className="items-center pb-0">
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="[&_.recharts-pie-label-text]:fill-foreground mx-auto aspect-square max-h-[250px] pb-0"
        >
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie data={chartData} dataKey={dataKey} label nameKey={nameKey} />
            {showLegend && (
              <ChartLegend
                content={<ChartLegendContent nameKey={nameKey} />}
                className="-translate-y-2 flex-wrap gap-2 *:basis-1/4 *:justify-center"
              />
            )}
          </PieChart>
        </ChartContainer>
      </CardContent>
      {showFooter && (footerTrend || footerDescription) && (
        <CardFooter className="flex-col gap-2 text-sm border-none">
          {footerTrend && (
            <div className="flex items-center gap-2 leading-none font-medium">
              {footerTrend.isPositive ? "Trending up" : "Trending down"} by{" "}
              {footerTrend.percentage}% this month{" "}
              <TrendingUp className="h-4 w-4" />
            </div>
          )}
          {footerDescription && (
            <div className="text-muted-foreground leading-none">
              {footerDescription}
            </div>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
