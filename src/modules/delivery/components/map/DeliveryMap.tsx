import { useEffect, useMemo, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import type { DeliveryTask } from "@/modules/delivery/types/delivery-board.types";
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

// Create numbered marker icon
const createNumberedIcon = (number: number, isSelected: boolean = false) => {
  const color = isSelected ? "#ef4444" : "#3b82f6"; // red if selected, blue otherwise
  const svgIcon = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36" width="30" height="45">
      <path fill="${color}" d="M12 0C5.4 0 0 5.4 0 12c0 7.2 12 24 12 24s12-16.8 12-24c0-6.6-5.4-12-12-12z"/>
      <circle cx="12" cy="12" r="8" fill="white"/>
      <text x="12" y="16" text-anchor="middle" font-size="10" font-weight="bold" fill="${color}">${number}</text>
    </svg>
  `;

  return L.divIcon({
    html: svgIcon,
    className: "custom-numbered-marker",
    iconSize: [30, 45],
    iconAnchor: [15, 45],
    popupAnchor: [0, -45],
  });
};

// Component to fit map bounds when tasks change
function MapBoundsUpdater({ tasks }: { tasks: DeliveryTask[] }) {
  const map = useMap();

  useEffect(() => {
    if (tasks.length === 0) return;

    const validTasks = tasks.filter(
      (task) =>
        task.coordinates?.latitude != null &&
        task.coordinates?.longitude != null,
    );

    if (validTasks.length === 0) return;

    const bounds = L.latLngBounds(
      validTasks.map((task) => [
        task.coordinates!.latitude!,
        task.coordinates!.longitude!,
      ]),
    );

    map.fitBounds(bounds, { padding: [50, 50] });
  }, [tasks, map]);

  return null;
}

type DeliveryMapProps = {
  tasks: DeliveryTask[];
  selectedTaskId?: string | null;
  onTaskClick?: (task: DeliveryTask) => void;
  showRoute?: boolean;
  className?: string;
};

export default function DeliveryMap({
  tasks,
  selectedTaskId,
  onTaskClick,
  showRoute = true,
  className = "",
}: DeliveryMapProps) {
  const mapRef = useRef<L.Map>(null);

  // Sort tasks by routeSequence for route line
  const sortedTasks = useMemo(() => {
    return [...tasks]
      .filter(
        (task) =>
          task.coordinates?.latitude != null &&
          task.coordinates?.longitude != null,
      )
      .sort((a, b) => (a.routeSequence ?? 999) - (b.routeSequence ?? 999));
  }, [tasks]);

  // Create polyline coordinates for route
  const routeCoordinates = useMemo(() => {
    return sortedTasks.map((task) => [
      task.coordinates!.latitude!,
      task.coordinates!.longitude!,
    ]) as [number, number][];
  }, [sortedTasks]);

  // Default center (Manila, Philippines)
  const defaultCenter: [number, number] = [14.5995, 120.9842];

  // Get address display string
  const getAddressDisplay = (task: DeliveryTask) => {
    if (typeof task.addressId === "object" && task.addressId) {
      const addr = task.addressId as {
        fullName?: string;
        line1?: string;
        city?: string;
      };
      return `${addr.fullName || "Unknown"} - ${addr.line1 || ""}, ${addr.city || ""}`;
    }
    return task.addressLine || "No address";
  };

  return (
    <div className={`relative ${className}`}>
      <MapContainer
        ref={mapRef}
        center={defaultCenter}
        zoom={16}
        className="h-full w-full rounded-lg"
        style={{ minHeight: "400px" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapBoundsUpdater tasks={sortedTasks} />

        {/* Route polyline */}
        {showRoute && routeCoordinates.length > 1 && (
          <Polyline
            positions={routeCoordinates}
            color="#3b82f6"
            weight={3}
            opacity={0.7}
            dashArray="10, 10"
          />
        )}

        {/* Task markers */}
        {sortedTasks.map((task, index) => (
          <Marker
            key={task._id}
            position={[
              task.coordinates!.latitude!,
              task.coordinates!.longitude!,
            ]}
            icon={createNumberedIcon(
              task.routeSequence ?? index + 1,
              selectedTaskId === task._id,
            )}
            eventHandlers={{
              click: () => onTaskClick?.(task),
            }}
          >
            <Popup>
              <div className="min-w-200">
                <div className="font-semibold text-sm">
                  Stop #{task.routeSequence ?? index + 1}
                </div>
                <div className="text-sm mt-1">{getAddressDisplay(task)}</div>
                {task.mealPlanName && (
                  <div className="text-xs text-muted-foreground mt-1">
                    {task.mealPlanName}
                  </div>
                )}
                <div className="text-xs text-muted-foreground">
                  {task.deliveryWindow} • {task.orderIds?.length || 0} order(s)
                </div>
                {task.taskStatus && (
                  <div className="mt-1">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        task.taskStatus === "pending"
                          ? "bg-yellow-100 text-yellow-800"
                          : task.taskStatus === "assigned"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-green-100 text-green-800"
                      }`}
                    >
                      {task.taskStatus}
                    </span>
                  </div>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Map legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md z-1000">
        <div className="text-xs font-medium mb-2">Legend</div>
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span>Delivery Stop</span>
        </div>
        <div className="flex items-center gap-2 text-xs mt-1">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span>Selected</span>
        </div>
        {showRoute && (
          <div className="flex items-center gap-2 text-xs mt-1">
            <div className="w-6 h-0.5 border-t-2 border-dashed border-blue-500" />
            <span>Route</span>
          </div>
        )}
      </div>
    </div>
  );
}
