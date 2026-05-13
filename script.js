const todoForm = document.querySelector(".todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.querySelector(".todo-list");
const filterContainer = document.querySelector(".filter-container");
const filterButtons = document.querySelectorAll(".filter-btn");

///state

//array initial state.
let todos = JSON.parse(localStorage.getItem("todos")) || [];

//filter initial state.
let currentFilter = "all";

/// functions

function addTodo(e) {
  e.preventDefault();
  let text = todoInput.value;
  if (text === "") return;

  ///create object
  let newTodo = {
    id: Date.now(),
    text: text,
    completed: false,
  };
  //push object to state array.
  todos.push(newTodo);

  //render task.
  renderTodo();
  saveTodos();
  todoInput.value = "";
}

function renderTodo() {
  todoList.innerHTML = "";
  let filterTodos = todos.filter((todo) => {
    if (currentFilter === "completed") return todo.completed;
    if (currentFilter === "active") return !todo.completed;
    return true;
  });
  filterTodos.forEach((todo) => {
    let listItem = document.createElement("li");
    listItem.classList.add("todo-item");
    listItem.dataset.id = todo.id;

    if (todo.completed) {
      listItem.classList.add("completed");
    }

    listItem.innerHTML = `
    <div class="todo-left">
        <input type="checkbox" class="complete-checkbox" ${todo.completed ? "checked" : ""}>
        <span class="todo-text">${todo.text}</span>
      </div>
      <div class="todo-actions">
        <button class="action-btn edit-btn" ${todo.completed ? "disabled" : ""}>Edit</button>
        <button class="action-btn delete-btn">Delete</button>
      </div>
  `;

    todoList.appendChild(listItem);
  });
  setUIState();
}

///save todos in local storage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

///UI states function
function setUIState() {
  const totalTasks = todos.length;
  const completedTasks = todos.filter((t) => t.completed).length;

  document.getElementById("total-tasks").textContent = totalTasks;
  document.getElementById("completed-tasks").textContent = completedTasks;
}

///eventlisteners

todoForm.addEventListener("submit", addTodo);
//console.log(todos);

///checkbox toggle.

todoList.addEventListener("click", (e) => {
  const listItem = e.target.closest(".todo-item");
  if (!listItem) return;
  let id = listItem.getAttribute("data-id");
  if (e.target.classList.contains("complete-checkbox")) {
    let todo = todos.find((todo) => todo.id === Number(id));
    todo.completed = !todo.completed;
    saveTodos();
    renderTodo();
  }
});

///Event Delegation.

todoList.addEventListener("click", (e) => {
  const listItem = e.target.closest(".todo-item");
  if (!listItem) return;
  let id = Number(listItem.dataset.id);

  ////Delete btn
  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter((todo) => todo.id !== id);
    saveTodos();
    renderTodo();
  }
  ///editBtn
  if (e.target.classList.contains("edit-btn")) {
    let todo = todos.find((todo) => todo.id === id);
    if (todo) {
      const newText = prompt("edit your task", todo.text);
      if (newText !== null) {
        todo.text = newText;
        saveTodos();
        renderTodo();
      }
    }
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    //update active button
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    ///update State and render UI
    currentFilter = btn.dataset.filter;
    saveTodos();
    renderTodo();
  });
});

///Render UI when page opens

renderTodo();
