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
import MealSheet from "@/modules/inventory/components/sheet/MealSheet";
import { useDeleteMealAndCascadeMacros } from "@/modules/inventory/queries/inventory.queries";
import type { MealDropDownProps } from "@/modules/inventory/types/inventory.types";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";

export default function MealActionDropdown({ meal }: MealDropDownProps) {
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
    entityName: "meal",
    onClose: () => setDeleteOpen(false),
  });

  const { mutateAsync: deleteMealAndCascadeMacros } =
    useDeleteMealAndCascadeMacros();

  const handleDelete = async () => {
    if (!meal._id) return;

    await deleteMealAndCascadeMacros(
      meal._id,
      buildCallbacks("delete", meal.mealName),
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
            Update Meal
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
            Delete Meal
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

      {/* Render Sheet outside DropdownMenu to avoid unmount on close */}
      <Sheet open={updateOpen} onOpenChange={handleUpdateSheetOpenChange}>
        <SheetContent className="p-0 flex flex-col">
          <div className="p-4.5 border-b sticky top-0 bg-background z-10">
            <SheetHeader className="flex flex-col gap-0">
              <SheetTitle className="text-lg font-display">
                Update Meal
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Update meal by providing new details.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
            <MealSheet
              mode="edit"
              initialData={meal}
              onClose={() => setShowUpdateCloseConfirm(true)}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* Render Dialog outside DropdownMenu as well */}
      <CustomDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Meal"
        description={`Are you sure you want to delete ${meal.mealName}.?`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleDelete}
      />
    </>
  );
}
