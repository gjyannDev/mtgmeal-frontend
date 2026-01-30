import { TrendingUp } from "lucide-react";
import { CartesianGrid, LabelList, Line, LineChart, XAxis } from "recharts";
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
}: ChartLineLabelProps) {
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
