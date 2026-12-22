When building applications in React your approach to their design has to consider both the UI and the data it represents. This is because, in React, we create components that either receive data from a parent component as props or hold their own data as state. Over time, that data can change, which will trigger an internal process in React that will ultimately be reflected in the DOM. Because of its declarative approach, we have to define the different visual stages of our UI based on different values of the application state over time.

We can summarise this in 3 basic steps to building an app with React:

Breaking your UI into components
Defining the visual states of said components based on the data they either receive or hold
Connecting those components together to let the data flow
For this reason, this is a 2-part exercise. Today, we’ll focus on, given the wireframe of a UI, deriving the components that will make it up. This is a simple exercise with powerful implications because it can be scaled up to any project!

Consider this UI for a to-do list app.

Screenshot_2024-06-17_at_10.58.58.png
The idea is to break these UI elements into components that make sense. Components that can be reusable, can take care of a single task and communicate with their surroundings.

How about this?

Untitled.jpeg
Where:

App: is the entry point of our application
FilterToDo: will take care of filtering by status: all, completed and still active. This will eventually affect which items are shown!
TodoList: This will be a container for our items, will take care of rendering a list.
TodoItem: This represents a single item in the list, the checkbox will ultimately update the data for that item in the list!
And well… that’s pretty much it. Perhaps the biggest challenge when approaching creating an application is avoiding coding before having a proper plan and design (where design means way more than the visual aspect of our app). Understanding the problem will help you understand how that problem can be represented and ultimately solved.

Now, let’s code!

Setup
Create a new React app with Vite
Create a new directory
Navigate to that directory
Open it with Visual Studio Code
npm create vite@latest ./ -- --template react

Clean up
We won’t have any public assets for now, so the public directory can go away
Within src
Get rid of App.css
Get rid of assets/
Empty index.css
Replace the contents of App.jsx
const App = () => {
return <div className="text-2xl">Hello there</div>;
};

export default App;

Install dependencies
npm i

Install and configure TailwindCSS
These instructions come from this guide

npm install tailwindcss @tailwindcss/vite

Configure the TailwindCSS as a Vite plugin in vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
plugins: [react(), tailwindcss()],
});

Add the Tailwind directive to index.css
@import "tailwindcss";

Run your app
npm run dev

Custom components
Create a components directory in src
We do this to keep things organised of course.

Create AddToDo.jsx inside src/components
const AddToDo = () => {
const handleSubmit = (e) => {
e.preventDefault();
const value = e.target.elements.todo.value;
if (!value) return;
console.log(value);
};

return (
<form onSubmit={handleSubmit} className="mb-4 flex">
<input
        type="text"
        name="todo"
        placeholder="Add a new to-do"
        className="flex-1 border rounded px-2 py-1 mr-2"
      />
<button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
Add
</button>
</form>
);
};

export default AddToDo;

Create FilterComponent.jsx inside src/components
const FilterComponent = () => {
const setFilterInView = (filter) => {
// We'll refine this eventually
console.log(filter);
};

return (
<div className="mb-4 flex space-x-2">
<button
onClick={() => setFilterInView("all")}
className="bg-gray-200 px-3 py-1 rounded" >
All
</button>
<button
onClick={() => setFilterInView("active")}
className="bg-gray-200 px-3 py-1 rounded" >
Active
</button>
<button
onClick={() => setFilterInView("completed")}
className="bg-gray-200 px-3 py-1 rounded" >
Completed
</button>
</div>
);
};

export default FilterComponent;

Create ToDoItem.jsx and ToDoList.jsx inside src/components
const ToDoItem = ({ todo }) => {
return (
<li className="flex items-center mb-2">
<label>
<input
          type="checkbox"
          defaultChecked={todo.completed}
          className="mr-2"
        />
{todo.text}
</label>
</li>
);
};

export default ToDoItem;

import ToDoItem from "./ToDoItem";

const ToDoList = ({ todos }) => {
return (
<ul>
{todos.map((todo) => (
<ToDoItem key={todo.id} todo={todo} />
))}
</ul>
);
};

export default ToDoList;

Modify App.jsx :
import AddToDo from "./components/AddToDo";
import FilterComponent from "./components/FilterComponent";
import ToDoList from "./components/ToDoList";

const App = () => {
const todos = [
{
id: 1,
text: "Learn React",
completed: false,
},
{
id: 2,
text: "Learn Tailwind CSS",
completed: true,
},
{
id: 3,
text: "Learn Node.js",
completed: false,
},
{
id: 4,
text: "Learn Express.js",
completed: false,
},
];

return (
<div className="max-w-3xl mx-auto p-4">
<AddToDo />
<FilterComponent />
<ToDoList todos={todos} />
</div>
);
};

export default App;

And done! Your live application should look exactly like the original wireframe. And even though there’re still features to implement, you can already anticipate how it could work:

Inside AddToDo we will figure a way to add a new item to our array of todos
Every time a new item is added, our TodoList will reflect it like magic!
If we toggle the checkbox on every item, we can change its status
Clicking on any of the filter values in FilterComponent will affect the output of the list
