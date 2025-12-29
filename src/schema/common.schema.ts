import z from "zod";

export const DateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be YYYY-MM-DD")
  .refine((d) => !Number.isNaN(Date.parse(d)), "Invalid calendar date");

export const ObjectIdStringSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ID");
