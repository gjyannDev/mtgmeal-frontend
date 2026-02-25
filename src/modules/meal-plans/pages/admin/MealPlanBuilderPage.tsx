import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { EmptyStateSmallPage } from "@/my-components/empty/EmptyStateSmallPage";
import { MealPlanSkeletonList } from "../../components/skeletons/MealPlanSkeletonList";
import { AlertCircle, Layers, PlusIcon } from "lucide-react";
import { useState } from "react";
import MealPlanCategoryCard from "../../components/cards/admin/MealPlanCategoryCard";
import MealPlanCategorySheet from "../../components/sheets/MealPlanCategorySheet";
import type { MealPlanCategoryReturnedData } from "../../meal-plans.schema";
import { useGetAllMealPlanCategory } from "../../queries/meal.plan.queries";

export default function MealPlanBuilderPage() {
  const [open, setOpen] = useState(false);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  const {
    data: mealPlanCategory,
    isLoading: isCategoryLoading,
    isError: isCategoryError,
  } = useGetAllMealPlanCategory();

  const renderGrid = () => {
    if (isCategoryLoading) {
      return <MealPlanSkeletonList count={4} variant="admin" />;
    }

    if (isCategoryError) {
      return (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Failed to load meal plan categories. Please try again.
          </AlertDescription>
        </Alert>
      );
    }

    if (!mealPlanCategory || mealPlanCategory.length === 0) {
      return (
        <EmptyStateSmallPage
          icon={Layers}
          title="No Meal Plan Categories"
          description="Get started by creating your first meal plan category."
        />
      );
    }

    return (
      <div className="grid gap-32 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {mealPlanCategory.map((plan: MealPlanCategoryReturnedData) => (
          <MealPlanCategoryCard key={plan._id} planData={plan} />
        ))}
      </div>
    );
  };

  const handleRequestClose = () => {
    setShowCloseConfirm(true);
  };

  const handleConfirmClose = () => {
    setShowCloseConfirm(false);
    setOpen(false);
  };

  const handleSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      handleRequestClose();
    } else {
      setOpen(true);
    }
  };

  return (
    <section className="flex flex-col gap-24">
      <CustomDialog
        open={showCloseConfirm}
        onOpenChange={setShowCloseConfirm}
        title="Discard changes?"
        description="You have unsaved changes. Closing now will discard all progress. Are you sure?"
        confirmText="Discard"
        cancelText="Keep Editing"
        variant="error"
        onConfirm={handleConfirmClose}
      />
      <div className="flex justify-between">
        <div></div>
        <Sheet open={open} onOpenChange={handleSheetOpenChange}>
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
      {renderGrid()}
    </section>
  );
}
