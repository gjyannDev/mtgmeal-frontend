import { z } from "zod";
import { FeedbackCategory } from "../types/customer-feedback.types";

export const createFeedbackSchema = z.object({
  customerName: z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().email("Please enter a valid email address"),
  category: z.nativeEnum(FeedbackCategory, {
    errorMap: () => ({ message: "Please select a category" }),
  }),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

export type CreateFeedbackFormValues = z.infer<typeof createFeedbackSchema>;
