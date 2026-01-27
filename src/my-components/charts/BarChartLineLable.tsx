"use client";

import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, LabelList, XAxis } from "recharts";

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

export type BarChartData = {
  [key: string]: string | number;
};

export type ChartBarLabelProps = {
  chartData: BarChartData[];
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
  barRadius?: number;
  xAxisFormatter?: (value: string) => string;
  height?: number | string;
  hideTooltipLabel?: boolean;
};

export function ChartBarLabel({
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
  barRadius = 8,
  xAxisFormatter = (value) => String(value),
  height = 350,
  hideTooltipLabel = false,
}: ChartBarLabelProps) {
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
          <BarChart
            accessibilityLayer
            data={chartData}
            margin={{
              top: 20,
            }}
            barCategoryGap="40%"
            barGap={8}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey={xAxisKey}
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={xAxisFormatter}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel={hideTooltipLabel} />}
            />
            <Bar
              dataKey={dataKey}
              fill={`var(--color-${dataKey})`}
              radius={barRadius}
              maxBarSize={48}
            >
              {showLabel && (
                <LabelList
                  position="top"
                  offset={12}
                  className="fill-foreground"
                  fontSize={12}
                />
              )}
            </Bar>
          </BarChart>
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
