/* Instructions
Objective:
  Learn how to use the slice method in JavaScript to extract portions of an
  array without modifying the original array.

  You will be given an array.
  Use the slice method to extract different portions of the array.
  Print the original array and the sliced portions to the console.
  Is the original array affected?

  Syntax: array.slice(start, end)   ← end is NOT included
*/

// Run with:  node index.js


// ═══ Starting array ════════════════════════════════════════════════════════
// (Swap for the one your course gives you if it's different)
const fruits = ["apple", "banana", "cherry", "date", "elderberry", "fig"];




// ═══ 1. Original array ═════════════════════════════════════════════════════
console.log("═══ 1. Original array");
// TODO: log fruits
console.log(fruits);


// ═══ 2. Slices ═════════════════════════════════════════════════════════════
console.log("═══ 2. Slices");
// ─── A middle chunk ────────────────────────────────────────────────────────
console.log("─── A middle chunk ────────────────────────────────────────────────────────");
// TODO: slice out ["banana", "cherry", "date"]
console.log(fruits.slice(1,3));

// ─── From an index to the end ──────────────────────────────────────────────
console.log("─── From an index to the end ──────────────────────────────────────────────");
// TODO: slice out ["date", "elderberry", "fig"] using only ONE argument
console.log(fruits.slice(3,5));

// ─── The last two (negative index) ─────────────────────────────────────────
console.log("─── The last two (negative index) ─────────────────────────────────────────");
// TODO: slice out ["elderberry", "fig"] using a negative number
console.log(fruits.slice(-2));

// ─── A full copy ───────────────────────────────────────────────────────────
console.log("─── A full copy ───────────────────────────────────────────────────────────");
// TODO: copy the whole array with no arguments
console.log(fruits);

// ═══ 3. Is the original array affected? ════════════════════════════════════
console.log("═══ 3. Is the original array affected?");
// TODO: log fruits again and compare with section 1
// Answer: No, because of the const
//
