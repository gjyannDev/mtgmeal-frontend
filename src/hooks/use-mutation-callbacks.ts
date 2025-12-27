import { toast } from "sonner";

interface UseCrudCallbacksParams {
  entityName: string;
  onClose?: () => void;
}

export const useMutationCallbacks = ({
  entityName,
  onClose,
}: UseCrudCallbacksParams) => {
  const buildCallbacks = (
    mode: "create" | "update" | "delete",
    subject: string
  ) => ({
    onSuccess: () => {
      toast.success(`${entityName} ${mode}d`, {
        description: `${subject} ${
          mode === "delete"
            ? "deleted"
            : mode === "update"
            ? "updated"
            : "created"
        } successfully.`,
      });
      onClose?.();
    },
    onError: () => {
      toast.error(`${entityName} ${mode} failed`, {
        description: "Please try again.",
      });
    },
  });

  return { buildCallbacks };
};
