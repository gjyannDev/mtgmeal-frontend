import { useFormContext } from "react-hook-form";
import type { MealPlanCategoryType } from "../../meal-plans.schema";

export default function CategoryOptionsStep() {
  const {
    register,
    formState: { errors },
  } = useFormContext<MealPlanCategoryType>();

  return <div></div>;
}
