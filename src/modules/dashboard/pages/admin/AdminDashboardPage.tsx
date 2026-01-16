import {
  useStockAlertSummary,
  useStockAlertTable,
} from "@/modules/inventory/queries/inventory.queries";
import { useState } from "react";

export default function AdminDashboardPage() {
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: pieChartAlertSummary } = useStockAlertSummary();
  const { data: stockAlertTableData } = useStockAlertTable(pageIndex, pageSize);

  console.log(pieChartAlertSummary);
  console.log(stockAlertTableData);

  return <div></div>;
}
