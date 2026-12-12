import { useState, useRef } from "react";
import {
  Gift,
  Sparkles,
  MessageCircle,
  CheckCircle2,
  Crown,
  PackageCheck,
  Video,
  ArrowUpRight,
} from "lucide-react";
import { sendBulkInquiryOnWhatsApp } from "../utils/whatsappHelper";
import Reveal from "../components/Reveal";
import Tilt3DCard from "../components/Tilt3DCard";
import GoldenParticles from "../components/GoldenParticles";

const BULK_TIERS = [
  {
    badge: "25% OFF",
    title: "Mehendi & Haldi Favors",
    range: "15 – 30 Pairs",
    occasion: "Mehendi / Haldi Return Gifts",
    defaultQty: "25",
    perks: [
      "Colorful Meenakari & Oxidized mix",
      "Free Golden Organza Potli packaging",
      "Dispatched within 3–4 working days",
    ],
  },
  {
    badge: "35% OFF • POPULAR",
    title: "Bridesmaid & Trousseau Pack",
    range: "30 – 75 Pairs",
    occasion: "Bridal Trousseau",
    defaultQty: "50",
    perks: [
      "Premium Kundan & Pearl designer pairs",
      "Free Royal Velvet Gift Boxes",
      "Live WhatsApp video call selection",
    ],
  },
  {
    badge: "UP TO 40% OFF",
    title: "Boutique & Shop Wholesale",
    range: "75+ Pairs",
    occasion: "Shop / Boutique Wholesale",
    defaultQty: "100",
    perks: [
      "Direct artisan wholesale factory rates",
      "Priority access to latest trending catalog",
      "Pan-India insured express courier",
    ],
  },
];

