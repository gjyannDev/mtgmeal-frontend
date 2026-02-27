import { useQuery } from "@tanstack/react-query";
import { hereGeocodingService } from "@/modules/user/services/here-geocoding.services";

export const useHereAutocomplete = (query: string) => {
  return useQuery({
    queryKey: ["here-autocomplete", query],
    queryFn: () => hereGeocodingService.autocomplete(query),
    enabled: !!query && query.length >= 3,
    staleTime: 1000 * 60 * 5,
    retry: false,
    refetchOnWindowFocus: false,
    placeholderData: (prev) => prev,
  });
};

export const useHereLookup = (id: string) => {
  return useQuery({
    queryKey: ["here-lookup", id],
    queryFn: () => hereGeocodingService.lookup(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
    retry: false,
    refetchOnWindowFocus: false,
  });
};
