import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type DialogVariant = "default" | "error" | "success" | "warning" | "info";

interface CustomDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: DialogVariant;
  onConfirm?: () => void;
  onCancel?: () => void;
  trigger?: React.ReactNode; // optional trigger button / element
  hideCancel?: boolean; // optional hide cancel button
  isLoading?: boolean;
}

//TODO: Improve the variant styles
const variantStyles: Record<DialogVariant, string> = {
  default: "bg-background text-black",
  error: "bg-red-50 text-red-800",
  success: "bg-green-50 text-green-800",
  warning: "bg-yellow-50 text-yellow-800",
  info: "bg-blue-50 text-blue-800",
};

export function CustomDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "default",
  onConfirm,
  onCancel,
  trigger,
  hideCancel = false,
  isLoading,
}: CustomDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className={`sm:max-w-lg ${variantStyles[variant]}`}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>

        <DialogFooter className="mt-12">
          {!hideCancel && (
            <Button
              variant="outline"
              onClick={() => {
                onCancel?.();
                onOpenChange?.(false);
              }}
              size="sm2"
            >
              {cancelText}
            </Button>
          )}
          <Button
            onClick={() => {
              onConfirm?.();
              onOpenChange?.(false);
            }}
            size="sm2"
          >
            {confirmText}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
