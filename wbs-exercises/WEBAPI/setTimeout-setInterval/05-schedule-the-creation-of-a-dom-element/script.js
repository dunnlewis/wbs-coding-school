// Show a promotion message 3 seconds after the page loads.

const messageContainer = document.querySelector("#message-container");
const promoClass = [
  "bg-green-600",
  "animate-pulse",
  "text-xl",
  "font-semibold",
  "px-2.5",
  "py-2.5",
  "rounded-full",
  "capitalize",
];
const showPromotion = (status) => {
  const promo = document.createElement("div");
  // TODO : style the promo with Tailwind classes
  promo.classList.add(...promoClass);
  promo.textContent = "Special Offer: Get 20% off your next purchase!";

  const show = status
    ? messageContainer.append(promo)
    : messageContainer.remove(promo);
};

setTimeout(showPromotion, 1000, true);
setTimeout(showPromotion, 8000, false);
