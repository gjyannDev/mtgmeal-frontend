import type { ColumnDef } from "@tanstack/react-table";
import type { DailyKitchenViewTableData } from "../../types/orders.types";
import { capitalizeFirstLetter } from "@/utils/utils";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { detectNoteType } from "../../utils/orders.utils";

const MAX_NOTES_LENGTH = 35;

const NOTE_STYLES = {
  allergy: {
    badge: "bg-orange-50 text-orange-700 ring-orange-200",
    label: "Allergy",
  },
  delivery: {
    badge: "bg-blue-50 text-blue-700 ring-blue-200",
    label: "Delivery",
  },
  general: {
    badge: "bg-gray-50 text-gray-600 ring-gray-200",
    label: "Note",
  },
} as const;

export const kitchenViewColumns: ColumnDef<DailyKitchenViewTableData>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <div onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      </div>
    ),
  },
  {
    accessorKey: "customerName",
    header: "Customer Name",
  },
  {
    accessorKey: "mealPlanName",
    header: "Meal Plan",
  },
  {
    accessorKey: "orderStatus",
    header: "Status",
    cell: ({ row }) => capitalizeFirstLetter(row.original.orderStatus),
  },
  {
    accessorKey: "deliveryType",
    header: "Delivery Type",
  },
  {
    accessorKey: "deliveryWindow",
    header: "Window",
  },
  {
    accessorKey: "kitchenDate",
    header: "Kitchen Date",
  },
  {
    accessorKey: "deliveryArea",
    header: "Area Name",
  },
  {
    accessorKey: "customerNotes",
    header: "Customer Notes",
    cell: ({ row }) => {
      const notes = row.original.customerNotes;

      if (!notes) return <span className="text-muted-foreground">—</span>;

      const noteType = detectNoteType(notes);
      const { badge, label } = NOTE_STYLES[noteType];
      const isTruncated = notes.length > MAX_NOTES_LENGTH;
      const displayText = isTruncated
        ? `${notes.slice(0, MAX_NOTES_LENGTH)}...`
        : notes;

      return (
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <span
                className={`inline-flex items-center gap-6 rounded-md px-8 py-2 ring-1 text-xs font-medium max-w-200 cursor-default ${badge}`}
              >
                <span className="font-semibold shrink-0">[{label}]</span>
                <span className="truncate">{displayText}</span>
              </span>
            </TooltipTrigger>
            <TooltipContent className="max-w-[300px] whitespace-pre-wrap">
              <p className="font-semibold mb-4">{label}</p>
              {notes}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      );
    },
  },
];
