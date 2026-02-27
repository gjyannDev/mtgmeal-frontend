import { Outlet, useNavigate } from "react-router-dom";
import FooterNavigation from "./layouts/components/customer/FooterNavigation";
import HeaderNavigation from "./layouts/components/customer/HeaderNavigation";
import { setNavigate } from "./lib/navigation";
import { CustomerChatbot } from "./modules/chatbot";
import ScrollToTop from "./my-components/ScrollToTop";
import RecommendationModal from "./modules/onboarding/components/RecommendationModal";

function App() {
  const navigate = useNavigate();
  setNavigate(navigate);

  return (
    <div className="isolate flex flex-col font-body min-h-screen overflow-x-clip">
      <ScrollToTop />
      <HeaderNavigation />
      <main className="main-container flex-1">
        <Outlet />
      </main>
      <FooterNavigation />

      {/* Global Modals */}
      <RecommendationModal />

      {/* Floating Chatbot */}
      <CustomerChatbot />
    </div>
  );
}

export default App;
