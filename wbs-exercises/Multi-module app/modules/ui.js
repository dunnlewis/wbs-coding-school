// DOM helpers: create and update elements

// Build one product card. Call onAdd(product) when its button is clicked.
export const createProductCard = (product, onAdd) => {
  const card = document.createElement("div");

  // Product Card Html
  card.innerHTML = `<!-- Card Container -->
  <div class="h-full flex flex-col bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">

    <!-- Card Image -->
    <img class="w-full h-48 object-contain p-4 bg-white" src="${product.image}" alt="${product.title}">

    <!-- Card Content -->
    <div class="p-6 flex flex-col flex-1">
      <!-- Category Tag -->
      <div class="flex gap-2 mb-2">
        <span class="inline-block bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-0.5 rounded-full capitalize">${product.category}</span>
      </div>

      <!-- Title -->
      <h2 class="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
        ${product.title}
      </h2>

      <!-- Rating -->
      <p class="text-sm text-amber-600 mb-2">
        ★ ${product.rating.rate} <span class="text-gray-500">(${product.rating.count} reviews)</span>
      </p>

      <!-- Description -->
      <p class="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
        ${product.description}
      </p>

      <!-- Price + Button (mt-auto pins this row to the bottom of the card) -->
      <div class="mt-auto flex items-center justify-between">
        <span class="text-xl font-bold text-gray-900">$${product.price.toFixed(2)}</span>
        <button class="add-btn bg-slate-900 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-slate-700">
          Add to cart
        </button>
      </div>
    </div>

  </div>`;

  card
    .querySelector(".add-btn")
    .addEventListener("click", () => onAdd(product));
  return card;
};

// createCartItem: Build one cart item. Call onRemove(product) when its button is clicked.
export const createCartItem = (product, onRemove) => {
  const li = document.createElement("li");
  li.className =
    "flex items-center justify-between py-2 border-b border-gray-200";

  li.innerHTML = `
    <div class="flex items-center gap-4">
      <img class="w-12 h-12 object-contain" src="${product.image}" alt="${product.title}">
      <div>
        <h3 class="text-sm font-semibold text-gray-900">${product.title}</h3>
        <p class="text-sm text-gray-500">$${product.price.toFixed(2)}</p>
      </div>
    </div>
    <button class="remove-btn bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded hover:bg-red-600">
      Remove
    </button>
  `;

  li.querySelector(".remove-btn").addEventListener("click", () =>
    onRemove(product),
  );
  return li;
};

export const renderCartItems = (cart, container, onRemove) => {
  container.innerHTML = "";
  cart.forEach((product) => {
    const item = createCartItem(product, onRemove);
    container.append(item);
  });
};

export const updateCartTotal = (cart, totalElement) => {
  const total = cart.reduce((sum, product) => sum + product.price, 0);
  totalElement.textContent = `$${total.toFixed(2)}`;
};

// Product filter Html
export const createFilterControls = (categories, onFilterChange) => {
  const filterContainer = document.createElement("div");
  filterContainer.className = "flex gap-2 mb-4";

  // Create a button for each category
  categories.forEach((category) => {
    const button = document.createElement("button");
    button.textContent = category;
    button.className =
      "bg-slate-100 text-slate-800 text-sm font-semibold px-3 py-1 rounded-full hover:bg-slate-200";
    button.addEventListener("click", () => onFilterChange(category));
    filterContainer.appendChild(button);
  });

  return filterContainer;
};

// Render all products into the container
export const renderProducts = (products, container, onAdd) => {
  // TODO: loop over products and append a card for each
  container.innerHTML = "";
  for (const product of products) {
    const card = createProductCard(product, onAdd);
    container.append(card);
  }
};

// Show how many items are in the cart
export const updateCartCount = (count) => {
  // TODO: set the text of #cart-count
  const cartCount = document.getElementById("cart-count");
  cartCount.textContent = count;
};

//Filter products by category and return a new array
export const filterProductsByCategory = (products, category) => {
  return products.filter((product) => product.category === category);
};

export const sortProductsByPrice = (products, ascending = true) => {
  return products.sort((a, b) => {
    if (ascending) {
      return a.price - b.price;
    } else {
      return b.price - a.price;
    }
  });
};

export const searchProductsByTitle = (products, searchTerm) => {
  const lowerCaseSearchTerm = searchTerm.toLowerCase();
  return products.filter((product) =>
    product.title.toLowerCase().includes(lowerCaseSearchTerm),
  );
};
export const getUniqueCategories = (products) => {
  const categories = products.map((product) => product.category);
  return [...new Set(categories)];
};

export const getPriceRange = (products) => {
  const prices = products.map((product) => product.price);
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  return { min: minPrice, max: maxPrice };
};

export const getAverageRating = (products) => {
  const totalRating = products.reduce(
    (sum, product) => sum + product.rating.rate,
    0,
  );
  return totalRating / products.length;
};

export const getTotalCartValue = (cart) => {
  return cart.reduce((total, product) => total + product.price, 0);
};
export const getProductsByRating = (products, minRating) => {
  return products.filter((product) => product.rating.rate >= minRating);
};
