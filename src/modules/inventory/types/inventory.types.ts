import type {
  ItemFormValues,
  ItemTableData,
  MealTableData,
} from "@/modules/inventory/inventory.schema";

export const UnitEnum = {
  Kilogram: "kg",
  Gram: "g",
  Piece: "pc",
  Pieces: "pcs",
  Miligram: "mg",
  Pound: "lb",
  Ounce: "oz",
  Liter: "L",
  Gallon: "gl",
  Milimiter: "ml",
} as const;

export type UnitKey = keyof typeof UnitEnum;

export type UnitValue = (typeof UnitEnum)[keyof typeof UnitEnum];

export type ItemSheetParams = {
  mode: string;
  initialData?: ItemTableData;
  onClose: () => void;
};

export type ItemTableFilterValue = {
  pageIndex: number;
  pageSize: number;
};

export type UpdateItemMutationParams = {
  id: ItemTableData["_id"];
  values: ItemFormValues;
};

export type MealTableFilterValue = {
  pageIndex: number;
  pageSize: number;
};

export type MealSheetParams = {
  mode: string;
  initialData?: MealTableData;
  onClose: () => void;
}

export interface MealCategoryOption {
  label: string;
  value: string;
  default?: boolean;
}
