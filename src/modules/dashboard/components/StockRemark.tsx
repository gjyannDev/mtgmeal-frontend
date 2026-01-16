import type { StockAlertCategoryKey } from "@/modules/inventory/types/inventory.types";
import { STOCK_REMARK_CONFIG } from "@/utils/utils";

type Props = {
  type: StockAlertCategoryKey;
};

export function StockRemark({ type }: Props) {
  const config = STOCK_REMARK_CONFIG[type];

  return (
    <div className="flex items-center gap-2">
      <span className={`h-2.5 w-2.5 rounded-full ${config.colorClass}`} />
      <span className="text-sm text-gray-600">{config.label}</span>
    </div>
  );
}
