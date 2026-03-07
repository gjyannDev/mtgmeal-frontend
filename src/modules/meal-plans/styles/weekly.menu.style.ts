import { StyleSheet } from "@react-pdf/renderer";

export const weeklyMenuStyles = StyleSheet.create({
  page: {
    padding: 48,
    paddingBottom: 72,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1a1a1a",
    backgroundColor: "#ffffff",
  },

  // Header
  title: {
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 1,
    color: "#1a1a1a",
  },
  subtitle: {
    fontSize: 10,
    color: "#555",
    marginTop: 4,
    letterSpacing: 0.5,
  },

  // Meta
  metaRow: {
    flexDirection: "row",
    gap: 24,
    marginBottom: 6,
    fontSize: 10,
  },
  metaLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    color: "#888",
  },

  separator: {
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    marginVertical: 16,
  },

  // Day section
  dayHeader: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1a1a1a",
    marginBottom: 8,
    marginTop: 16,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: "#1a1a1a",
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

  // Column widths
  colSlot: { width: "25%" },
  colMeal: { width: "75%" },

  capitalize: { textTransform: "capitalize" },

  // Footer
  footer: {
    position: "absolute",
    bottom: 30,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 8,
    color: "#aaa",
    borderTopWidth: 1,
    borderTopColor: "#eee",
    paddingTop: 8,
  },
});
