import { useEffect, useState, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { notificationKeys } from "@/modules/notifications/queries/notification.keys";
import type { NotificationValueTypes } from "@/modules/notifications/notification.schema";
import {
  playNotificationSound,
  showBrowserNotification,
  showNotificationToast,
} from "@/modules/notifications/utils/notification.utils";

export function useNotificationStream() {
  const [isConnected, setIsConnected] = useState(false);
  const queryClient = useQueryClient();
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );
  const reconnectAttempts = useRef(0);

  useEffect(() => {
    const connectSSE = () => {
      // Get base URL from environment
      const baseUrl =
        import.meta.env.VITE_API_URL || "http://localhost:3000/notifications";
      const url = `${baseUrl}/notifications/stream`;

      console.log("🔌 Connecting to SSE:", url);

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
        console.log("✅ SSE connected");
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
            console.log("✅ SSE connection confirmed");
            return;
          }

          if (data.type === "notification") {
            const notification: NotificationValueTypes = data.data;
            console.log("📬 New notification:", notification);

            // Invalidate all notification queries to refetch
            queryClient.invalidateQueries({ queryKey: notificationKeys.all });

            // Show toast based on priority
            showNotificationToast(notification);

            // Play sound for critical notifications
            if (notification.priority === "critical") {
              playNotificationSound();
            }

            // Request browser notification permission and show
            showBrowserNotification(notification);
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
          30000
        );

        console.log(
          `🔄 Reconnecting in ${delay / 1000}s... (attempt ${
            reconnectAttempts.current
          })`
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

  return { isConnected };
}
