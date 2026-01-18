import { toast } from "sonner";

type ActionMode =
  | "create"
  | "update"
  | "delete"
  | "change"
  | "assigned"
  | string;

interface UseCrudCallbacksParams {
  entityName: string;
  onClose?: () => void;
}

type SideEffect = () => void;
type SideEffects = SideEffect | SideEffect[] | undefined;

interface BuildCallbackEffects {
  onSuccess?: SideEffects;
  onError?: SideEffects;
}

const runEffects = (effects?: SideEffects) => {
  if (!effects) return;
  if (Array.isArray(effects)) {
    effects.forEach((fn) => {
      try {
        fn();
      } catch (e) {
        console.error("SideEffectError:", e);
      }
    });
  } else {
    try {
      effects();
    } catch (e) {
      console.error("SideEffectError:", e);
    }
  }
};

export const useMutationCallbacks = ({
  entityName,
  onClose,
}: UseCrudCallbacksParams) => {
  const buildCallbacks = (
    mode: ActionMode,
    subject: string,
    effects?: BuildCallbackEffects,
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
      runEffects(effects?.onSuccess);
      onClose?.();
    },
    onError: () => {
      toast.error(`${entityName} ${mode} failed`, {
        description: "Please try again.",
      });
      runEffects(effects?.onError);
    },
  });

  return { buildCallbacks };
};
