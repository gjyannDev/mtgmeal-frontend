import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import MealPlanCategoryCard from "../../components/cards/admin/MealPlanCategoryCard";
import MealPlanCategorySheet from "../../components/sheets/MealPlanCategorySheet";
import { useGetAllMealPlanCategory } from "../../hooks/meal-plans.hooks";
import type { MealPlanCategoryReturnedData } from "../../meal-plans.schema";

export default function MealPlanBuilderPage() {
  const [open, setOpen] = useState(false);

  const { data: mealPlanCategory } = useGetAllMealPlanCategory();

  return (
    <section className="flex flex-col gap-24">
      <div className="flex justify-between">
        <div></div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button data-testid="new-meal-plan-btn" variant="default" size="sm">
              <PlusIcon />
              New Meal Plan
            </Button>
          </SheetTrigger>

          <SheetContent className="p-0 flex flex-col">
            <div className="p-4.5 border-b sticky top-0 bg-background z-10">
              <SheetHeader className="flex flex-col gap-0">
                <SheetTitle className="text-lg font-display">
                  Create Meal Plan Category
                </SheetTitle>
                <SheetDescription className="text-sm text-black-secondary font-body">
                  Create a new category by providing the details.
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
              <div className="ml-1.5">
                <MealPlanCategorySheet onClose={() => setOpen(false)} />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <div className="grid gap-32 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {mealPlanCategory?.map((plan: MealPlanCategoryReturnedData) => (
          <MealPlanCategoryCard key={plan._id} planData={plan} />
        ))}
      </div>
    </section>
  );
}
