import { useState, useEffect } from "react";
import {
  X,
  ShoppingBag,
  MessageCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Rotate3D,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { orderSingleProductOnWhatsApp } from "../utils/whatsappHelper";

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const [activeIndex, setActiveIndex] = useState(0);

  // Naya product khulne par first photo par reset karein
  useEffect(() => {
    setActiveIndex(0);
  }, [product]);

  if (!product) return null;

  const gallery =
    product.images && product.images.length > 0
      ? product.images
      : [product.image];

  const hasMultipleImages = gallery.length > 1;

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % gallery.length);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-page-3d relative bg-white w-full max-w-4xl rounded-3xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.45)] border border-[#C59B27]/30 grid md:grid-cols-12 my-auto"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3.5 right-3.5 z-30 w-9 h-9 rounded-full bg-white/95 hover:bg-[#6B1D2F] text-stone-700 hover:text-white border border-amber-900/15 flex items-center justify-center shadow-md transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Full-Visibility 3D Image Showcase (Bina Crop Hue Poora Jhumka Dikhega) */}
        <div className="md:col-span-6 bg-gradient-to-br from-white via-[#FAF7F2] to-[#F4EAE0] p-4 sm:p-6 flex flex-col justify-between items-center relative border-b md:border-b-0 md:border-r border-amber-900/10">
          {/* Top-Left Badge */}
          <div className="w-full flex items-center justify-between z-20">
            {product.badge ? (
              <span className="bg-[#6B1D2F] text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
                {product.badge}
              </span>
            ) : (
              <span />
            )}

            {hasMultipleImages && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6B1D2F] bg-white/90 border border-[#C59B27]/35 px-2.5 py-1 rounded-full shadow-xs">
                <Rotate3D className="w-3.5 h-3.5 text-[#C59B27]" />
                View {activeIndex + 1} of {gallery.length}
              </span>
            )}
          </div>

          {/* Main Image Stage with Fixed Aspect Box & object-contain */}
          <div className="relative w-full h-64 sm:h-80 md:h-96 my-2 flex items-center justify-center overflow-hidden rounded-2xl bg-white/80 border border-amber-900/10 shadow-inner perspective-1000">
            {gallery.map((imgSrc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <img
                  key={`${product.id}-modal-${idx}`}
                  src={imgSrc}
                  alt={`${product.name} - Angle ${idx + 1}`}
                  style={{
                    transition:
                      "opacity 500ms ease-in-out, transform 600ms cubic-bezier(0.22, 1, 0.36, 1)",
                    transform: isActive
                      ? "perspective(900px) rotateY(0deg) scale(1)"
                      : idx > activeIndex
                      ? "perspective(900px) rotateY(20deg) scale(0.9)"
                      : "perspective(900px) rotateY(-20deg) scale(0.9)",
                  }}
                  className={`absolute inset-0 w-full h-full object-contain p-4 sm:p-6 hover:scale-105 ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                />
              );
            })}

            {/* Left / Right Navigation Arrows (Multi-image hone par) */}
            {hasMultipleImages && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous view"
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-[#6B1D2F] text-stone-800 hover:text-white border border-amber-900/15 shadow flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next view"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-[#6B1D2F] text-stone-800 hover:text-white border border-amber-900/15 shadow flex items-center justify-center transition cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Bottom Clickable Angle Thumbnails */}
          {hasMultipleImages && (
            <div className="flex items-center justify-center gap-2.5 pt-2 z-20">
              {gallery.map((thumb, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`w-14 h-14 rounded-xl bg-white p-1 border-2 overflow-hidden transition-all cursor-pointer ${
                    activeIndex === idx
                      ? "border-[#6B1D2F] scale-105 shadow-md"
                      : "border-amber-900/15 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Details & Action Buttons */}
        <div className="md:col-span-6 p-5 sm:p-8 flex flex-col justify-between space-y-5 bg-[#FAF7F2]/40">
          <div className="space-y-3">
            <span className="inline-block bg-amber-100/80 text-amber-900 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
              {product.category} • CODE: {product.id}
            </span>

            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-snug">
              {product.name}
            </h2>

            {/* Price Row */}
            <div className="flex items-center gap-2.5">
              <span className="text-2xl sm:text-3xl font-bold text-[#6B1D2F]">
                ₹{product.price}
              </span>
              <span className="text-sm text-stone-400 line-through">
                ₹{product.originalPrice}
              </span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                {discount}% OFF
              </span>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pt-1">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="space-y-2 pt-3 border-t border-amber-900/10 text-xs sm:text-sm text-stone-700">
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Material:</strong> {product.material}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Weight:</strong> {product.weight}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Skin-friendly & anti-tarnish polish</span>
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                addToCart(product);
                onClose();
              }}
              className="btn-3d w-full flex items-center justify-center gap-2 bg-[#6B1D2F] hover:bg-[#541524] text-white font-semibold py-3 rounded-xl text-sm cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-amber-200" />
              Add to Bag
            </button>

            <button
              type="button"
              onClick={() => orderSingleProductOnWhatsApp(product)}
              className="auto-shine w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold py-3 rounded-xl text-sm transition active:scale-95 cursor-pointer shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              Direct Order on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}