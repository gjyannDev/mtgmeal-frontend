import MealPlanPageCard from "../../components/cards/customer/MealPlanPageCard";
import { MealPlanSkeletonList } from "../../components/skeletons/MealPlanSkeletonList";
import type { MealPlanCategoryReturnedData } from "../../meal-plans.schema";
import { useGetAllMealPlanCategory } from "../../queries/meal.plan.queries";

export default function MealPansPage() {
  const { data: mealPlanCategory, isLoading: isMealPlanLoading } =
    useGetAllMealPlanCategory();

  //TODO: Fixed the style of it
  if (isMealPlanLoading) {
    return (
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">Meal plans</h2>
        <MealPlanSkeletonList />
      </div>
    );
  }

  //TODO: Also add if meal plans is empty

  return (
    <section className="flex flex-col gap-32 mb-40">
      <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <h1 className="font-display text-black text-3xl">Meal Plans</h1>
        <p className="font-body text-black-secondary text-sm xl:text-lg">
          Select the plan that fits your lifestyle balanced meals for daily
          wellness or protein-packed meals for performance and recovery.
        </p>
      </div>
      <div className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
        {mealPlanCategory
          ?.filter((data) => data.status === "active")
          .map((plan: MealPlanCategoryReturnedData) => (
            <MealPlanPageCard key={plan._id} planData={plan} />
          ))}
      </div>
    </section>
  );
}
