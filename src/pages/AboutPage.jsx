import { Link } from "react-router-dom";
import {
  Sparkles,
  ShieldCheck,
  Droplets,
  PackageCheck,
  MessageCircle,
  HeartHandshake,
  Award,
  ArrowRight,
} from "lucide-react";
import aboutPhoto from "../assets/about.jpeg";
import { openGeneralWhatsAppQuery } from "../utils/whatsappHelper";
import Reveal from "../components/Reveal";
import Tilt3DCard from "../components/Tilt3DCard";

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-16 perspective-1000">
      {/* 1. Founder Spotlight & Personal Story Section */}
      <Reveal>
        <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#C59B27]/25 shadow-[0_20px_50px_rgba(107,29,47,0.08)] grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: 3D Founder Photo Card */}
          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={10} className="w-full max-w-sm">
              <div className="relative rounded-3xl overflow-visible border-4 border-[#C59B27]/40 shadow-[0_22px_45px_rgba(107,29,47,0.22)] bg-amber-50 preserve-3d group">
                <div className="aspect-[3/4] rounded-[20px] overflow-hidden">
                  <img
                    src={aboutPhoto}
                    alt="Gaurav — Founder of Gaurav Jhumkas"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B0811]/85 via-transparent to-transparent" />
                </div>

                {/* 3D Floating Founder Badge */}
                <div className="pop-z-40 absolute -top-4 -right-4 bg-[#6B1D2F] text-amber-200 px-3.5 py-2 rounded-2xl shadow-xl border border-amber-300/30 flex items-center gap-1.5 text-xs font-bold">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Founder & Creator</span>
                </div>

                {/* 3D Bottom Name Plate */}
                <div className="pop-z-25 absolute bottom-4 left-4 right-4 text-white">
                  <p className="font-serif text-xl sm:text-2xl font-bold leading-tight">
                    Gaurav
                  </p>
                  <p className="text-xs text-amber-300 font-medium tracking-wide mt-0.5">
                    Handcrafted Artificial Jhumka Artist & Curator
                  </p>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right: Gaurav's Story */}
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-[#C59B27]/30 text-xs font-bold uppercase tracking-widest text-[#6B1D2F]">
              Meet The Maker • Our Story
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#6B1D2F] leading-tight">
              Hello, I'm Gaurav — And This Is the Story Behind My Jhumkas
            </h1>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              My passion for artificial jewellery and traditional Indian
              craftsmanship gave birth to{" "}
              <strong className="text-stone-900">Gaurav Jhumkas</strong>. I
              believe a beautiful pair of jhumkas can instantly elevate any
              simple kurti, saree, or festive lehenga into a royal look—without
              the need for heavy gold or expensive showroom visits.
            </p>

            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              I personally select and craft the pattern, weight, and finish of
              every single design—whether it's{" "}
              <span className="text-[#6B1D2F] font-semibold">
                lightweight oxidized jhumkis
              </span>{" "}
              for daily wear or{" "}
              <span className="text-[#6B1D2F] font-semibold">
                royal kundan and meenakari jhumkas
              </span>{" "}
              for weddings and festive occasions.
            </p>

            {/* Personal Promise Highlights */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-amber-900/10 flex items-start gap-3">
                <Award className="w-5 h-5 text-[#6B1D2F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-stone-900">
                    Personally Quality Checked
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    I personally inspect the clasp, pearls, and finish of every
                    pair before packing
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF7F2] p-3.5 rounded-2xl border border-amber-900/10 flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 text-[#6B1D2F] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-bold text-stone-900">
                    Direct Founder Connect
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Connect directly with me on WhatsApp with no middlemen
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() =>
                  openGeneralWhatsAppQuery(
                    "Hello Gaurav! I would like to inquire about your handmade jhumka collection."
                  )
                }
                className="shine-effect inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold px-5 py-3 rounded-full text-xs sm:text-sm transition hover:scale-105 active:scale-95 cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                Chat Directly with Gaurav on WhatsApp
              </button>

              <Link
                to="/shop"
                className="btn-3d inline-flex items-center gap-2 bg-[#6B1D2F] hover:bg-[#541524] text-white font-semibold px-5 py-3 rounded-full text-xs sm:text-sm"
              >
                Explore My Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 2. Gaurav's Personal Jewellery Care Guide */}
      <div className="space-y-7">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Maker's Care Tips
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
              How to Keep Your Jhumkas Shining for Years?
            </h2>
            <p className="text-sm text-stone-600 mt-1.5">
              4 simple care tips from me to keep your artificial jhumkas
              looking brand new
            </p>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {[
            {
              icon: Droplets,
              title: "1. Keep Away from Perfume & Water",
              desc: "While getting ready, wear your jhumkas at least 5 minutes after applying perfume, hairspray, or moisturizer to protect the finish.",
            },
            {
              icon: PackageCheck,
              title: "2. Store in a Zip-Lock Pouch",
              desc: "After wearing, gently wipe them with a soft dry cloth and store each pair separately in an airtight zip-lock pouch or box.",
            },
            {
              icon: Sparkles,
              title: "3. Avoid Cotton in Velvet Boxes",
              desc: "Wrapping kundan and meenakari pieces in soft tissue paper instead of direct cotton keeps them safest.",
            },
            {
              icon: ShieldCheck,
              title: "4. Put Them On Last",
              desc: "Always wear your jewellery after changing clothes so the ghungroos or pearl drops don't snag on fabric.",
            },
          ].map((tip, idx) => {
            const Icon = tip.icon;
            return (
              <Reveal key={tip.title} delay={idx * 90}>
                <Tilt3DCard maxTilt={7} className="h-full">
                  <div className="h-full bg-white p-6 rounded-2xl border border-amber-900/10 shadow-xs hover:shadow-lg transition-all flex gap-4 preserve-3d">
                    <div className="pop-z-25 w-11 h-11 rounded-xl bg-amber-50 text-[#6B1D2F] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="pop-z-15">
                      <h3 className="font-serif text-lg font-bold text-stone-900">
                        {tip.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                        {tip.desc}
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}