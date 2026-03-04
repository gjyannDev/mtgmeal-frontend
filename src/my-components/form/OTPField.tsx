import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@/components/ui/input-otp";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type OTPFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  control: Control<TFieldValues>;
  label?: string;
  srOnlyLabel?: boolean;
  error?: string;
  disabled?: boolean;
};

export function OTPField<TFieldValues extends FieldValues>({
  name,
  control,
  label = "Verification Code",
  srOnlyLabel = false,
  error,
  disabled,
}: OTPFieldProps<TFieldValues>) {
  return (
    <Field>
      <FieldLabel className={srOnlyLabel ? "sr-only" : undefined}>
        {label}
      </FieldLabel>
      <div className="flex justify-center">
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <InputOTP
              maxLength={6}
              value={field.value}
              onChange={field.onChange}
              disabled={disabled}
            >
              <InputOTPGroup>
                <InputOTPSlot
                  index={0}
                  className="w-10 h-10 text-xl rounded-md"
                />
                <InputOTPSlot
                  index={1}
                  className="w-10 h-10 text-xl rounded-md"
                />
                <InputOTPSlot
                  index={2}
                  className="w-10 h-10 text-xl rounded-md"
                />
              </InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>
                <InputOTPSlot
                  index={3}
                  className="w-10 h-10 text-xl rounded-md"
                />
                <InputOTPSlot
                  index={4}
                  className="w-10 h-10 text-xl rounded-md"
                />
                <InputOTPSlot
                  index={5}
                  className="w-10 h-10 text-xl rounded-md"
                />
              </InputOTPGroup>
            </InputOTP>
          )}
        />
      </div>
      <FieldError>{error}</FieldError>
    </Field>
  );
}
