import { useState } from "react";
import { X, Plus, Minus, Trash2, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { checkoutCartOnWhatsApp } from "../utils/whatsappHelper";

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    totalAmount,
  } = useCart();

  const [customer, setCustomer] = useState({
    name: "",
    address: "",
    pincode: "",
  });
  const [error, setError] = useState("");

  if (!isCartOpen) return null;

  const handleWhatsAppCheckout = (e) => {
    e.preventDefault();
    if (!customer.name.trim() || !customer.address.trim()) {
      setError("Kripya apna naam aur delivery address bharein.");
      return;
    }
    setError("");
    checkoutCartOnWhatsApp(cartItems, totalAmount, customer);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
      <div className="bg-[#FAF7F2] w-full max-w-md h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-amber-900/10 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#6B1D2F]" />
            <h3 className="font-serif text-lg font-bold text-stone-900">
              Your Jhumka Bag
            </h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-full hover:bg-stone-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 space-y-2">
              <p className="text-stone-500 text-sm">Aapka bag abhi khali hai.</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="text-sm font-semibold text-[#6B1D2F] underline cursor-pointer"
              >
                Jhumka Collection Dekhein
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white p-3 rounded-xl border border-amber-900/10 flex gap-3 items-center"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 rounded-lg object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-stone-900 truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-stone-500">Code: {item.id}</p>
                  <p className="text-sm font-bold text-[#6B1D2F] mt-1">
                    ₹{item.price * item.quantity}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-stone-400 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-1.5 bg-stone-100 rounded-lg px-1.5 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-0.5 hover:bg-white rounded cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-0.5 hover:bg-white rounded cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Customer Form + WhatsApp Order */}
        {cartItems.length > 0 && (
          <form
            onSubmit={handleWhatsAppCheckout}
            className="p-4 bg-white border-t border-amber-900/10 space-y-3"
          >
            <div className="flex justify-between items-center text-base font-bold">
              <span>Total Amount:</span>
              <span className="text-[#6B1D2F] text-lg">₹{totalAmount}</span>
            </div>

            <div className="space-y-2">
              <input
                type="text"
                placeholder="Aapka Poora Naam *"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#6B1D2F]"
              />
              <input
                type="text"
                placeholder="City / Full Delivery Address *"
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#6B1D2F]"
              />
              <input
                type="text"
                placeholder="Pincode (e.g. 201301)"
                value={customer.pincode}
                onChange={(e) =>
                  setCustomer({ ...customer, pincode: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-stone-300 rounded-lg focus:outline-none focus:border-[#6B1D2F]"
              />
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold py-3 rounded-xl text-sm transition cursor-pointer shadow-sm"
            >
              <MessageCircle className="w-5 h-5" />
              Place Order via WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}