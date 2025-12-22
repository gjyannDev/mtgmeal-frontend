import { UnitEnum } from "@/modules/inventory/types/inventory.types";

export type UnitValue = (typeof UnitEnum)[keyof typeof UnitEnum];

const NORMALIZE_MAP: Record<string, UnitValue> = {
  kg: UnitEnum.Kilogram,
  kilogram: UnitEnum.Kilogram,

  g: UnitEnum.Gram,
  gram: UnitEnum.Gram,

  pc: UnitEnum.Piece,
  piece: UnitEnum.Piece,

  pcs: UnitEnum.Pieces,
  pieces: UnitEnum.Pieces,

  mg: UnitEnum.Miligram,
  miligram: UnitEnum.Miligram,
  milligram: UnitEnum.Miligram,

  lb: UnitEnum.Pound,
  pound: UnitEnum.Pound,

  oz: UnitEnum.Ounce,
  ounce: UnitEnum.Ounce,

  l: UnitEnum.Liter,
  liter: UnitEnum.Liter,

  gl: UnitEnum.Gallon,
  gallon: UnitEnum.Gallon,

  ml: UnitEnum.Milimiter,
  mililiter: UnitEnum.Milimiter,
  milliliter: UnitEnum.Milimiter,
};

function normalizeKey(input: string): string {
  return input.trim().toLowerCase();
}

export function parseUnit(
  raw: string,
  fallback: UnitValue = UnitEnum.Gram
): UnitValue {
  const key = normalizeKey(raw);
  return NORMALIZE_MAP[key] ?? fallback;
}

export function isUnitValue(value: unknown): value is UnitValue {
  return Object.values(UnitEnum).includes(value as UnitValue);
}

export function ensureUnit(
  value: unknown,
  fallback: UnitValue = UnitEnum.Gram
): UnitValue {
  if (typeof value === "string") return parseUnit(value, fallback);
  return isUnitValue(value) ? value : fallback;
}

export function getUnitOptions(): { label: string; value: UnitValue }[] {
  return Object.values(UnitEnum).map((u) => ({ label: u, value: u }));
}
