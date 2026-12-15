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

// Render all products into the container
export const renderProducts = (products, container, onAdd) => {
  // TODO: loop over products and append a card for each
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
