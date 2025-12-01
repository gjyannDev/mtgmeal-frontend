import { z } from "zod";

export const PaymentLineItemsSchema = z.object({
  currency: z.string(),
  amount: z.number(),
  name: z.string(),
  quantity: z.number().int(),
  description: z.string(),
});

export const PaymentAddressSchema = z.object({
  city: z.string(),
  country: z.string(),
  line1: z.string(),
  line2: z.string(),
  postal_code: z.string(),
  state: z.string(),
});

export const PaymentBillingSchema = z.object({
  address: PaymentAddressSchema,
  email: z.string().email("Invalid email address"),
  name: z.string(),
  phone: z.string().optional(),
});

export const CreateSessionSchema = z.object({
  billing: PaymentBillingSchema,
  lineItems: z
    .array(PaymentLineItemsSchema)
    .nonempty("At least one line item is required"),
});

export type CreateSessionValues = z.infer<typeof CreateSessionSchema>;
