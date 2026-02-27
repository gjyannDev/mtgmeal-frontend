/**
 * Shared master list of recognised allergen tags.
 * Used for Meal tagging, Customer allergy profiles, and conflict detection.
 */
export const ALLERGEN_TAGS = [
  "eggs",
  "soy",
  "milk",
  "wheat",
  "nuts",
  "shellfish",
  "fish",
  "sesame",
  "chicken",
  "pork",
] as const;

export type AllergenTag = (typeof ALLERGEN_TAGS)[number];

/**
 * Predefined dietary flag options for customer profiles.
 */
export const DIETARY_FLAGS = [
  "halal",
  "vegetarian",
  "vegan",
  "pescatarian",
  "keto",
  "gluten-free",
] as const;

export type DietaryFlag = (typeof DIETARY_FLAGS)[number];
