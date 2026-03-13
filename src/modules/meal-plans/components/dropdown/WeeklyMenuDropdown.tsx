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
import { useAuthUser } from "@/modules/user/queries/user.queries";
import type { WeeklyMenuDropDownProps } from "@/modules/meal-plans/types/meal.plan.types";
import type { WeeklyMenuDetailData } from "@/modules/meal-plans/meal-plans.schema";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, Download, MoreHorizontal, Trash2 } from "lucide-react";
import { useState } from "react";
import { pdf } from "@react-pdf/renderer";
import { toast } from "sonner";
import { mealPlanService } from "@/modules/meal-plans/services/meal.plan.services";
import WeeklyMenuPDF from "../pdf/WeeklyMenuPDF";

export default function WeeklyMenuDropdown({
  weeklyMenu,
}: WeeklyMenuDropDownProps) {
  const { data: authUser } = useAuthUser();
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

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
    const basePath = authUser?.role === "kitchen" ? "/kitchen" : "/admin";
    navigate(`${basePath}/weekly-menu-builder/${weeklyMenu._id}/edit`);
  };

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      const data = (await mealPlanService.getWeeklyMenuByIdService(
        weeklyMenu._id,
      )) as unknown as WeeklyMenuDetailData;

      const blob = await pdf(<WeeklyMenuPDF data={data} />).toBlob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `weekly-menu-${data.weekStart}.pdf`;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      toast.error("Failed to generate PDF.");
    } finally {
      setIsDownloading(false);
    }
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

        {/* DOWNLOAD PDF */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            handleDownloadPdf();
          }}
          disabled={isDownloading}
          className="flex items-center gap-2"
        >
          <Download className="text-black" />
          {isDownloading ? "Generating..." : "Download PDF"}
        </DropdownMenuItem>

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
