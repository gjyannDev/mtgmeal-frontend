import axios from "axios";
import type {
  HereAutocompleteResponse,
  HereDiscoverResponse,
  HereLookupResult,
  HereReverseGeocodeResponse,
  HereReverseGeocodeItem,
} from "@/modules/user/types/here.types";

const HERE_API_KEY = import.meta.env.VITE_HERE_API_KEY as string;
const hereAxios = axios.create({ timeout: 10_000 });

class HereGeocodingService {
  async autocomplete(query: string) {
    if (!query || query.length < 3) return [];

    const { data } = await hereAxios.get<HereAutocompleteResponse>(
      "https://autocomplete.search.hereapi.com/v1/autocomplete",
      {
        params: {
          q: query,
          apiKey: HERE_API_KEY,
          limit: 7,
          lang: "en-PH",
          in: "countryCode:PHL",
          at: "14.5995,120.9842",
        },
      },
    );

    return data.items ?? [];
  }

  async discover(query: string): Promise<HereLookupResult | null> {
    if (!query || query.length < 3) return null;

    const { data } = await hereAxios.get<HereDiscoverResponse>(
      "https://discover.search.hereapi.com/v1/discover",
      {
        params: {
          q: query,
          apiKey: HERE_API_KEY,
          limit: 1,
          lang: "en-PH",
          in: "countryCode:PHL",
          at: "14.5995,120.9842",
        },
      },
    );

    return data.items?.[0] ?? null;
  }

  async lookup(id: string): Promise<HereLookupResult | null> {
    if (!id) return null;

    const { data } = await hereAxios.get<HereLookupResult>(
      "https://lookup.search.hereapi.com/v1/lookup",
      {
        params: {
          id,
          apiKey: HERE_API_KEY,
          lang: "en",
        },
      },
    );

    return data;
  }

  async reverseGeocode(
    lat: number,
    lng: number,
  ): Promise<HereReverseGeocodeItem | null> {
    const { data } = await hereAxios.get<HereReverseGeocodeResponse>(
      "https://revgeocode.search.hereapi.com/v1/revgeocode",
      {
        params: {
          at: `${lat},${lng}`,
          apiKey: HERE_API_KEY,
          lang: "en-PH",
          limit: 1,
          in: "countryCode:PHL",
        },
      },
    );

    return data.items?.[0] ?? null;
  }
}

export const hereGeocodingService = new HereGeocodingService();
