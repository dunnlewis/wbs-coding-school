/* Instructions
Objective:
  Learn how to use the splice and toSpliced methods in JavaScript to
  manipulate arrays.

1. Remove the element at index 2 and add 35 and 36:
     The splice method can be used to remove elements, add elements, or both.
     Syntax: array.splice(start, deleteCount, item1, item2, ...)
2. Remove the element at index 1 and add b and c with toSpliced:
     The toSpliced method creates a new array with elements added, removed,
     or both, without modifying the original array.
     Syntax: array.toSpliced(start, deleteCount, item1, item2, ...)
3. Print the Results:
     Use console.log to print both the original and modified arrays to verify
     the results.
*/

// Run with:  node index.js


// ═══ Starting arrays ═══════════════════════════════════════════════════════
// (The exercise doesn't give these — swap them for your course's if different)
const array1 = [10, 20, 30, 40, 50];
const array2 = ["a", "x", "d"];



// ═══ 1. .splice — modifies the ORIGINAL ════════════════════════════════════
console.log("═══ 1. .splice — modifies the ORIGINAL");
// TODO: array1.splice(start, deleteCount, ...items)
array1.splice(2,2,35,36)
const newArray_1= array1
console.log(newArray_1);



// ═══ 2. .toSpliced — returns a NEW copy ════════════════════════════════════
console.log("═══ 2. .toSpliced — returns a NEW copy");
// TODO: store array2.toSpliced(...) in a new variable
const newArray_2=array2.toSpliced(1,1,"b","c")
console.log(newArray_2);


// ═══ 3. Print the Results ══════════════════════════════════════════════════
console.log("═══ 3. Print the Results");
// TODO: log array1, array2 and your spliced copy]
console.log("array1:",array1);
console.log("array2:",array2);

     console.log("newArray_1:",newArray_1);
     console.log("newArray_2:",newArray_2);

