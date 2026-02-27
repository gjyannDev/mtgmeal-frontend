import type { Column } from "@tanstack/react-table";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";

interface TableSearchInputProps<TData> {
  column: Column<TData, unknown> | undefined;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
  debounce?: number;
}

function useDebouncedCallback<T>(
  callback: (value: T) => void,
  delay: number,
): (value: T) => void {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  return useCallback(
    (value: T) => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (delay === 0) {
        callback(value);
      } else {
        timerRef.current = setTimeout(() => callback(value), delay);
      }
    },
    [callback, delay],
  );
}

export function TableSearchInput<TData>({
  column,
  placeholder = "Search...",
  className,
  inputClassName,
  debounce = 0,
}: TableSearchInputProps<TData>) {
  const filterValue = (column?.getFilterValue() as string) ?? "";

  const [localValue, setLocalValue] = useState(filterValue);

  useEffect(() => {
    setLocalValue(filterValue);
  }, [filterValue]);

  const applyFilter = useCallback(
    (value: string) => {
      column?.setFilterValue(value || undefined);
    },
    [column],
  );

  const debouncedApply = useDebouncedCallback(applyFilter, debounce);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalValue(val);
    debouncedApply(val);
  };

  const handleClear = () => {
    setLocalValue("");
    column?.setFilterValue(undefined);
  };

  return (
    <div
      className={cn("relative flex items-center w-[272px] max-w-sm", className)}
    >
      {/* Search icon */}
      <Search
        className="absolute left-3 h-16 w-16 text-muted-foreground pointer-events-none"
        aria-hidden="true"
      />

      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label={placeholder}
        className={cn(
          // Base styles — assumes Tailwind + shadcn/ui conventions
          "flex h-9 w-full rounded-md border border-input bg-transparent",
          "pl-9 pr-8 py-1 text-sm shadow-sm transition-colors",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          inputClassName,
        )}
      />

      {/* Clear button — only visible when there's a value */}
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className={cn(
            "absolute right-2 flex items-center justify-center",
            "h-5 w-5 rounded-sm text-muted-foreground",
            "hover:text-foreground transition-colors",
          )}
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}
