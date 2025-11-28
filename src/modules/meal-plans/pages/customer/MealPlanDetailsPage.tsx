import { useParams } from "react-router-dom";
import { useGetAllMealPlanCategoryById } from "../../hooks/meal-plans.hooks";

export default function MealPlanDetailsPage() {
  const { id } = useParams();
  const { data: mealPlan } = useGetAllMealPlanCategoryById(id!);

  return (
    <section>
      <h1>{mealPlan?.mealPlanName}</h1>
    </section>
  );
}
