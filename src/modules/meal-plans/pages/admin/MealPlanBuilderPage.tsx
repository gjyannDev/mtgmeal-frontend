import { Button } from "@/components/ui/button";
import { PlusIcon } from "lucide-react";

export default function MealPlanBuilderPage() {
  return (
    <section>
      <div className="flex justify-between">
        <div></div>
        <div>
          <Button variant="default" size="sm">
            <PlusIcon />
            New Meal Plan
          </Button>
        </div>
      </div>
    </section>
  );
}
