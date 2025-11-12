import { Outlet } from "react-router-dom";
import FooterNavigation from "./modules/customer/layouts/FooterNavigation";
import HeaderNavigation from "./modules/customer/layouts/HeaderNavigation";

function App() {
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
