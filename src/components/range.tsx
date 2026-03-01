"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import type { DateRange, Matcher } from "react-day-picker";
import { useIsMobile } from "@/hooks/use-mobile";

type DateRangePickerProps = {
  value?: DateRange;
  onChange?: (range?: DateRange) => void;
  className?: string;
  disabled?: Matcher | Matcher[];
};

export default function DateRangePicker({
  value,
  onChange,
  className,
  disabled,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isMobile = useIsMobile();

  const label = value?.from
    ? value.to
      ? `${format(value.from, "LLL dd, y")} - ${format(value.to, "LLL dd, y")}`
      : format(value.from, "LLL dd, y")
    : "Pick a date range";

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className={`w-full justify-start text-left font-normal cursor-pointer ${
            className ?? ""
          }`}
        >
          <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground shrink-0" />
          <span className="truncate">{label}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className="w-auto max-w-[calc(100vw-2rem)] p-0"
        align="start"
      >
        <Calendar
          autoFocus
          mode="range"
          defaultMonth={value?.from}
          showOutsideDays={false}
          selected={value}
          onSelect={(range) => onChange?.(range)}
          disabled={disabled}
          numberOfMonths={isMobile ? 1 : 2}
        />
        <div className="flex items-center justify-end gap-1.5 border-t border-border p-3">
          <Button
            variant="outline"
            onClick={() => {
              onChange?.(undefined);
              setIsOpen(false);
            }}
          >
            Reset
          </Button>
          <Button onClick={() => setIsOpen(false)}>Apply</Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
