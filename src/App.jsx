import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import { CartProvider } from "./context/CartContext";
import { openGeneralWhatsAppQuery } from "./utils/whatsappHelper";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import QuickViewModal from "./components/QuickViewModal";
import CartDrawer from "./components/CartDrawer";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import BridalBulkPage from "./pages/BridalBulkPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function StoreLayout() {
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  // Live Scroll Progress Bar calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Golden Scroll Progress Laser Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none">
        <div
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-[#C59B27] via-amber-300 to-[#6B1D2F] shadow-[0_0_10px_rgba(197,155,39,0.8)] transition-[width] duration-100"
        />
      </div>

      <ScrollToTop />
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* 3D Animated Page Switch Container */}
      <main key={location.pathname} className="flex-1 animate-page-3d">
        <Routes>
          <Route
            path="/"
            element={<HomePage onQuickView={setQuickViewProduct} />}
          />
          <Route
            path="/shop"
            element={
              <ShopPage
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                onQuickView={setQuickViewProduct}
              />
            }
          />
          <Route path="/bridal-bulk" element={<BridalBulkPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />

      {/* Floating WhatsApp Button with Pulse Ring */}
      <button
        onClick={() => openGeneralWhatsAppQuery()}
        aria-label="Chat on WhatsApp"
        className="animate-whatsapp-pulse fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-lg flex items-center justify-center transition hover:scale-110 active:scale-95 cursor-pointer"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Modals & Bag Drawer */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
      <CartDrawer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <StoreLayout />
      </BrowserRouter>
    </CartProvider>
  );
}