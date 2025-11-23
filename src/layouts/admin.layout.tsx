import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/layouts/components/admin/app-sidebar";
import { useAdminHeaderStore } from "@/modules/dashboard/stores/admin-dashboard-store";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const title = useAdminHeaderStore((state) => state.title);
  const title_description = useAdminHeaderStore(
    (state) => state.titleDescription
  );

  return (
    <SidebarProvider>
      <AppSidebar />

      <SidebarInset className="flex min-h-screen flex-col font-body">
        <header className="flex h-14 items-center gap-2 border-b px-4 my-8">
          <SidebarTrigger className="m-2" />
          <div className="flex flex-col">
            <h1 className="text-lg font-display">{title}</h1>
            <p className="text-sm font-body">{title_description}</p>
          </div>
        </header>

        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
