import { useState, useCallback } from "react";
import { Search, MapPin, Navigation } from "lucide-react";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";
import { useHereAutocomplete } from "../../queries/here-geocoding.queries";
import { hereGeocodingService } from "../../services/here-geocoding.services";
import type {
  HereAutocompleteItem,
  HereLookupResult,
} from "../../types/here.types";
import { useDebounce } from "@/hooks/use-debounce";
import type {
  AddressSearchFieldProps,
  ResolvedAddress,
} from "@/modules/user/types/user.types";

function mapLookupToAddress(result: HereLookupResult): ResolvedAddress | null {
  // Hard reject anything not in the Philippines
  if (result.address.countryCode !== "PHL") return null;

  const { address, position } = result;
  const houseNumber = address.houseNumber ?? "";
  const street = address.street ?? "";
  const line1 = houseNumber ? `${houseNumber} ${street}` : street;

  return {
    line1: line1.trim(),
    // PH addresses often use district/subdistrict as city-level
    city: address.city ?? address.district ?? "",
    // PH provinces come back as county or state
    state: address.state ?? address.county ?? "",
    postalCode: address.postalCode ?? "",
    country: address.countryName ?? "Philippines",
    coordinates: {
      latitude: position.lat,
      longitude: position.lng,
      accuracy: address.houseNumber ? "rooftop" : "street",
    },
  };
}

export function AddressSearchField({
  label = "Search Address",
  placeholder = "Start typing an address…",
  error,
  onAddressSelect,
  disabled = false,
}: AddressSearchFieldProps) {
  const [inputValue, setInputValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [isDiscovering, setIsDiscovering] = useState(false);

  const debouncedQuery = useDebounce(inputValue, 300);
  const { data: suggestions = [], isFetching } =
    useHereAutocomplete(debouncedQuery);

  const isLoading = isFetching || isLookingUp || isDiscovering;
  const showDropdown = isOpen && debouncedQuery.length >= 3;

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
      setIsOpen(true);
    },
    [],
  );

  const handleSelect = useCallback(
    async (item: HereAutocompleteItem) => {
      setIsLookingUp(true);
      setIsOpen(false);
      setInputValue(item.title);

      const result = await hereGeocodingService.lookup(item.id);
      if (result) {
        const mapped = mapLookupToAddress(result);
        if (mapped) {
          onAddressSelect(mapped);
        } else {
          // result slipped through the country filter — reset so user can retry
          setInputValue("");
          setIsOpen(true);
        }
      }
      setIsLookingUp(false);
    },
    [onAddressSelect],
  );

  const handleDiscover = useCallback(async () => {
    setIsDiscovering(true);
    setIsOpen(false);

    const result = await hereGeocodingService.discover(inputValue);
    if (result) {
      const mapped = mapLookupToAddress(result);
      if (mapped) {
        setInputValue(result.title);
        onAddressSelect(mapped);
      }
    }
    setIsDiscovering(false);
  }, [inputValue, onAddressSelect]);

  const handleBlur = useCallback(() => {
    // Small delay so mousedown on a suggestion fires before blur closes the dropdown
    setTimeout(() => setIsOpen(false), 200);
  }, []);

  return (
    <Field className="flex flex-col gap-1">
      {label && (
        <FieldLabel className="text-sm font-display font-bold text-black-secondary">
          {label}
        </FieldLabel>
      )}

      <Popover
        open={showDropdown}
        onOpenChange={(o) => {
          if (!o) setIsOpen(false);
        }}
      >
        <PopoverAnchor asChild>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
            <Input
              value={inputValue}
              onChange={handleInputChange}
              onFocus={() => inputValue.length >= 3 && setIsOpen(true)}
              onBlur={handleBlur}
              placeholder={placeholder}
              disabled={disabled || isLookingUp || isDiscovering}
              className="pl-9 pr-9 placeholder:text-sm placeholder:text-placeholder"
            />
            {isLoading && (
              <Spinner className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10" />
            )}
          </div>
        </PopoverAnchor>

        <PopoverContent
          align="start"
          sideOffset={4}
          style={{
            width: "var(--radix-popover-anchor-width)",
            maxWidth: "var(--radix-popover-anchor-width)",
          }}
          className="p-0"
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <ul
            className="max-h-148 overflow-y-auto"
            onWheel={(e) => e.stopPropagation()}
          >
            {isFetching && suggestions.length === 0 && (
              <li className="flex items-center gap-2 px-3 py-2.5 text-sm text-muted-foreground">
                <Spinner />
                Searching…
              </li>
            )}
            {!isFetching && suggestions.length === 0 && (
              <li className="flex flex-col">
                <span className="px-3 pt-2.5 pb-1 text-sm text-muted-foreground">
                  No results found.
                </span>
                <button
                  type="button"
                  className="flex w-full items-center gap-2.5 px-3 py-2.5 text-left text-sm text-primary font-medium hover:bg-accent transition-colors cursor-pointer overflow-hidden"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleDiscover}
                >
                  <Navigation className="h-4 w-4 shrink-0" />
                  <span className="truncate min-w-0">
                    Search closest location for &ldquo;{debouncedQuery}&rdquo;
                  </span>
                </button>
              </li>
            )}
            {suggestions.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className="flex w-full items-start gap-2.5 px-3 py-2.5 text-left text-sm hover:bg-accent transition-colors cursor-pointer"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSelect(item)}
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="truncate">{item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </PopoverContent>
      </Popover>
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
