/* Instructions
Objective:
  Learn how to initialize an object using object literals in JavaScript and
  understand how to define properties and methods within an object.

Tasks:
  1. Create an object called book using object literal syntax.
  2. The book object should have the following properties:
       title:  a string representing the title of the book.
       author: a string representing the author of the book.
       pages:  a number representing the total pages in the book.
       isRead: a boolean indicating if the book has been read or not.
  3. Add a method named summary to the book object. This method should
     return a string summarizing the book details in the format:
       "Title: [title], Author: [author], Pages: [pages], Read: [Yes/No]"
*/

// Run with:  node index.js

// ═══ 1 + 2. The book object ════════════════════════════════════════════════
console.log("═══ 1 + 2. The book object ════════════════════════════════════════════════");
// TODO: create `book` with title, author, pages, isRead

const book = {
  title: "The Traveller",
  author: "Joseph Eckert",
  pages: 200,
  isRead: false,
  summary() {
    return `Title: ${this.title}, Author: ${this.author}, Pages: ${this.pages}, Read: ${this.isRead ? "Yes" : "No"} \nSummery: A sci-fi time-travel debut about Scott Treder, who jumps forward in time at 7:52 a.m. each morning in ever-doubling intervals.`;
  },
};

// TODO: add a summary() method (task 3) inside the same object
//   - read the other properties with `this`
//   - isRead is a boolean, but the output needs "Yes" / "No"

// ═══ Check ═════════════════════════════════════════════════════════════════
console.log(book.summary());
console.log("// ═══ Check ═════════════════════════════════════════════════════════════════");

book.isRead = true;

function destruct({ title, author, isRead }) {
  return `Title: ${title}, Author: ${author}, Read: ${isRead ? "Yes" : "No"}`;
}

console.log(destruct(book));
