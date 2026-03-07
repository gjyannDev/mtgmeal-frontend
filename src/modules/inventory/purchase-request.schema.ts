import z from "zod";

export const PurchaseRequestStatusEnum = {
  Draft: "draft",
  Approved: "approved",
  Ordered: "ordered",
  Received: "received",
  Cancelled: "cancelled",
} as const;

export type PurchaseRequestStatus =
  (typeof PurchaseRequestStatusEnum)[keyof typeof PurchaseRequestStatusEnum];

export const PurchaseRequestItemSchema = z.object({
  itemId: z.string(),
  itemName: z.string(),
  unit: z.string(),
  orderQty: z.number(),
  unitCost: z.number().nullable(),
  totalCost: z.number().nullable(),
  currentStock: z.number(),
  priority: z.string(),
});

export const PurchaseRequestSchema = z.object({
  _id: z.string(),
  referenceNumber: z.string(),
  items: z.array(PurchaseRequestItemSchema),
  status: z.string(),
  notes: z.string().nullable(),
  totalItems: z.number(),
  totalEstimatedCost: z.number().nullable(),
  generatedBy: z.string().nullable().optional(),
  approvedBy: z.string().nullable().optional(),
  generatedByProfile: z
    .object({
      _id: z.string(),
      fullName: z.string(),
    })
    .nullable()
    .optional(),
  approvedByProfile: z
    .object({
      _id: z.string(),
      fullName: z.string(),
    })
    .nullable()
    .optional(),
  approvedAt: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const PaginatedPurchaseRequestSchema = z.object({
  rows: z.array(PurchaseRequestSchema),
  totalCount: z.number(),
});

export type PurchaseRequestItem = z.infer<typeof PurchaseRequestItemSchema>;
export type PurchaseRequestData = z.infer<typeof PurchaseRequestSchema>;
export type PaginatedPurchaseRequestResponse = z.infer<
  typeof PaginatedPurchaseRequestSchema
>;

export type GeneratePurchaseRequestDto = {
  notes?: string;
  forecastDays?: number;
  safetyBufferPercent?: number;
};

export type UpdatePurchaseRequestStatusDto = {
  status: PurchaseRequestStatus;
};

export type UpdatePurchaseRequestItemsDto = {
  items: Array<{ itemId: string; orderQty: number }>;
};
