import { Helmet } from "react-helmet-async";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import WeeklyMenuForm from "@/modules/meal-plans/components/form/WeeklyMenuForm";
import { type WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import {
  useFullUpdateWeeklyMenu,
  useGetWeeklyMenuById,
} from "@/modules/meal-plans/queries/meal.plan.queries";
import { transformWeeklyMenuToFormValues } from "@/modules/meal-plans/utils/meal.plan.utils";
import { navigate } from "@/lib/navigation";
import { useParams } from "react-router-dom";

export default function WeeklyMenuEditPage() {
  const { id } = useParams();

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Weekly Menu",
    onClose: () => navigate("/admin/weekly-menu-builder"),
  });

  const { data: weeklyMenu, isLoading } = useGetWeeklyMenuById(id ?? "");
  const { mutate: fullUpdateWeeklyMenu } = useFullUpdateWeeklyMenu();

  if (isLoading) {
    return (
      <section className="flex flex-col h-full items-center justify-center">
        <p className="text-sm text-black-secondary">Loading weekly menu...</p>
      </section>
    );
  }

  if (!weeklyMenu) {
    return (
      <section className="flex flex-col h-full items-center justify-center">
        <p className="text-sm text-black-secondary">Weekly menu not found.</p>
      </section>
    );
  }

  const initialData = transformWeeklyMenuToFormValues(weeklyMenu);

  return (
    <section className="flex flex-col h-full">
      <Helmet>
        <title>Edit Weekly Menu | MTG Meal</title>
      </Helmet>
      <div className="flex-1 scroll-area">
        <WeeklyMenuForm
          onSubmit={(data: WeeklyMenuFormValues) => {
            const normalizedDays = data.days.map((day) => ({
              ...day,
              slots: day.slots ?? [],
            }));
            fullUpdateWeeklyMenu(
              { id: id!, data: { ...data, days: normalizedDays } },
              buildCallbacks("update", data.weekStart),
            );
          }}
          mode="update"
          initialData={initialData}
        />
      </div>
    </section>
  );
}
