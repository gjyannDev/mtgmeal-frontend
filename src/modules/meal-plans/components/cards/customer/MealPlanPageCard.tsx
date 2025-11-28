import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { navigate } from "@/lib/navigation";
import type { MealPlanCategoryCardProps } from "@/modules/meal-plans/types/meal-plan.category.types";
import { ArrowRight } from "lucide-react";
export default function MealPlanPageCard({
  planData,
}: MealPlanCategoryCardProps) {
  return (
    <Card
      className="flex border-none font-body cursor-pointer shadow-none"
      onClick={() => navigate(`/meal-plans/${planData._id}`)}
    >
      <CardContent className="p-0 overflow-hidden rounded-xl shadow-lg">
        <img
          src={planData.thumbnailImages[0].url}
          className="w-full h-full object-cover"
        />
      </CardContent>
      <CardFooter className="flex border-0 p-0 gap-8">
        <p className="text-lg font-semibold lg:text-xl">
          {planData.mealPlanName}
        </p>
        <ArrowRight className="h-20 w-20 lg:h-24 lg:w-24" />
      </CardFooter>
    </Card>
  );
}
