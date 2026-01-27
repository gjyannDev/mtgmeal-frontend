import { PeriodFilter } from "@/modules/sales/types/sales.types";
import z from "zod";

export const SaleTransactionsSchema = z.object({
  transactionDate: z
    .string()
    .min(1, "Please choose a start date.")
    .refine(
      (value) =>
        /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$/.test(
          value,
        ),
      {
        message:
          "Invalid date format. Use Month DD, YYYY (e.g. November 13, 2025).",
      },
    )
    .refine((value) => !isNaN(Date.parse(value)), {
      message: "Please enter a valid date.",
    }),
  paymentMethodUsed: z.string().nonempty("Payment method used required."),
});

// Date schema for display format (e.g., "January 27, 2026")
const DisplayDateSchema = z
  .string()
  .optional()
  .refine(
    (value) => {
      if (!value || value === "") return true;
      return /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}$/.test(
        value,
      );
    },
    {
      message:
        "Invalid date format. Use Month DD, YYYY (e.g. January 27, 2026).",
    },
  );

export const AnalyticsFilterSchema = z.object({
  reportDuration: z
    .enum(Object.values(PeriodFilter) as [PeriodFilter, ...PeriodFilter[]])
    .optional(),
  startDate: DisplayDateSchema,
  endDate: DisplayDateSchema,
});

export type AnalyticsFilterValueTypes = z.infer<typeof AnalyticsFilterSchema>;
