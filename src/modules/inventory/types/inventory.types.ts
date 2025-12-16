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
  onClose: () => void;
};

export type ItemTableFilterValue = {
  pageIndex: number;
  pageSize: number;
}
