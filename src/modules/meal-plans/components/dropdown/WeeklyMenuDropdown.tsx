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
import type { WeeklyMenuDropDownProps } from "@/modules/meal-plans/types/meal.plan.types";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";

export default function WeeklyMenuDropdown({
  weeklyMenu,
}: WeeklyMenuDropDownProps) {
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  // const { buildCallbacks } = useMutationCallbacks({
  //   entityName: "Weekly Menu",
  //   onClose: () => setDeleteOpen(false),
  // });

  // const { mutateAsync: deleteMealAndCascadeMacros } =
  //   useDeleteMealAndCascadeMacros();

  // const handleDelete = async () => {
  //   if (!meal._id) return;

  //   await deleteMealAndCascadeMacros(
  //     meal._id,
  //     buildCallbacks("delete", meal.mealName)
  //   );
  // };

  const handleDelete = async () => {};

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Open menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Actions</DropdownMenuLabel>

        {/* UPDATE WEEKLY MENU */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            setUpdateOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Edit2 className="text-black" />
          Update Weekly Menu
        </DropdownMenuItem>

        <Sheet open={updateOpen} onOpenChange={setUpdateOpen}>
          <SheetContent className="p-0 flex flex-col">
            <div className="p-4.5 border-b sticky top-0 bg-background z-10">
              <SheetHeader className="flex flex-col gap-0">
                <SheetTitle className="text-lg font-display">
                  Update Weekly Menu
                </SheetTitle>
                <SheetDescription className="text-sm text-black-secondary font-body">
                  Update weekly menu by providing new details.
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="flex-1 overflow-y-auto p-4.5 scroll-area"></div>
          </SheetContent>
        </Sheet>

        {/* DELETE WEEKLY MENU */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            setDeleteOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Trash2 className="text-black" />
          Delete Meal
        </DropdownMenuItem>

        <CustomDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          title="Delete Weekly Menu"
          description={`Are you sure you want to delete ${weeklyMenu.weekStart}.?`}
          confirmText="Delete"
          cancelText="Cancel"
          variant="default"
          onConfirm={handleDelete}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
