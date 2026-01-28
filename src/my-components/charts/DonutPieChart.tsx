import { TrendingUp } from "lucide-react";
import { Pie, PieChart, Sector } from "recharts";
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

export type DonutPieChartData = {
  [key: string]: string | number;
  fill: string;
};

export type ChartPieDonutActiveProps = {
  chartData: DonutPieChartData[];
  chartConfig: ChartConfig;
  dataKey: string;
  nameKey: string;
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
  innerRadius?: number;
  strokeWidth?: number;
  activeIndex?: number;
  activeOuterRadiusOffset?: number;
  maxHeight?: string;
  hideTooltipLabel?: boolean;
};

type PieActiveShapeProps = {
  cx?: number;
  cy?: number;
  innerRadius?: number;
  outerRadius?: number;
  startAngle?: number;
  endAngle?: number;
  fill?: string;
  payload?: Record<string, unknown>;
  [key: string]: unknown;
};

export function ChartPieDonutActive({
  chartData,
  chartConfig,
  dataKey,
  nameKey,
  title,
  description,
  showFooter = false,
  footerTrend,
  footerDescription,
  className,
  innerRadius = 60,
  strokeWidth = 5,
  activeIndex = 0,
  activeOuterRadiusOffset = 10,
  maxHeight = "300px",
  hideTooltipLabel = true,
}: ChartPieDonutActiveProps) {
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
          className="mx-auto aspect-square"
          style={{ maxHeight }}
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel={hideTooltipLabel} />}
            />
            <Pie
              data={chartData}
              dataKey={dataKey}
              nameKey={nameKey}
              innerRadius={innerRadius}
              strokeWidth={strokeWidth}
              activeIndex={activeIndex}
              activeShape={(props: unknown) => {
                const {
                  outerRadius = 0,
                  cx,
                  cy,
                  innerRadius,
                  startAngle,
                  endAngle,
                  fill,
                } = (props as PieActiveShapeProps) || {};

                return (
                  <Sector
                    cx={cx}
                    cy={cy}
                    innerRadius={innerRadius}
                    outerRadius={(outerRadius || 0) + activeOuterRadiusOffset}
                    startAngle={startAngle}
                    endAngle={endAngle}
                    fill={typeof fill === "string" ? fill : undefined}
                  />
                );
              }}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
      {showFooter && (footerTrend || footerDescription) && (
        <CardFooter className="flex-col gap-2 text-sm border-none">
          {footerTrend && (
            <div className="flex items-center gap-2 leading-none font-medium">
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
