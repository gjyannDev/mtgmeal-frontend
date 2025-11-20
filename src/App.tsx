import { Outlet, useNavigate } from "react-router-dom";
import { setNavigate } from "./lib/navigation";
import FooterNavigation from "./modules/customer/layouts/FooterNavigation";
import HeaderNavigation from "./modules/customer/layouts/HeaderNavigation";

function App() {
  const navigate = useNavigate();
  setNavigate(navigate);

  return (
    <div className="flex flex-col font-body min-h-screen">
      <HeaderNavigation />
      <main className="main-container flex-1">
        <Outlet />
      </main>
      <FooterNavigation />
    </div>
  );
}

export default App;
