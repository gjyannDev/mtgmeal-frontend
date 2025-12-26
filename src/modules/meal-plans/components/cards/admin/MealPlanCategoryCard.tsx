import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { MealPlanCategoryCardProps } from "@/modules/meal-plans/types/meal-plan.category.types";
import { Circle } from "lucide-react";

export default function MealPlanCategoryCard({
  planData,
}: MealPlanCategoryCardProps) {
  return (
    <Card className="font-body text-black">
      <CardHeader className="flex justify-between">
        <h2 className="font-display text-lg">{planData.mealPlanName}</h2>
        <Badge variant="outline">
          <Circle
            className={
              planData.status === "active" ? "text-active" : "text-destructive"
            }
          />
          {planData.status}
        </Badge>
      </CardHeader>
      <CardContent className="max-w-xs">
        <p className="text-sm text-black-secondary">{planData.description}</p>
      </CardContent>
      <CardFooter className="flex gap-16 items-center justify-end">
        <Button
          size="sm"
          data-testid="meal-plan-card-edit-btn">Edit</Button>
        <Button
          size="sm"
          data-testid="meal-plan-card-delete-btn"
          variant="outline"
          className="hover:border-destructive hover:bg-transparent hover:text-black"
        >
          Delete
        </Button>
      </CardFooter>
    </Card>
  );
}
