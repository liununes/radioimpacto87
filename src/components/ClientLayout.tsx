import Navigation from "./Navigation";
import Footer from "./Footer";
import RadioPlayer from "./RadioPlayer";
import BackToTop from "./BackToTop";
import { Outlet } from "react-router-dom";
import RadioAtmosphere from "./RadioAtmosphere";

const ClientLayout = () => {
  return (
    <div className="radio-site-shell relative isolate min-h-screen bg-white dark:bg-gray-950 dark:text-white overflow-x-clip transition-colors duration-500">
      <Navigation />
      <main className="relative z-10 isolate min-h-[60vh]">
        <RadioAtmosphere />
        <div className="relative z-10 min-h-[60vh]"><Outlet /></div>
      </main>
      <BackToTop />
      <Footer />
      <RadioPlayer />
    </div>
  );
};

export default ClientLayout;
