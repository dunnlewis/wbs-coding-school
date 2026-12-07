/* Instructions
Objective:
  Learn how to use the reverse and toReversed methods in JavaScript to
  manipulate arrays.

1. Reverse the First Array in Place:
     The reverse method reverses the array in place, which means the original
     array is modified.
     For example, array1.reverse() will change array1 from [1, 2, 3, 4, 5]
     to [5, 4, 3, 2, 1].
2. Create a Reversed Copy of the Second Array:
     The toReversed method creates a new array that is the reversed version
     of the original array. This method does not modify the original array.
     For example, array2.toReversed() will return ['e', 'd', 'c', 'b', 'a']
     while array2 remains ['a', 'b', 'c', 'd', 'e'].
3. Print the Results:
     Use console.log to print both the original and modified arrays to verify
     the results.
*/

// Run with:  node index.js


// ═══ Starting arrays ═══════════════════════════════════════════════════════
const array1 = [1, 2, 3, 4, 5];
const array2 = ["a", "b", "c", "d", "e"];


// ═══ 1. .reverse — modifies the ORIGINAL ═══════════════════════════════════
console.log("═══ 1. .reverse — modifies the ORIGINAL");
// TODO: log array1 BEFORE, call array1.reverse(), then log array1 AFTER
array1.reverse()
console.log(array1);



// ═══ 2. .toReversed — returns a NEW copy ═══════════════════════════════════
console.log("═══ 2. .toReversed — returns a NEW copy");
// TODO: store array2.toReversed() in a new variable (e.g. reversedArray2)
const reversedArray2 = array2.toReversed()
console.log(reversedArray2);


// ═══ 3. Print the Results ══════════════════════════════════════════════════
console.log("═══ 3. Print the Results");
// TODO: log array1, array2 and your reversed copy

console.log(" array1:", array1);
console.log(" array2:", array2);
console.log(" array2_Reversed:", reversedArray2);
