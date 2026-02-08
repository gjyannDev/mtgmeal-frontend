import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { customerFeedbackService } from "../services/customer-feedback.services";
import type {
  CustomerFeedback,
  GetAllFeedbacksParams,
  UpdateFeedbackStatusPayload,
} from "../types/customer-feedback.types";

export const CUSTOMER_FEEDBACK_KEYS = {
  all: ["customer-feedback"] as const,
  lists: () => [...CUSTOMER_FEEDBACK_KEYS.all, "list"] as const,
  list: (params?: GetAllFeedbacksParams) =>
    [...CUSTOMER_FEEDBACK_KEYS.lists(), params] as const,
  detail: (id: string) =>
    [...CUSTOMER_FEEDBACK_KEYS.all, "detail", id] as const,
  stats: () => [...CUSTOMER_FEEDBACK_KEYS.all, "stats"] as const,
};

export const useGetAllFeedbacks = (params?: GetAllFeedbacksParams) => {
  return useQuery({
    queryKey: CUSTOMER_FEEDBACK_KEYS.list(params),
    queryFn: () => customerFeedbackService.getAllFeedbacks(params),
  });
};

export const useGetFeedbackById = (id: string) => {
  return useQuery({
    queryKey: CUSTOMER_FEEDBACK_KEYS.detail(id),
    queryFn: () => customerFeedbackService.getFeedbackById(id),
    enabled: !!id,
  });
};

export const useGetCustomerStats = () => {
  return useQuery({
    queryKey: CUSTOMER_FEEDBACK_KEYS.stats(),
    queryFn: customerFeedbackService.getCustomerStats,
  });
};

export const useCreateFeedback = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: customerFeedbackService.createFeedback,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_FEEDBACK_KEYS.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_FEEDBACK_KEYS.stats(),
      });
    },
  });
};

export const useUpdateFeedbackStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: UpdateFeedbackStatusPayload;
    }) => customerFeedbackService.updateFeedbackStatus(id, payload),
    onSuccess: (data: CustomerFeedback) => {
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_FEEDBACK_KEYS.lists(),
      });
      queryClient.invalidateQueries({
        queryKey: CUSTOMER_FEEDBACK_KEYS.detail(data._id),
      });
    },
  });
};
