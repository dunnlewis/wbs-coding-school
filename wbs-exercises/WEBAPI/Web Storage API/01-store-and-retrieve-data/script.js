// ---- DOM references ----
const form = document.querySelector("form");
const input = document.querySelector("#userInput");
const list = document.querySelector("ul");
const reloadBtn = document.querySelector("#reload");

// ---- Storage helpers ----
const STORAGE_KEY = "quotes";

// Read the array back out of localStorage.
const getQuotes = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// TODO: save a new quote to localStorage.
const saveQuote = (quote) => {
  const myLocalArray = getQuotes();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...myLocalArray, quote]));
};

// ---- Rendering ----

// Create one <li> and put it at the top of the list
const addListItem = (quote) => {
  const li = document.createElement("li");
  li.textContent = quote;
  li.className = "p-2 border-b border-gray-300";
  list.prepend(li);
};

// ---- Events ----

// Store data + add to list on submit
form.addEventListener("submit", (e) => {
  e.preventDefault(); // stop the page from reloading

  const quote = input.value.trim();
  if (!quote) return alert("Please enter a quote first!");

  saveQuote(quote);
  addListItem(quote);
  form.reset();
});

// Populate the list from storage when the page loads
window.addEventListener("load", () => {
  [...getQuotes()].forEach(addListItem);
});

// Reload button
reloadBtn.addEventListener("click", () => location.reload());
