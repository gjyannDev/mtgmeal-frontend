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
import type { ItemTableData } from "@/modules/inventory/inventory.schema";
import { useDeleteItem } from "@/modules/inventory/queries/inventory.queries";
import { CustomDialog } from "@/my-components/dialog/CustomDialog";
import { Edit2, MoreHorizontal, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";

export type SalesTransDropDownProps = {
  item: ItemTableData;
};

export default function ItemsActionDropdown({ item }: SalesTransDropDownProps) {
  // Separate state for each modal
  const [updateOpen, setUpdateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [adjustOpen, setAdjustOpen] = useState(false);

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
    <DropdownMenu>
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
          }}
          className="flex items-center gap-2"
        >
          <Edit2 className="text-black" />
          Update Item
        </DropdownMenuItem>

        <Sheet open={updateOpen} onOpenChange={setUpdateOpen}>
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
                onClose={() => setUpdateOpen(false)}
              />
            </div>
          </SheetContent>
        </Sheet>

        {/* DELETE ITEM */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            setDeleteOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Trash2 className="text-black" />
          Delete Item
        </DropdownMenuItem>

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

        {/* STOCK ADJUSTMENT */}
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            setAdjustOpen(true);
          }}
          className="flex items-center gap-2"
        >
          <Settings2 className="text-black" />
          Stock Adjustment
        </DropdownMenuItem>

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
              {/* Put your StockAdjustmentSheet component here */}
              <div>Stock Adjustment Form goes here</div>
            </div>
          </SheetContent>
        </Sheet>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
