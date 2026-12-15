import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingBag, Search, Menu, X, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.png";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop All" },
  { to: "/bridal-bulk", label: "Bridal & Bulk" },
  { to: "/about", label: "About & Care" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar({ searchQuery, setSearchQuery }) {
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    if (window.location.pathname !== "/shop") {
      navigate("/shop");
    }
  };

  return (
    <header className="sticky top-0 z-40 perspective-1000">
      {/* Top Animated Marquee Bar */}
<div className="bg-gradient-to-r from-[#4E1321] via-[#6B1D2F] to-[#4E1321] text-amber-100 text-[11px] sm:text-xs py-1.5 overflow-hidden border-b border-amber-300/20">
  <div className="animate-marquee flex gap-10 font-medium tracking-wide">
    <span>✨ Free Pan-India Shipping on Orders Above ₹499</span>
    <span>🎁 Bridal & Mehendi Return Gifts Bulk Discount Available</span>
    <span>📸 Live Photo Check on WhatsApp Before Dispatch</span>
    <span>✨ Free Pan-India Shipping on Orders Above ₹499</span>
    <span>🎁 Bridal & Mehendi Return Gifts Bulk Discount Available</span>
    <span>📸 Live Photo Check on WhatsApp Before Dispatch</span>
  </div>
</div>

      {/* Main 3D Floating Glass Navbar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/92 backdrop-blur-xl shadow-[0_10px_30px_rgba(107,29,47,0.10)] py-2"
            : "bg-[#FAF7F2]/98 backdrop-blur-md py-3"
        } border-b border-[#C59B27]/25`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          {/* Left: Mobile Toggle + 3D Animated Jhumka Logo */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-xl text-[#6B1D2F] bg-white/80 border border-amber-900/10 shadow-xs cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <Link to="/" className="flex items-center gap-3 shrink-0 group preserve-3d">
              {/* 3D Floating Medallion & Swinging Jhumka (Dead-Center Aligned) */}
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0">
                {/* Soft Golden 3D Halo */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#C59B27]/25 via-amber-200/20 to-transparent blur-xs group-hover:scale-110 transition-transform duration-500" />
                <img
                  src={logo}
                  alt="Gaurav Jhumkas"
                  className="relative z-10 h-12 sm:h-14 w-auto object-contain mix-blend-multiply animate-jhumka-3d drop-shadow-[0_6px_8px_rgba(107,29,47,0.22)]"
                />
              </div>

              {/* Brand Wordmark */}
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1.5">
                  <span className="font-serif text-lg sm:text-2xl font-bold tracking-wide bg-gradient-to-r from-[#6B1D2F] via-[#8E263E] to-[#6B1D2F] bg-clip-text text-transparent leading-none">
                    THE GARV STORE
                  </span>
                  <Sparkles className="w-3.5 h-3.5 text-[#C59B27] hidden sm:inline animate-pulse" />
                </div>
                <div className="flex items-center gap-1.5 mt-1.5">
                  <span className="h-[1.5px] w-4 bg-gradient-to-r from-transparent to-[#C59B27]" />
                  <span className="text-[9px] sm:text-[10px] tracking-[0.22em] uppercase text-amber-800 font-semibold">
                    Handcrafted Jewels
                  </span>
                  <span className="h-[1.5px] w-4 bg-gradient-to-l from-transparent to-[#C59B27]" />
                </div>
              </div>
            </Link>
          </div>

          {/* Center: 3D Pill Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-white/75 px-2.5 py-1.5 rounded-full border border-[#C59B27]/20 shadow-inner">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `nav-item-3d px-3.5 py-1.5 rounded-full text-sm font-semibold ${
                    isActive
                      ? "bg-gradient-to-r from-[#6B1D2F] to-[#87243B] text-white shadow-[0_4px_12px_rgba(107,29,47,0.3)]"
                      : "text-stone-700 hover:text-[#6B1D2F] hover:bg-amber-50/80"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right: Elevated Search + 3D Bag Button */}
          <div className="flex items-center gap-3">
            <div className="relative w-44 xl:w-56 hidden md:block group">
              <Search className="w-4 h-4 text-amber-800/60 group-focus-within:text-[#6B1D2F] transition-colors absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search jhumkas..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-white/90 border border-[#C59B27]/25 rounded-full shadow-inner focus:outline-none focus:border-[#6B1D2F] focus:bg-white transition-all"
              />
            </div>

            <button
              onClick={() => setIsCartOpen(true)}
              className="btn-3d relative flex items-center gap-2 bg-gradient-to-r from-[#6B1D2F] to-[#85233A] text-white px-4 py-2 rounded-full text-sm font-semibold cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-amber-200" />
              <span className="hidden sm:inline">Bag</span>
              {totalItems > 0 && (
                <span className="bg-[#C59B27] text-stone-950 text-xs font-extrabold px-2 py-0.5 rounded-full shadow-xs">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="px-4 pt-2.5 md:hidden">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search oxidized, kundan, bridal..."
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-[#C59B27]/25 rounded-full focus:outline-none focus:border-[#6B1D2F]"
            />
          </div>
        </div>
      </div>

      {/* 3D Unfolding Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav className="animate-drawer-3d lg:hidden bg-[#FAF7F2]/98 backdrop-blur-xl border-b border-[#C59B27]/25 shadow-xl px-4 py-3 flex flex-col gap-1.5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#6B1D2F] to-[#87243B] text-white shadow-sm"
                    : "text-stone-700 hover:bg-amber-100/60"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}