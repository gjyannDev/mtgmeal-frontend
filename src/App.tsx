import { Outlet } from "react-router-dom";
import HeaderNavigation from "./modules/customer/layouts/HeaderNavigation";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeaderNavigation />
      <main className="main-container flex-1">
        <Outlet />
      </main>
    </div>
  );
}

export default App;
