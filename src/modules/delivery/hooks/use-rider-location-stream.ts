import { useEffect, useState, useRef, useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { deliveryBoardKeys } from "@/modules/delivery/queries/delivery-board.keys";
import type {
  OnlineRider,
  RiderLocationUpdateEvent,
} from "@/modules/delivery/types/delivery-board.types";

type RiderLocationMap = Map<string, OnlineRider>;

export function useRiderLocationStream(initialRiders?: OnlineRider[]) {
  const [isConnected, setIsConnected] = useState(false);
  const [onlineRiders, setOnlineRiders] = useState<RiderLocationMap>(new Map());
  const queryClient = useQueryClient();
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const reconnectAttempts = useRef(0);

  // Sync Map with API data whenever it changes (initial load + refetch fallback)
  useEffect(() => {
    if (initialRiders && initialRiders.length > 0) {
      console.log("📦 Syncing rider map with API data:", initialRiders.length);
      setOnlineRiders((prev) => {
        const newMap = new Map(initialRiders.map((r) => [r._id, r]));
        // Preserve any SSE updates that are newer than the API data
        prev.forEach((existingRider, id) => {
          const apiRider = newMap.get(id);
          if (
            apiRider &&
            existingRider.lastLocationUpdate &&
            apiRider.lastLocationUpdate &&
            new Date(existingRider.lastLocationUpdate) >
              new Date(apiRider.lastLocationUpdate)
          ) {
            newMap.set(id, existingRider);
          }
        });
        return newMap;
      });
    }
  }, [initialRiders]);

  // Convert Map to array for easier consumption
  const ridersArray = useCallback(() => {
    return Array.from(onlineRiders.values());
  }, [onlineRiders]);

  useEffect(() => {
    const connectSSE = () => {
      // Get base URL from environment
      const baseUrl =
        import.meta.env.VITE_API_URL || "http://localhost:3000/notifications";
      const url = `${baseUrl}/api/notifications/stream`;

      console.log("🔌 Connecting to SSE for rider locations:", url);

      // Close existing connection
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }

      // Create EventSource with credentials (for cookie-based auth)
      const eventSource = new EventSource(url, {
        withCredentials: true,
      });

      eventSourceRef.current = eventSource;

      eventSource.onopen = () => {
        console.log("✅ SSE connected for rider locations");
        setIsConnected(true);
        reconnectAttempts.current = 0;

        // Clear reconnection timeout
        if (reconnectTimeoutRef.current) {
          clearTimeout(reconnectTimeoutRef.current);
        }
      };

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          if (data.type === "connected") {
            console.log("✅ SSE connection confirmed for rider tracking");
            return;
          }

          if (data.type === "rider_location_update") {
            const updateData = data.data as RiderLocationUpdateEvent["data"];
            console.log("📍 Rider location update:", updateData.riderName);

            setOnlineRiders((prev) => {
              const newMap = new Map(prev);

              if (updateData.isOnline && updateData.currentLocation) {
                // Update or add rider
                newMap.set(updateData._id, {
                  _id: updateData._id,
                  userId: updateData.userId,
                  riderName: updateData.riderName,
                  deliveryAreas: updateData.deliveryAreas,
                  currentLocation: updateData.currentLocation,
                  lastLocationUpdate: updateData.lastLocationUpdate,
                  trackingStartedAt: updateData.trackingStartedAt,
                });
              } else {
                // Remove rider if offline
                newMap.delete(updateData._id);
              }

              return newMap;
            });

            // Also invalidate the query to keep it in sync
            queryClient.invalidateQueries({
              queryKey: deliveryBoardKeys.tracking.onlineRiders(),
            });
          }
        } catch (error) {
          console.error("❌ Error parsing SSE message:", error);
        }
      };

      eventSource.onerror = (error) => {
        console.error("❌ SSE error:", error);
        setIsConnected(false);
        eventSource.close();

        // Exponential backoff for reconnection
        reconnectAttempts.current++;
        const delay = Math.min(
          1000 * Math.pow(2, reconnectAttempts.current),
          30000,
        );

        console.log(
          `🔄 Reconnecting in ${delay / 1000}s... (attempt ${reconnectAttempts.current})`,
        );

        reconnectTimeoutRef.current = setTimeout(() => {
          connectSSE();
        }, delay);
      };
    };

    connectSSE();

    // Cleanup on unmount
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
      }
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, [queryClient]);

  return {
    isConnected,
    onlineRiders: ridersArray(),
    ridersMap: onlineRiders,
  };
}