export default function BridalBulkPage() {
  const formRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    occasion: "Mehendi / Haldi Return Gifts",
    quantity: "25",
    budget: "150 - 250",
    cityDate: "",
    notes: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    sendBulkInquiryOnWhatsApp(form);
  };

  const handleSelectTier = (tier) => {
    setForm((prev) => ({
      ...prev,
      occasion: tier.occasion,
      quantity: tier.defaultQty,
    }));
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-14 perspective-1000 overflow-hidden">
      {/* 1. 3D Royal Banner + Interactive Quote Form */}
      <Reveal>
        <div className="relative overflow-hidden bg-gradient-to-br from-[#6B1D2F] via-[#4A111F] to-[#260810] text-white rounded-3xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-[0_25px_55px_rgba(107,29,47,0.32)] border border-amber-300/25">
          {/* Ambient Golden Glows */}
          <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 right-10 w-80 h-80 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

          {/* Dual Counter-Rotating 3D Tilted Golden Rings */}
          <div className="animate-orbit-3d absolute -top-20 left-1/3 w-96 h-96 rounded-full border-2 border-dashed border-amber-300/30 pointer-events-none hidden md:block" />
          <div className="animate-orbit-3d-reverse absolute -bottom-24 right-1/4 w-80 h-80 rounded-full border border-amber-200/25 pointer-events-none hidden md:block" />

          {/* Floating Golden Sparkle Particles */}
          <GoldenParticles />

          {/* Twinkling Sparkles */}
          <Sparkles className="w-5 h-5 text-amber-300/80 absolute top-8 right-1/2 animate-twinkle pointer-events-none" />
          <Sparkles className="w-4 h-4 text-amber-200/70 absolute bottom-8 left-1/3 animate-twinkle-delayed pointer-events-none" />

          {/* Left Content */}
          <div className="lg:col-span-7 space-y-5 relative z-10">
            <span className="animate-hero-1 auto-shine inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 text-xs font-semibold tracking-wider uppercase">
              <Gift className="w-4 h-4 text-amber-300" /> Wedding Favors & Wholesale
            </span>

            <h1 className="animate-hero-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Mehendi, Haldi &{" "}
              <span className="text-amber-300 drop-shadow-[0_4px_16px_rgba(252,211,77,0.35)]">
                Bridal Gift Hampers
              </span>
            </h1>

            <p className="animate-hero-3 text-sm sm:text-base text-amber-100/85 leading-relaxed max-w-xl">
              Special wholesale pricing and custom potli/box packaging available
              from 15 to 500+ pairs for wedding functions, bridesmaid hampers,
              or boutique resale.
            </p>

            {/* 3D Glass Feature Pills */}
            <div className="animate-hero-4 space-y-2.5 pt-2">
              {[
                {
                  icon: CheckCircle2,
                  text: "Flat 25%–40% direct wholesale discount on 15+ pairs",
                },
                {
                  icon: PackageCheck,
                  text: "Complimentary Organza Potli / Velvet Gift Box packaging",
                },
                {
                  icon: Video,
                  text: "Live WhatsApp video call for design & quality selection",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="flex items-center gap-3 bg-white/10 backdrop-blur-xs border border-amber-200/20 px-4 py-2.5 rounded-2xl text-xs sm:text-sm text-amber-50 hover:bg-white/15 hover:translate-x-1.5 transition-all duration-300"
                  >
                    <Icon className="w-4 h-4 text-amber-300 shrink-0" />
                    <span>{item.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 3D Elevated Bulk Quote Form */}
          <div ref={formRef} className="lg:col-span-5 relative z-10">
            <Tilt3DCard maxTilt={8}>
              <form
                onSubmit={handleSubmit}
                className="relative bg-[#FAF7F2] text-stone-900 p-6 sm:p-7 rounded-3xl border-2 border-[#C59B27]/50 shadow-[0_22px_50px_rgba(0,0,0,0.45)] space-y-3.5 preserve-3d"
              >
                {/* Floating 3D Wholesale Pill */}
                <div className="animate-pill-3d auto-shine pop-z-40 hidden sm:flex items-center gap-1 absolute -top-4 right-5 bg-[#C59B27] text-stone-950 text-[11px] font-extrabold px-3.5 py-1 rounded-full shadow-lg">
                  <Crown className="w-3.5 h-3.5" />
                  <span>Wholesale Rates</span>
                </div>

                <div className="pop-z-25">
                  <h2 className="font-serif text-xl font-bold text-[#6B1D2F] flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#C59B27]" />
                    Instant Bulk Quote
                  </h2>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Fill in your details to receive the wholesale rate list on
                    WhatsApp
                  </p>
                </div>

                <div className="pop-z-15">
                  <label className="text-xs font-bold text-stone-700">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Riya Kapoor"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full mt-1 px-3.5 py-2 text-sm bg-white border border-amber-900/15 rounded-xl focus:outline-none focus:border-[#6B1D2F] focus:ring-2 focus:ring-[#6B1D2F]/10 transition-all"
                  />
                </div>

                <div className="pop-z-15 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-stone-700">
                      Occasion
                    </label>
                    <select
                      value={form.occasion}
                      onChange={(e) =>
                        setForm({ ...form, occasion: e.target.value })
                      }
                      className="w-full mt-1 px-3 py-2 text-sm bg-white border border-amber-900/15 rounded-xl focus:outline-none focus:border-[#6B1D2F]"
                    >
                      <option>Mehendi / Haldi Return Gifts</option>
                      <option>Bridal Trousseau</option>
                      <option>Festive Corporate Gifting</option>
                      <option>Shop / Boutique Wholesale</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-stone-700">
                      Approx. Pairs
                    </label>
                    <input
                      type="number"
                      min="10"
                      value={form.quantity}
                      onChange={(e) =>
                        setForm({ ...form, quantity: e.target.value })
                      }
                      className="w-full mt-1 px-3 py-2 text-sm bg-white border border-amber-900/15 rounded-xl focus:outline-none focus:border-[#6B1D2F]"
                    />
                  </div>
                </div>

                <div className="pop-z-15 grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-stone-700">
                      Budget / Pair (₹)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 150 - 250"
                      value={form.budget}
                      onChange={(e) =>
                        setForm({ ...form, budget: e.target.value })
                      }
                      className="w-full mt-1 px-3 py-2 text-sm bg-white border border-amber-900/15 rounded-xl focus:outline-none focus:border-[#6B1D2F]"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-stone-700">
                      City & Event Date
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Delhi, 20 Feb"
                      value={form.cityDate}
                      onChange={(e) =>
                        setForm({ ...form, cityDate: e.target.value })
                      }
                      className="w-full mt-1 px-3 py-2 text-sm bg-white border border-amber-900/15 rounded-xl focus:outline-none focus:border-[#6B1D2F]"
                    />
                  </div>
                </div>

                <div className="pop-z-15">
                  <label className="text-xs font-bold text-stone-700">
                    Specific Preferences (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Looking for Green & Pink Meenakari jhumkas"
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    className="w-full mt-1 px-3 py-2 text-sm bg-white border border-amber-900/15 rounded-xl focus:outline-none focus:border-[#6B1D2F]"
                  />
                </div>

                <div className="pop-z-25 pt-1">
                  <button
                    type="submit"
                    className="auto-shine animate-whatsapp-pulse w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold py-3 rounded-xl text-sm transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Send Bulk Inquiry on WhatsApp
                  </button>
                </div>
              </form>
            </Tilt3DCard>
          </div>
        </div>
      </Reveal>

      {/* 2. 3D Interactive Bulk Discount & Packaging Tiers */}
      <section className="space-y-7">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Bulk Pricing Tiers
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              Choose a Package for Your Event or Boutique
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Click any card below to auto-fill the quote form above
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {BULK_TIERS.map((tier, idx) => (
            <Reveal key={tier.title} delay={idx * 110} className="h-full">
              <Tilt3DCard maxTilt={14} className="h-full">
                <div
                  onClick={() => handleSelectTier(tier)}
                  className="h-full bg-white p-6 rounded-3xl border border-[#C59B27]/30 shadow-[0_14px_32px_rgba(107,29,47,0.08)] hover:border-[#6B1D2F]/50 transition-all flex flex-col justify-between space-y-5 cursor-pointer preserve-3d group"
                >
                  <div className="pop-z-25 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="auto-shine inline-block bg-amber-100 text-[#6B1D2F] text-[11px] font-extrabold px-3 py-1 rounded-full">
                        {tier.badge}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#FAF7F2] text-[#6B1D2F] group-hover:bg-[#6B1D2F] group-hover:text-white group-hover:scale-110 transition-all flex items-center justify-center">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>

                    <div>
                      <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-[#6B1D2F] transition-colors">
                        {tier.title}
                      </h3>
                      <p className="text-sm font-bold text-[#C59B27] mt-0.5">
                        Minimum Order: {tier.range}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-stone-100 text-xs sm:text-sm text-stone-600">
                      {tier.perks.map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pop-z-15 pt-2">
                    <span className="text-xs font-bold text-[#6B1D2F] group-hover:underline">
                      Select This Pack & Get Quote →
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}