import { useState } from "react";
import { ShoppingBag, MessageCircle, Eye, Heart } from "lucide-react";
import { useCart } from "../context/CartContext";
import { orderSingleProductOnWhatsApp } from "../utils/whatsappHelper";

export default function ProductCard({ product, onQuickView }) {
  const { addToCart } = useCart();
  const [liked, setLiked] = useState(false);

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="h-full group bg-white rounded-2xl border border-amber-900/10 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      {/* Fixed-Size Product Image Box (Prevents the box from resizing based on photo dimensions) */}
      <div
        onClick={() => onQuickView(product)}
        className="shine-effect relative w-full aspect-[4/5] shrink-0 bg-stone-100 overflow-hidden cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
        />

        {product.badge && (
          <span className="absolute top-2.5 left-2.5 bg-[#6B1D2F] text-white text-[10px] sm:text-xs font-semibold px-2.5 py-1 rounded-full shadow-xs">
            {product.badge}
          </span>
        )}

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          aria-label="Wishlist"
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center shadow transition-transform duration-200 hover:scale-110 active:scale-90 cursor-pointer"
        >
          <Heart
            className={`w-4 h-4 transition-colors duration-200 ${
              liked ? "fill-rose-600 text-rose-600 scale-110" : "text-stone-600"
            }`}
          />
        </button>

        {/* Quick View Eye Button */}
        <button
          type="button"
          aria-label="Quick view"
          className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-white/95 text-stone-800 flex items-center justify-center opacity-90 sm:opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Product Info (Equal Height Alignment) */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <p className="text-[11px] text-amber-800 font-medium truncate">
            {product.category} • {product.weight}
          </p>

          {/* Fixed 2-line height so 1-line and 2-line titles stay aligned at the same level */}
          <h3
            onClick={() => onQuickView(product)}
            className="font-serif text-sm sm:text-base font-semibold text-stone-900 line-clamp-2 min-h-[2.5rem] sm:min-h-[3rem] mt-0.5 cursor-pointer group-hover:text-[#6B1D2F] transition-colors"
          >
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 mt-2">
            <span className="text-base sm:text-lg font-bold text-[#6B1D2F]">
              ₹{product.price}
            </span>
            <span className="text-xs text-stone-400 line-through">
              ₹{product.originalPrice}
            </span>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
              {discount}% OFF
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 gap-2 pt-1">
          <button
            onClick={() => addToCart(product)}
            className="w-full flex items-center justify-center gap-1.5 bg-amber-50 hover:bg-[#6B1D2F] text-[#6B1D2F] hover:text-white border border-[#6B1D2F]/20 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Add to Bag
          </button>
          <button
            onClick={() => orderSingleProductOnWhatsApp(product)}
            className="shine-effect w-full flex items-center justify-center gap-1.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Order on WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}