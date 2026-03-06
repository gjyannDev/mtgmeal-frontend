import type {
  IngredientValueType,
  ItemFormValues,
  ItemTableData,
  MealCategoryFormValues,
  MealCategoryTableData,
  MealFormValues,
  MealPlanMealFormValues,
  MealPlanMealReturnedData,
  MealTableData,
  StockAdjustmentFormValues,
} from "@/modules/inventory/inventory.schema";

export const UnitEnum = {
  Kilogram: "kg",
  Gram: "g",
  Piece: "pc",
  Liter: "L",
  Milliliter: "ml",
} as const;

export const ItemPackagingEnum = {
  Sack: "sack",
  Box: "box",
  Tray: "tray",
  Pack: "pack",
  Bottle: "bottle",
  Can: "can",
} as const;

export const ItemCategoryEnum = {
  Meat: "meat",
  Vegetables: "vegetables",
  Fruits: "fruits",
  Dairy: "dairy",
  DryGoods: "dry_goods",
  Spices: "spices",
  Beverages: "beverages",
  Condiments: "condiments",
  FrozenGoods: "frozen_goods",
  Packaging: "packaging",
} as const;

export const StockStatusEnum = {
  Critical: "critical",
  High: "high",
  Medium: "medium",
  Low: "low",
  Good: "good",
} as const;

export const StockAlertCategoryEnum = {
  OutOfStock: "Out of Stock",
  Critical: "Critical - Reorder Immediately",
  LowsStock: "Low Stock",
  ReorderNeeded: "Reorder Needed",
  Adequate: "Adequate Stock",
};

export type StockAlertCategoryKey = keyof typeof StockAlertCategoryEnum;

export type UnitKey = keyof typeof UnitEnum;

export type ItemSheetParams = {
  mode: string;
  initialData?: ItemTableData;
  onClose: () => void;
};

export type ItemTableFilterValue = {
  pageIndex: number;
  pageSize: number;
  itemName?: string;
  itemCategory?: string;
  stockStatus?: string;
};

export type UpdateItemMutationParams = {
  id: ItemTableData["_id"];
  values: ItemFormValues;
};

export type UpdateMealCategoryMutationParams = {
  id: MealCategoryTableData["_id"];
  values: MealCategoryFormValues;
};

export type UpdateMealMutationParams = {
  id: MealTableData["_id"];
  values: MealFormValues;
};

export type UpdateMacrosMutationParams = {
  id: MealPlanMealReturnedData["_id"];
  values: MealPlanMealFormValues;
};

export type MealTableFilterValue = {
  pageIndex: number;
  pageSize: number;
};

export type MealSheetParams = {
  mode: string;
  initialData?: MealTableData;
  onClose: () => void;
};

export interface SelectOption {
  label: string;
  value: string;
  default?: boolean;
}

export interface ItemOption {
  label: string;
  value: string;
  unit?: string;
  default?: boolean;
}

export interface OptionType {
  label: string;
  value: string;
}

export type Item = {
  _id: string;
  itemName: string;
  unit: string;
  itemCategory: string;
  reorderLevel: number;
  currentStock: number;
};

export type IngredientRowParams = {
  index: number;
  fieldId: string;
  itemOptions: ItemOption[];
  onRemove: () => void;
  hideRemove?: boolean;
};

export type ItemDropDownProps = {
  item: ItemTableData;
};

export type MealDropDownProps = {
  meal: MealTableData;
};

export type MealCategoryDropDownProps = {
  mealCategory: MealCategoryTableData;
};

export type BaseMealDto = {
  mealCategoryId: string;
  mealName: string;
  ingredientEntry: {
    ingredientId: string;
    ingredientName: string;
    quantity: number;
    unit: string;
  }[];
};

export type MealCategoryTableFilterValue = {
  pageIndex: number;
  pageSize: number;
};

export type MealCategorySheetParams = {
  mode: string;
  initialData?: MealCategoryTableData;
  onClose: () => void;
};

export type StockAdjustmentSheetParams = {
  item: ItemTableData;
  onClose: () => void;
};

export type StockAdjustmentMutationParams = {
  values: StockAdjustmentFormValues;
};

export type AddIngredientDialogProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (ingredient: IngredientValueType) => void;
  itemOptions: ItemOption[];
  initialData?: IngredientValueType;
};

export type IngredientListItemProps = {
  ingredient: IngredientValueType;
  itemOptions: ItemOption[];
  onRemove: () => void;
  onEdit?: () => void;
  mode: string;
};
