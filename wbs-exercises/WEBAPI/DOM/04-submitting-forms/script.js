// DOM API practice — handling a form submission

// ─────────────────────────────────────────────
// Select elements
// ─────────────────────────────────────────────
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const output = document.querySelector("#output");

// ─────────────────────────────────────────────
// Style toggles (Tailwind classes)
// ─────────────────────────────────────────────
const ERROR_CLASSES = ["bg-red-600", "animate-pulse"];
const SUCCESS_CLASSES = ["bg-green-600"];

function showError(text) {
  output.classList.remove(...SUCCESS_CLASSES);
  output.classList.add(...ERROR_CLASSES);
  output.textContent = text;
}

function showSuccess(contentEl) {
  output.classList.remove(...ERROR_CLASSES);
  output.classList.add(...SUCCESS_CLASSES);
  output.replaceChildren(contentEl);
}

// ─────────────────────────────────────────────
// Submit handler
// ─────────────────────────────────────────────
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    message: messageInput.value.trim(),
  };

  // TODO: validation — if any field is empty, call showError(...) and return

  if (!data.name || !data.email || !data.message) {
    showError("Missing Content");

    // TODO: log `data` to the console
    console.log("Missing content");
  } else {
    // TODO: build a <ul> with one <li> per field

    const formlist = document.createElement("ul");

    const formContent = Object.entries(data);

    console.log(formContent[0][1]);
    formContent.forEach((el) => {
      console.log(el[0], el[1]);

      const formItems = document.createElement("li");
      formItems.textContent = el[0] + " : " + el[1];
      formItems.className = "form-list";
      formlist.append(formItems);

      Object.assign(formItems.style, {
        color: "#fff",
        padding: "0.15rem 1rem",
        fontSize: "0.8rem",
        marginBottom: "0.1rem",
        textAlign: "left",
      });
    });
    showSuccess(formlist);
  }
  // TODO: clear the form fields);
  nameInput.value = "";
  emailInput.value = "";
  messageInput.value = "";
});
