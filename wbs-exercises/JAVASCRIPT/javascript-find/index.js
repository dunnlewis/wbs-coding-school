/* Instructions
Objective:
  Learn how to use the find method to locate the first element in an array that
  satisfies a provided condition in JavaScript.

Initialize an Array of Numbers
  Create an array called numbers containing the following values in order: 10, 20, 30, 40, 50.
Use the find Method to Locate a Number Greater Than 25
  Use the find method to locate the first number in numbers that is greater than 25.
  Print the found number to the console.
Initialize an Array of Objects
  Create an array called people containing the following objects:
    { name: "Alice", age: 25 }
    { name: "Bob", age: 30 }
    { name: "Charlie", age: 35 }
    { name: "David", age: 40 }
Use the find Method to Locate a Person Named "Charlie"
  Use the find method to locate the first object in people where the name property is "Charlie".
  Print the found object to the console.
*/

// Run with:  node index.js
// Tip: find takes a callback that returns true/false → array.find((item) => condition)
//      It returns the FIRST element where the condition is true — just one value, not an array.
//      If nothing matches, it returns undefined.


// ─── 1. Initialize an Array of Numbers ─────────────────────────────────────
// TODO: create an array called numbers with 10, 20, 30, 40, 50
const numbers =[10, 20, 30, 40, 50]


// ─── 2. First Number Greater Than 25 ───────────────────────────────────────
console.log("─── 2. First Number Greater Than 25 ───────────────────────────────────────");
// TODO: const found = numbers.find(...)
const found = numbers.find((number) => number > 25);
// TODO: print the found number

console.log(found);

// ─── 3. Initialize an Array of Objects ─────────────────────────────────────
// TODO: create an array called people with Alice (25), Bob (30), Charlie (35), David (40)
const people=[
    { name: "Alice", age: 25 },
    { name: "Bob", age: 30 },
    { name: "Charlie", age: 35 },
    { name: "David", age: 40 },
]


// ─── 4. Find the Person Named "Charlie" ────────────────────────────────────
console.log("─── 4. Find the Person Named \"Charlie\" ────────────────────────────────────");
// TODO: const charlie = people.find(...)   (hint: compare person.name to "Charlie")
const charlie = people.find((person) => person.name === "Charlie");
// TODO: print the found object
console.log(charlie);