/* Instructions
Part 1: Function Declarations
  Declare a function with no parameters that outputs something to the console.
    Declare a function named greet that logs "Hello, World!" to the console.
    Call the function.
  Declare a function with one parameter that returns something.
    Declare a function named square that takes a number as a parameter and returns its square.
    Call the function with the argument 5, store the result in a variable, and output it to the console.
  Declare a function with one parameter that performs a control flow with a switch statement and returns accordingly.
    Declare a function named getDayName that takes a number (0-6) as a parameter and returns the name of the day.
    Use a switch statement to determine the day name.
    Call the function with the argument 3, store the result in a variable, and output it to the console.
Part 2: Function Expressions
  Repeat the above steps using function expressions assigned to variables.
    Rewrite the greet function as a function expression assigned to a variable named greetExpression.
    Rewrite the square function as a function expression assigned to a variable named squareExpression.
    Rewrite the getDayName function as a function expression assigned to a variable named getDayNameExpression.
Discussion:
  Discuss the difference between function declarations and function expressions.
*/

// Run with:  node index.js


// ═══ Part 1: Function Declarations ═════════════════════════════════════════
console.log("═══ Part 1: Function Declarations");
// ─── greet ─────────────────────────────────────────────────────────────────
// TODO: function greet() { ... } that logs "Hello, World!"
console.log("─── greet ─────────────────────────────────────────────────────────────────");

function greet() {
    console.log("Hello World");
 }

// TODO: call it
 greet()

// ─── square ────────────────────────────────────────────────────────────────
// TODO: function square(num) { ... } that returns num squared
console.log("─── square ────────────────────────────────────────────────────────────────");
// TODO: call with 5, store in a variable, log it
function square(num) { return  num*num } 

console.log(square(5));

// ─── getDayName ────────────────────────────────────────────────────────────
// TODO: function getDayName(dayNumber) { switch (dayNumber) { case 0: return "Sunday"; ... } }
function name(dayNum) {
  
switch (dayNum) {
    case 0:  
    return 'Sunday';
        case 1:  
    return 'Monday';
        case 2:  
    return 'Tuesday';
        case 3:  
    return 'Wednesday';
        case 4:  
    return 'Thursday';
        case 5:  
    return 'Friday';
        case 6:  
    return 'Saturday';

    default:
return 'invalid Number'
}
}
console.log("─── getDayName ────────────────────────────────────────────────────────────");
// TODO: call with 3, store in a variable, log it
console.log("");

// ═══ Part 2: Function Expressions ══════════════════════════════════════════
console.log("═══ Part 2: Function Expressions");
// ─── greetExpression ───────────────────────────────────────────────────────
// TODO: const greetExpression = function () { ... };
console.log("");
// TODO: call it
console.log("");

// ─── squareExpression ──────────────────────────────────────────────────────
// TODO: const squareExpression = function (num) { ... };
console.log("");
// TODO: call with 5, store, log
console.log("");

// ─── getDayNameExpression ──────────────────────────────────────────────────
// TODO: const getDayNameExpression = function (dayNumber) { switch ... };
console.log("");
// TODO: call with 3, store, log
console.log("");


