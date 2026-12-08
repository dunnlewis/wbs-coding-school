// Fetch todos from JSON Placeholder and render them into #todo-list
const API_URL = "https://jsonplaceholder.typicode.com/todos";
const todoList = document.getElementById("todo-list");

// data: { userId: 1, id: 1, title: "delectus aut autem", completed: false }

// TODO style the item based on todo.completed
function createTodoItem(todo) {
  const li = document.createElement("li");
  li.textContent = todo.title;

  // style completed vs. not-completed
  li.style.padding = "1rem 0";
  li.className = todo.completed
    ? "text-gray-900 font-weight-bold;"
    : "line-through text-gray-400";

  return li;
}

function renderTodos(todos) {
  todoList.innerHTML = "";
  todos.forEach((todo) => todoList.appendChild(createTodoItem(todo)));
}

const getTodos = async () => {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    const todos = await res.json();
    renderTodos(todos);
  } catch (error) {
    console.error(error);
    todoList.innerHTML = `<li class="text-red-600">Could not load todos: ${error.message}</li>`;
  }
};

getTodos();
