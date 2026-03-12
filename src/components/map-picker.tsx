import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Button } from "@/components/ui/button";
import { MapPin, Locate, RotateCcw } from "lucide-react";

// Fix for default marker icon issue in Leaflet with bundlers
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix default icon
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
  ._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

export interface MapPickerCoordinates {
  latitude: number;
  longitude: number;
}

export interface ReverseGeocodedAddress {
  line1?: string;
  city?: string;
  state?: string;
  postalCode?: string;
  country?: string;
}

export interface MapPickerProps {
  /** Initial coordinates to show on the map */
  initialCoordinates?: MapPickerCoordinates | null;
  /** Callback when coordinates change */
  onChange?: (coordinates: MapPickerCoordinates) => void;
  /** Callback when address is reverse geocoded from coordinates */
  onAddressResolved?: (address: ReverseGeocodedAddress) => void;
  /** Height of the map container */
  height?: string;
  /** Whether the picker is disabled */
  disabled?: boolean;
  /** Default center if no initial coordinates (defaults to Metro Manila) */
  defaultCenter?: MapPickerCoordinates;
  /** Default zoom level */
  defaultZoom?: number;
  /** Show accuracy indicator badge */
  accuracy?: "rooftop" | "street" | "city" | "none" | "manual" | null;
}

// Component to handle map click events
function MapClickHandler({
  onClick,
  disabled,
}: {
  onClick: (latlng: L.LatLng) => void;
  disabled?: boolean;
}) {
  useMapEvents({
    click(e) {
      if (!disabled) {
        onClick(e.latlng);
      }
    },
  });
  return null;
}

// Component to recenter map when coordinates change externally
function MapCenterUpdater({
  center,
  shouldUpdate,
}: {
  center: [number, number];
  shouldUpdate: boolean;
}) {
  const map = useMap();

  useEffect(() => {
    if (shouldUpdate) {
      map.setView(center, map.getZoom());
    }
  }, [center, shouldUpdate, map]);

  return null;
}

// Draggable marker component
function DraggableMarker({
  position,
  onDragEnd,
  disabled,
}: {
  position: [number, number];
  onDragEnd: (latlng: L.LatLng) => void;
  disabled?: boolean;
}) {
  const markerRef = useRef<L.Marker>(null);

  const eventHandlers = useMemo(
    () => ({
      dragend() {
        const marker = markerRef.current;
        if (marker) {
          onDragEnd(marker.getLatLng());
        }
      },
    }),
    [onDragEnd],
  );

  return (
    <Marker
      draggable={!disabled}
      eventHandlers={eventHandlers}
      position={position}
      ref={markerRef}
    />
  );
}

// Default center: Metro Manila, Philippines
const DEFAULT_CENTER: MapPickerCoordinates = {
  latitude: 14.5995,
  longitude: 120.9842,
};

const DEFAULT_ZOOM = 15;

/**
 * Reverse geocode coordinates to get address using OpenStreetMap Nominatim API
 */
