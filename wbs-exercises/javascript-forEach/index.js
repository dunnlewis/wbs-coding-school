/* Instructions
Objective:
  Learn how to use the forEach method to iterate over an array in JavaScript.
  This exercise will involve creating a simple array and performing operations on each element.

Initialize an Array of Numbers
  Create an array called numbers containing the following values in order: 1, 2, 3, 4, 5.
Use the forEach Method to Print Each Number
  Use the forEach method to iterate over numbers and print each number to the console.
Use the forEach Method to Calculate the Sum of the Numbers
  Initialize a variable sum to 0.
  Use the forEach method to iterate over numbers, adding each number to sum.
  Print the final value of sum to the console.
Use the forEach Method to Create a New Array with Squared Values
  Create an empty array called squaredNumbers.
  Use the forEach method to iterate over numbers, squaring each number and adding
  the squared value to squaredNumbers.
  Print the squaredNumbers array to the console.
*/

// Run with:  node index.js
// Tip: forEach takes a callback → array.forEach((item) => { ... })
//      The callback runs once per element. forEach itself always returns undefined.

// ─── 1. Initialize an Array of Numbers ─────────────────────────────────────
// TODO: create an array called numbers with 1, 2, 3, 4, 5
const numbers =[1, 2, 3, 4, 5]


// ─── 2. Print Each Number ──────────────────────────────────────────────────
console.log("─── 2. Print Each Number ──────────────────────────────────────────────────");
// TODO: use numbers.forEach(...) to console.log each number
numbers.forEach((number, index) => {
  console.log(`Index ${index}: ${number}`);
});


// ─── 3. Sum of the Numbers ─────────────────────────────────────────────────
console.log("─── 3. Sum of the Numbers ─────────────────────────────────────────────────");
// TODO: create a variable sum set to 0 
let sum=0
// TODO: use forEach to add each number to sum
numbers.forEach((number, index) => {
    sum=sum+number
});
// TODO: print the final sum (outside the forEach!)
  console.log(`Sum: ${sum}`);


// ─── 4. New Array with Squared Values ──────────────────────────────────────
console.log("─── 4. New Array with Squared Values ──────────────────────────────────────");
// TODO: create an empty array called squaredNumbers
const squaredNumbers=[]
// TODO: use forEach to square each number and push it into squaredNumbers
numbers.forEach((number, index) => {
 squaredNumbers.push(number*number)
});

// TODO: print squaredNumbers
console.log(squaredNumbers);