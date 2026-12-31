
let tasks = JSON.parse(localStorage.getItem("taskFlowData")) || [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

// Save tasks
function saveTasks() {
    localStorage.setItem("taskFlowData", JSON.stringify(tasks));
}

// Add task
function addTask() {
    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        date: new Date().toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short"
        })
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
}

// Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    filteredTasks.forEach(task => {

        let li = document.createElement("div");
        li.className = "task-item";

        if (task.completed) {
            li.classList.add("done");
        }

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function () {
            toggleTask(task.id);
        });

        // Task content
        let content = document.createElement("div");
        content.className = "task-content";

        let heading = document.createElement("h4");
        heading.textContent = task.text;

        let date = document.createElement("small");
        date.innerHTML = `<i class="fa-regular fa-calendar"></i> ${task.date}`;

        content.appendChild(heading);
        content.appendChild(date);

        // Status
        let status = document.createElement("span");
        status.className = task.completed
            ? "status completed"
            : "status pending";

        status.textContent = task.completed
            ? "Completed"
            : "Pending";

        // Action buttons
        let actions = document.createElement("div");
        actions.className = "task-actions";

        let editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
        editBtn.title = "Edit Task";

        editBtn.addEventListener("click", function () {
            editTask(task.id);
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteBtn.title = "Delete Task";

        deleteBtn.addEventListener("click", function () {
            deleteTask(task.id);
        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(content);
        li.appendChild(status);
        li.appendChild(actions);

        taskList.appendChild(li);
    });

    updateStats();
}

// Complete / Pending task
function toggleTask(id) {

    tasks = tasks.map(task => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
    displayTasks();
}

// Edit task
function editTask(id) {

    let task = tasks.find(task => task.id === id);

    let updatedText = prompt("Edit your task:", task.text);

    if (updatedText === null) return;

    updatedText = updatedText.trim();

    if (updatedText === "") {
        alert("Task cannot be empty!");
        return;
    }

    task.text = updatedText;

    saveTasks();
    displayTasks();
}

// Delete task
function deleteTask(id) {

    let confirmDelete = confirm("Are you sure you want to delete this task?");

    if (!confirmDelete) return;

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    displayTasks();
}

// Update statistics
function updateStats() {

    let total = tasks.length;

    let completed = tasks.filter(task => task.completed).length;

    let pending = total - completed;

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("pendingTasks").textContent = pending;

    document.getElementById("completedTasks").textContent = completed;
}

// Filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function () {

        document.querySelector(".filter-btn.active")
            ?.classList.remove("active");

        this.classList.add("active");

        currentFilter = this.dataset.filter;

        displayTasks();
    });
});

// Add button click
addBtn.addEventListener("click", addTask);

// Enter key
taskInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        addTask();
    }
});

// Initial display
displayTasks();
