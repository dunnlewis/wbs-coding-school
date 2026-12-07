/* Instructions
Objective:
  Learn how to use the filter method to create a new array with all elements that pass
  the test implemented by the provided function in JavaScript.

Initialize an Array of Numbers
  Create an array called numbers containing the following values in order: 5, 10, 15, 20, 25, 30.
Use the filter Method to Create a New Array with Numbers Greater Than 15
  Use the filter method to create a new array called numbersGreaterThan15 containing all
  numbers from numbers that are greater than 15.
  Print the numbersGreaterThan15 array to the console.
Initialize an Array of Objects
  Create an array called students containing the following objects:
    { name: "Alice", grade: 85 }
    { name: "Bob", grade: 92 }
    { name: "Charlie", grade: 78 }
    { name: "David", grade: 88 }
    { name: "Eve", grade: 95 }
Use the filter Method to Create a New Array with Students Who Scored Above 80
  Use the filter method to create a new array called studentsAbove80 containing all
  students from students who scored above 80.
  Print the studentsAbove80 array to the console.
*/

// Run with:  node index.js
// Tip: filter takes a callback that returns true/false → array.filter((item) => condition)
//      It returns a NEW array with EVERY element where the condition is true.
//      If nothing matches, you get an empty array [] (not undefined like find).

// ─── 1. Initialize an Array of Numbers ─────────────────────────────────────
// TODO: create an array called numbers with 5, 10, 15, 20, 25, 30
const numbers = [5, 10, 15, 20, 25, 30];


// ─── 2. Numbers Greater Than 15 ────────────────────────────────────────────
console.log("─── 2. Numbers Greater Than 15 ────────────────────────────────────────────");
// TODO: const numbersGreaterThan15 = numbers.filter(...)
const numbersGreaterThan15 = numbers.filter((number) => number > 15);
// TODO: print numbersGreaterThan15
console.log(numbersGreaterThan15);


// ─── 3. Initialize an Array of Objects ─────────────────────────────────────
// TODO: create an array called students with Alice (85), Bob (92), Charlie (78), David (88), Eve (95)
const students=[
        { name: "Alice", grade: 85 },
    { name: "Bob", grade: 92 },
    { name: "Charlie", grade: 78 },
    { name: "David", grade: 88 },
    { name: "Eve", grade: 95 },
];


// ─── 4. Students Who Scored Above 80 ───────────────────────────────────────
console.log("─── 4. Students Who Scored Above 80 ───────────────────────────────────────");
// TODO: const studentsAbove80 = students.filter(...)   (hint: student.grade)
const studentsAbove80 = students.filter((student) => student.grade > 80);


// TODO: print studentsAbove80
console.log(studentsAbove80);