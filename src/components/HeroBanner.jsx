import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ArrowRight, Sparkles, Star, ShieldCheck } from "lucide-react";
import { openGeneralWhatsAppQuery } from "../utils/whatsappHelper";
import Tilt3DCard from "./Tilt3DCard";
import GoldenParticles from "./GoldenParticles";

import wal1 from "../assets/wal.png";
import wal2 from "../assets/wal2.png";
import wal3 from "../assets/wal3.png";

const HERO_BACKGROUNDS = [
  { src: wal1, alt: "Gaurav Jhumkas Collection 1" },
  { src: wal2, alt: "Gaurav Jhumkas Collection 2" },
  { src: wal3, alt: "Gaurav Jhumkas Collection 3" },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#4A111F] text-white perspective-1000">
      {/* Animated Background Slideshow (wal1.png, wal2.png, wal3.png) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {HERO_BACKGROUNDS.map((bg, index) => {
          const isActive = index === currentSlide;
          return (
            <img
              key={index}
              src={bg.src}
              alt={bg.alt}
              style={{
                transition: "opacity 1100ms ease-in-out, transform 5000ms ease-out",
                transform: isActive ? "scale(1.12)" : "scale(1)",
              }}
              className={`absolute inset-0 w-full h-full object-cover object-center ${
                isActive ? "opacity-90" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Soft Maroon Tint Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#6B1D2F]/55 via-[#6B1D2F]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3B0D18]/40 via-transparent to-transparent" />
      </div>

      {/* Floating Golden Sparkle Particles */}
      <GoldenParticles />

      {/* Main Hero Content & 3D Showcase Stage */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16 grid md:grid-cols-2 gap-10 items-center relative z-10">
        {/* Left Staggered Hero Content */}
        <div className="space-y-5">
          <span className="animate-hero-1 auto-shine inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#4A111F]/55 backdrop-blur-xs border border-amber-300/45 text-amber-100 text-xs font-semibold tracking-wider uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: "6s" }} />
            Festive & Wedding Collection • Starting ₹149
          </span>

          <h2 className="animate-hero-2 font-serif text-3xl sm:text-5xl font-bold leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
            Make Every Outfit Special with{" "}
            <span className="text-amber-300 drop-shadow-[0_2px_14px_rgba(252,211,77,0.4)]">
              Handcrafted Jhumkas
            </span>
          </h2>

          <p className="animate-hero-3 text-white text-sm sm:text-base max-w-lg leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.55)]">
            Lightweight Oxidized, Kundan, and Meenakari jhumkas — browse right
            from your phone and book your order on WhatsApp in just one click.
          </p>

          <div className="animate-hero-4 flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="auto-shine inline-flex items-center gap-2 bg-[#C59B27] hover:bg-amber-400 text-stone-950 font-bold px-6 py-3 rounded-full text-sm transition-transform duration-200 hover:scale-105 active:scale-95 shadow-[0_8px_22px_rgba(197,155,39,0.45)]"
            >
              Explore Collection
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => openGeneralWhatsAppQuery()}
              className="shine-effect animate-whatsapp-pulse inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold px-5 py-3 rounded-full text-sm transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-[0_8px_22px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </button>
          </div>

          {/* Interactive Slide Dots */}
          <div className="flex items-center gap-2 pt-3">
            {HERO_BACKGROUNDS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === idx
                    ? "w-8 bg-[#C59B27] shadow-[0_0_12px_rgba(197,155,39,0.9)]"
                    : "w-2 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right 3D Multi-Layered Levitating Stage */}
        <div className="hidden md:flex justify-center lg:justify-end relative preserve-3d">
          {/* Dual Counter-Rotating 3D Golden Orbit Rings */}
          <div className="animate-orbit-3d absolute w-[430px] h-[430px] rounded-full border-2 border-dashed border-amber-300/55 pointer-events-none" />
          <div className="animate-orbit-3d-reverse absolute w-[360px] h-[360px] rounded-full border border-amber-200/40 pointer-events-none" />

          {/* Continuous 3D Levitating + Interactive Mouse-Tilt Card */}
          <Tilt3DCard maxTilt={16} className="animate-levitate-3d">
            <div className="relative w-80 h-96 rounded-3xl overflow-visible border-4 border-amber-300/60 shadow-[0_28px_55px_rgba(0,0,0,0.55)] bg-stone-900 preserve-3d group">
              <div className="w-full h-full rounded-[20px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80"
                  alt="Featured Silver Jhumka"
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>

              {/* 3D Popped-Out Top-Left Floating Pill */}
              <div className="animate-pill-3d pop-z-40 absolute -top-4 -left-6 bg-[#FAF7F2] text-stone-900 px-3.5 py-2 rounded-2xl shadow-xl border border-amber-300 flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-amber-100 text-[#C59B27] flex items-center justify-center">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <p className="text-[11px] font-extrabold text-[#6B1D2F] leading-none">
                    4.9/5 Rated
                  </p>
                  <p className="text-[10px] text-stone-500 mt-0.5">500+ Happy Buyers</p>
                </div>
              </div>

              {/* 3D Popped-Out Bottom-Right Tag */}
              <div className="pop-z-40 absolute -bottom-4 -right-5 bg-[#C59B27] text-stone-950 px-4 py-2 rounded-2xl shadow-xl font-extrabold text-xs flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Featherlight 14g</span>
              </div>

              {/* 3D Popped-Out Card Caption */}
              <div className="pop-z-25 absolute bottom-4 left-4 right-4">
                <span className="inline-block bg-[#6B1D2F] text-amber-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-1">
                  MOST LOVED
                </span>
                <p className="font-serif text-lg font-semibold text-white">
                  Chandbali Silver Jhumka — ₹199
                </p>
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}