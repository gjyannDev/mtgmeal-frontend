import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type Option = {
  value: string;
  label: string;
};

type SelectFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  label: string;
  control: Control<TFieldValues>;
  placeholder?: string;
  description?: string;
  options: Option[];
  error?: string;
  className?: string;
  triggerClassName?: string;
  width?: string;
  fullWidth?: boolean;
};

export function SelectField<TFieldValues extends FieldValues>({
  name,
  label,
  control,
  placeholder = "Select option",
  description,
  options,
  error,
  className,
  triggerClassName,
  width,
  fullWidth = false,
}: SelectFieldProps<TFieldValues>) {
  const id = String(name);

  const baseWidthClass = fullWidth ? "w-full" : width ?? "w-44";
  const triggerCls = `${baseWidthClass} ${triggerClassName ?? ""}`.trim();

  return (
    <Field className={`flex flex-col gap-2 ${className ?? ""}`}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          // outer wrapper so label + select layout stays intact
          <div className="flex flex-col">
            <Select value={field.value} onValueChange={field.onChange}>
              {/* Force the width via class and fallback inline style */}
              <SelectTrigger
                id={id}
                className={`${triggerCls}`}
                style={{ minWidth: 0 }} // allow truncation inside flex containers
              >
                {/* Make the displayed value truncate if too long */}
                <SelectValue placeholder={placeholder} className="truncate" />
              </SelectTrigger>

              <SelectContent>
                {options.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  );
}
