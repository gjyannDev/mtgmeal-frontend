import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit2, MoreHorizontal, Settings2, Trash2 } from "lucide-react";
import { useState } from "react";
import type { ItemTableData } from "../../inventory.schema";

export type SalesTransDropDownProps = {
  item: ItemTableData;
};

export default function ItemsActionDropdown({ item }: SalesTransDropDownProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <DropdownMenuItem
              onSelect={(event) => {
                event.preventDefault(); // prevent dropdown from closing
              }}
              className="flex items-center"
            >
              <Edit2 className="text-black" />
              Update Item
            </DropdownMenuItem>
          </DialogTrigger>
        </Dialog>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <DropdownMenuItem
              onSelect={(event) => {
                event.preventDefault(); // prevent dropdown from closing
              }}
              className="flex items-center"
            >
              <Trash2 className="text-black" />
              Delete Item
            </DropdownMenuItem>
          </DialogTrigger>
        </Dialog>
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogTrigger asChild>
            <DropdownMenuItem
              onSelect={(event) => {
                event.preventDefault(); // prevent dropdown from closing
              }}
              className="flex items-center"
            >
              <Settings2 className="text-black" />
              Stock Adjustment
            </DropdownMenuItem>
          </DialogTrigger>
        </Dialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
