import { X, ShoppingBag, MessageCircle, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { orderSingleProductOnWhatsApp } from "../utils/whatsappHelper";

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl relative grid sm:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 text-stone-800 flex items-center justify-center hover:bg-white cursor-pointer shadow"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image */}
        <div className="aspect-square sm:aspect-auto bg-stone-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Details */}
        <div className="p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B1D2F] bg-amber-100 px-2.5 py-1 rounded-full">
              {product.category} • Code: {product.id}
            </span>
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              {product.name}
            </h3>

            <div className="flex items-baseline gap-2.5">
              <span className="text-2xl font-bold text-[#6B1D2F]">
                ₹{product.price}
              </span>
              <span className="text-sm text-stone-400 line-through">
                ₹{product.originalPrice}
              </span>
            </div>

            <p className="text-sm text-stone-600 leading-relaxed">
              {product.description}
            </p>

            <div className="space-y-1.5 pt-2 border-t border-amber-900/10 text-xs text-stone-700">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Material: {product.material}</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Weight: {product.weight}</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Skin-friendly & anti-tarnish polish</span>
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              onClick={() => {
                addToCart(product);
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#6B1D2F] hover:bg-[#541524] text-white py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Bag
            </button>
            <button
              onClick={() => orderSingleProductOnWhatsApp(product)}
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer"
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