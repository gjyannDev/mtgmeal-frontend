import { Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="flex flex-col font-body min-h-screen">
      <main className="main-container flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
