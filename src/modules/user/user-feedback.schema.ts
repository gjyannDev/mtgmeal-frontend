import { z } from "zod";

export const FeedbackCategoryEnum = z.enum([
  "general",
  "support",
  "complaint",
  "suggestion",
  "other",
]);

export const FeedbackStatusEnum = z.enum(["new", "read", "resolved"]);

export const CreateCustomerFeedbackSchema = z.object({
  customerName: z.string().min(1, "Customer name is required"),
  email: z.string().email("Invalid email address"),
  category: FeedbackCategoryEnum,
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const UpdateFeedbackStatusSchema = z.object({
  status: FeedbackStatusEnum,
});

export type CreateCustomerFeedbackFormData = z.infer<
  typeof CreateCustomerFeedbackSchema
>;
export type UpdateFeedbackStatusFormData = z.infer<
  typeof UpdateFeedbackStatusSchema
>;
