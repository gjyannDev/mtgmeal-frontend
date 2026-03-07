import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { SalesTransactionTableData } from "../../types/sales.types";
import { formatCurrencyAmount } from "@/utils/utils";
import { salesReceiptStyle } from "@/modules/sales/styles/sales.receipt.style";
import { statusLabel } from "@/modules/sales/utils/sales.utils";

interface ReceiptDocumentProps {
  data: SalesTransactionTableData;
}

const ReceiptDocument = ({ data }: ReceiptDocumentProps) => (
  <Document>
    <Page size="A5" style={salesReceiptStyle.page}>
      <View style={salesReceiptStyle.header}>
        <Text style={salesReceiptStyle.title}>MTG Meal Plan</Text>
        <Text style={salesReceiptStyle.subtitle}>Official Payment Receipt</Text>
      </View>

      <View style={salesReceiptStyle.separator} />

      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Transaction ID</Text>
        <Text style={salesReceiptStyle.value}>{data.transactionId}</Text>
      </View>
      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Invoice Number</Text>
        <Text style={salesReceiptStyle.value}>{data.invoiceNumber}</Text>
      </View>
      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Date & Time</Text>
        <Text style={salesReceiptStyle.value}>{data.transactionDate}</Text>
      </View>
      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Payment Status</Text>
        <Text style={salesReceiptStyle.value}>{statusLabel(data.status)}</Text>
      </View>

      <View style={salesReceiptStyle.separator} />

      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Customer Name</Text>
        <Text style={salesReceiptStyle.value}>{data.customerName}</Text>
      </View>
      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Customer Email</Text>
        <Text style={salesReceiptStyle.value}>{data.customerEmail}</Text>
      </View>

      <View style={salesReceiptStyle.separator} />

      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Meal Plan</Text>
        <Text style={salesReceiptStyle.value}>{data.mealPlanName}</Text>
      </View>
      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Payment Method</Text>
        <Text style={salesReceiptStyle.value}>{data.paymentMethod}</Text>
      </View>
      <View style={salesReceiptStyle.row}>
        <Text style={salesReceiptStyle.label}>Payment Ref #</Text>
        <Text style={salesReceiptStyle.value}>
          {data.paymentReferenceNumber}
        </Text>
      </View>

      <View style={salesReceiptStyle.totalSection}>
        <View style={salesReceiptStyle.totalRow}>
          <Text style={salesReceiptStyle.totalLabel}>Total Amount</Text>
          <Text style={salesReceiptStyle.totalValue}>
            PHP {formatCurrencyAmount(data.amount)}
          </Text>
        </View>
      </View>

      <Text style={salesReceiptStyle.footer}>
        This is a system-generated receipt. No signature required.
      </Text>
    </Page>
  </Document>
);

export default ReceiptDocument;
