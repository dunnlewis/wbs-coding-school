/* Instructions
Addition with Mixed Types
  Create a variable that stores a number.
  Create a variable that stores a string representation of a number.
  Add these two variables and print the result.
  Explain the output.
Subtraction with Mixed Types
  Using the same string and number variables, subtract the string from the number and print the result.
  Explain why the output differs from the addition.
Multiplication with a String
  Multiply the string variable by a new number and print the result.
Division by a String
  Divide a number by the string variable and print the result.
Modulus Operation
  Use modulus on two number variables and print the result.
  Change one of the numbers to a string and perform the modulus operation again. Print the result.
Perform a Series of Numeric Operations
  Define several new numeric variables.
  Perform and print the result of each operation: addition, subtraction, multiplication, division, and modulus.
  For each operation, include at least one example that uses more than two numbers.
Notes:
  Consider what happens when operations are performed on different data types.
  JavaScript performs type coercion in certain operations. Reflect on how this affects the results.
*/

// Run with:  node index.js
// Tip: console.log(typeof someValue) tells you if a result is a "number" or "string".

// ─── 1. Addition with Mixed Types ──────────────────────────────────────────
// TODO: one variable holding a number, one holding a string like "5"
// TODO: add them and print the result (and its typeof)

let num =5
let numStr= "50"

console.log(typeof num);
console.log(typeof numStr);
console.log("1. Addition:",num + numStr);



// ─── 2. Subtraction with Mixed Types ───────────────────────────────────────
// TODO: subtract the string from the number and print the result
console.log("─── 2. Subtraction with Mixed Types ───────────────────────────────────────");
console.log("2. Subtraction:",numStr-num);


// ─── 3. Multiplication with a String ───────────────────────────────────────
// TODO: multiply the string variable by a new number and print the result
console.log("─── 3. Multiplication with a String ───────────────────────────────────────");
console.log("3. Multiplication:",numStr *10);

// ─── 4. Division by a String ───────────────────────────────────────────────
// TODO: divide a number by the string variable and print the result
console.log("─── 4. Division by a String ───────────────────────────────────────────────");
console.log("4. Division :",numStr /10);

// ─── 5. Modulus Operation ──────────────────────────────────────────────────
// TODO: modulus with two numbers, print the result
console.log("─── 5. Modulus Operation ──────────────────────────────────────────────────");
console.log("5. Modulus:",numStr %3);

// TODO: same thing, but one of them is a string, print the result
console.log("5. Modulus String:",numStr %"3");

// ─── 6. Series of Numeric Operations ───────────────────────────────────────
// TODO: define several new numeric variables
console.log(" ─── 6. Series of Numeric Operations ───────────────────────────────────────");
const num1=23
const num2=43
const num3=14

// TODO: addition       (one example with 3+ numbers)
console.log("addition:", num1 + num2 + num3);

// TODO: subtraction    (one example with 3+ numbers)
console.log("subtraction :", num2 + num1 + num3);

// TODO: multiplication (one example with 3+ numbers)
console.log("multiplication:", num1 * num2 * num3);

// TODO: division       (one example with 3+ numbers)
console.log("division :", (num2 / num1) / num3);

// TODO: modulus        (one example with 3+ numbers)
console.log("modulus:", ( num2 % num2 )% num3);
