document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("taskInput");
  const dateInput = document.getElementById("dateInput");
  const addBtn = document.getElementById("addBtn");
  const deleteAllBtn = document.getElementById("deleteAllBtn");
  const todoList = document.getElementById("todoList");

  let todos = [];

  function renderTodos(filter = false) {
    todoList.innerHTML = "";

    let filteredTodos = filter ? todos.filter(todo => !todo.done) : todos;

    if (filteredTodos.length === 0) {
      todoList.innerHTML = `<tr><td colspan="4" style="text-align:center">No task found</td></tr>`;
      return;
    }

    filteredTodos.forEach((todo, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td class="${todo.done ? "status-done" : ""}">${todo.task}</td>
        <td>${todo.date}</td>
        <td>${todo.done ? "Done" : "Pending"}</td>
        <td>
          <button onclick="toggleStatus(${index})">✔</button>
          <button onclick="deleteTodo(${index})">❌</button>
        </td>
      `;

      todoList.appendChild(row);
    });
  }

  window.toggleStatus = function(index) {
    todos[index].done = !todos[index].done;
    renderTodos();
  };

  window.deleteTodo = function(index) {
    todos.splice(index, 1);
    renderTodos();
  };

  addBtn.addEventListener("click", () => {
    const task = taskInput.value.trim();
    const date = dateInput.value;

    if (task === "" || date === "") {
      alert("Please enter a task and date!");
      return;
    }

    todos.push({ task, date, done: false });
    taskInput.value = "";
    dateInput.value = "";
    renderTodos();
  });

  deleteAllBtn.addEventListener("click", () => {
    if (confirm("Delete all tasks?")) {
      todos = [];
      renderTodos();
    }
  });

  document.getElementById("filterBtn").addEventListener("click", () => {
    renderTodos(true);
  });

  renderTodos();
});
