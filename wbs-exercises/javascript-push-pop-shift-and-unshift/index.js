/* Instructions
Objective:
  Learn how to use the .push, .pop, .shift, and .unshift methods to manipulate
  arrays in JavaScript.

1. Initialize an Array:
     Create an array called myArray containing the following values in order:
     1, 2, 3, 4, 5.
2. Add Elements to the End of the Array:
     Use the .push method to add the values 6 and 7 to the end of the array.
     Print the array to the console.
3. Remove the Last Element from the Array:
     Use the .pop method to remove the last element of the array.
     Print the array to the console.
4. Remove the First Element from the Array:
     Use the .shift method to remove the first element of the array.
     Print the array to the console.
5. Add Elements to the Beginning of the Array:
     Use the .unshift method to add the values 0 and 1 to the beginning of the array.
     Print the array to the console.
*/

// Run with:  node index.js


// ═══ 1. Initialize an Array ════════════════════════════════════════════════
console.log("═══ 1. Initialize an Array");
// TODO: const myArray = [ ... ];  ← 1, 2, 3, 4, 5
const myArray=[1,2,3,4,5]

// ═══ 2. .push — add to the END ═════════════════════════════════════════════
console.log("═══ 2. .push — add to the END");
// TODO: push 6 and 7, then log the array
myArray.push(6,7)
console.log(myArray);


// ═══ 3. .pop — remove from the END ═════════════════════════════════════════
console.log("═══ 3. .pop — remove from the END");
// TODO: pop the last element, then log the array
myArray.pop()
console.log(myArray);


// ═══ 4. .shift — remove from the START ═════════════════════════════════════
console.log("═══ 4. .shift — remove from the START");
// TODO: shift the first element, then log the array
myArray.shift(1)
console.log(myArray);

// ═══ 5. .unshift — add to the START ════════════════════════════════════════
console.log("═══ 5. .unshift — add to the START");
// TODO: unshift 0 and 1, then log the array
myArray.unshift(-1,0)
console.log(myArray);