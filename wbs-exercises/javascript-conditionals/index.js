/* Objective:
Write JavaScript code that provides clothing advice based on the current temperature.
This exercise will help you learn how to use different types of conditional statements effectively.

Tasks:
  Define a variable temperature and set it to any integer to represent the temperature in degrees Celsius.
  Use if/else to advise wearing a coat if the temperature is below 15 degrees.
  Use if/else if/else to give advice based on three temperature ranges:
    Below 15 degrees: suggest a coat.
    Between 15 and 25 degrees: suggest a sweater.
    Above 25 degrees: suggest a t-shirt.
  Use a switch statement to provide advice based on specific temperatures (just a few for example): 10, 20, and 30 degrees.
  Print the results for each task to the console.
  Play with different values for temperature and different scenarios!
*/

// Run with:  node index.js

// ─── Setup ─────────────────────────────────────────────────────────────────
// TODO: declare temperature (let or const?) and give it an integer value

let temperature = 20;

console.log("Temperature:", temperature + "°C");

// ─── Task 1: if / else ─────────────────────────────────────────────────────
// TODO: below 15 → coat, otherwise → something else (or "no coat needed")

if (temperature < 15) {
  console.log("take coat");
} else {
  console.log("not coat");
}

// ─── Task 2: if / else if / else ───────────────────────────────────────────
// TODO: below 15 → coat, 15–25 → sweater, above 25 → t-shirt
if (temperature < 15) {
  console.log("coat");
} else if (temperature >= 15 && temperature <= 25) {
  console.log("sweater");
} else {
  console.log("Tshirt");
}

// ─── Task 3: switch ────────────────────────────────────────────────────────
// TODO: case 10, case 20, case 30, each with its own advice and a break;

switch (temperature) {
  case 10:
    console.log("Take Coat");
    break;

  case 20:
    console.log("Take Sweater");
    break;

  case 30:
    console.log("Take TShirt");
    break;

  case 40:
    console.log("Be Naked!");
    break;

  default:
    console.log("Take something!!");
    break;
}
