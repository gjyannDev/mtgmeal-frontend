import { Document, Page, Text, View } from "@react-pdf/renderer";
import type { WeeklyMenuDetailData } from "@/modules/meal-plans/meal-plans.schema";
import { weeklyMenuStyles as s } from "@/modules/meal-plans/styles/weekly.menu.style";
import { formatDate } from "@/utils/date.utils";

const SLOT_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  snack: "Snack",
  meal1: "Meal One",
  meal2: "Meal Two",
  meal3: "Meal Three",
};

const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

interface WeeklyMenuPDFProps {
  data: WeeklyMenuDetailData;
}

export default function WeeklyMenuPDF({ data }: WeeklyMenuPDFProps) {
  return (
    <Document title={`Weekly Menu - ${data.weekStart} to ${data.weekEnd}`}>
      <Page size="A4" style={s.page}>
        {/* Header */}
        <Text style={s.title}>Weekly Menu</Text>
        <Text style={s.subtitle}>{data.mealPlanId.mealPlanName}</Text>

        {/* Meta */}
        <View style={[s.metaRow, { marginTop: 12 }]}>
          <Text>
            <Text style={s.metaLabel}>Week: </Text>
            {formatDate(data.weekStart)} — {formatDate(data.weekEnd)}
          </Text>
          <Text>
            <Text style={s.metaLabel}>Status: </Text>
            {data.status}
          </Text>
        </View>

        <View style={s.separator} />

        {/* Days */}
        {data.days.map((day, dayIndex) => (
          <View key={day.date} wrap={false}>
            <Text style={s.dayHeader}>
              {DAY_NAMES[dayIndex] ?? `Day ${dayIndex + 1}`} —{" "}
              {formatDate(day.date)}
            </Text>

            {/* Table header */}
            <View style={s.tableHeader}>
              <Text style={s.colSlot}>Slot</Text>
              <Text style={s.colMeal}>Meal</Text>
            </View>

            {/* Slots */}
            {day.slots.length > 0 ? (
              day.slots.map((slot, slotIndex) => (
                <View
                  key={`${day.date}-${slot.slot}`}
                  style={[s.tableRow, slotIndex % 2 === 1 ? s.tableRowAlt : {}]}
                >
                  <Text style={[s.colSlot, s.capitalize]}>
                    {SLOT_LABELS[slot.slot] ?? slot.slot}
                  </Text>
                  <Text style={s.colMeal}>{slot.mealId.mealName}</Text>
                </View>
              ))
            ) : (
              <View style={s.tableRow}>
                <Text style={{ color: "#999" }}>No meals assigned</Text>
              </View>
            )}
          </View>
        ))}

        {/* Footer */}
        <View style={s.footer} fixed>
          <Text>Generated on {formatDate(new Date().toISOString())}</Text>
          <Text
            render={({ pageNumber, totalPages }) =>
              `Page ${pageNumber} of ${totalPages}`
            }
          />
        </View>
      </Page>
    </Document>
  );
}
