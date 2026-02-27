import { TrendingUp, AlertCircle } from "lucide-react";
import { CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts";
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
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

export type LineChartData = {
  [key: string]: string | number;
};

export type ChartLineLabelProps = {
  chartData: LineChartData[];
  chartConfig: ChartConfig;
  dataKey: string;
  xAxisKey: string;
  title?: string;
  description?: string;
  showFooter?: boolean;
  footerTrend?: {
    percentage: number;
    isPositive: boolean;
    period?: string;
  };
  footerDescription?: string;
  className?: string;
  showLabel?: boolean;
  lineType?: "basis" | "natural" | "linear" | "monotone" | "step";
  strokeWidth?: number;
  xAxisFormatter?: (value: string) => string;
  height?: number | string;
  isLoading?: boolean;
  isError?: boolean;
  errorMessage?: string;
  noDataMessage?: string;
};

export function ChartLineLabel({
  chartData,
  chartConfig,
  dataKey,
  xAxisKey,
  title,
  description,
  showFooter = false,
  footerTrend,
  footerDescription,
  className,
  showLabel = true,
  lineType = "natural",
  strokeWidth = 2,
  xAxisFormatter = (value) => String(value),
  height = 350,
  isLoading = false,
  isError = false,
  errorMessage,
  noDataMessage,
}: ChartLineLabelProps) {
  if (isLoading) {
    return (
      <Card className={className}>
        {(title || description) && (
          <CardHeader>
            {title && <Skeleton className="h-5 w-40" />}
            {description && <Skeleton className="mt-1 h-4 w-56" />}
          </CardHeader>
        )}
        <CardContent>
          <div
            className="flex flex-col justify-between px-2 py-4 gap-8"
            style={{ height }}
          >
            {["w-full", "w-10/12", "w-11/12", "w-9/12", "w-full"].map(
              (w, i) => (
                <Skeleton key={i} className={`h-2 ${w} rounded-md`} />
              ),
            )}
            <div className="flex justify-between">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-3 w-10 rounded-md" />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className={className}>
        {(title || description) && (
          <CardHeader>
            {title && <CardTitle>{title}</CardTitle>}
            {description && <CardDescription>{description}</CardDescription>}
          </CardHeader>
        )}
        <CardContent>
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
      <Card className={className}>
        {(title || description) && (
          <CardHeader>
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
    <Card className={className}>
      {(title || description) && (
        <CardHeader>
          {title && <CardTitle>{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </CardHeader>
      )}
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="w-full"
          style={{ height }}
        >
          <LineChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={xAxisFormatter}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Line
              dataKey={dataKey}
              type={lineType}
              stroke={`var(--color-${dataKey})`}
              strokeWidth={strokeWidth}
              dot={{
                fill: `var(--color-${dataKey})`,
              }}
              activeDot={{
                r: 6,
              }}
            >
              {showLabel && (
                <LabelList
                  position="top"
                  offset={12}
                  className="fill-foreground"
                  fontSize={12}
                />
              )}
            </Line>
          </LineChart>
        </ChartContainer>
      </CardContent>
      {showFooter && (footerTrend || footerDescription) && (
        <CardFooter className="flex-col items-start gap-2 text-sm">
          {footerTrend && (
            <div className="flex gap-2 leading-none font-medium">
              {footerTrend.isPositive ? "Trending up" : "Trending down"} by{" "}
              {footerTrend.percentage}%{" "}
              {footerTrend.period ? footerTrend.period : "this month"}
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
