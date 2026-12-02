/* Instructions
Objective:
  Learn how to use destructuring to extract values from objects and arrays
  in JavaScript.

Tasks:
  1. Simple Array Destructuring
     Extract the first two elements from the fruits array and store them in
     variables fruit1 and fruit2.
  2. Skipping Elements in Array Destructuring
     Extract the first and third elements from the fruits array, skipping
     the second element.
  3. Simple Object Destructuring
     Extract the name and age properties from the person object.
  4. Nested Object Destructuring
     Extract the city from the address property of the person object.
  5. Destructuring in Function Parameters
     displayPerson takes a person object and logs name and age using dot
     notation. Modify the function to destructure name and age directly in
     the parameters.
*/

// Run with:  node index.js

// ═══ Data ══════════════════════════════════════════════════════════════════
const fruits = ["apple", "banana", "cherry", "mango"];

const person = {
  name: "Alice",
  age: 30,
  address: {
    street: "Hauptstraße 1",
    city: "Berlin",
    country: "Germany",
  },
};

// ═══ 1. Simple Array Destructuring ═════════════════════════════════════════
console.log("═══ 1. Simple Array Destructuring ═════════════════════════════════════════");
// TODO: extract the first two fruits into fruit1 and fruit2
const [fruit1, fruit2]=fruits
console.log("1.", fruit1, fruit2);

// ═══ 2. Skipping Elements ══════════════════════════════════════════════════
console.log("═══ 2. Skipping Elements ══════════════════════════════════════════════════");
// TODO: extract the first and third fruits (skip the second)
const [first, ,third]=fruits
console.log("2.", first, third);

// ═══ 3. Simple Object Destructuring ════════════════════════════════════════
console.log("═══ 3. Simple Object Destructuring ════════════════════════════════════════");
// TODO: extract name and age from person
const {name,age}=person
console.log("3.", name, age); 

// ═══ 4. Nested Object Destructuring ════════════════════════════════════════
console.log(" ═══ 4. Nested Object Destructuring ════════════════════════════════════════");
// TODO: extract city from person.address
const { address:{city,country}}=person
console.log("4.", city, country); 

// ═══ 5. Destructuring in Function Parameters ═══════════════════════════════
console.log("═══ 5. Destructuring in Function Parameters ═══════════════════════════════");
// TODO: rewrite this so name and age are destructured in the parameter list
function displayPerson({name,age}) {
  console.log(`5. Name: ${person.name}, Age: ${person.age}`);
}

displayPerson(person); 
