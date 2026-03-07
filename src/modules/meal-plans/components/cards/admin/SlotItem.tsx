import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useGetMealOptions } from "@/modules/inventory/queries/inventory.queries";

const SLOT_LABEL: Record<
  "breakfast" | "snack" | "meal1" | "meal2" | "meal3",
  string
> = {
  breakfast: "Breakfast",
  snack: "Snack",
  meal1: "Meal One",
  meal2: "Meal Two",
  meal3: "Meal Three",
};

export type SlotKey = keyof typeof SLOT_LABEL;
export type Slot = { slot: SlotKey; mealId: string };

export function SlotItem({ slot }: { slot: Slot }) {
  const { data: options } = useGetMealOptions(slot.slot);
  const mealName = options?.find((o) => o.value === slot.mealId)?.label;

  return (
    <li className="flex items-center justify-between text-sm">
      <span className="text-black-secondary">{SLOT_LABEL[slot.slot]}</span>

      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="font-medium truncate ml-2 cursor-default">
              {mealName ?? "—"}
            </span>
          </TooltipTrigger>
          {mealName && (
            <TooltipContent>
              <p>{mealName}</p>
            </TooltipContent>
          )}
        </Tooltip>
      </TooltipProvider>
    </li>
  );
}
