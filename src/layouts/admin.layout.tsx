import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/layouts/components/admin/app-sidebar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="flex min-h-screen flex-col font-body">
        <header className="flex h-14 items-center gap-2 border-b px-4">
          <SidebarTrigger className="m-2" />
          <h1 className="text-lg font-semibold">Admin Dashboard</h1>
        </header>

        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
