/* Instructions
Objective:
  Warm-up "cardio" covering variables, ES5 vs ES6 functions, arrays,
  objects, and looping over an array of objects.

Tasks:
  1. Variables (const & let)
  2. ES5 functions
  3. ES6 arrow functions
  4. Arrays
  5. Objects
  6. Array of objects + loop
*/

// Run with:  node index.js

// ═══ 1. Variables ══════════════════════════════════════════════════════════
console.log(" ═══ 1. Variables ══════════════════════════════════════════════════════════");

// Declare two variables, one with const and one with let
// Give each one any value you'd like (string, number, array, object, boolean)
const myNumber = 100;
let myName = "Dunn";

// Log the values of each one of them to the console
console.log("myNumber:", myNumber, "myName:", myName);


// ═══ 2. ES5 Functions ══════════════════════════════════════════════════════
console.log(" ═══ 2. ES5 Functions ══════════════════════════════════════════════════════");

// Create an ES5 function (function declaration or function expression) with
// no parameters that prints a string to the console. Then call it.

function coolFunc() {
  return `This is a cool function declaration`;
}

const exprFunc = (sum) => {
  return sum * sum;
};
console.log(exprFunc(5));

// Create an ES5 function that takes 2 parameters and **RETURNS** a string that
// includes those 2 parameters using template literal. Then log the value of
// that function to the console.

function square(num, mul = 5) {
  return num * mul;
}

console.log(square(50));


// ═══ 3. ES6 Arrow Functions ════════════════════════════════════════════════
console.log("═══ 3. ES6 Arrow Functions ════════════════════════════════════════════════");

// Transform the 2 ES5 functions from the previous exercises into ES6
// (arrow function)


const coolFunc_2 = () => {
  return `This is a cool function declaration`;
};


// ═══ 4. Arrays ═════════════════════════════════════════════════════════════
console.log("═══ 4. Arrays ═════════════════════════════════════════════════════════════");

// Create an array containing 5 elements.

const myArray = [2, 4, 6, 8, 10, 12];


// Log the first 2 values to the console

console.log(myArray[0], myArray[1]);


// Log the last element in the array to the console

console.log(myArray[myArray.length]);
// Log elements 3 and 4 in the array to the console

console.log(myArray[2], myArray[3]);


// ═══ 5. Objects ════════════════════════════════════════════════════════════
console.log("═══ 5. Objects ════════════════════════════════════════════════════════════");

// Create an object with the keys "name", "age", "occupation" and "hobbies"
// (hobbies should be an array)


// Log the name to the console


// Log the occupation and age to the console


// Log all the hobbies to the console


// Log only the first hobby to the console


// ═══ 6. Array of Objects ═══════════════════════════════════════════════════
console.log("═══ 6. Array of Objects ═══════════════════════════════════════════════════");

// Create an array containing 3 objects. The objects should have the same keys
// as the one in the previous exercise


// Loop through the array of objects and log all the names to the console

