// You can work here or download the template
// Array of 10 random tasks as strings
const tasks = [
  "Complete the project",
  "Attend the meeting",
  "Write a report",
  "Review the code",
  "Fix the bugs",
  "Update the documentation",
  "Plan the next sprint",
  "Conduct user testing",
  "Optimize the performance",
  "Design",
];
// Helper: create an element with an optional class and text
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}
// ─────────────────────────────────────────────
// Select elements
// ─────────────────────────────────────────────
const addItemBtn = document.querySelector("#add-item-btn");
const alertBtn = document.querySelector("#alert-btn");
const consoleBtn = document.querySelector("#console-btn");
const itemList = document.querySelector("#item-list");

// ─────────────────────────────────────────────
// Button 1 — add a random task to the list
// ─────────────────────────────────────────────
addItemBtn.addEventListener("click", () => {
  // TODO: pick a random task from `tasks`
  const selectedText = tasks[Math.floor(Math.random() * tasks.length)];
  // TODO: create an <li> with that text and append it to itemList
  const tasklist = createEl("li", "tasklist", selectedText);
  itemList.append(tasklist);
  //console.log(tasklist);
  // TODO: scroll itemList so the newest <li> is visible
  tasklist.scrollIntoView({ behavior: "smooth", block: "nearest" });
  /* itemList.scrollTop = itemList.scrollHeight; */
});

// ─────────────────────────────────────────────
// Button 2 — alert
// ─────────────────────────────────────────────
alertBtn.addEventListener("click", () => {
  alert("Hello from the alert button! ☕");
});

// ─────────────────────────────────────────────
// Button 3 — console
// ─────────────────────────────────────────────
consoleBtn.addEventListener("click", () => {
  console.log("Console button clicked at", new Date().toLocaleTimeString());
});

// ─────────────────────────────────────────────
// Question: addEventListener vs onclick?
// ─────────────────────────────────────────────
// TODO: write your answer here — try it out first:
consoleBtn.onclick = () => console.log("A");
//consoleBtn.onclick = () => console.log("B");
// Click the button. What gets logged:
("Console button clicked at 5:50:40 PM  A");