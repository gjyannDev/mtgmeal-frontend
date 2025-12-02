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
};

export function SelectField<TFieldValues extends FieldValues>({
  name,
  label,
  control,
  placeholder = "Select option",
  description,
  options,
  error,
}: SelectFieldProps<TFieldValues>) {
  return (
    <Field className="flex gap-1.5">
      <FieldLabel htmlFor={name}>{label}</FieldLabel>

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select key={name} value={field.value} onValueChange={field.onChange}>
            <SelectTrigger id={name}>
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />

      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  );
}
