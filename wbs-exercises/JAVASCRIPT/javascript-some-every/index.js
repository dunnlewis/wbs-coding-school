/* Instructions
Objective:
  Learn how to use the some and every methods to test whether some or all elements in an
  array pass the provided function's test in JavaScript.

Initialize an Array of Numbers
  Create an array called numbers containing the following values in order: 4, 8, 15, 16, 23, 42.
Use the some Method to Check for Numbers Greater Than 20
  Use the some method to check if there are any numbers in numbers that are greater than 20.
  Print the result to the console (should be true).
Use the every Method to Check for Numbers Less Than 50
  Use the every method to check if all numbers in numbers are less than 50.
  Print the result to the console (should be true).
Initialize an Array of Objects
  Create an array called students containing the following objects:
    { name: "Alice", age: 25, passed: true }
    { name: "Bob", age: 22, passed: false }
    { name: "Charlie", age: 27, passed: true }
    { name: "David", age: 20, passed: true }
Use the some Method to Check if Any Student Failed
  Use the some method to check if there are any students in students who have passed set to false.
  Print the result to the console (should be true).
Use the every Method to Check if All Students are Older Than 18
  Use the every method to check if all students in students are older than 18.
  Print the result to the console (should be true).
*/

// Run with:  node index.js
// Tip: both take a true/false callback and return a single BOOLEAN (not an array, not an element).
//      some  → true if AT LEAST ONE element passes   (like asking "is there any...?")
//      every → true only if ALL elements pass         (like asking "are they all...?")

// ─── 1. Initialize an Array of Numbers ─────────────────────────────────────
// TODO: create an array called numbers with 4, 8, 15, 16, 23, 42
const numbers =[4, 8, 15, 16, 23, 42];


// ─── 2. some: Any Number Greater Than 20? ──────────────────────────────────
console.log("─── 2. some: Any Number Greater Than 20? ──────────────────────────────────");
// TODO: const hasOver20 = numbers.some(...)

const hasOver20 = numbers.some((number) => number > 20);

// TODO: print the result (expect true)
console.log(hasOver20);


// ─── 3. every: All Numbers Less Than 50? ───────────────────────────────────
console.log("─── 3. every: All Numbers Less Than 50? ───────────────────────────────────");
// TODO: const allUnder50 = numbers.every(...)
const allUnder50 = numbers.every((number) => number <50);
// TODO: print the result (expect true)
console.log(allUnder50 );


// ─── 4. Initialize an Array of Objects ─────────────────────────────────────
// TODO: create an array called students with Alice, Bob, Charlie, David (name, age, passed)
const students = [
    { name: "Alice", age: 25, passed: true },
    { name: "Bob", age: 22, passed: false },
    { name: "Charlie", age: 27, passed: true },
    { name: "David", age: 20, passed: true },
];



// ─── 5. some: Did Any Student Fail? ────────────────────────────────────────
console.log("─── 5. some: Did Any Student Fail? ────────────────────────────────────────");
// TODO: const anyFailed = students.some(...)   (hint: passed is a boolean)
const anyFailed = students.some((student) => !student.passed);
// TODO: print the result (expect true)
console.log(anyFailed);


// ─── 6. every: All Students Older Than 18? ─────────────────────────────────
console.log("─── 6. every: All Students Older Than 18? ─────────────────────────────────");
// TODO: const allAdults = students.every(...)
const allAdults = students.every((student) => student.age > 18);
// TODO: print the result (expect true)
console.log(allAdults);