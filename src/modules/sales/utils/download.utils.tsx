import { pdf } from "@react-pdf/renderer";
import type { SalesTransactionTableData } from "../types/sales.types";
import ReceiptDocument from "../components/reports/SalesReceiptPDF";
import ReportDocument from "@/modules/sales/components/reports/SalesReportPDF";
import { formatCurrencyAmount } from "@/utils/utils";
import Papa from "papaparse";

export const downloadReceipt = async (data: SalesTransactionTableData) => {
  const blob = await pdf(<ReceiptDocument data={data} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `receipt-${data.transactionId || data.id}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};

export const handleDownloadPdfreport = async (
  data: SalesTransactionTableData[],
) => {
  const blob = await pdf(<ReportDocument data={data} />).toBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sales-report-${new Date().toISOString().split("T")[0]}.pdf`;
  link.click();
  URL.revokeObjectURL(url);
};

export function exportSalesCSV(data: SalesTransactionTableData[]) {
  const csvData = data.map((row) => ({
    "Transaction ID": row.transactionId,
    "Invoice Number": row.invoiceNumber,
    "Plan Name": row.mealPlanName,
    Customer: row.customerName,
    Email: row.customerEmail,
    "Payment Method": row.paymentMethod,
    "Payment Ref #": row.paymentReferenceNumber,
    "Transaction Date & Time": row.transactionDate,
    "Payment Status": row.status,
    "Amount (₱)": formatCurrencyAmount(row.amount),
  }));

  const csv = Papa.unparse(csvData);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `sales-transactions-${new Date().toISOString().split("T")[0]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
