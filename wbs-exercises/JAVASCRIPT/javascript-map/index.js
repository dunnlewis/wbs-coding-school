/* Instructions
Objective:
  Learn how to use the map method to create a new array by transforming each element
  of an existing array in JavaScript. Unlike forEach, map returns a new array.

Initialize an Array of Numbers
  Create an array called numbers containing the following values in order: 1, 2, 3, 4, 5.
Use the map Method to Create a New Array with Doubled Values
  Use the map method to create a new array called doubledNumbers where each value is
  double the corresponding value in numbers.
  Print the doubledNumbers array to the console.
Use the map Method to Create a New Array of Strings
  Use the map method to create a new array called stringNumbers where each value is the
  corresponding number in numbers converted to a string with the prefix "Number: ".
  Print the stringNumbers array to the console.
Use the map Method to Create a New Array of Objects
  Use the map method to create a new array called numberObjects where each value is an
  object with the properties original (the original number) and squared (the square of the number).
  Print the numberObjects array to the console.
*/

// Run with:  node index.js
// Tip: map takes a callback and RETURNS a new array → const result = array.map((item) => newValue)
//      Whatever the callback returns becomes the element in the new array.
//      The original array is NOT changed.

// ─── 1. Initialize an Array of Numbers ─────────────────────────────────────
// TODO: create an array called numbers with 1, 2, 3, 4, 5
const numbers =[1, 2, 3, 4, 5]


// ─── 2. Doubled Values ─────────────────────────────────────────────────────
console.log("─── 2. Doubled Values ─────────────────────────────────────────────────────");
// TODO: const doubledNumbers = numbers.map(...)
const doubledNumbers = numbers.map((number) => number * 2);
// TODO: print doubledNumbers
console.log(doubledNumbers);


// ─── 3. Array of Strings ───────────────────────────────────────────────────
console.log("─── 3. Array of Strings ───────────────────────────────────────────────────");
// TODO: const stringNumbers = numbers.map(...)  → "Number: 1", "Number: 2", ...
const stringNumbers = numbers.map((number) => `Number: ${number}`);


// TODO: print stringNumbers
console.log(stringNumbers);


// ─── 4. Array of Objects ───────────────────────────────────────────────────
console.log("─── 4. Array of Objects ───────────────────────────────────────────────────");
// TODO: const numberObjects = numbers.map(...)  → { original: 1, squared: 1 }, ...
// Careful: returning an object from a one-line arrow needs extra parentheses — why?
const numberObjects = numbers.map((number) => ({ original: number, squared: number * number }));

// TODO: print numberObjects
console.log(numberObjects);