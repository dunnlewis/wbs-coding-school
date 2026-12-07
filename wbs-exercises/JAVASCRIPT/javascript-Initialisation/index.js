/* Instructions
Objective:
  Learn how to initialize an array in JavaScript with different types of values,
  including numbers, strings, and booleans.

1. Initialize an Array:
     Create an array called myArray containing the following values in order:
     42, "Hello, world!", true, 3.14, "JavaScript".
2. Print the Array:
     Use console.log to print the array to the console.
3. Access Array Elements:
     Access and print each element of the array individually using its index.
     Bonus points if you use a for loop!
4. Modify an Array Element:
     Change the value of the second element (index 1) to "Changed value",
     and print the array again to see the change.
*/

// Run with:  node index.js


// ═══ 1. Initialize an Array ════════════════════════════════════════════════
console.log("═══ 1. Initialize an Array");
// TODO: const myArray = [ ... ];  ← 42, "Hello, world!", true, 3.14, "JavaScript"
const myArray= [42, "Hello, world!", true, 3.14, "JavaScript"];

// ═══ 2. Print the Array ════════════════════════════════════════════════════
console.log("═══ 2. Print the Array");
// TODO: console.log the whole array
console.log("myArray:", myArray);

// ═══ 3. Access Array Elements ══════════════════════════════════════════════
console.log("═══ 3. Access Array Elements");
// ─── By index ──────────────────────────────────────────────────────────────
console.log("─── By index ──────────────────────────────────────────────────────────────");
// TODO: log myArray[0], myArray[1] ... myArray[4] one at a time
console.log(myArray[0],myArray[1],myArray[2],myArray[3]);


// ─── Bonus: for loop ───────────────────────────────────────────────────────
console.log("─── Bonus: for loop ───────────────────────────────────────────────────────");
// TODO: for (let i = 0; i < ???; i++) { ... }
//       Tip: log the index AND the value, e.g. `Index 2: true`
for (let i= 0; i<myArray.length; i++){
     console.log(i, myArray[i]);    
}

// ═══ 4. Modify an Array Element ════════════════════════════════════════════
console.log("═══ 4. Modify an Array Element");
// TODO: set index 1 to "Changed value", then log the array again
myArray[1]= "Changed Value"
console.log(myArray);

