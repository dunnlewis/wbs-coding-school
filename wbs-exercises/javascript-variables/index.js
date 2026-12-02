/* Instructions
Declare Variables with let and const:

Use let to declare a variable named age and assign it the value 25.
Use const to declare a variable named birthYear and assign it the value 1999.
Use let to declare a variable named name and assign it the value "John Doe".
Use const to declare a variable named isStudent and assign it the value true.

Reassign Values:
Reassign the value of age to 26.
Reassign the value of name to "Jane Doe".
Try to reassign the value of birthYear to 2000 and observe what happens.
Try to reassign the value of isStudent to false and observe what happens.

Print Variables:
Use console.log to print the values of age, birthYear, name, and isStudent.
Create and Modify a New Variable:
Use let to declare a variable named favoriteColor and assign it the value "blue".
Print the value of favoriteColor.
Reassign the value of favoriteColor to "green".
Print the new value of favoriteColor.
 */

// Run with:  node index.js

// ─── 1. Declare Variables with let and const ───────────────────────────────
// TODO: declare age, birthYear, name, isStudent

let age = 25
let birthYear =2011
const name = "Ben"
let isStudent = true



// ─── 2. Reassign Values ────────────────────────────────────────────────────
// TODO: reassign age to 26 and name to "Jane Doe"


// Reassigning a const throws a TypeError, which would stop the whole script.
// Wrapping each attempt in try/catch lets you SEE the error and keep going.
try {
  // TODO: try to reassign birthYear to 2000

} catch (err) {
  console.log("birthYear error:", err.message);
}

try {
  // TODO: try to reassign isStudent to false

} catch (err) {
  console.log("isStudent error:", err.message);
}

// ─── 3. Print Variables ────────────────────────────────────────────────────
// TODO: console.log age, birthYear, name, isStudent


// ─── 4. Create and Modify a New Variable ───────────────────────────────────
// TODO: let favoriteColor = "blue", print it, reassign to "green", print again

