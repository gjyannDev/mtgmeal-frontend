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
import MealPlanCategorySheet from "../../components/sheets/MealPlanCategorySheet";
import { useState } from "react";

export default function MealPlanBuilderPage() {
  const [open, setOpen] = useState(false);

  return (
    <section>
      <div className="flex justify-between">
        <div></div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="default" size="sm">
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
    </section>
  );
}
