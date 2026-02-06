import { useEffect, useMemo, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import type { OnlineRider } from "@/modules/delivery/types/delivery-board.types";
import "leaflet/dist/leaflet.css";

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as unknown as { _getIconUrl?: unknown })
  ._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Create rider marker icon with a motorcycle/delivery icon
const createRiderIcon = (isSelected: boolean = false) => {
  const color = isSelected ? "#ef4444" : "#22c55e"; // red if selected, green for active
  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40">
      <circle cx="20" cy="20" r="18" fill="${color}" stroke="white" stroke-width="3"/>
      <circle cx="20" cy="20" r="8" fill="white"/>
      <circle cx="20" cy="20" r="4" fill="${color}">
        <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite"/>
      </circle>
    </svg>
  `;

  return L.divIcon({
    html: svgIcon,
    className: "custom-rider-marker",
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -20],
  });
};

// Component to fit map bounds when riders change
function MapBoundsUpdater({ riders }: { riders: OnlineRider[] }) {
  const map = useMap();

  useEffect(() => {
    if (riders.length === 0) return;

    const validRiders = riders.filter(
      (rider) =>
        rider.currentLocation?.latitude != null &&
        rider.currentLocation?.longitude != null,
    );

    if (validRiders.length === 0) return;

    const bounds = L.latLngBounds(
      validRiders.map((rider) => [
        rider.currentLocation!.latitude,
        rider.currentLocation!.longitude,
      ]),
    );

    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
  }, [riders, map]);

  return null;
}

type RiderTrackingMapProps = {
  riders: OnlineRider[];
  selectedRiderId?: string | null;
  onRiderClick?: (rider: OnlineRider) => void;
  className?: string;
};

export default function RiderTrackingMap({
  riders,
  selectedRiderId,
  onRiderClick,
  className = "",
}: RiderTrackingMapProps) {
  const mapRef = useRef<L.Map>(null);

  // Filter riders with valid locations
  const validRiders = useMemo(() => {
    return riders.filter(
      (rider) =>
        rider.currentLocation?.latitude != null &&
        rider.currentLocation?.longitude != null,
    );
  }, [riders]);

  // Default center (Manila, Philippines)
  const defaultCenter: [number, number] = [14.5995, 120.9842];

  // Get rider display name
  const getRiderDisplayName = (rider: OnlineRider) => {
    if (rider.riderName) return rider.riderName;
    if (typeof rider.userId === "object" && rider.userId) {
      const user = rider.userId;
      if (user.firstName || user.lastName) {
        return `${user.firstName ?? ""} ${user.lastName ?? ""}`.trim();
      }
      return user.email ?? "Unknown Rider";
    }
    return "Unknown Rider";
  };

  // Format time since last update
  const getTimeSinceUpdate = (lastUpdate: string | null) => {
    if (!lastUpdate) return "Unknown";
    const diff = Date.now() - new Date(lastUpdate).getTime();
    const seconds = Math.floor(diff / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  // Format shift duration
  const getShiftDuration = (startedAt: string | null) => {
    if (!startedAt) return "Unknown";
    const diff = Date.now() - new Date(startedAt).getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className={`relative ${className}`}>
      <MapContainer
        ref={mapRef}
        center={defaultCenter}
        zoom={13}
        className="h-full w-full rounded-lg"
        style={{ minHeight: "400px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapBoundsUpdater riders={validRiders} />

        {/* Rider markers */}
        {validRiders.map((rider) => (
          <Marker
            key={rider._id}
            position={[
              rider.currentLocation!.latitude,
              rider.currentLocation!.longitude,
            ]}
            icon={createRiderIcon(selectedRiderId === rider._id)}
            eventHandlers={{
              click: () => onRiderClick?.(rider),
            }}
          >
            <Popup>
              <div className="min-w-52">
                <div className="font-semibold text-sm">
                  {getRiderDisplayName(rider)}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  Areas: {rider.deliveryAreas.join(", ")}
                </div>
                <div className="mt-2 space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted-foreground">Last update:</span>
                    <span className="font-medium">
                      {getTimeSinceUpdate(rider.lastLocationUpdate)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-muted-foreground">On shift:</span>
                    <span className="font-medium">
                      {getShiftDuration(rider.trackingStartedAt)}
                    </span>
                  </div>
                  {rider.currentLocation?.speed != null && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-muted-foreground">Speed:</span>
                      <span className="font-medium">
                        {Math.round(rider.currentLocation.speed * 3.6)} km/h
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-2">
                  <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-800">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Online
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md z-50">
        <div className="text-xs font-medium mb-2">Legend</div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
          <span>Online Rider</span>
        </div>
        <div className="flex items-center gap-2 text-xs mt-1">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span>Selected</span>
        </div>
      </div>

      {/* Online riders count badge */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-md z-50">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm font-medium">
            {validRiders.length} rider{validRiders.length !== 1 ? "s" : ""}{" "}
            online
          </span>
        </div>
      </div>
    </div>
  );
}
