import { Link } from "react-router-dom";
import {
  MessageCircle,
  Truck,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  Heart,
} from "lucide-react";
import { openGeneralWhatsAppQuery } from "../utils/whatsappHelper";
import logo from "../assets/logo.png";
import Tilt3DCard from "./Tilt3DCard";
import Reveal from "./Reveal";
import GoldenParticles from "./GoldenParticles";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#521423] via-[#360B16] to-[#1D050B] text-amber-50/85 mt-16 border-t-2 border-[#C59B27]/50 perspective-1000">
      {/* =====================================================================
          3D AMBIENT BACKGROUND STAGE (Glowing Orbs, Dual 3D Rings & Particles)
          ===================================================================== */}
      <div className="absolute -top-28 -left-24 w-80 h-80 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 right-10 w-96 h-96 bg-[#8E243D]/25 rounded-full blur-3xl pointer-events-none" />

      {/* Dual Counter-Rotating 3D Tilted Golden Rings */}
      <div className="animate-orbit-3d absolute -top-24 right-12 w-80 h-80 rounded-full border-2 border-dashed border-amber-300/30 pointer-events-none hidden md:block" />
      <div className="animate-orbit-3d-reverse absolute -bottom-32 left-16 w-88 h-88 rounded-full border border-amber-200/25 pointer-events-none hidden md:block" />

      {/* Floating Golden Sparkle Particles */}
      <GoldenParticles />

      {/* Twinkling Golden Stars */}
      <Sparkles className="w-5 h-5 text-amber-300/80 absolute top-10 right-1/4 animate-twinkle pointer-events-none" />
      <Sparkles className="w-4 h-4 text-amber-200/70 absolute bottom-16 left-1/3 animate-twinkle-delayed pointer-events-none" />

      {/* =====================================================================
          MAIN FOOTER CONTENT GRID
          ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 py-14 grid sm:grid-cols-2 lg:grid-cols-12 gap-8 relative z-10">
        {/* Column 1: 3D Brand Logo Card & Story (4 Cols) */}
        <div className="lg:col-span-4">
          <Reveal delay={60}>
            <Tilt3DCard maxTilt={13}>
              <div className="bg-white/[0.07] backdrop-blur-md border border-amber-300/25 rounded-3xl p-6 space-y-4 shadow-[0_18px_40px_rgba(0,0,0,0.3)] preserve-3d">
                <Link to="/" className="pop-z-25 inline-flex items-center gap-3.5 group">
                  {/* 3D Swinging Jhumka in Warm Cream Medallion */}
                  <div className="auto-shine w-15 h-15 rounded-full bg-[#FAF7F2] border-2 border-[#C59B27] shadow-[0_0_24px_rgba(197,155,39,0.45)] flex items-center justify-center shrink-0">
                    <img
                      src={logo}
                      alt="Gaurav Jhumkas Logo"
                      className="h-12 w-auto object-contain mix-blend-multiply animate-jhumka-3d"
                    />
                  </div>

                  <div>
                    <span className="font-serif text-xl font-bold tracking-wide text-white group-hover:text-amber-300 transition-colors block leading-none">
                      GAURAV JHUMKAS
                    </span>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <span className="h-[1px] w-3 bg-[#C59B27]" />
                      <span className="text-[10px] tracking-[0.2em] uppercase text-amber-300 font-semibold">
                        Handcrafted Jewels
                      </span>
                    </div>
                  </div>
                </Link>

                <p className="pop-z-15 text-xs text-amber-100/80 leading-relaxed">
                  Handpicked artificial, oxidized, kundan, and bridal jhumkas
                  with direct WhatsApp booking and fast Pan-India doorstep
                  delivery.
                </p>
              </div>
            </Tilt3DCard>
          </Reveal>
        </div>

        {/* Column 2: Quick Links (2 Cols) */}
        <div className="lg:col-span-2 space-y-3 text-xs">
          <Reveal delay={120}>
            <h4 className="font-serif text-amber-300 font-bold text-base tracking-wide mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: "/", label: "Home" },
                { to: "/shop", label: "Shop All Jhumkas" },
                { to: "/bridal-bulk", label: "Bridal & Bulk Orders" },
                { to: "/about", label: "About & Jewellery Care" },
                { to: "/contact", label: "Contact Us" },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1 text-amber-50/80 hover:text-amber-300 hover:translate-x-1.5 transition-all duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#C59B27] opacity-70 group-hover:opacity-100" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Column 3: Popular Categories (2 Cols) */}
        <div className="lg:col-span-2 space-y-3 text-xs">
          <Reveal delay={180}>
            <h4 className="font-serif text-amber-300 font-bold text-base tracking-wide mb-3">
              Categories
            </h4>
            <ul className="space-y-2.5">
              {[
                { cat: "Oxidized", label: "Oxidized Silver" },
                { cat: "Kundan", label: "Royal Kundan" },
                { cat: "Meenakari", label: "Jaipuri Meenakari" },
                { cat: "Bridal", label: "Wedding & Bridal" },
                { cat: "Daily Wear", label: "Daily Wear Under ₹199" },
              ].map((item) => (
                <li key={item.cat}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(item.cat)}`}
                    className="group inline-flex items-center gap-1 text-amber-50/80 hover:text-amber-300 hover:translate-x-1.5 transition-all duration-200"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#C59B27] opacity-70 group-hover:opacity-100" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Column 4: 3D Customer Care & WhatsApp Desk Card (4 Cols) */}
        <div className="lg:col-span-4">
          <Reveal delay={240}>
            <Tilt3DCard maxTilt={13}>
              <div className="bg-white/[0.07] backdrop-blur-md border border-amber-300/25 rounded-3xl p-6 space-y-3.5 text-xs shadow-[0_18px_40px_rgba(0,0,0,0.3)] preserve-3d">
                <h4 className="pop-z-25 font-serif text-amber-300 font-bold text-base tracking-wide">
                  Customer Care & Dispatch
                </h4>

                <p className="pop-z-15 flex items-center gap-2.5 text-amber-50/90">
                  <span className="w-7 h-7 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
                    <Truck className="w-4 h-4" />
                  </span>
                  <span>Free Pan-India Shipping above ₹499</span>
                </p>

                <p className="pop-z-15 flex items-center gap-2.5 text-amber-50/90">
                  <span className="w-7 h-7 rounded-lg bg-amber-400/15 text-amber-300 flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span>Live Photo / Video Check on WhatsApp</span>
                </p>

                <div className="pop-z-25 pt-1">
                  <button
                    onClick={() => openGeneralWhatsAppQuery()}
                    className="auto-shine animate-whatsapp-pulse w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-semibold px-5 py-2.5 rounded-full transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat on WhatsApp
                  </button>
                </div>
              </div>
            </Tilt3DCard>
          </Reveal>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="relative z-10 border-t border-amber-300/15 bg-black/25 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-amber-100/60">
          <p>© {new Date().getFullYear()} Gaurav Jhumkas. All rights reserved.</p>
          <p className="inline-flex items-center gap-1 text-amber-200/75">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" /> for Jhumka Lovers
          </p>
        </div>
      </div>
    </footer>
  );
}