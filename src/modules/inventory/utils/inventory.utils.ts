import { UnitEnum } from "@/modules/inventory/types/inventory.types";
import type { NotificationCategoryType } from "@/modules/notifications/types/notification.types";
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  Info,
  CheckCircle,
  type LucideIcon,
} from "lucide-react";

export type UnitValue = (typeof UnitEnum)[keyof typeof UnitEnum];

export const iconMap: Record<NotificationCategoryType, LucideIcon> = {
  stock: AlertCircle,
  subscription: AlertTriangle,
  Order: Bell,
  Payment: Info,
  System: CheckCircle,
};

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

function normalizeUnit(unit: string) {
  const u = unit.trim().toLowerCase();
  if (["kg", "kilogram", "kilograms"].includes(u)) return "kg";
  if (["g", "gram", "grams"].includes(u)) return "g";
  if (["mg", "milligram", "milligrams"].includes(u)) return "mg";
  if (["l", "liter", "litre", "liters", "litres"].includes(u)) return "L";
  if (
    ["ml", "milliliter", "millilitre", "milliliters", "millilitres"].includes(u)
  )
    return "mL";
  if (["pc", "pcs", "piece", "pieces"].includes(u)) return "pcs";
  return unit;
}

export function convertQuantityUnit(quantity: number, unit: string) {
  const u = normalizeUnit(unit);

  // Weights (base: grams)
  if (u === "kg" || u === "g" || u === "mg") {
    const grams =
      u === "kg" ? quantity * 1000 : u === "g" ? quantity : quantity / 1000;

    if (grams >= 1000) return { value: grams / 1000, unit: "kg" };
    if (grams >= 1) return { value: grams, unit: "g" };
    return { value: grams * 1000, unit: "mg" };
  }

  // Volumes (base: milliliters)
  if (u === "L" || u === "mL") {
    const ml = u === "L" ? quantity * 1000 : quantity;

    if (ml >= 1000) return { value: ml / 1000, unit: "L" };
    return { value: ml, unit: "mL" };
  }

  // Count or unknown units: leave as-is
  return { value: quantity, unit };
}

export function formatQuantityUnit(quantity: number, unit: string) {
  const { value, unit: outUnit } = convertQuantityUnit(quantity, unit);
  const formatted = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
    minimumFractionDigits: 0,
  }).format(value);
  return `${formatted} ${outUnit}`;
}
