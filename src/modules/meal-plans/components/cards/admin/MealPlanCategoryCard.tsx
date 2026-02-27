import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { useDeleteMealPlanCategory } from "@/modules/meal-plans/queries/meal.plan.queries";
import type { MealPlanCategoryCardProps } from "@/modules/meal-plans/types/meal.plan.types";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Circle } from "lucide-react";
import { useState } from "react";
import MealPlanCategorySheet from "../../sheets/MealPlanCategorySheet";

export default function MealPlanCategoryCard({
  planData,
}: MealPlanCategoryCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [showEditCloseConfirm, setShowEditCloseConfirm] = useState(false);

  const handleEditSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) setShowEditCloseConfirm(true);
    else setEditOpen(true);
  };

  const handleConfirmEditClose = () => {
    setShowEditCloseConfirm(false);
    setEditOpen(false);
  };

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Meal Plan Category",
    onClose: () => setDeleteOpen(false),
  });

  const { mutateAsync: deleteMealPlanCategory } = useDeleteMealPlanCategory();

  const handleDelete = async () => {
    if (!planData._id) return;

    await deleteMealPlanCategory(
      planData._id,
      buildCallbacks("delete", planData.mealPlanName),
    );
  };

  return (
    <>
      <Card className="font-body text-black">
        <CardHeader className="flex justify-between">
          <h2 className="font-display text-lg">{planData.mealPlanName}</h2>
          <Badge variant="outline">
            <Circle
              className={
                planData.status === "active"
                  ? "text-active"
                  : "text-destructive"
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
            data-testid="meal-plan-card-edit-btn"
            onClick={() => setEditOpen(true)}
          >
            Edit
          </Button>
          <Button
            size="sm"
            data-testid="meal-plan-card-delete-btn"
            variant="outline"
            className="hover:border-destructive hover:bg-transparent hover:text-black"
            onClick={() => setDeleteOpen(true)}
          >
            Delete
          </Button>
        </CardFooter>
      </Card>

      {/* Edit Sheet */}
      <CustomDialog
        open={showEditCloseConfirm}
        onOpenChange={setShowEditCloseConfirm}
        title="Discard changes?"
        description="You have unsaved changes. Closing now will discard all progress. Are you sure?"
        confirmText="Discard"
        cancelText="Keep Editing"
        variant="error"
        onConfirm={handleConfirmEditClose}
      />

      <Sheet open={editOpen} onOpenChange={handleEditSheetOpenChange}>
        <SheetContent className="p-0 flex flex-col">
          <div className="p-4.5 border-b sticky top-0 bg-background z-10">
            <SheetHeader className="flex flex-col gap-0">
              <SheetTitle className="text-lg font-display">
                Update Meal Plan Category
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Update category by providing new details.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
            <div className="ml-1.5">
              <MealPlanCategorySheet
                mode="update"
                initialData={planData}
                onClose={() => setShowEditCloseConfirm(true)}
              />
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Delete Dialog */}
      <CustomDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Meal Plan Category"
        description={`Are you sure you want to delete ${planData.mealPlanName}?`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleDelete}
      />
    </>
  );
}
