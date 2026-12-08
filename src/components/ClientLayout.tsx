import Navigation from "./Navigation";
import Footer from "./Footer";
import RadioPlayer from "./RadioPlayer";
import BackToTop from "./BackToTop";
import { Outlet } from "react-router-dom";

const ClientLayout = () => {
  return (
    <div className="radio-site-shell relative isolate min-h-screen bg-white dark:bg-gray-950 dark:text-white overflow-x-clip transition-colors duration-500">
      <Navigation />
      <main className="relative z-10 min-h-[60vh]">
        <Outlet />
      </main>
      <BackToTop />
      <Footer />
      <RadioPlayer />
    </div>
  );
};

export default ClientLayout;
