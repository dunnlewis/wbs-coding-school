// ---- DOM references ----
const form = document.querySelector("form");
const input = document.querySelector("#userInput");
const list = document.querySelector("ul");
const reloadBtn = document.querySelector("#reload");

const STORAGE_KEY = "tasks";

// ---- Storage helpers ----

// Read the array of task objects (or [] if nothing stored yet)
const getTasks = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

// Write the whole array back as a string
const setTasks = (tasks) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));

// Add a new task to the BEGINNING of the stored array
const saveTask = (task) => setTasks([task, ...getTasks()]);

// TODO: remove a task from localStorage by its id.
// - Get the current array with getTasks()
// - Use .filter to keep every task EXCEPT the one whose id matches
// - Save the filtered array back with setTasks()
const deleteTask = (id) => {
  const remaining = getTasks().filter((task) => task.id !== id);
  setTasks(remaining);
};

// Build a valid-CSS-selector id: "task-" + UUID without hyphens
const createId = () => `task-${crypto.randomUUID().replaceAll("-", "")}`;

// ---- Rendering  ----
const createListItem = ({ id, content }) => {
  const li = document.createElement("li");
  li.id = id;
  li.className =
    "flex items-center justify-between gap-2 p-2 border-b border-gray-300";

  const text = document.createElement("span");
  text.textContent = content;
  text.className = "break-all";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className =
    "shrink-0 px-3 py-1 text-sm font-semibold text-white rounded-full bg-red-500 " +
    "hover:bg-red-600 active:scale-95 shadow-sm hover:shadow-md transition";

  deleteBtn.addEventListener("click", () => {
    console.log(id);
    deleteTask(id); // remove from localStorage
    li.remove(); // remove from the DOM
  });

  li.append(text, deleteBtn);
  list.prepend(li); // newest on top
};

// ---- Events ----
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const content = input.value.trim();
  if (!content) return alert("Please enter a task first!");

  const task = { id: createId(), content };
  saveTask(task);
  createListItem(task);
  form.reset();
});

// Populate from storage on load. Stored array is newest-first and
// createListItem prepends, so iterate oldest -> newest.
window.addEventListener("load", () => {
  [...getTasks()].reverse().forEach(createListItem);
});

reloadBtn.addEventListener("click", () => location.reload());
