/* Instructions
Objective:
  Learn how to use the join method in JavaScript to create a string from the
  elements of an array.

  You will be given an array of strings.
  Use the join method to create different strings by joining the array
  elements with various delimiters.
  Print the original array and the resulting strings to the console.

  Syntax: array.join(separator)
*/

// Run with:  node index.js


// ═══ Starting array ════════════════════════════════════════════════════════
// (Swap for the one your course gives you if it's different)
const words = ["Learning", "JavaScript", "is", "fun"];


// ═══ 1. Original array ═════════════════════════════════════════════════════
console.log("═══ 1. Original array");
// TODO: log words
console.log(words);


// ═══ 2. Joined strings ═════════════════════════════════════════════════════
console.log("═══ 2. Joined strings");
// ─── No argument ───────────────────────────────────────────────────────────
console.log("─── No argument ───────────────────────────────────────────────────────────");
// TODO: words.join() — what separator do you get by default?
console.log(words.join());

// ─── Space ─────────────────────────────────────────────────────────────────
console.log("─── Space ─────────────────────────────────────────────────────────────────");
// TODO: Expected: "Learning JavaScript is fun"
console.log(words.join(" "));

// ─── Empty string ──────────────────────────────────────────────────────────
console.log("─── Empty string ──────────────────────────────────────────────────────────");
// TODO: Expected: "LearningJavaScriptisfun"
console.log(words.join(""));

// ─── Your own delimiters ───────────────────────────────────────────────────
console.log("─── Your own delimiters ───────────────────────────────────────────────────");
// TODO: try a few more — e.g. " - ", " | ", "_", or even an emoji
console.log(words.join("-"));
console.log(words.join(","));
console.log(words.join("_"));
console.log(words.join("*"));

// ═══ 3. Is the original array affected? ════════════════════════════════════
console.log("═══ 3. Is the original array affected?");
// TODO: log words again and check
console.log(words);