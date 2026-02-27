import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { Badge } from "@/components/ui/badge";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { cn } from "@/lib/utils";

type Option = {
  value: string;
  label: string;
};

type MultiSelectTagFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  label?: string;
  control: Control<TFieldValues>;
  options: Option[];
  description?: string;
  error?: string;
  className?: string;
};

/**
 * A multi-select field rendered as clickable badge-style tags.
 * The underlying value is a string array.
 */
export function MultiSelectTagField<TFieldValues extends FieldValues>({
  name,
  label,
  control,
  options,
  description,
  error,
  className,
}: MultiSelectTagFieldProps<TFieldValues>) {
  return (
    <Field className={cn("flex flex-col gap-1", className)}>
      {label && (
        <FieldLabel className="text-sm font-display font-bold text-black-secondary">
          {label}
        </FieldLabel>
      )}
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const selected: string[] = Array.isArray(field.value)
            ? field.value
            : [];

          const toggle = (value: string) => {
            const next = selected.includes(value)
              ? selected.filter((v) => v !== value)
              : [...selected, value];
            field.onChange(next);
          };

          return (
            <div className="flex flex-wrap gap-2">
              {options.map((opt) => {
                const isActive = selected.includes(opt.value);
                return (
                  <Badge
                    key={opt.value}
                    variant={isActive ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer select-none transition-colors text-xs px-3 py-1",
                      isActive && "bg-primary text-primary-foreground",
                      !isActive &&
                        "hover:bg-accent hover:text-accent-foreground",
                    )}
                    onClick={() => toggle(opt.value)}
                  >
                    {opt.label}
                  </Badge>
                );
              })}
            </div>
          );
        }}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  );
}
