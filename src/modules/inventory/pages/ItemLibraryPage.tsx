import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import ItemSheet from "../components/sheet/ItemSheet";
import { useGetItemTableData } from "../queries/inventory.queries";

export default function ItemLibraryPage() {
  const [open, setOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const { data: itemData } = useGetItemTableData({ pageIndex, pageSize });

  console.log(itemData)
  
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap">
          <h2 className="font-display text-accent">Total Items</h2>
          <p className="font-body text-2xl">22</p>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="default" size="sm">
              <PlusIcon />
              New Item
            </Button>
          </SheetTrigger>

          <SheetContent className="p-0 flex flex-col">
            <div className="p-4.5 border-b sticky top-0 bg-background z-10">
              <SheetHeader className="flex flex-col gap-0">
                <SheetTitle className="text-lg font-display">
                  Create Item
                </SheetTitle>
                <SheetDescription className="text-sm text-black-secondary font-body">
                  Create a new item by providing the details.
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
              <div className="ml-1.5">
                <ItemSheet onClose={() => setOpen(false)} />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <div></div>
    </div>
  );
}
