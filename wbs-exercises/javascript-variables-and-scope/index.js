/* Objective:
This exercise aims to familiarize you with different types of variable declarations in JavaScript
(var, let, and const) and understand their scopes—global, function, and block. You'll explore how var
behaves differently from let and const, especially in terms of redeclaration and scope leakage.

Background:
  var   – function scope (or global if declared outside any function). Can be re-declared and updated.
  let   – block scope. Cannot be re-declared in the same scope, but can be updated.
  const – block scope. Cannot be re-declared or updated. Great for arrays/objects whose contents
          change but whose reference does not.

Task:
Global and Function Scope with var:
  Declare a global variable using var and log it.
  Inside a function, declare another var variable with the same name but different value and log it within the function.
  Call your function.
  Log your global variable. Did it change? No! This is function scope!
Block Scope with let and const:
  Inside a block (use an if statement with a condition of true), declare variables using let and const.
  Try redeclaring them within the same block to observe errors.
  Try to log them inside and outside the if statement. What happens?
Redeclaration with var:
  Try to redeclare your original global variable with var within the if block, log it in and outside the statement.
  What happens?
Usage of const for Arrays and Objects:
  Declare an array and an object using const. Modify the contents of both and log their values before and after the changes.
  const is suggested for array and object declaration since it's only the contents that change but not the reference!

Discussion Points:
  Discuss why var might lead to unexpected results when used in blocks.
  Explain why let and const are generally safer to use for controlling scope.
  Consider the mutability of arrays and objects declared with const.
*/

// Run with:  node index.js

// ─── 1. Global and Function Scope with var ─────────────────────────────────
// TODO: declare a global var and log it

// TODO: write a function that declares a var with the SAME name, different value, and logs it

// TODO: call the function

// TODO: log the global var again. Did it change?


// ─── 2. Block Scope with let and const ─────────────────────────────────────
if (true) {
  // TODO: declare one variable with let and one with const

  // REDECLARATION TEST: write a line here that redeclares one of them, e.g. let sameName = "again";
  // Run it once and read the error. Then comment it out (//) and run again.
  // Note: this is a SyntaxError, so NOTHING in the file runs, not even section 1.


  // TODO: log both variables here (inside the block)

}

// TODO: log the let variable here (outside the block)
// Wrap it in try/catch so the error doesn't stop the rest of the file:
try {

} catch (err) {
  console.log("Outside the block:", err.message);
}
// TODO: do the same for the const variable



// ─── 3. Redeclaration with var ─────────────────────────────────────────────
if (true) {
  // TODO: redeclare your ORIGINAL global var (from section 1) with a new value, and log it

}
// TODO: log it again out here. Compare with what happened in section 1!


// ─── 4. const with Arrays and Objects ──────────────────────────────────────
// TODO: declare an array and an object with const, log them

// TODO: change their contents (e.g. push to the array, change/add an object property)

// TODO: log them again


// ─── Discussion ────────────────────────────────────────────────────────────
// Why might var lead to unexpected results when used in blocks?
//
// Why are let and const generally safer for controlling scope?
//
// Why can you change the contents of a const array/object, but not reassign it?
//
