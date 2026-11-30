
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const searchInput = document.getElementById("search-task");
const emptyState = document.getElementById("empty-state");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

let tasks = JSON.parse(localStorage.getItem("studentTasks") || "[]");
let currentFilter = "all";
let searchTerm = "";

function saveTasks() {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {
        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "active" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        const matchesSearch = task.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    filteredTasks.forEach(function(task) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function() {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const name = document.createElement("span");
        name.className = task.completed
            ? "task-name completed"
            : "task-name";

        name.textContent = task.name;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(name);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    totalCount.textContent = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    completedCount.textContent = completed;
    pendingCount.textContent = tasks.length - completed;

    emptyState.classList.toggle(
        "hidden",
        filteredTasks.length > 0
    );
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = taskInput.value.trim();

    if (!name) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    displayTasks();
});

searchInput.addEventListener("input", function() {
    searchTerm = searchInput.value;
    displayTasks();
});

document.querySelectorAll("[data-filter]").forEach(function(button) {
    button.addEventListener("click", function() {
        currentFilter = button.dataset.filter;

        document.querySelectorAll("[data-filter]").forEach(function(btn) {
            btn.classList.remove("active-filter");
        });

        button.classList.add("active-filter");
        displayTasks();
    });
});

document.getElementById("clear-completed")
    .addEventListener("click", function() {

        tasks = tasks.filter(function(task) {
            return !task.completed;
        });

        saveTasks();
        displayTasks();
    });

displayTasks();
