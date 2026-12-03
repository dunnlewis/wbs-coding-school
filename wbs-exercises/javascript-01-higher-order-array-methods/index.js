// =============================================================
// Higher-Order Functions & Array Methods — Practice Playground
// Run with:  node index.js
// =============================================================

// -------------------------------------------------------------
// PART 1 — First-class functions
// -------------------------------------------------------------

// 1a. A function stored in a variable (just like a number or string)
const greet = function (name) {
  return `Hello, ${name}!`;
};
console.log("1a:", greet("Dunn"));

// 1b. A function passed as an ARGUMENT to another function
function shout(text) {
  return text.toUpperCase() + "!!!";
}
function whisper(text) {
  return text.toLowerCase() + "...";
}
function speak(message, styleFn) {
  return styleFn(message); // we don't know which style — the caller decides
}
console.log("1b:", speak("Hello there", shout));
console.log("1b:", speak("Hello there", whisper));

// 1c. A function RETURNED from another function
function makeMultiplier(factor) {
  return function (number) {
    return number * factor; // "remembers" factor — this is a closure
  };
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log("1c:", double(5), triple(5)); // 10 15

// 1d. Functions inside an array / object
const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
};
console.log("1d:", operations.add(4, 2), operations.subtract(4, 2));

// YOUR TURN 1:
// Write makeGreeter(greeting) that returns a function taking a name.
//   const sayHi = makeGreeter("Hi");  sayHi("Ana") → "Hi, Ana!"
// const makeGreeter = ...

// -------------------------------------------------------------
// Sample data used for the rest of the file
// -------------------------------------------------------------
const numbers = [3, 8, 12, 5, 21, 6, 14];

const products = [
  { name: "Laptop", price: 1200, category: "tech", inStock: true },
  { name: "Mouse", price: 25, category: "tech", inStock: true },
  { name: "Desk", price: 300, category: "furniture", inStock: false },
  { name: "Chair", price: 150, category: "furniture", inStock: true },
  { name: "Monitor", price: 400, category: "tech", inStock: false },
  { name: "Lamp", price: 45, category: "furniture", inStock: true },
];

// -------------------------------------------------------------
// PART 2 — forEach: do something with each item (returns nothing)
// -------------------------------------------------------------
console.log("\n--- forEach ---");
products.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name} — €${product.price}`);
});

// YOUR TURN 2:
// Use forEach to log only the names of products that are NOT in stock.

// -------------------------------------------------------------
// PART 3 — map: transform every item → NEW array, same length
// -------------------------------------------------------------
console.log("\n--- map ---");
const doubled = numbers.map((n) => n * 2);
console.log("doubled:", doubled);

const productNames = products.map((p) => p.name);
console.log("names:", productNames);

// map returning objects (note the parentheses around the {})
const withTax = products.map((p) => ({ name: p.name, priceWithTax: p.price * 1.19 }));
console.log("with tax:", withTax);

// YOUR TURN 3:
// a) Make an array of strings like "Laptop (tech)".
// b) Make an array of prices rounded to whole euros after a 15% discount.

// -------------------------------------------------------------
// PART 4 — filter: keep items that pass a test → NEW array (maybe shorter)
// -------------------------------------------------------------
console.log("\n--- filter ---");
const evens = numbers.filter((n) => n % 2 === 0);
console.log("evens:", evens);

const available = products.filter((p) => p.inStock);
console.log("in stock:", available.map((p) => p.name));

const cheapTech = products.filter((p) => p.category === "tech" && p.price < 100);
console.log("cheap tech:", cheapTech);

// YOUR TURN 4:
// a) Numbers greater than 10.
// b) Furniture items that are in stock.

// -------------------------------------------------------------
// PART 5 — find / findIndex: get the FIRST match (not an array!)
// -------------------------------------------------------------
console.log("\n--- find / findIndex ---");
const firstBig = numbers.find((n) => n > 10);
console.log("first > 10:", firstBig); // 12

const desk = products.find((p) => p.name === "Desk");
console.log("desk:", desk);

const missing = products.find((p) => p.name === "Sofa");
console.log("sofa:", missing); // undefined — nothing matched

const chairIndex = products.findIndex((p) => p.name === "Chair");
console.log("chair index:", chairIndex); // 3  (-1 if not found)

// YOUR TURN 5:
// Find the first product that costs more than 350.

// -------------------------------------------------------------
// PART 6 — some / every: yes/no questions about the array
// -------------------------------------------------------------
console.log("\n--- some / every ---");
console.log("any out of stock?", products.some((p) => !p.inStock)); // true
console.log("all under €2000?", products.every((p) => p.price < 2000)); // true
console.log("all even?", numbers.every((n) => n % 2 === 0)); // false

// YOUR TURN 6:
// Is there ANY product in category "garden"? Are ALL product names longer than 3 letters?

// -------------------------------------------------------------
// PART 7 — reduce: boil the array down to ONE value
// -------------------------------------------------------------
console.log("\n--- reduce ---");
const sum = numbers.reduce((total, n) => total + n, 0);
console.log("sum:", sum);

const totalStockValue = products
  .filter((p) => p.inStock)
  .reduce((total, p) => total + p.price, 0);
console.log("value of stock:", totalStockValue);

// reduce can build objects too — count products per category
const countByCategory = products.reduce((counts, p) => {
  counts[p.category] = (counts[p.category] || 0) + 1;
  return counts; // ALWAYS return the accumulator!
}, {});
console.log("per category:", countByCategory);

// YOUR TURN 7:
// a) Find the biggest number in `numbers` using reduce (no Math.max!).
// b) Build an object { Laptop: 1200, Mouse: 25, ... } from products.

// -------------------------------------------------------------
// PART 8 — sort: reorder (careful: it CHANGES the original array!)
// -------------------------------------------------------------
console.log("\n--- sort ---");
console.log("default sort (surprise!):", [10, 1, 5, 100].sort()); // sorts as strings!

const ascending = [...numbers].sort((a, b) => a - b); // copy first with [...]
console.log("ascending:", ascending);
console.log("original untouched:", numbers);

const byPrice = [...products].sort((a, b) => b.price - a.price);
console.log("most expensive first:", byPrice.map((p) => p.name));

// YOUR TURN 8:
// Sort products alphabetically by name. Hint: a.name.localeCompare(b.name)

// -------------------------------------------------------------
// PART 9 — Chaining it all together
// -------------------------------------------------------------
console.log("\n--- chaining ---");
const report = products
  .filter((p) => p.inStock) // keep available
  .sort((a, b) => a.price - b.price) // cheapest first
  .map((p) => `${p.name}: €${p.price}`); // format
console.log(report);

// -------------------------------------------------------------
// BONUS CHALLENGE — write your OWN higher-order function
// -------------------------------------------------------------
// Build myMap(array, callback) that works like array.map,
// using a plain for loop inside. Then test:
//   myMap([1, 2, 3], (n) => n * 10)  → [10, 20, 30]
//
// function myMap(array, callback) {
//   // TODO
// }
