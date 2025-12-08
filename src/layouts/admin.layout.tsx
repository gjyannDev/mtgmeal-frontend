import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/layouts/components/admin/app-sidebar";
import { HEADER_CONFIG } from "@/modules/dashboard/config/admin-navigation.config";
import { Outlet, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const location = useLocation();

  const { title, description } =
    HEADER_CONFIG[location.pathname] ?? HEADER_CONFIG["/admin"];

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="flex min-h-screen flex-col font-body">
        <header className="flex h-14 items-center gap-2 border-b px-4 mt-8">
          <SidebarTrigger className="m-2" />
          <div className="flex flex-col mb-8">
            <h1 className="text-lg font-display">{title}</h1>
            <p className="text-sm font-body">{description}</p>
          </div>
        </header>

        <div className="isolate flex-1 p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
