import { getCart, addToCart } from "./modules/storage.js";
import { fetchProducts } from "./modules/network.js";
import { renderProducts, updateCartCount } from "./modules/ui.js";

const container = document.getElementById("product-container");

const handleAdd = (product) => {
  // TODO: addToCart(product), then update the cart count
  addToCart(product);
  const cart = getCart();
  updateCartCount(cart.length);
};

const init = async () => {
  // TODO: show the current cart count, fetch products, render them
  const cart = getCart();
  updateCartCount(cart.length);
  const products = await fetchProducts();
  renderProducts(products, container, handleAdd);
};

init();
