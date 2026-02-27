import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { KitchenSidebar } from "@/layouts/components/kitchen/kitchen-sidebar";
import { KITCHEN_HEADER_CONFIG } from "@/modules/dashboard/config/kitchen-navigation.config";
import { useNotificationStream } from "@/modules/notifications/hooks/use-notification-stream";
import { SmartHeader } from "@/my-components/SmartHeader";
import { Outlet, useLocation } from "react-router-dom";

export default function KitchenLayout() {
  const location = useLocation();
  const { isConnected } = useNotificationStream();

  const { title, description } =
    KITCHEN_HEADER_CONFIG[location.pathname] ??
    KITCHEN_HEADER_CONFIG["/kitchen"];

  return (
    <SidebarProvider>
      <KitchenSidebar />

      <SidebarInset className="flex min-h-screen flex-col font-body">
        <SmartHeader>
          <header className="flex h-14 items-center gap-2 border-b bg-background px-4 mt-8">
            <SidebarTrigger className="m-2" />
            <div className="flex flex-col mb-8">
              <h1 className="text-lg font-display">{title}</h1>
              <p className="text-sm font-body">{description}</p>
            </div>
          </header>
        </SmartHeader>

        <div className="isolate flex-1 p-6">
          {!isConnected && (
            <div className="bg-yellow-100 text-yellow-800 px-4 py-2 text-sm mb-12">
              ⚠️ Real-time notifications disconnected. Reconnecting...
            </div>
          )}
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
