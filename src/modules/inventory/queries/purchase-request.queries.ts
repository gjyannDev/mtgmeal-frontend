import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { purchaseRequestService } from "@/modules/inventory/services/purchase-request.services";
import { purchaseRequestKeys } from "./purchase-request.keys";
import type {
  GeneratePurchaseRequestDto,
  PurchaseRequestStatus,
  UpdatePurchaseRequestItemsDto,
} from "@/modules/inventory/purchase-request.schema";

export const useGeneratePurchaseRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["generate-purchase-request"],
    mutationFn: (data: GeneratePurchaseRequestDto) =>
      purchaseRequestService.generatePurchaseRequest(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: purchaseRequestKeys.all,
      });
    },
  });
};

export const usePurchaseRequests = ({
  pageIndex = 0,
  pageSize = 10,
  status,
}: {
  pageIndex?: number;
  pageSize?: number;
  status?: PurchaseRequestStatus;
}) => {
  return useQuery({
    queryKey: purchaseRequestKeys.list({ pageIndex, pageSize, status }),
    queryFn: () =>
      purchaseRequestService.getPurchaseRequests({
        pageIndex,
        pageSize,
        status,
      }),
    staleTime: 1000 * 60 * 2,
    gcTime: 1000 * 60 * 5,
    placeholderData: (prev) => prev,
  });
};

export const usePurchaseRequestById = (id: string) => {
  return useQuery({
    queryKey: purchaseRequestKeys.detail(id),
    queryFn: () => purchaseRequestService.getPurchaseRequestById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 2,
  });
};

export const useUpdatePurchaseRequestStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-purchase-request-status"],
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: PurchaseRequestStatus;
    }) => purchaseRequestService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: purchaseRequestKeys.all,
      });
    },
  });
};

export const useUpdateDraftItems = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["update-purchase-request-items"],
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdatePurchaseRequestItemsDto;
    }) => purchaseRequestService.updateDraftItems(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: purchaseRequestKeys.all,
      });
    },
  });
};
