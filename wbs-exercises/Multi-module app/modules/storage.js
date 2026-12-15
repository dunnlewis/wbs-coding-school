// localStorage helpers for the cart (an array of products)
const CART_KEY = "cart";

// Read the cart array (or [] if nothing stored yet)
export const getCart = () => {
  // TODO: JSON.parse(localStorage.getItem(CART_KEY)) || []
  return JSON.parse(localStorage.getItem(CART_KEY)) || [];
};

// Write the whole cart array back as a string
export const setCart = (cart) => {
  // TODO: localStorage.setItem(CART_KEY, JSON.stringify(cart))
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

// Add a product to the cart and save it
export const addToCart = (product) => {
  // TODO: get the cart, add the product, save it with setCart()
  const cart = getCart();
  cart.push(product);
  setCart(cart);
};
