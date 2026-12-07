// DOM API practice — handling a form submission

// ─────────────────────────────────────────────
// Select elements
// ─────────────────────────────────────────────
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const output = document.querySelector('#output');

// ─────────────────────────────────────────────
// Style toggles (Tailwind classes)
// ─────────────────────────────────────────────
const ERROR_CLASSES = ['bg-red-600', 'animate-pulse'];
const SUCCESS_CLASSES = ['bg-green-600'];

function showError(text) {
  output.classList.remove(...SUCCESS_CLASSES);
  output.classList.add(...ERROR_CLASSES);
  output.textContent = text;
}

function showSuccess(contentEl) {
  output.classList.remove(...ERROR_CLASSES);
  output.classList.add(...SUCCESS_CLASSES);
  output.replaceChildren(contentEl); // clears old content, inserts the new
}

// ─────────────────────────────────────────────
// Submit handler
// ─────────────────────────────────────────────
form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
  };

  // TODO: validation — if any field is empty, call showError(...) and return

  // TODO: log `data` to the console

  // TODO: build a <ul> with one <li> per field (e.g. "name: Dunn")
  //       hint: Object.entries(data) gives you [key, value] pairs
  //       then call showSuccess(ul)

  // TODO: clear the form fields
});
