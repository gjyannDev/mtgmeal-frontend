import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from "@/components/ui/combobox";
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

type ComboboxFieldProps<TFieldValues extends FieldValues> = {
  name: Path<TFieldValues>;
  label?: string;
  control: Control<TFieldValues>;
  placeholder?: string;
  searchPlaceholder?: string;
  description?: string;
  options: Option[];
  error?: string;
  className?: string;
  triggerClassName?: string;
  width?: string;
  fullWidth?: boolean;
  isClearable?: boolean;
  emptyMessage?: string;
  disablePortal?: boolean;
};

const CLEAR_OPTION: Option = { value: "__empty__", label: "Select" };

export function ComboboxField<TFieldValues extends FieldValues>({
  name,
  label,
  control,
  placeholder = "Select option",
  searchPlaceholder = "Search...",
  description,
  options,
  error,
  className,
  triggerClassName,
  width,
  fullWidth = false,
  isClearable = false,
  emptyMessage = "No results found.",
  disablePortal = false,
}: ComboboxFieldProps<TFieldValues>) {
  const id = String(name);
  const baseWidthClass = fullWidth ? "w-full" : (width ?? "w-64");
  const triggerCls = `${baseWidthClass} ${triggerClassName ?? ""}`.trim();

  const displayedOptions = isClearable ? [CLEAR_OPTION, ...options] : options;

  return (
    <Field className={`flex flex-col gap-1 w-fit ${className ?? ""}`}>
      <FieldLabel
        htmlFor={id}
        className="text-sm font-display font-bold text-black-secondary"
      >
        {label}
      </FieldLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const selectedOption =
            displayedOptions.find(
              (opt) => opt.value === field.value?.toString(),
            ) ?? null;

          return (
            <Combobox
              items={displayedOptions}
              value={selectedOption}
              onValueChange={(val: Option | null) => {
                if (!val || val.value === "__empty__") {
                  field.onChange(undefined);
                } else {
                  const numVal = Number(val.value);
                  if (!isNaN(numVal) && val.value === numVal.toString()) {
                    field.onChange(numVal);
                  } else {
                    field.onChange(val.value);
                  }
                }
              }}
            >
              <ComboboxTrigger
                render={
                  <Button
                    id={id}
                    type="button"
                    variant="outline"
                    className={`${triggerCls} h-10 justify-between font-normal cursor-pointerhover:text-accent-foreground transition-colors [&>svg]:opacity-70 [&>svg]:hover:opacity-100 [&>svg]:text-muted-foreground [&_[data-slot=combobox-value]]:text-sm [&_[data-slot=combobox-value]]:truncate`}
                  >
                    <ComboboxValue placeholder={placeholder} />
                  </Button>
                }
              />
              <ComboboxContent disablePortal={disablePortal}>
                <ComboboxInput
                  showTrigger={false}
                  placeholder={searchPlaceholder}
                />
                <ComboboxEmpty>{emptyMessage}</ComboboxEmpty>
                <ComboboxList>
                  {(item: Option) => (
                    <ComboboxItem
                      key={item.value}
                      value={item}
                      className={
                        item.value === "__empty__"
                          ? "text-muted-foreground cursor-pointer"
                          : "cursor-pointer"
                      }
                    >
                      {item.label}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          );
        }}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  );
}
