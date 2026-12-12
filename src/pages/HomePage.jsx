import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Feather,
  Truck,
  Gift,
  Star,
  ChevronDown,
  MessageCircle,
  Quote,
} from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  COMBO_OFFERS,
  REVIEWS,
  FAQS,
} from "../data/products";
import { orderComboOnWhatsApp } from "../utils/whatsappHelper";
import HeroBanner from "../components/HeroBanner";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Tilt3DCard from "../components/Tilt3DCard";

export default function HomePage({ onQuickView }) {
  const [openFaq, setOpenFaq] = useState(0);
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div className="perspective-1000">
      {/* 1. 3D Multi-Layer Hero Banner */}
      <HeroBanner />

      {/* 2. 3D Floating Trust & Quality Strip */}
      <section className="max-w-7xl mx-auto px-4 -mt-6 relative z-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { icon: Feather, title: "Featherlight Feel", sub: "All-day comfortable wear" },
            { icon: Sparkles, title: "Anti-Tarnish Polish", sub: "Long-lasting festive shine" },
            { icon: ShieldCheck, title: "Live Photo Check", sub: "WhatsApp photo check before dispatch" },
            { icon: Truck, title: "Pan-India Delivery", sub: "Free shipping above ₹499" },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 90}>
                <Tilt3DCard maxTilt={8} glare={false}>
                  <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#C59B27]/25 shadow-[0_10px_25px_rgba(107,29,47,0.08)] flex items-center gap-3 group preserve-3d">
                    <div className="pop-z-25 w-11 h-11 rounded-xl bg-gradient-to-br from-amber-50 to-amber-100 text-[#6B1D2F] group-hover:from-[#6B1D2F] group-hover:to-[#8A243C] group-hover:text-white transition-all duration-300 flex items-center justify-center shrink-0 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="pop-z-15">
                      <p className="text-xs sm:text-sm font-bold text-stone-900">{item.title}</p>
                      <p className="text-[11px] text-stone-500">{item.sub}</p>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. Shop by Category (3D Tilt Cards with Floating Titles) */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <Reveal>
          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                Curated Styles
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Shop By Category
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs sm:text-sm font-semibold text-[#6B1D2F] flex items-center gap-1 hover:translate-x-1 transition-transform"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-5">
          {CATEGORIES.map((cat, idx) => (
            <Reveal key={cat.name} delay={idx * 75} direction="zoom">
              <Tilt3DCard maxTilt={12}>
                <Link
                  to={
                    cat.name === "All"
                      ? "/shop"
                      : `/shop?category=${encodeURIComponent(cat.name)}`
                  }
                  className="group block relative rounded-2xl overflow-hidden aspect-[4/5] bg-stone-200 shadow-[0_12px_24px_rgba(0,0,0,0.12)] preserve-3d"
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  {/* 3D Floating Category Name */}
                  <div className="pop-z-25 absolute bottom-3 left-3 right-3">
                    <h3 className="font-serif text-base sm:text-lg font-bold text-white leading-tight drop-shadow">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-amber-300 font-medium mt-0.5">
                      {cat.tagline}
                    </p>
                  </div>
                </Link>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Trending Bestsellers (3D Interactive Product Cards) */}
      <section id="collection" className="max-w-7xl mx-auto px-4 py-6">
        <Reveal>
          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
                Customer Favorites
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Trending Bestsellers
              </h2>
            </div>
            <Link
              to="/shop"
              className="btn-3d bg-[#6B1D2F] hover:bg-[#541524] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full"
            >
              Explore All ({PRODUCTS.length})
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
          {featuredProducts.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 100} className="h-full">
              <Tilt3DCard maxTilt={8} className="h-full">
                <ProductCard product={product} onQuickView={onQuickView} />
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. 3D Royal Stage — Value Combos & Gift Packs */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <Reveal>
          <div className="relative overflow-hidden bg-gradient-to-br from-[#6B1D2F] via-[#4C1120] to-[#2B0811] rounded-3xl p-6 sm:p-10 text-white shadow-[0_24px_50px_rgba(107,29,47,0.3)] border border-amber-300/20">
            {/* Ambient Glow */}
            <div className="absolute -top-20 right-10 w-72 h-72 bg-[#C59B27]/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
                  <Gift className="w-4 h-4 animate-bounce" /> Super Saver Bundles
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  Festive Jhumka Combos & Gift Boxes
                </h2>
              </div>
              <Link
                to="/bridal-bulk"
                className="text-xs sm:text-sm font-semibold text-amber-200 underline hover:text-white"
              >
                Inquire for Wedding / Return Gift Bulk Orders →
              </Link>
            </div>

            <div className="relative z-10 grid md:grid-cols-3 gap-6">
              {COMBO_OFFERS.map((combo, idx) => (
                <Reveal key={combo.id} delay={idx * 120}>
                  <Tilt3DCard maxTilt={9} className="h-full">
                    <div className="h-full bg-white/10 backdrop-blur-md border border-amber-200/25 rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-xl preserve-3d">
                      <div className="pop-z-25">
                        <span className="inline-block bg-[#C59B27] text-stone-950 text-[11px] font-extrabold px-3 py-1 rounded-full mb-3 shadow">
                          {combo.tag}
                        </span>
                        <h3 className="font-serif text-xl font-bold">{combo.title}</h3>
                        <p className="text-xs text-amber-100/85 mt-1">{combo.subtitle}</p>
                        <ul className="mt-3.5 space-y-1.5 text-xs text-amber-100">
                          {combo.itemsIncluded.map((item) => (
                            <li key={item}>✦ {item}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="pop-z-15 pt-4 border-t border-white/15 space-y-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-2xl font-bold text-amber-300">
                            ₹{combo.price}
                          </span>
                          <span className="text-xs text-amber-100/60 line-through">
                            ₹{combo.originalPrice}
                          </span>
                        </div>
                        <button
                          onClick={() => orderComboOnWhatsApp(combo)}
                          className="shine-effect w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold py-2.5 rounded-xl text-xs sm:text-sm transition active:scale-95 cursor-pointer shadow-lg"
                        >
                          <MessageCircle className="w-4 h-4" />
                          Book Combo on WhatsApp
                        </button>
                      </div>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. 3D Customer Reviews */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-9">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-800">
              Happy Customers
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              What Jhumka Lovers Say
            </h2>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, idx) => (
            <Reveal key={rev.name} delay={idx * 100}>
              <Tilt3DCard maxTilt={8} className="h-full">
                <div className="h-full bg-white p-6 rounded-2xl border border-[#C59B27]/20 shadow-[0_12px_28px_rgba(107,29,47,0.06)] space-y-3 preserve-3d relative">
                  <Quote className="w-8 h-8 text-amber-200/70 absolute top-5 right-5" />

                  <div className="pop-z-25 flex items-center gap-1 text-[#C59B27]">
                    {Array.from({ length: rev.rating }).map((_, starIdx) => (
                      <Star key={starIdx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="pop-z-15 text-sm text-stone-700 leading-relaxed">
                    "{rev.comment}"
                  </p>

                  <div className="pop-z-15 pt-3 border-t border-stone-100">
                    <p className="text-xs font-bold text-stone-900">
                      {rev.name} •{" "}
                      <span className="font-normal text-stone-500">{rev.city}</span>
                    </p>
                    <p className="text-[11px] font-medium text-[#6B1D2F]">
                      Bought: {rev.product}
                    </p>
                  </div>
                </div>
              </Tilt3DCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 7. 3D Elevated FAQ Accordion */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <Reveal>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 text-center mb-7">
            Frequently Asked Questions (FAQs)
          </h2>
        </Reveal>

        <div className="space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <Reveal key={faq.q} delay={index * 70}>
                <div
                  className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "border-[#6B1D2F]/35 shadow-[0_14px_30px_rgba(107,29,47,0.10)] -translate-y-0.5"
                      : "border-amber-900/10 shadow-xs hover:border-[#C59B27]/40"
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-stone-900 cursor-pointer hover:bg-amber-50/40 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#6B1D2F] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-4 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}