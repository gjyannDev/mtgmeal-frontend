import { useState, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, RefreshCw, Users, Clock, Navigation } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SelectField } from "@/my-components/form/SelectField";
import { Badge } from "@/components/ui/badge";
import RiderTrackingMap from "@/modules/delivery/components/map/RiderTrackingMap";
import { useGetOnlineRiders } from "@/modules/delivery/queries/delivery-board.queries";
import { useRiderLocationStream } from "@/modules/delivery/hooks/use-rider-location-stream";
import { useGetAllDeliveryArea } from "@/modules/user/queries/address.queries";
import { mapDeliveryAreasToOptions } from "@/utils/select-options.utils";
import type { OnlineRider } from "@/modules/delivery/types/delivery-board.types";

// Filter Schema
const RiderTrackingFilterSchema = z.object({
  deliveryArea: z.string().optional(),
});

type RiderTrackingFilterValues = z.infer<typeof RiderTrackingFilterSchema>;

export default function RiderTrackingPage() {
  const [selectedRider, setSelectedRider] = useState<OnlineRider | null>(null);

  // Form setup
  const form = useForm<RiderTrackingFilterValues>({
    resolver: zodResolver(RiderTrackingFilterSchema),
    defaultValues: {
      deliveryArea: "all",
    },
  });

  const { control, watch } = form;
  const deliveryArea = watch("deliveryArea");

  // Queries
  const { data: deliveryAreas } = useGetAllDeliveryArea();
  const deliveryAreaOptions = useMemo(
    () => [
      { value: "all", label: "All Areas" },
      ...mapDeliveryAreasToOptions(deliveryAreas),
    ],
    [deliveryAreas],
  );

  // Get the actual filter value (convert "all" back to undefined)
  const filterDeliveryArea = deliveryArea === "all" ? undefined : deliveryArea;

  // Get online riders from API (fallback/initial load)
  const {
    data: onlineRidersData,
    isLoading,
    refetch,
    isFetching,
  } = useGetOnlineRiders(
    filterDeliveryArea ? { deliveryArea: filterDeliveryArea } : undefined,
  );

  // Subscribe to real-time updates via SSE
  const { isConnected, onlineRiders: sseRiders } = useRiderLocationStream();

  // Merge SSE data with query data, preferring SSE for real-time updates
  const onlineRiders = useMemo(() => {
    // If SSE has data, use it (it's more real-time)
    if (sseRiders.length > 0) {
      // Filter by delivery area if selected
      if (filterDeliveryArea) {
        return sseRiders.filter((rider) =>
          rider.deliveryAreas.includes(filterDeliveryArea),
        );
      }
      return sseRiders;
    }
    // Otherwise fall back to API data
    return onlineRidersData ?? [];
  }, [sseRiders, onlineRidersData, filterDeliveryArea]);

  // Get rider display name helper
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

  // Format time since update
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

  const handleRiderClick = (rider: OnlineRider) => {
    setSelectedRider(rider);
  };

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Rider Tracking</h1>
          <p className="text-muted-foreground">
            Real-time location of all online riders
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* SSE Connection Status */}
          <div className="flex items-center gap-2 text-sm">
            <span
              className={`w-2 h-2 rounded-full ${isConnected ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
            />
            <span className="text-muted-foreground">
              {isConnected ? "Live" : "Connecting..."}
            </span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw
              className={`h-4 w-4 mr-2 ${isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Online Riders</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{onlineRiders.length}</div>
            <p className="text-xs text-muted-foreground">Currently on shift</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tracking Active
            </CardTitle>
            <Navigation className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {onlineRiders.filter((r) => r.currentLocation).length}
            </div>
            <p className="text-xs text-muted-foreground">With valid location</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Coverage Areas
            </CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(onlineRiders.flatMap((r) => r.deliveryAreas)).size}
            </div>
            <p className="text-xs text-muted-foreground">Areas with riders</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex gap-4">
        <SelectField
          name="deliveryArea"
          label="Filter by Delivery Area"
          placeholder="All Areas"
          control={control}
          options={deliveryAreaOptions}
          className="w-64"
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2">
          <Card className="h-[600px]">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Live Map
              </CardTitle>
            </CardHeader>
            <CardContent className="h-[calc(100%-60px)]">
              {isLoading ? (
                <div className="h-full flex items-center justify-center">
                  <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : (
                <RiderTrackingMap
                  riders={onlineRiders}
                  selectedRiderId={selectedRider?._id}
                  onRiderClick={handleRiderClick}
                  className="h-full"
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Rider List */}
        <div className="lg:col-span-1">
          <Card className="h-[600px] flex flex-col">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5" />
                Online Riders ({onlineRiders.length})
              </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 overflow-auto">
              {onlineRiders.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-4">
                  <Users className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No riders online</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Riders will appear here when they start their shift
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {onlineRiders.map((rider) => (
                    <div
                      key={rider._id}
                      onClick={() => handleRiderClick(rider)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedRider?._id === rider._id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                          <span className="font-medium text-sm">
                            {getRiderDisplayName(rider)}
                          </span>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          {getShiftDuration(rider.trackingStartedAt)}
                        </Badge>
                      </div>

                      <div className="mt-2 space-y-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>{rider.deliveryAreas.join(", ")}</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <RefreshCw className="h-3 w-3" />
                          <span>
                            Updated{" "}
                            {getTimeSinceUpdate(rider.lastLocationUpdate)}
                          </span>
                        </div>
                        {rider.currentLocation?.speed != null &&
                          rider.currentLocation.speed > 0 && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Navigation className="h-3 w-3" />
                              <span>
                                {Math.round(rider.currentLocation.speed * 3.6)}{" "}
                                km/h
                              </span>
                            </div>
                          )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
