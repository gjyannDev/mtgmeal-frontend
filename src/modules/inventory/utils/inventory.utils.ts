import { UnitEnum } from "@/modules/inventory/types/inventory.types";

export type UnitValue = (typeof UnitEnum)[keyof typeof UnitEnum];

const NORMALIZE_MAP: Record<string, UnitValue> = {
  kg: UnitEnum.Kilogram,
  kilogram: UnitEnum.Kilogram,

  g: UnitEnum.Gram,
  gram: UnitEnum.Gram,

  pc: UnitEnum.Piece,
  piece: UnitEnum.Piece,

  l: UnitEnum.Liter,
  liter: UnitEnum.Liter,

  ml: UnitEnum.Milliliter,
  milliliter: UnitEnum.Milliliter,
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

export const getStepMinForUnit = (u?: string) => {
  switch (u) {
    case "kg":
    case "L":
      return { step: 0.01, min: 0.01 }; // allow decimals like 0.5
    case "g":
    case "ml":
    case "pc":
      return { step: 1, min: 1 }; // integer-only
    default:
      return { step: 0.01, min: 0.01 };
  }
};

export const parseNumeric = (v: unknown): number => {
  if (typeof v === "number") return v;
  if (typeof v === "string") {
    // Allow both 0.15 and 0,15; strip any stray letters/spaces
    const cleaned = v
      .replace(/[^\d.,-]/g, "")
      .replace(",", ".")
      .trim();
    if (cleaned === "") return NaN;
    const n = Number(cleaned);
    return Number.isFinite(n) ? n : NaN;
  }
  return Number(v);
};
