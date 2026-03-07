import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { SalesTransactionTableData } from "../../types/sales.types";
import { formatCurrencyAmount } from "@/utils/utils";
import { salesReportstyles } from "@/modules/sales/styles/sales.report.style";
import { statusLabel } from "@/modules/sales/utils/sales.utils";

interface ReportDocumentProps {
  data: SalesTransactionTableData[];
}

const ReportDocument = ({ data }: ReportDocumentProps) => {
  const totalAmount = data.reduce((sum, row) => sum + row.amount, 0);
  const successCount = data.filter((r) => r.status === "succeeded").length;
  const generatedDate = new Date().toLocaleDateString("en-PH", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={salesReportstyles.page}>
        <View style={salesReportstyles.header}>
          <Text style={salesReportstyles.title}>Sales Transactions Report</Text>
          <Text style={salesReportstyles.subtitle}>
            MTG Meal Plan — Generated on {generatedDate}
          </Text>
        </View>

        <View style={salesReportstyles.summaryRow}>
          <View style={salesReportstyles.summaryItem}>
            <Text style={salesReportstyles.summaryLabel}>
              Total Transactions
            </Text>
            <Text style={salesReportstyles.summaryValue}>{data.length}</Text>
          </View>
          <View style={salesReportstyles.summaryItem}>
            <Text style={salesReportstyles.summaryLabel}>
              Successful Payments
            </Text>
            <Text style={salesReportstyles.summaryValue}>{successCount}</Text>
          </View>
          <View style={salesReportstyles.summaryItem}>
            <Text style={salesReportstyles.summaryLabel}>Total Revenue</Text>
            <Text style={salesReportstyles.summaryValue}>
              PHP {formatCurrencyAmount(totalAmount)}
            </Text>
          </View>
        </View>

        <View style={salesReportstyles.tableHeader}>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colTxnId,
            ]}
          >
            Transaction ID
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colInvoice,
            ]}
          >
            Invoice No.
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colCustomer,
            ]}
          >
            Customer
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colPlan,
            ]}
          >
            Plan
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colMethod,
            ]}
          >
            Payment Method
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colRef,
            ]}
          >
            Ref #
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colDate,
            ]}
          >
            Date & Time
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colStatus,
            ]}
          >
            Status
          </Text>
          <Text
            style={[
              salesReportstyles.tableHeaderText,
              salesReportstyles.colAmount,
            ]}
          >
            Amount
          </Text>
        </View>

        {data.map((row, idx) => (
          <View
            key={row.id}
            style={
              idx % 2 === 0
                ? salesReportstyles.tableRow
                : salesReportstyles.tableRowAlt
            }
          >
            <Text style={salesReportstyles.colTxnId}>{row.transactionId}</Text>
            <Text style={salesReportstyles.colInvoice}>
              {row.invoiceNumber}
            </Text>
            <Text style={salesReportstyles.colCustomer}>
              {row.customerName}
            </Text>
            <Text style={salesReportstyles.colPlan}>{row.mealPlanName}</Text>
            <Text style={salesReportstyles.colMethod}>{row.paymentMethod}</Text>
            <Text style={salesReportstyles.colRef}>
              {row.paymentReferenceNumber}
            </Text>
            <Text style={salesReportstyles.colDate}>{row.transactionDate}</Text>
            <Text style={salesReportstyles.colStatus}>
              {statusLabel(row.status)}
            </Text>
            <Text style={salesReportstyles.colAmount}>
              PHP {formatCurrencyAmount(row.amount)}
            </Text>
          </View>
        ))}

        <View style={salesReportstyles.footer}>
          <Text>MTG Meal Plan — Confidential</Text>
          <Text>Page 1</Text>
        </View>
      </Page>
    </Document>
  );
};

export default ReportDocument;
