import { getCart, setCart, addToCart } from "./modules/storage.js";
import { fetchProducts } from "./modules/network.js";
import {
  renderProducts,
  updateCartCount,
  createFilterControls,
  getUniqueCategories,
  filterProductsByCategory,
  sortProductsByPrice,
  searchProductsByTitle,
  getPriceRange,
  getAverageRating,
  renderCartItems,
  updateCartTotal,
} from "./modules/ui.js";

const container = document.getElementById("product-container");
const filterButtons = document.getElementById("filterButtons");

const handleAdd = (product) => {
  // TODO: addToCart(product), then update the cart count
  addToCart(product);
  const cart = getCart();
  updateCartCount(cart.length);
};

const viewCartButton = document.getElementById("view-cart-button");
const clearCartButton = document.getElementById("clear-cart-button");
const cartDialog = document.getElementById("Cart-dialog");
const cartList = document.getElementById("Cart-results");
const cartTotal = document.getElementById("cart-total");
const cartMessage = document.getElementById("Cart-message");

// Re-draw everything cart-related from what's in localStorage
const refreshCart = () => {
  const cart = getCart();
  renderCartItems(cart, cartList, handleRemove);
  updateCartTotal(cart, cartTotal);
  updateCartCount(cart.length);
  cartMessage.textContent = cart.length === 0 ? "Your cart is empty." : "";
};

// createCartItem passes the whole product, so remove ONE matching item
const handleRemove = (product) => {
  const cart = getCart();
  const index = cart.findIndex((item) => item.id === product.id);
  if (index !== -1) cart.splice(index, 1);
  setCart(cart);
  refreshCart();
};

viewCartButton.addEventListener("click", () => {
  refreshCart();
  cartDialog.showModal();
});

clearCartButton.addEventListener("click", () => {
  setCart([]);
  refreshCart();
});

const init = async () => {
  // TODO: show the current cart count, fetch products, render them
  const cart = getCart();
  updateCartCount(cart.length);
  const products = await fetchProducts();
  renderProducts(products, container, handleAdd);
  // Build filter buttons from the categories in the data
  const categories = ["all", ...getUniqueCategories(products)];

  const handleFilterChange = (category) => {
    const filtered =
      category === "all"
        ? products
        : filterProductsByCategory(products, category);
    renderProducts(filtered, container, handleAdd);
  };

  filterButtons.append(createFilterControls(categories, handleFilterChange));
};
init();
