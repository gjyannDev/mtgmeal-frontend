import { Outlet, useNavigate } from "react-router-dom";
import FooterNavigation from "./layouts/components/customer/FooterNavigation";
import HeaderNavigation from "./layouts/components/customer/HeaderNavigation";
import { setNavigate } from "./lib/navigation";
import ScrollToTop from "./my-components/ScrollToTop";

function App() {
  const navigate = useNavigate();
  setNavigate(navigate);

  return (
    <div className="isolate flex flex-col font-body min-h-screen">
      <ScrollToTop />
      <HeaderNavigation />
      <main className="main-container flex-1">
        <Outlet />
      </main>
      <FooterNavigation />
    </div>
  );
}

export default App;
