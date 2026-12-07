/* Objective:
Create a small script to compare different values using both strict and simple comparison operators.
This exercise will deepen your understanding of how JavaScript handles type coercion and evaluates
expressions involving different data types.

Instructions:
Task Overview:
  Use the following values for comparisons: 5, '5', 10, '10', true, false.
  Perform comparisons using both simple and strict equality and inequality operators.
  Compare values to determine if they are greater than, less than, greater than or equal to,
  or less than or equal to each other.
Specific Tasks:
  Compare 5 and '5' using simple and strict equality.
  Compare 10 and '10' using simple and strict inequality.
  Check if 5 is greater than 3 and if '5' is greater than '3'.
  Evaluate whether 10 is less than 20 and if '10' is less than '20'.
  Determine if 5 is greater than or equal to 5 and if '5' is greater than or equal to 5.
  Assess whether 10 is less than or equal to 20 and if '10' is less than or equal to '20'.
Output:
  Print each result to the console with a descriptive message, so you know which comparison is being displayed.
*/



// ─── 1. Equality: 5 and '5' ────────────────────────────────────────────────
// TODO: simple (==) and strict (===)
console.log(" ─── 1. Equality: 5 and '5' ────────────────────────────────────────────────");
console.log("5 == '5':", 5 == '5');
console.log("5 === '5':", 5 === '5');

// ─── 2. Inequality: 10 and '10' ────────────────────────────────────────────
// TODO: simple (!=) and strict (!==)
console.log("─── 2. Inequality: 10 and '10' ────────────────────────────────────────────");
console.log("5 != '5':", 5 != '5');
console.log("5 !== '5':", 5 !== '5');


// ─── 3. Greater than: 5 > 3  and  '5' > '3' ────────────────────────────────
// TODO
console.log("─── 3. Greater than: 5 > 3  and  '5' > '3' ────────────────────────────────");
console.log("5 > 3:",5 > 3);
console.log("'5' > '3':",'5' > '3');

// ─── 4. Less than: 10 < 20  and  '10' < '20' ───────────────────────────────
// TODO
console.log("─── 4. Less than: 10 < 20  and  '10' < '20' ───────────────────────────────");
console.log("");
console.log("10 < 20:",10 < 20);
console.log("'10' < '20':",'10' < '20');

// ─── 5. Greater than or equal: 5 >= 5  and  '5' >= 5 ───────────────────────
// TODO
console.log("─── 5. Greater than or equal: 5 >= 5  and  '5' >= 5 ───────────────────────");
console.log("5 >= 5:", 5 >= 5);
console.log("'5' >= 5:", '5' >= 5);


// ─── 6. Less than or equal: 10 <= 20  and  '10' <= '20' ────────────────────
// TODO
console.log("─── 6. Less than or equal: 10 <= 20  and  '10' <= '20' ────────────────────");
console.log("10 <= 20:", 10 <= 20);
console.log("'10' <= 20:", '10' <= 20);

// ─── Bonus (optional) ──────────────────────────────────────────────────────
// TODO: compare true and false with numbers, e.g. true == 1, false == 0, true === 1
// TODO: try '10' < '9' (two strings), then 10 < '9'. Why are the results different?
console.log("─── Bonus (optional) ──────────────────────────────────────────────────────");
console.log('10' < '9');
console.log( 10 < '9');
