import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { formatDate, isValidDate } from "@/utils/date.utils";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import type { Matcher } from "react-day-picker";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

type SubscriptionDateProps<TFieldValues extends FieldValues> = {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label?: string;
  error?: string;
  /** react-day-picker Matcher(s) to disable specific dates */
  disabled?: Matcher | Matcher[];
};

export function DateSelectField<TFieldValues extends FieldValues>({
  control,
  name,
  label,
  error,
  disabled,
}: SubscriptionDateProps<TFieldValues>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-1">
      <Label
        htmlFor={name as string}
        className="text-sm font-display font-bold text-black-secondary"
      >
        {label}
      </Label>

      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const value = field.value ?? "";
          const selectedDate =
            value && isValidDate(new Date(value)) ? new Date(value) : undefined;

          return (
            <div className="relative flex gap-2">
              <Input
                id={name as string}
                value={value}
                placeholder="MM/DD/YY"
                className="bg-background pr-10"
                onChange={(e) => {
                  const nextValue = e.target.value;
                  field.onChange(nextValue);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setOpen(true);
                  }
                }}
              />

              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    className="absolute top-1/2 right-2 size-6 -translate-y-1/2"
                  >
                    <CalendarIcon className="size-3.5" />
                    <span className="sr-only">Select date</span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="end"
                  alignOffset={-8}
                  sideOffset={10}
                >
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    captionLayout="dropdown"
                    disabled={disabled}
                    onSelect={(date) => {
                      if (date) {
                        field.onChange(formatDate(date));
                      } else {
                        field.onChange("");
                      }
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
            </div>
          );
        }}
      />

      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
