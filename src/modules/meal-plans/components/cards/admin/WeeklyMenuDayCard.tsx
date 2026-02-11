import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import AddWeeklyMenuSheet from "@/modules/meal-plans/components/sheets/AddWeeklyMenuSheet";
import type { WeeklyMenuFormValues } from "@/modules/meal-plans/meal-plans.schema";
import type { WeeklyMenuCardProps } from "@/modules/meal-plans/types/meal.plan.types";
import { format } from "date-fns";
import { PlusIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useFormContext, useWatch } from "react-hook-form";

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

export default function WeeklyMenuDayCard({
  date,
  dayIndex,
}: WeeklyMenuCardProps) {
  const { control, getValues, setValue } =
    useFormContext<WeeklyMenuFormValues>();
  const [open, setOpen] = useState(false);

  const savedSlotsRef = useRef<WeeklyMenuFormValues["days"][number]["slots"]>(
    [],
  );
  const committedSlotsRef = useRef<
    WeeklyMenuFormValues["days"][number]["slots"] | null
  >(null);
  const hasOpenedRef = useRef(false);

  // Snapshot on open, restore/commit on close
  useEffect(() => {
    if (open) {
      hasOpenedRef.current = true;
      savedSlotsRef.current = structuredClone(
        getValues(`days.${dayIndex}.slots`) ?? [],
      );
      committedSlotsRef.current = null;
    } else if (hasOpenedRef.current) {
      hasOpenedRef.current = false;
      // Re-apply the correct slot data after useFieldArray unmounts
      const slotsToApply =
        committedSlotsRef.current !== null
          ? committedSlotsRef.current
          : savedSlotsRef.current;
      setValue(`days.${dayIndex}.slots`, slotsToApply);
    }
  }, [open, dayIndex, getValues, setValue]);

  const handleDone = () => {
    committedSlotsRef.current = structuredClone(
      getValues(`days.${dayIndex}.slots`) ?? [],
    );
    setOpen(false);
  };

  const handleCancel = () => {
    // committedSlotsRef stays null → effect restores savedSlotsRef
    setOpen(false);
  };

  const fieldSlots =
    useWatch({
      control,
      name: `days.${dayIndex}.slots`,
    }) ?? [];

  return (
    <div className="rounded-md border p-16 flex flex-col gap-8">
      <div className="flex flex-row justify-between">
        <div>
          <h4 className="font-display">{format(new Date(date), "EEEE")}</h4>
          <p className="text-xs text-black-secondary">
            {format(new Date(date), "MMM dd")}
          </p>
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              className="cursor-pointer"
              data-testid={`day-edit-${dayIndex}-btn`}
              variant="default"
              type="button"
              size="sm"
            >
              <PlusIcon />
            </Button>
          </SheetTrigger>
          <SheetContent className="p-0 flex flex-col">
            <div className="p-4.5 border-b sticky top-0 bg-background z-10">
              <SheetHeader className="flex flex-col gap-0">
                <SheetTitle className="text-lg font-display">
                  {`Edit / Add Meal for ${format(new Date(date), "EEEE")}`}
                </SheetTitle>
                <SheetDescription className="text-sm text-black-secondary font-body">
                  Select meal for the certain day of the week.
                </SheetDescription>
              </SheetHeader>
            </div>

            <div className="flex-1 overflow-y-auto p-4.5 scroll-area">
              <div className="ml-1.5">
                <AddWeeklyMenuSheet
                  mode="create"
                  onDone={handleDone}
                  onCancel={handleCancel}
                  dayIndex={dayIndex}
                />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {fieldSlots.length === 0 ? (
        <p className="text-xs text-black-secondary">No meals selected</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {fieldSlots.map((slot, i) => (
            <li key={`${slot.slot}-${i}`} className="text-sm">
              {SLOT_LABEL[slot.slot]}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
