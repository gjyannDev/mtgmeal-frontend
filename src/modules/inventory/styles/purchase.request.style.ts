import { StyleSheet } from "@react-pdf/renderer";

export const purchaseStyles = StyleSheet.create({
  page: {
    padding: 48,
    paddingBottom: 72,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1a1a1a",
    backgroundColor: "#ffffff",
  },

  // Header
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
    borderBottomWidth: 2,
    borderBottomColor: "#1a1a1a",
    paddingBottom: 16,
  },
  title: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1,
    color: "#1a1a1a",
  },
  refNumber: {
    fontSize: 10,
    color: "#555",
    marginTop: 4,
    letterSpacing: 0.5,
  },
  statusBadge: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    borderWidth: 1,
    borderColor: "#1a1a1a",
    paddingVertical: 3,
    paddingHorizontal: 8,
    alignSelf: "flex-start",
  },

  // Meta
  metaSection: {
    flexDirection: "row",
    gap: 40,
    marginBottom: 20,
  },
  metaBlock: {
    flexDirection: "column",
    gap: 4,
  },
  metaLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: "#888",
  },
  metaValue: {
    fontSize: 10,
    color: "#1a1a1a",
  },
  metaRow: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 6,
    fontSize: 10,
  },
  notes: {
    fontSize: 9,
    color: "#555",
    marginBottom: 16,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderLeftWidth: 2,
    borderLeftColor: "#1a1a1a",
    backgroundColor: "#f9f9f9",
  },

  separator: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginVertical: 16,
  },

  // Table
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#1a1a1a",
    paddingVertical: 7,
    paddingHorizontal: 6,
    fontFamily: "Helvetica-Bold",
    fontSize: 8,
    color: "#ffffff",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#ebebeb",
    paddingVertical: 6,
    paddingHorizontal: 6,
    fontSize: 9,
    color: "#1a1a1a",
  },
  tableRowAlt: {
    backgroundColor: "#f7f7f7",
  },
  totalRow: {
    flexDirection: "row",
    paddingVertical: 7,
    paddingHorizontal: 6,
    fontFamily: "Helvetica-Bold",
    fontSize: 9,
    borderTopWidth: 2,
    borderTopColor: "#1a1a1a",
    color: "#1a1a1a",
    marginTop: 1,
  },

  // Column widths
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

  // Footer
  footer: {
    position: "absolute",
    bottom: 30,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 8,
    color: "#aaa",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    paddingTop: 8,
  },
});
