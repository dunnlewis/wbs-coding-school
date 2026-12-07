/* Instructions
Objective:
  Write JavaScript code to count animals in a zoo. You will use different
  types of loops to count the same list of animals, helping you understand
  the nuances and applications of each loop type.

Tasks:
  1. Use a for loop to count the total number of animals.
  2. Use a while loop to count animals whose names have five or more letters.
     You can check the length of a string.
  3. Use a do...while loop to count animals until you encounter an animal
     whose name starts with 'm'.

  Yes, yes, we could do this with array methods! But those declarative
  approaches use these basic loop constructs under the hood! So we better
  learn them! 😊
*/

// Run with:  node index.js

// ═══ The zoo ═══════════════════════════════════════════════════════════════
const animals = [
  "lion",
  "tiger",
  "bear",
  "elephant",
  "zebra",
  "giraffe",
  "monkey",
  "owl",
  "panda",
  "kangaroo",
  "fox",
];

// ═══ 1. for loop — total number of animals ═════════════════════════════════
console.log("═══ 1. for loop — total number of animals");
// TODO: start a counter at 0, add 1 for every animal, then log it
//       (no cheating with animals.length as the answer — use it only in the condition!)
//       Expected: 11

let animalsCount = 1;
for (let i = 1; i < animals.length; i++) {
  animalsCount++;
}
console.log(animalsCount);

// ═══ 2. while loop — names with 5+ letters ═════════════════════════════════
console.log("═══ 2. while loop — names with 5+ letters");
// TODO: you'll need TWO variables here: an index AND a counter
let index = 1;
let longNames = 5;
const limit = 3; 

while (index < limit) {
  if (index) {
    longNames++;
  }
  index++;
}
console.log(longNames); // 7

// ═══ 3. do...while loop — count until an 'm' animal ════════════════════════
console.log("═══ 3. do...while loop — count until an 'm' animal");
// TODO: count animals up to (but not including) the first name starting with "m"
//       Tip: "monkey"[0] or "monkey".startsWith("m")
//       Expected: 6
do {
  
} while (condition);