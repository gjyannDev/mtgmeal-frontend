import { Button } from "@/components/ui/button";
import type { IngredientListItemProps } from "@/modules/inventory/types/inventory.types";
import { Edit2Icon, Trash2Icon } from "lucide-react";

export default function IngredientListItem({
  ingredient,
  itemOptions,
  onRemove,
  onEdit,
  mode,
}: IngredientListItemProps) {
  const ingredientName =
    itemOptions.find((opt) => opt.value === ingredient.ingredientId)?.label ??
    "Unknown ingredient";

  return (
    <div className="flex items-center justify-between px-3 py-2 rounded-md border">
      <div className="flex items-center gap-3 text-sm font-body">
        <span className="font-medium text-foreground">{ingredientName}</span>
        <span className="text-black-secondary">
          {ingredient.quantity} {ingredient.unit}
        </span>
      </div>
      <div>
        {mode === "edit" ? (
          <Button
            data-testid="edit-ing-btn"
            type="button"
            variant="ghost"
            size="icon"
            onClick={onEdit}
            className="h-7 w-7 shrink-0"
          >
            <Edit2Icon className="h-3.5 w-3.5" />
          </Button>
        ) : null}
        <Button
          data-testid="remove-ing-btn"
          type="button"
          variant="ghost"
          size="icon"
          onClick={onRemove}
          className="h-7 w-7 shrink-0"
        >
          <Trash2Icon className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
