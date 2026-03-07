import { Helmet } from "react-helmet-async";
import { ErrorAlert } from "@/my-components/error/ErrorAlert";
import MealPlanPageCard from "../../components/cards/customer/MealPlanPageCard";
import { MealPlanSkeletonList } from "../../components/skeletons/MealPlanSkeletonList";
import type { MealPlanCategoryReturnedData } from "../../meal-plans.schema";
import { useGetAllMealPlanCategory } from "../../queries/meal.plan.queries";
import { Layers } from "lucide-react";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";

export default function MealPansPage() {
  const {
    data: mealPlanCategory,
    isLoading: isMealPlanLoading,
    isError: isMealPlanError,
  } = useGetAllMealPlanCategory();

  const activePlans = mealPlanCategory?.filter(
    (data) => data.status === "active",
  );

  if (isMealPlanLoading) {
    return (
      <section className="flex flex-col gap-32 mb-40">
        <Helmet>
          <title>Meal Plans | MTG Meal</title>
        </Helmet>
        <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
          <h1 className="font-display text-black text-3xl">Meal Plans</h1>
          <p className="font-body text-black-secondary text-sm xl:text-lg">
            Select the plan that fits your lifestyle balanced meals for daily
            wellness or protein-packed meals for performance and recovery.
          </p>
        </div>
        <MealPlanSkeletonList count={2} />
      </section>
    );
  }

  if (isMealPlanError) {
    return (
      <section className="flex flex-col gap-32 mb-40">
        <Helmet>
          <title>Meal Plans | MTG Meal</title>
        </Helmet>
        <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
          <h1 className="font-display text-black text-3xl">Meal Plans</h1>
          <p className="font-body text-black-secondary text-sm xl:text-lg">
            Select the plan that fits your lifestyle balanced meals for daily
            wellness or protein-packed meals for performance and recovery.
          </p>
        </div>
        <ErrorAlert message="Failed to load meal plans. Please check your connection and try again." />
      </section>
    );
  }

  if (!activePlans || activePlans.length === 0) {
    return (
      <section className="flex flex-col gap-32 mb-40">
        <Helmet>
          <title>Meal Plans | MTG Meal</title>
        </Helmet>
        <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
          <h1 className="font-display text-black text-3xl">Meal Plans</h1>
          <p className="font-body text-black-secondary text-sm xl:text-lg">
            Select the plan that fits your lifestyle balanced meals for daily
            wellness or protein-packed meals for performance and recovery.
          </p>
        </div>
        <EmptyStateSmallPage
          icon={Layers}
          title="No Meal Plans Available"
          description="There are no active meal plans at the moment. Please check back later."
        />
      </section>
    );
  }

  return (
    <section className="flex flex-col gap-32 mb-40">
      <Helmet>
        <title>Meal Plans | MTG Meal</title>
      </Helmet>
      <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <h1 className="font-display text-black text-3xl">Meal Plans</h1>
        <p className="font-body text-black-secondary text-sm xl:text-lg">
          Select the plan that fits your lifestyle balanced meals for daily
          wellness or protein-packed meals for performance and recovery.
        </p>
      </div>
      <div className="grid gap-24 md:grid-cols-2 lg:grid-cols-3">
        {activePlans.map((plan: MealPlanCategoryReturnedData) => (
          <MealPlanPageCard key={plan._id} planData={plan} />
        ))}
      </div>
    </section>
  );
}
