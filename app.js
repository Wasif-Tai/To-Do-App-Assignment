document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("todo-input");
  const addBtn = document.getElementById("add-btn");
  const todoList = document.getElementById("todo-list");
  const deleteAllBtn = document.getElementById("delete-all-btn");
  const form = document.querySelector(".input-group");

  // Load tasks from local storage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  renderTasks();

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks() {
    todoList.innerHTML = "";
    if (tasks.length === 0) {
      const emptyState = document.createElement("div");
      emptyState.classList.add("empty-state");
      emptyState.innerHTML = `
        <i class="fas fa-clipboard-list"></i>
        <p>No tasks added yet</p>
        <span>Add your first task above to get started!</span>
      `;
      todoList.appendChild(emptyState);
      return;
    }
    tasks.forEach((task, index) => {
      createTaskElement(task, index);
    });
  }

  function createTaskElement(taskText, index) {
    const li = document.createElement("li");
    li.classList.add("task-item");

    const span = document.createElement("span");
    span.classList.add("task-text");
    span.textContent = taskText.text || taskText;

    const actionsDiv = document.createElement("div");
    actionsDiv.classList.add("task-actions");

    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("task-button", "delete-button");
    deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
    deleteBtn.setAttribute("aria-label", "Delete task");
    deleteBtn.onclick = () => deleteTask(index);

    const editBtn = document.createElement("button");
    editBtn.classList.add("task-button", "edit-button");
    editBtn.innerHTML = '<i class="fas fa-edit"></i>';
    editBtn.setAttribute("aria-label", "Edit task");
    editBtn.onclick = () => editTask(index);

    actionsDiv.appendChild(deleteBtn);
    actionsDiv.appendChild(editBtn);

    li.appendChild(span);
    li.appendChild(actionsDiv);
    todoList.appendChild(li);
  }

  function addTask() {
    const text = input.value.trim();
    if (text === "") {
      showNotification("Please enter a task!", "error");
      return;
    }

    const newTask = { text, completed: false };
    tasks.push(newTask);
    saveTasks();
    renderTasks();
    input.value = "";
    showNotification("Task added successfully!", "success");
  }

  function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
    showNotification("Task deleted!", "info");
  }

  function editTask(index) {
    const currentTask = tasks[index];
    const newText = prompt("Edit your task:", currentTask.text || currentTask);
    if (newText !== null && newText.trim() !== "") {
      if (typeof currentTask === 'string') {
        tasks[index] = { text: newText.trim(), completed: false };
      } else {
        tasks[index].text = newText.trim();
      }
      saveTasks();
      renderTasks();
      showNotification("Task updated!", "success");
    }
  }

  function deleteAll() {
    if (tasks.length === 0) {
      showNotification("No tasks to delete!", "info");
      return;
    }
    if (confirm("Confirm, do you really want to delete all these tasks?")) {
      tasks = [];
      saveTasks();
      renderTasks();
      showNotification("All tasks deleted!", "warning");
    }
  }

  function showNotification(message, type) {
    console.log(`${type.toUpperCase()}: ${message}`);
  }

  // Event Listeners
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    addTask();
  });

  addBtn.addEventListener("click", (e) => {
    e.preventDefault();
    addTask();
  });

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTask();
    }
  });

  deleteAllBtn.addEventListener("click", deleteAll);
});
