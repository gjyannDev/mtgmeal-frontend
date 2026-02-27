export interface HereAutocompleteItem {
  id: string;
  title: string;
  address: {
    label: string;
    countryCode?: string;
    countryName?: string;
    state?: string;
    county?: string;
    city?: string;
    district?: string;
    street?: string;
    postalCode?: string;
    houseNumber?: string;
  };
  position?: {
    lat: number;
    lng: number;
  };
  resultType?: string;
}

export interface HereAutocompleteResponse {
  items: HereAutocompleteItem[];
}

export interface HereLookupResult {
  title: string;
  address: {
    label: string;
    countryCode?: string;
    countryName?: string;
    state?: string;
    county?: string;
    city?: string;
    district?: string;
    street?: string;
    postalCode?: string;
    houseNumber?: string;
  };
  position: {
    lat: number;
    lng: number;
  };
}

export interface HereReverseGeocodeResponse {
  items: HereReverseGeocodeItem[];
}

/**
 * HERE Discover (fuzzy geocode) — same item shape as Lookup but wrapped in an array.
 */
export interface HereDiscoverResponse {
  items: HereLookupResult[];
}

export interface HereReverseGeocodeItem {
  title: string;
  address: {
    label: string;
    countryCode?: string;
    countryName?: string;
    state?: string;
    county?: string;
    city?: string;
    district?: string;
    street?: string;
    postalCode?: string;
    houseNumber?: string;
  };
  position: {
    lat: number;
    lng: number;
  };
}
