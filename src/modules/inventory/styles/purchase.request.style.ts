import { StyleSheet } from "@react-pdf/renderer";

export const purchaseStyles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#333",
  },
  title: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    marginBottom: 2,
  },
  refNumber: {
    fontSize: 11,
    color: "#666",
    marginBottom: 16,
  },
  metaRow: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 6,
    fontSize: 10,
  },
  metaLabel: {
    color: "#888",
  },
  notes: {
    fontSize: 10,
    color: "#555",
    marginBottom: 12,
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginVertical: 12,
  },
  // Table
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f5f5f5",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    paddingVertical: 6,
    paddingHorizontal: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingVertical: 5,
    paddingHorizontal: 4,
    fontSize: 9,
  },
  tableRowAlt: {
    backgroundColor: "#fafafa",
  },
  totalRow: {
    flexDirection: "row",
    backgroundColor: "#f0f0f0",
    paddingVertical: 6,
    paddingHorizontal: 4,
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
  // Column widths (percentages approximated)
  colNum: { width: "5%" },
  colItem: { width: "22%" },
  colPriority: { width: "10%" },
  colStock: { width: "12%", textAlign: "right" },
  colQty: { width: "11%", textAlign: "right" },
  colUnit: { width: "10%" },
  colUnitCost: { width: "14%", textAlign: "right" },
  colTotalCost: { width: "16%", textAlign: "right" },
  capitalize: { textTransform: "capitalize" },
  right: { textAlign: "right" },
  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#aaa",
  },
});
