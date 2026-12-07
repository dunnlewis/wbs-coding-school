/* Instructions
Objective:
  Learn how to use for and for...of loops to iterate over arrays of numbers
  and arrays of objects in JavaScript.

1. Initialize an Array of Numbers:
     Create an array called numberArray containing the following values in
     order: 10, 20, 30, 40, 50.
2. Iterate Over the Array with a for Loop:
     Use a for loop to iterate over numberArray and print each value to the
     console.
3. Iterate Over the Array with a for...of Loop:
     Use a for...of loop to iterate over numberArray and print each value to
     the console.
*/

// Run with:  node index.js


// ═══ 1. Initialize an Array of Numbers ═════════════════════════════════════
console.log("═══ 1. Initialize an Array of Numbers");
// TODO: const numberArray = [ ... ]; 
const numberArray = [10, 20, 30, 40, 50 ]; 


// ═══ 2. for loop ═══════════════════════════════════════════════════════════
console.log("═══ 2. for loop");
// TODO: for (let i = 0; i < ???; i++) { ... }
for (let i=0; i< numberArray.length;i++){
     console.log(" ← ",numberArray[i]);    
}

// ═══ 3. for...of loop ══════════════════════════════════════════════════════
console.log("═══ 3. for...of loop");
// TODO: for (const ??? of numberArray) { ... }
for (const num of numberArray){
     
     console.log(num);
     
}

// ═══ Bonus: Array of Objects ═══════════════════════════════════════════════
// The objective mentions arrays of objects
console.log("═══ Bonus: Array of Objects");
const people = [
  { name: "Ada", age: 36 },
  { name: "Linus", age: 28 },
  { name: "Grace", age: 45 },
];
// TODO: loop over people (either loop type) and print something like:
for (const pps of people ){
console.log(pps.name ,"is",pps.age,"years old");
}