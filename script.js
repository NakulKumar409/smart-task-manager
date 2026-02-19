let tasks = [];
let currentFilter = "all";

document.addEventListener("DOMContentLoaded", () => {
  loadFromLocalStorage();
  renderTasks();
});

document.getElementById("taskForm").addEventListener("submit", function (e) {
  e.preventDefault();
  addTask();
});

function addTask() {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value;
  const priority = document.getElementById("priority").value;
  const dueDate = document.getElementById("dueDate").value;
  const errorMsg = document.getElementById("errorMsg");

  if (!title) {
    errorMsg.textContent = "Task title is required!";
    return;
  }

  errorMsg.textContent = "";

  const newTask = {
    id: Date.now(),
    title,
    description,
    priority,
    completed: false,
    dueDate,
  };

  tasks.push(newTask);
  saveToLocalStorage();
  renderTasks();
  document.getElementById("taskForm").reset();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter((t) => t.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter((t) => !t.completed);
  } else if (currentFilter === "high") {
    filteredTasks = tasks.filter((t) => t.priority === "High");
  }

  filteredTasks.forEach((task) => {
    const card = document.createElement("div");
    card.className = "task-card";
    if (task.completed) card.classList.add("completed");

    card.innerHTML = `
            <h3 class="task-title ${task.completed ? "completed" : ""}">
                ${task.title}
            </h3>
            <p>${task.description || ""}</p>
            <span class="badge ${task.priority.toLowerCase()}">
                ${task.priority}
            </span>
            <p>${task.dueDate ? "Due: " + task.dueDate : ""}</p>
            <div class="actions">
                <button onclick="toggleComplete(${task.id})">
                    ${task.completed ? "Undo" : "Mark Complete"}
                </button>
                <button onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

    taskList.appendChild(card);
  });
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveToLocalStorage();
  renderTasks();
}

function toggleComplete(id) {
  const task = tasks.find((t) => t.id === id);
  task.completed = !task.completed;
  saveToLocalStorage();
  renderTasks();
}

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadFromLocalStorage() {
  const data = localStorage.getItem("tasks");
  if (data) {
    tasks = JSON.parse(data);
  }
}

function setFilter(filter) {
  currentFilter = filter;
  renderTasks();
}
