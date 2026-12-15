// Fetch helpers for https://fakestoreapi.com/docs
const API_URL = "https://fakestoreapi.com/products/";

// Fetch all products and return them as an array (throws on HTTP errors)
export const fetchProducts = async () => {
  // TODO: fetch(API_URL), check res.ok, return res.json()
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const products = await res.json();
    console.log(products);
    return products;
  } catch (error) {
    console.error(error);
  }
};
