import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";
import ScrollToTop from "../components/ScrollToTop";
import FloatingCartPill from "../components/FloatingCartPill";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import BackToTop from "../components/BackToTop";
import ProgressBar from "../components/ProgressBar";
import MobileNav from "../components/MobileNav";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <ProgressBar />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1 pb-20 md:pb-0">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
      <FloatingCartPill />
      <FloatingWhatsApp />
      <BackToTop />
      <MobileNav />
    </div>
  );
};

export default MainLayout;
