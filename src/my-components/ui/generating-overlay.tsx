import { createPortal } from "react-dom";
import { Loader2Icon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface GeneratingOverlayProps {
  isGenerating: boolean;
  message?: string;
  description?: string;
  className?: string;
}

export function GeneratingOverlay({
  isGenerating,
  message = "Generating...",
  description = "Please wait, do not close this window.",
  className,
}: GeneratingOverlayProps) {
  if (!isGenerating) return null;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      aria-label={message}
      className={cn(
        "fixed inset-0 z-9999 flex items-center justify-center",
        "bg-black/50 backdrop-blur-xs",
        className,
      )}
    >
      <Card className="w-[340px] shadow-2xl border border-border/60 bg-background/95 backdrop-blur-md">
        <CardContent className="flex flex-col items-center gap-6 px-10 py-10">
          {/* Spinner ring */}
          <div className="relative flex items-center justify-center">
            <div className="absolute size-20 rounded-full bg-primary/10 animate-ping" />
            <div className="relative flex items-center justify-center size-16 rounded-full bg-primary/10 border border-primary/20">
              <Loader2Icon className="size-8 animate-spin text-primary" />
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col items-center gap-2 text-center">
            <p className="text-base font-semibold tracking-tight text-foreground">
              {message}
            </p>
            {description && (
              <p className="text-xs text-muted-foreground leading-relaxed max-w-220">
                {description}
              </p>
            )}
          </div>

          {/* Progress dots */}
          <div className="flex items-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="size-1.5 rounded-full bg-primary/60 animate-bounce"
                style={{ animationDelay: `${i * 150}ms` }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>,
    document.body,
  );
}
