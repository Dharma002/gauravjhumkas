const SELLER_PHONE = "917302366146"; // Enter your 10-digit WhatsApp number with 91

export const orderSingleProductOnWhatsApp = (product) => {
  const message =
    `Hello Gaurav Jhumkas! I would like to order this jhumka:\n\n` +
    `*Product:* ${product.name}\n` +
    `*Code:* ${product.id}\n` +
    `*Price:* ₹${product.price}\n\n` +
    `Is this currently in stock?`;

  window.open(`https://wa.me/${SELLER_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
};

export const orderComboOnWhatsApp = (combo) => {
  const message =
    `Hello Gaurav Jhumkas! I would like to book this Combo Offer:\n\n` +
    `*Combo:* ${combo.title} (${combo.id})\n` +
    `*Offer Price:* ₹${combo.price}\n\n` +
    `Please share the booking details.`;

  window.open(`https://wa.me/${SELLER_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
};

export const checkoutCartOnWhatsApp = (cartItems, totalAmount, customer) => {
  const itemsList = cartItems
    .map(
      (item, index) =>
        `${index + 1}. *${item.name}* (${item.id}) x ${item.quantity} = ₹${
          item.price * item.quantity
        }`
    )
    .join("\n");

  const message =
    `Hello Gaurav Jhumkas! New Order:\n\n` +
    `*Order Summary:*\n${itemsList}\n\n` +
    `*Total Bill:* ₹${totalAmount}\n` +
    `------------------------\n` +
    `*Delivery Details:*\n` +
    `Name: ${customer.name}\n` +
    `Address: ${customer.address}\n` +
    `Pincode: ${customer.pincode}`;

  window.open(`https://wa.me/${SELLER_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
};

export const sendBulkInquiryOnWhatsApp = (details) => {
  const message =
    `Hello Gaurav Jhumkas! I would like to inquire about a Bulk / Wedding Order:\n\n` +
    `*Name:* ${details.name}\n` +
    `*Occasion:* ${details.occasion}\n` +
    `*Approx. Quantity:* ${details.quantity} pairs\n` +
    `*Budget per Pair:* ₹${details.budget}\n` +
    `*City & Date:* ${details.cityDate}\n` +
    `*Notes:* ${details.notes || "N/A"}`;

  window.open(`https://wa.me/${SELLER_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
};

export const openGeneralWhatsAppQuery = (customText) => {
  const message =
    customText || "Hello Gaurav Jhumkas! I would like to know more about your collection.";
  window.open(`https://wa.me/${SELLER_PHONE}?text=${encodeURIComponent(message)}`, "_blank");
};