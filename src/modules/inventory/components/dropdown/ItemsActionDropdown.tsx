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
import ItemSheet from "@/modules/inventory/components/sheet/ItemSheet";
import StockAdjustmentSheet from "@/modules/inventory/components/sheet/StockAdjustmentSheet";
import { useDeleteItem } from "@/modules/inventory/queries/inventory.queries";
import type { ItemDropDownProps } from "@/modules/inventory/types/inventory.types";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, MoreHorizontal, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";

export default function ItemsActionDropdown({ item }: ItemDropDownProps) {
  // Separate state for each modal
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [adjustOpen, setAdjustOpen] = useState(false);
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
    entityName: "Item",
    onClose: () => setDeleteOpen(false),
  });

  const { mutate: deleteItem } = useDeleteItem();

  const handleDelete = () => {
    if (!item?._id) return;

    deleteItem(item?._id, buildCallbacks("delete", item.itemName));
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

          {/* UPDATE ITEM */}
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setUpdateOpen(true);
              setOpenDropdown(false);
            }}
            className="flex items-center gap-2"
          >
            <Edit2 className="text-black" />
            Update Item
          </DropdownMenuItem>

          {/* DELETE ITEM */}
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setDeleteOpen(true);
              setOpenDropdown(false);
            }}
            className="flex items-center gap-2"
          >
            <Trash2 className="text-black" />
            Delete Item
          </DropdownMenuItem>

          {/* STOCK ADJUSTMENT */}
          <DropdownMenuItem
            onSelect={(e) => {
              e.preventDefault();
              setAdjustOpen(true);
              setOpenDropdown(false);
            }}
            className="flex items-center gap-2"
          >
            <Settings2 className="text-black" />
            Stock Adjustment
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

      {/* Update Item Sheet outside menu */}
      <Sheet open={updateOpen} onOpenChange={handleUpdateSheetOpenChange}>
        <SheetContent className="p-0 flex flex-col">
          <div className="p-4.5 border-b sticky top-0 bg-background z-10">
            <SheetHeader className="flex flex-col gap-0">
              <SheetTitle className="text-lg font-display">
                Update Item
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Update item by providing new details.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
            <ItemSheet
              mode="edit"
              initialData={item}
              onClose={() => setShowUpdateCloseConfirm(true)}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* Delete confirmation outside menu */}
      <CustomDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Item"
        description={`Are you sure you want to delete ${item.itemName}.?`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="default"
        onConfirm={handleDelete}
      />

      {/* Stock adjustment sheet outside menu */}
      <Sheet open={adjustOpen} onOpenChange={setAdjustOpen}>
        <SheetContent className="p-0 flex flex-col">
          <div className="p-4.5 border-b sticky top-0 bg-background z-10">
            <SheetHeader className="flex flex-col gap-0">
              <SheetTitle className="text-lg font-display">
                Stock Adjustment
              </SheetTitle>
              <SheetDescription className="text-sm text-black-secondary font-body">
                Adjust stock for <strong>{item.itemName}</strong>.
              </SheetDescription>
            </SheetHeader>
          </div>

          <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
            <StockAdjustmentSheet
              item={item}
              onClose={() => setAdjustOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
