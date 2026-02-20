import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import MealCategorySheet from "@/modules/inventory/components/sheet/MealCategorySheet";
import { useDeleteMealCategory } from "@/modules/inventory/queries/inventory.queries";
import type { MealCategoryDropDownProps } from "@/modules/inventory/types/inventory.types";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";

export default function MealCategoryActionDropdown({
  mealCategory,
}: MealCategoryDropDownProps) {
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(false);
  const [showUpdateCloseConfirm, setShowUpdateCloseConfirm] = useState(false);

  const handleUpdateSheetOpenChange = (isOpen: boolean) => {
    if (!isOpen) setShowUpdateCloseConfirm(true);
    else setUpdateOpen(true);
  };

  const handleConfirmUpdateClose = () => {
    setShowUpdateCloseConfirm(false);
    setUpdateOpen(false);
  };

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "meal category",
    onClose: () => setDeleteOpen(false),
  });

  const { mutate: deleteMealCategory } = useDeleteMealCategory();

  const handleDelete = async () => {
    if (!mealCategory?._id) return;

    deleteMealCategory(
      mealCategory?._id,
      buildCallbacks("delete", mealCategory.name),
    );
  };

  return (
    <>
      <DropdownMenu open={openDropdown} onOpenChange={setOpenDropdown}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="h-8 w-8 p-0">
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Actions</DropdownMenuLabel>

          {/* UPDATE MEAL */}
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setUpdateOpen(true);
              setOpenDropdown(false);
            }}
            className="flex items-center gap-2"
          >
            <Edit2 className="text-black" />
            Update Meal Category
          </DropdownMenuItem>

          {/* DELETE MEAL */}
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setDeleteOpen(true);
              setOpenDropdown(false);
            }}
            className="flex items-center gap-2"
          >
            <Trash2 className="text-black" />
            Delete Meal Category
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <CustomDialog
        open={showUpdateCloseConfirm}
        onOpenChange={setShowUpdateCloseConfirm}
        title="Discard changes?"
        description="You have unsaved changes. Closing now will discard all progress. Are you sure?"
        confirmText="Discard"
        cancelText="Keep Editing"
        variant="error"
        onConfirm={handleConfirmUpdateClose}
      />

      <Sheet open={updateOpen} onOpenChange={handleUpdateSheetOpenChange}>
        <SheetContent className="p-0 flex flex-col">
          <div className="p-4.5 border-b sticky top-0 bg-background z-10">
            <SheetHeader className="flex flex-col gap-0">
              <SheetTitle className="text-lg font-display">
                Update Meal Category
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Update meal category by providing new details.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
            <MealCategorySheet
              mode="edit"
              initialData={mealCategory}
              onClose={() => setShowUpdateCloseConfirm(true)}
            />
          </div>
        </SheetContent>
      </Sheet>

      <CustomDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Meal Category"
        description={`Are you sure you want to delete ${mealCategory.name}.?`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleDelete}
      />
    </>
  );
}
