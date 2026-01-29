export const FeedbackStatus = {
  New: "new",
  Read: "read",
  Resolved: "resolved",
} as const;

export type FeedbackStatus =
  (typeof FeedbackStatus)[keyof typeof FeedbackStatus];

export const FeedbackCategory = {
  General: "general",
  Support: "support",
  Complaint: "complaint",
  Suggestion: "suggestion",
  Other: "other",
} as const;

export type FeedbackCategory =
  (typeof FeedbackCategory)[keyof typeof FeedbackCategory];

export interface CustomerFeedback {
  _id: string;
  userId?: string;
  customerName: string;
  email: string;
  category: FeedbackCategory;
  message: string;
  status: FeedbackStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateCustomerFeedbackPayload {
  userId?: string;
  customerName: string;
  email: string;
  category: FeedbackCategory;
  message: string;
}

export interface UpdateFeedbackStatusPayload {
  status: FeedbackStatus;
}

export interface CustomerFeedbackListResponse {
  feedbacks: CustomerFeedback[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface CustomerStats {
  totalCustomers: number;
  activeSubscriptions: number;
  totalFeedbacks: number;
}

export interface GetAllFeedbacksParams {
  status?: FeedbackStatus;
  category?: FeedbackCategory;
  page?: number;
  limit?: number;
}
