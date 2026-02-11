import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMutationCallbacks } from "@/hooks/use-mutation-callbacks";
import { navigate } from "@/lib/navigation";
import { useDeleteWeeklyMenu } from "@/modules/meal-plans/queries/meal.plan.queries";
import type { WeeklyMenuDropDownProps } from "@/modules/meal-plans/types/meal.plan.types";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";

export default function WeeklyMenuDropdown({
  weeklyMenu,
}: WeeklyMenuDropDownProps) {
  const [deleteOpen, setDeleteOpen] = useState(false);

  const { buildCallbacks } = useMutationCallbacks({
    entityName: "Weekly Menu",
    onClose: () => setDeleteOpen(false),
  });

  const { mutateAsync: deleteWeeklyMenu } = useDeleteWeeklyMenu();

  const handleDelete = async () => {
    if (!weeklyMenu._id) return;

    await deleteWeeklyMenu(
      weeklyMenu._id,
      buildCallbacks("delete", weeklyMenu.weekStart),
    );
  };

  const handleEdit = () => {
    navigate(`/admin/weekly-menu-builder/${weeklyMenu._id}/edit`);
  };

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
            handleEdit();
          }}
          className="flex items-center gap-2"
        >
          <Edit2 className="text-black" />
          Update Weekly Menu
        </DropdownMenuItem>

        {/* DELETE WEEKLY MENU */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            setDeleteOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Trash2 className="text-black" />
          Delete Weekly Menu
        </DropdownMenuItem>

        <CustomDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          title="Delete Weekly Menu"
          description={`Are you sure you want to delete ${weeklyMenu.weekStart}?`}
          confirmText="Delete"
          cancelText="Cancel"
          variant="default"
          onConfirm={handleDelete}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
