import { Helmet } from "react-helmet-async";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import WeeklyMenuForm from "@/modules/meal-plans/components/form/WeeklyMenuForm";
import { type WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import { useCreateWeeklyMenu } from "@/modules/meal-plans/queries/meal.plan.queries";
import { navigate } from "@/lib/navigation";

export default function WeeklyMenuCreatePage() {
  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Weekly Menu",
    onClose: () => navigate("/admin/weekly-menu-builder"),
  });

  const { mutate: createWeeklyMenu } = useCreateWeeklyMenu();

  return (
    <section className="flex flex-col h-full">
      <Helmet>
        <title>Create Weekly Menu | MTG Meal</title>
      </Helmet>
      <div className="flex-1 scroll-area">
        <WeeklyMenuForm
          onSubmit={(data: WeeklyMenuFormValues) => {
            const normalizedDays = data.days.map((day) => ({
              ...day,
              slots: day.slots ?? [],
            }));
            createWeeklyMenu(
              { ...data, days: normalizedDays },
              buildCallbacks("create", data.weekStart),
            );
          }}
          mode="create"
        />
      </div>
    </section>
  );
}
