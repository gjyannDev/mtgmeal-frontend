import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormRegister,
} from "react-hook-form";

type TextFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  label?: string;
  placeholder?: string;
  type?: string;
  register: UseFormRegister<TFieldValues>;
  registerOptions?: RegisterOptions<TFieldValues, Path<TFieldValues>>;
  error?: string;
};

export function TextField<TFieldValues extends FieldValues>({
  name,
  label,
  placeholder,
  type = "text",
  register,
  registerOptions,
  error,
}: TextFieldProps<TFieldValues>) {
  return (
    <Field className="flex gap-1.5">
      {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        className="placeholder:text-sm placeholder:text-placeholder"
        {...register(name, registerOptions)}
      />
      <FieldError>{error}</FieldError>
    </Field>
  );
}