async function reverseGeocode(
  lat: number,
  lng: number,
): Promise<ReverseGeocodedAddress | null> {
  try {
    // For frontend: Use environment variable (e.g., VITE_MAPBOX_ACCESS_TOKEN, NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN, REACT_APP_MAPBOX_ACCESS_TOKEN)
    const accessToken = import.meta.env.VITE_MAPBOX_ACCESS_TOKEN;

    if (!accessToken) {
      console.error("Mapbox access token is not set");
      return null;
    }

    // Mapbox reverse geocoding endpoint
    // Format: /geocoding/v5/mapbox.places/{longitude},{latitude}.json
    const response = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${accessToken}&types=address,place,postcode,locality,neighborhood&language=en`,
    );

    if (!response.ok) {
      console.error("Reverse geocoding failed:", response.statusText);
      return null;
    }

    const data = await response.json();

    if (!data || !data.features || data.features.length === 0) {
      console.warn("No results found for reverse geocoding");
      return null;
    }

    // Mapbox returns features with different types, we need to extract address components
    const feature = data.features[0];
    const context = feature.context || [];

    // Extract address components from context
    let line1 = "";
    let city = "";
    let state = "";
    let postalCode = "";
    let country = "";

    // The main feature usually contains the street address
    if (feature.place_type.includes("address")) {
      // Build line1 from address number and street name
      const addressNumber = feature.address || "";
      const streetName = feature.text || "";
      line1 = addressNumber ? `${addressNumber} ${streetName}` : streetName;
    } else if (feature.place_type.includes("poi")) {
      // Point of interest
      line1 = feature.text || feature.place_name || "";
    } else {
      // Fallback to place name
      line1 = feature.text || "";
    }

    // Extract from context array
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    context.forEach((item: any) => {
      const itemId = item.id || "";

      if (itemId.startsWith("place.") || itemId.startsWith("locality.")) {
        // City/Municipality
        city = item.text || city;
      } else if (
        itemId.startsWith("region.") ||
        itemId.startsWith("district.")
      ) {
        // State/Province/Region
        state = item.text || state;
      } else if (itemId.startsWith("postcode.")) {
        // Postal code
        postalCode = item.text || postalCode;
      } else if (itemId.startsWith("country.")) {
        // Country
        country = item.text || country;
      } else if (itemId.startsWith("neighborhood.")) {
        // If we don't have line1 yet, use neighborhood
        if (!line1) {
          line1 = item.text || "";
        }
      }
    });

    // If city is still empty, try to get it from the main feature
    if (!city && feature.place_type.includes("place")) {
      city = feature.text || "";
    }

    // Fallback: if line1 is empty, use the first part of place_name
    if (!line1 && feature.place_name) {
      line1 = feature.place_name.split(",")[0] || "";
    }

    return {
      line1: line1.trim(),
      city: city.trim(),
      state: state.trim(),
      postalCode: postalCode.trim(),
      country: country.trim(),
    };
  } catch (error) {
    console.error("Reverse geocoding error:", error);
    return null;
  }
}

export function MapPicker({
  initialCoordinates,
  onChange,
  onAddressResolved,
  height = "300px",
  disabled = false,
  defaultCenter = DEFAULT_CENTER,
  defaultZoom = DEFAULT_ZOOM,
  accuracy,
}: MapPickerProps) {
  const [coordinates, setCoordinates] = useState<MapPickerCoordinates | null>(
    initialCoordinates || null,
  );
  const [shouldUpdateCenter, setShouldUpdateCenter] = useState(false);
  const [isLocating, setIsLocating] = useState(false);

  // Update coordinates when initial coordinates change (e.g., from geocoding)
  useEffect(() => {
    if (initialCoordinates) {
      setCoordinates(initialCoordinates);
      setShouldUpdateCenter(true);
    }
  }, [initialCoordinates]);

  // Reset the center update flag after a short delay
  useEffect(() => {
    if (shouldUpdateCenter) {
      const timer = setTimeout(() => setShouldUpdateCenter(false), 100);
      return () => clearTimeout(timer);
    }
  }, [shouldUpdateCenter]);

  const handlePositionChange = useCallback(
    async (latlng: L.LatLng, shouldReverseGeocode: boolean = false) => {
      const newCoords = {
        latitude: latlng.lat,
        longitude: latlng.lng,
      };
      setCoordinates(newCoords);
      onChange?.(newCoords);

      // Optionally reverse geocode to fill address fields
      if (shouldReverseGeocode && onAddressResolved) {
        const address = await reverseGeocode(latlng.lat, latlng.lng);
        if (address) {
          onAddressResolved(address);
        }
      }
    },
    [onChange, onAddressResolved],
  );

  const handleLocateMe = useCallback(async () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const newCoords = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        setCoordinates(newCoords);
        setShouldUpdateCenter(true);
        onChange?.(newCoords);

        // Reverse geocode to fill address fields
        if (onAddressResolved) {
          const address = await reverseGeocode(
            position.coords.latitude,
            position.coords.longitude,
          );
          if (address) {
            onAddressResolved(address);
          }
        }

        setIsLocating(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Unable to get your location. Please enable location services.");
        setIsLocating(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      },
    );
  }, [onChange, onAddressResolved]);

  const handleReset = useCallback(() => {
    if (initialCoordinates) {
      setCoordinates(initialCoordinates);
      setShouldUpdateCenter(true);
      onChange?.(initialCoordinates);
    } else {
      setCoordinates(null);
    }
  }, [initialCoordinates, onChange]);

  const center: [number, number] = coordinates
    ? [coordinates.latitude, coordinates.longitude]
    : [defaultCenter.latitude, defaultCenter.longitude];

  const accuracyColors: Record<string, string> = {
    rooftop: "bg-green-500",
    street: "bg-yellow-500",
    city: "bg-orange-500",
    none: "bg-red-500",
    manual: "bg-blue-500",
  };

  const accuracyLabels: Record<string, string> = {
    rooftop: "Exact location",
    street: "Street level",
    city: "City level (adjust pin)",
    none: "Not geocoded",
    manual: "Manually set",
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Pin Location</span>
          {accuracy && (
            <span
              className={`text-xs px-2 py-0.5 rounded-full text-white ${accuracyColors[accuracy] || "bg-gray-500"}`}
            >
              {accuracyLabels[accuracy] || accuracy}
            </span>
          )}
        </div>
        <div className="flex gap-1">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleLocateMe}
            disabled={disabled || isLocating}
            title="Use my current location"
          >
            <Locate
              className={`h-4 w-4 ${isLocating ? "animate-pulse" : ""}`}
            />
          </Button>
          {initialCoordinates && coordinates && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleReset}
              disabled={disabled}
              title="Reset to original location"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div
        className={`rounded-lg overflow-hidden border ${disabled ? "opacity-60" : ""}`}
        style={{ height }}
      >
        <MapContainer
          center={center}
          zoom={coordinates ? defaultZoom : 12}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={!disabled}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <MapClickHandler
            onClick={(latlng) => handlePositionChange(latlng, true)}
            disabled={disabled}
          />
          <MapCenterUpdater center={center} shouldUpdate={shouldUpdateCenter} />
          {coordinates && (
            <DraggableMarker
              position={[coordinates.latitude, coordinates.longitude]}
              onDragEnd={(latlng) => handlePositionChange(latlng, true)}
              disabled={disabled}
            />
          )}
        </MapContainer>
      </div>

      {coordinates && (
        <div className="text-xs text-muted-foreground flex gap-4">
          <span>Lat: {coordinates.latitude.toFixed(6)}</span>
          <span>Lng: {coordinates.longitude.toFixed(6)}</span>
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Click on the map or drag the marker to set your exact delivery location.
      </p>
    </div>
  );
}
