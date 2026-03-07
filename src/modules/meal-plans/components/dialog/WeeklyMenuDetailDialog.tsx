import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useGetWeeklyMenuById } from "@/modules/meal-plans/queries/meal.plan.queries";
import type { WeeklyMenuDetailData } from "@/modules/meal-plans/meal-plans.schema";
import { formatDate } from "@/utils/date.utils";
import { cn } from "@/lib/utils";

const SLOT_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  snack: "Snack",
  meal1: "Meal One",
  meal2: "Meal Two",
  meal3: "Meal Three",
};

const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

interface WeeklyMenuDetailDialogProps {
  menuId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function WeeklyMenuDetailDialog({
  menuId,
  open,
  onOpenChange,
}: WeeklyMenuDetailDialogProps) {
  const { data: rawData, isLoading } = useGetWeeklyMenuById(menuId ?? "");
  const data = rawData as unknown as WeeklyMenuDetailData | undefined;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Weekly Menu Details</DialogTitle>
          <DialogDescription>
            Overview of the weekly menu and assigned meals.
          </DialogDescription>
        </DialogHeader>

        {isLoading ? (
          <div className="flex flex-col gap-4 py-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-[300px] w-full" />
          </div>
        ) : data ? (
          <div className="flex flex-col gap-24">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">
                {data.mealPlanId.mealPlanName}
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs capitalize",
                  data.status === "published"
                    ? "bg-green-100 text-green-700 border-green-200"
                    : "bg-gray-100 text-gray-700 border-gray-200",
                )}
              >
                {data.status}
              </Badge>
              <span>
                {formatDate(data.weekStart)} — {formatDate(data.weekEnd)}
              </span>
            </div>

            <Separator />

            {/* Days */}
            <div className="flex flex-col gap-3">
              {data.days.map((day, dayIndex) => (
                <Card key={day.date}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-semibold">
                      {DAY_NAMES[dayIndex] ?? `Day ${dayIndex + 1}`}{" "}
                      <span className="font-normal text-muted-foreground">
                        — {formatDate(day.date)}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-2">
                    {day.slots.length > 0 ? (
                      <Accordion type="multiple" className="cursor-pointer">
                        {day.slots.map((slot) => (
                          <AccordionItem
                            key={`${day.date}-${slot.slot}`}
                            value={`${day.date}-${slot.slot}`}
                          >
                            <AccordionTrigger className="rounded-md px-3 py-2 hover:no-underline">
                              <div className="flex items-center justify-between w-full pr-2">
                                <span className="text-sm font-medium text-muted-foreground">
                                  {SLOT_LABELS[slot.slot] ?? slot.slot}
                                </span>
                                <span className="text-sm text-foreground">
                                  {slot.mealId.mealName}
                                </span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent className="px-3">
                              {slot.mealId.ingredientEntry &&
                              slot.mealId.ingredientEntry.length > 0 ? (
                                <ul className="space-y-1">
                                  {slot.mealId.ingredientEntry.map(
                                    (ing, idx) => (
                                      <li
                                        key={idx}
                                        className="flex items-center justify-between text-xs text-muted-foreground"
                                      >
                                        <span>{ing.ingredientId.itemName}</span>
                                        <span>
                                          {ing.quantity} {ing.unit}
                                        </span>
                                      </li>
                                    ),
                                  )}
                                </ul>
                              ) : (
                                <p className="text-xs text-muted-foreground italic">
                                  No ingredients listed
                                </p>
                              )}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">
                        No meals assigned
                      </p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <p className="py-4 text-sm text-muted-foreground">
            Weekly menu not found.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
