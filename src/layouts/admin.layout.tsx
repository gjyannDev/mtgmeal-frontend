import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/layouts/components/admin/app-sidebar";
import { HEADER_CONFIG } from "@/modules/dashboard/config/admin-navigation.config";
import { useNotificationStream } from "@/modules/notifications/hooks/use-notification-stream";
import { SmartHeader } from "@/my-components/SmartHeader";
import { Outlet, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const location = useLocation();
  const { isConnected } = useNotificationStream();

  const { title, description } =
    HEADER_CONFIG[location.pathname] ?? HEADER_CONFIG["/admin"];

  return (
    <SidebarProvider
      className="flex min-h-screen items-stretch md:[--sidebar-width:220px] lg:[--sidebar-width:260px]"
      style={
        {
          "--sidebar-width": "200px",
          "--sidebar-width-icon": "3.5rem",
        } as React.CSSProperties
      }
    >
      <AppSidebar />

      <SidebarInset className="flex flex-1 flex-col font-body min-h-full">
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
