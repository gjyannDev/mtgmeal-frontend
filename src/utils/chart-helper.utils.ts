/**
 * Chart data item structure for shadcn charts
 */
export interface ChartDataItem {
  name: string;
  value: number;
  fill: string;
  [key: string]: string | number;
}

/**
 * Configuration for each chart data item
 */
export interface ChartDataConfig {
  name: string;
  valueKey: string;
  fill: string;
}

/**
 * Generates chart data array for shadcn charts
 *
 * @param dataSource - The source object containing the data values
 * @param config - Array of configurations defining how to extract and format the data
 * @returns Array of chart data items ready for shadcn charts
 *
 * @example
 * const stockAlertData = generateChartData(pieChartAlertSummary, [
 *   { name: "Out of Stock", valueKey: "outOfStockCount", fill: "hsl(0, 84%, 60%)" },
 *   { name: "Low Stock", valueKey: "lowStockCount", fill: "hsl(45, 93%, 47%)" },
 *   { name: "Reorder Needed", valueKey: "reorderNeededCount", fill: "hsl(280, 87%, 65%)" },
 *   { name: "Adequate", valueKey: "adequateCount", fill: "hsl(142, 71%, 45%)" }
 * ]);
 */
export function generateChartData<
  T extends Record<string, number | undefined | null>,
>(
  dataSource: T | null | undefined,
  config: ChartDataConfig[],
): ChartDataItem[] {
  return config.map(({ name, valueKey, fill }) => ({
    name,
    value: (dataSource?.[valueKey] as number | undefined | null) ?? 0,
    fill,
  }));
}

/**
 * Predefined color palettes for common chart scenarios
 */
export const CHART_COLORS = {
  // Status colors
  status: {
    success: "hsl(142, 71%, 45%)", // green
    warning: "hsl(45, 93%, 47%)", // yellow
    error: "hsl(0, 84%, 60%)", // red
    info: "hsl(217, 91%, 60%)", // blue
    purple: "hsl(280, 87%, 65%)", // purple
  },

  // Stock alert colors
  stockAlert: {
    outOfStock: "hsl(0, 84%, 60%)", // red
    lowStock: "hsl(45, 93%, 47%)", // yellow
    reorderNeeded: "hsl(280, 87%, 65%)", // purple
    adequate: "hsl(142, 71%, 45%)", // green
  },

  // Sales/Revenue colors
  revenue: {
    high: "hsl(142, 71%, 45%)", // green
    medium: "hsl(217, 91%, 60%)", // blue
    low: "hsl(45, 93%, 47%)", // yellow
  },

  // General purpose palette
  palette: [
    "hsl(217, 91%, 60%)", // blue
    "hsl(142, 71%, 45%)", // green
    "hsl(280, 87%, 65%)", // purple
    "hsl(45, 93%, 47%)", // yellow
    "hsl(0, 84%, 60%)", // red
    "hsl(173, 80%, 40%)", // teal
    "hsl(24, 94%, 50%)", // orange
    "hsl(339, 90%, 51%)", // pink
  ],
};

/**
 * Alternative helper that accepts data as an array of objects
 * Useful when you already have structured data
 *
 * @example
 * const chartData = mapToChartData([
 *   { label: "Out of Stock", count: 5, color: "red" },
 *   { label: "Low Stock", count: 10, color: "yellow" }
 * ], {
 *   nameKey: "label",
 *   valueKey: "count",
 *   fillKey: "color"
 * });
 *
 * // With string values that need parsing
 * const chartDataWithFormatter = mapToChartData(
 *   [{ date: "2024-01", amount: "₱1,234.56" }],
 *   {
 *     nameKey: "date",
 *     valueKey: "amount",
 *     valueFormatter: (val) => parseFloat(String(val).replace(/[₱,]/g, ''))
 *   }
 * );
 */
export function mapToChartData<T extends object>(
  data: T[],
  mapping: {
    nameKey: keyof T;
    valueKey: keyof T;
    fillKey?: keyof T;
    defaultFill?: string;
    valueFormatter?: (value: T[keyof T]) => number;
  },
): ChartDataItem[] {
  const {
    nameKey,
    valueKey,
    fillKey,
    defaultFill = "hsl(217, 91%, 60%)",
    valueFormatter,
  } = mapping;

  return data.map((item, index) => ({
    ...item, // Preserve all original properties
    name: String(item[nameKey]),
    value: valueFormatter
      ? valueFormatter(item[valueKey])
      : Number(item[valueKey]) || 0,
    fill:
      fillKey && item[fillKey]
        ? String(item[fillKey])
        : CHART_COLORS.palette[index % CHART_COLORS.palette.length] ||
          defaultFill,
  }));
}

/**
 * Helper to generate chart data with automatic color assignment from palette
 *
 * @example
 * const data = generateChartDataWithPalette(salesData, [
 *   { name: "Product A", valueKey: "productACount" },
 *   { name: "Product B", valueKey: "productBCount" },
 *   { name: "Product C", valueKey: "productCCount" }
 * ]);
 */
export function generateChartDataWithPalette<T extends Record<string, number>>(
  dataSource: T | null | undefined,
  config: Array<{ name: string; valueKey: keyof T }>,
  palette: readonly string[] = CHART_COLORS.palette,
): ChartDataItem[] {
  return config.map(({ name, valueKey }, index) => ({
    name,
    value: dataSource?.[valueKey] ?? 0,
    fill: palette[index % palette.length],
  }));
}
