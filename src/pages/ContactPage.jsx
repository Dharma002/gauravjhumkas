import { useState } from "react";
import {
  MessageCircle,
  Clock,
  MapPin,
  PhoneCall,
  Sparkles,
  Send,
  CheckCircle2,
} from "lucide-react";
import { openGeneralWhatsAppQuery } from "../utils/whatsappHelper";
import Reveal from "../components/Reveal";
import Tilt3DCard from "../components/Tilt3DCard";

const QUICK_TOPICS = [
  "Order / Tracking Help",
  "Live Photo / Video Request",
  "Wedding / Bulk Order",
  "Custom Design Query",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("Order / Tracking Help");
  const [msg, setMsg] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    const text = `Hello The Garv Store!\n*Name:* ${name || "Customer"}\n*Topic:* ${topic}\n*Message:* ${msg}`;
    openGeneralWhatsAppQuery(text);
  };

  return (
    <div className="perspective-1000 overflow-hidden">
      {/* 1. 3D Royal Header Banner */}
      <section className="relative bg-gradient-to-br from-[#6B1D2F] via-[#4A111F] to-[#260810] text-white py-12 sm:py-16 px-4 overflow-hidden">
        {/* Ambient Golden Glows & Twinkling Stars */}
        <div className="absolute -top-20 left-1/4 w-72 h-72 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 right-1/4 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
        <Sparkles className="w-5 h-5 text-amber-300/70 absolute top-8 right-1/4 animate-twinkle pointer-events-none" />
        <Sparkles className="w-4 h-4 text-amber-200/60 absolute bottom-8 left-1/4 animate-twinkle-delayed pointer-events-none" />

        <div className="max-w-3xl mx-auto text-center space-y-3 relative z-10">
          <span className="animate-hero-1 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-300/30 text-amber-200 text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            24×7 WhatsApp Desk
          </span>

          <h1 className="animate-hero-2 font-serif text-3xl sm:text-5xl font-bold">
            Contact <span className="text-amber-300">The Garv Store</span>
          </h1>

          <p className="animate-hero-3 text-xs sm:text-base text-amber-100/85 max-w-xl mx-auto leading-relaxed">
            Whether you want to see a live photo or video of a jhumka, track an
            order, or inquire about bulk wedding orders — connect directly on
            WhatsApp.
          </p>
        </div>
      </section>

      {/* 2. Main 3D Contact Cards & Interactive Form */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 pb-16 relative z-20">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: 3D Tilt Info Cards (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            {/* Card 1: Direct WhatsApp Support */}
            <Reveal delay={80} direction="left">
              <Tilt3DCard maxTilt={9}>
                <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-[#C59B27]/30 shadow-[0_14px_30px_rgba(107,29,47,0.08)] space-y-3 preserve-3d">
                  <div className="pop-z-25 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 text-[#6B1D2F] font-bold">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#25D366] flex items-center justify-center shadow-xs">
                        <PhoneCall className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-lg">Direct WhatsApp</h3>
                    </div>

                    {/* Live Online Pulse Badge */}
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping" />
                      Online
                    </span>
                  </div>

                  <p className="pop-z-15 text-xs sm:text-sm text-stone-600 leading-relaxed">
                    Start a direct chat for the fastest replies and live
                    product photo checks.
                  </p>

                  <div className="pop-z-25 pt-1">
                    <button
                      onClick={() => openGeneralWhatsAppQuery()}
                      className="shine-effect animate-whatsapp-pulse inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-transform hover:scale-105 active:scale-95 cursor-pointer shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Start WhatsApp Chat
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>

            {/* Card 2: Working & Dispatch Hours */}
            <Reveal delay={180} direction="left">
              <Tilt3DCard maxTilt={9}>
                <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-amber-900/10 shadow-[0_12px_26px_rgba(107,29,47,0.06)] flex items-start gap-4 preserve-3d">
                  <div className="pop-z-25 w-11 h-11 rounded-xl bg-amber-50 text-[#6B1D2F] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="pop-z-15 space-y-1">
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      Working & Dispatch Hours
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Monday – Saturday: <strong>10:00 AM – 8:00 PM</strong>
                    </p>
                    <p className="text-[11px] text-amber-800 font-medium">
                      Orders dispatched within 24 hours
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>

            {/* Card 3: Pan-India Shipping */}
            <Reveal delay={280} direction="left">
              <Tilt3DCard maxTilt={9}>
                <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl border border-amber-900/10 shadow-[0_12px_26px_rgba(107,29,47,0.06)] flex items-start gap-4 preserve-3d">
                  <div className="pop-z-25 w-11 h-11 rounded-xl bg-amber-50 text-[#6B1D2F] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="pop-z-15 space-y-1">
                    <h3 className="font-serif text-lg font-bold text-stone-900">
                      Pan-India Shipping Coverage
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600">
                      Safe courier delivery available across all 28 States &
                      Union Territories.
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>
          </div>

          {/* Right Column: 3D Elevated Quick Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <Reveal delay={150} direction="right">
              {/* Subtle maxTilt={5} for a smooth 3D feel while typing in the form */}
              <Tilt3DCard maxTilt={5}>
                <form
                  onSubmit={handleSend}
                  className="relative bg-white p-6 sm:p-9 rounded-3xl border border-[#C59B27]/30 shadow-[0_22px_50px_rgba(107,29,47,0.12)] space-y-5 preserve-3d"
                >
                  {/* 3D Floating Top-Right Pill */}
                  <div className="pop-z-40 hidden sm:flex items-center gap-1.5 absolute -top-4 right-6 bg-[#C59B27] text-stone-950 text-xs font-extrabold px-3.5 py-1.5 rounded-full shadow-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Avg. Reply: Under 15 Mins</span>
                  </div>

                  <div className="pop-z-25">
                    <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
                      Instant Inquiry
                    </p>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#6B1D2F] mt-0.5">
                      Send a Quick Message
                    </h2>
                  </div>

                  {/* Name Input */}
                  <div className="pop-z-15">
                    <label className="text-xs font-bold text-stone-700">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name..."
                      className="w-full mt-1.5 px-4 py-3 text-sm bg-[#FAF7F2]/60 border border-amber-900/15 rounded-xl focus:bg-white focus:outline-none focus:border-[#6B1D2F] focus:ring-2 focus:ring-[#6B1D2F]/10 transition-all"
                    />
                  </div>

                  {/* Interactive 3D Topic Pills */}
                  <div className="pop-z-15">
                    <label className="text-xs font-bold text-stone-700 block mb-2">
                      What Would You Like to Discuss?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TOPICS.map((item) => {
                        const active = topic === item;
                        return (
                          <button
                            type="button"
                            key={item}
                            onClick={() => setTopic(item)}
                            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                              active
                                ? "bg-[#6B1D2F] text-white shadow-md -translate-y-0.5"
                                : "bg-[#FAF7F2] text-stone-700 border border-amber-900/15 hover:border-[#6B1D2F]/40"
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="pop-z-15">
                    <label className="text-xs font-bold text-stone-700">
                      Your Message *
                    </label>
                    <textarea
                      rows="4"
                      required
                      value={msg}
                      onChange={(e) => setMsg(e.target.value)}
                      placeholder="Write your question, jhumka code (e.g. JHM-101), or delivery city..."
                      className="w-full mt-1.5 px-4 py-3 text-sm bg-[#FAF7F2]/60 border border-amber-900/15 rounded-xl focus:bg-white focus:outline-none focus:border-[#6B1D2F] focus:ring-2 focus:ring-[#6B1D2F]/10 transition-all"
                    />
                  </div>

                  {/* 3D Tactile Submit Button */}
                  <div className="pop-z-25 pt-1">
                    <button
                      type="submit"
                      className="btn-3d shine-effect w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#6B1D2F] to-[#87243B] text-white font-semibold py-3.5 rounded-xl text-sm cursor-pointer"
                    >
                      <Send className="w-4 h-4 text-amber-200" />
                      <span>Send Message via WhatsApp</span>
                    </button>
                  </div>
                </form>
              </Tilt3DCard>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}