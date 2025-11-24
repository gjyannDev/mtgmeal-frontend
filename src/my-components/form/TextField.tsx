import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { FieldValues, Path, UseFormRegister } from "react-hook-form";

type TextFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  label: string;
  placeholder?: string;
  type?: string;
  register: UseFormRegister<TFieldValues>;
  error?: string;
};

export function TextField<TFieldValues extends FieldValues>({
  name,
  label,
  placeholder,
  type = "text",
  register,
  error,
}: TextFieldProps<TFieldValues>) {
  return (
    <Field className="flex gap-1.5">
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        className="placeholder:text-sm placeholder:text-placeholder"
        {...register(name)}
      />
      <FieldError>{error}</FieldError>
    </Field>
  );
}
