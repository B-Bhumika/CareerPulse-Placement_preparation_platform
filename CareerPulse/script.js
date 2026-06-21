let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const dsaCount = document.getElementById("dsaCount");
const streakCount = document.getElementById("streakCount");
const readiness = document.getElementById("readiness");
const progressFill = document.getElementById("progressFill");
addTaskBtn.addEventListener("click", addTask);

function addTask() {
    const text = taskInput.value.trim();
    if (text === "") {
        alert("Please enter a study task!");
        return;
    }
    const task = {
        id: Date.now(),
        name: text,
        completed: false,
        createdAt: new Date().toLocaleDateString()
    };
    tasks.push(task);
    saveData();
    taskInput.value = "";
    renderTasks();
}

function renderTasks() {
    taskList.innerHTML = "";
    if (tasks.length === 0) {
        taskList.innerHTML =
            "<li>No study tasks added yet.</li>";
    }
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>
                ${task.completed ? "✅" : "📚"}
                ${task.name}
            </span>

            <div>
                <button onclick="toggleTask(${task.id})">
                    ✔
                </button>

                <button onclick="deleteTask(${task.id})">
                    🗑
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
    updateDashboard();
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });
    saveData();
    renderTasks();
}

function deleteTask(id) {
    if (confirm("Delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);
        saveData();
        renderTasks();
    }
}

function saveData() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function updateDashboard() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(
        task => task.completed
    ).length;
    dsaCount.textContent = completedTasks;
    // Placement readiness percentage
    let percentage = 0;
    if (totalTasks > 0) {
        percentage = Math.round(
            (completedTasks / totalTasks) * 100
        );
    }
    readiness.textContent = percentage + "%";
    progressFill.style.width =
        percentage + "%";
    progressFill.textContent =
        percentage + "%";

    // study streak
    let streak = completedTasks;
    streakCount.textContent =
        streak + " Days";
}

const quotes = [
    "Small progress every day leads to big success.",
    "Consistency is the key to cracking placements.",
    "Every coding problem solved brings you closer to your dream job.",
    "Do something today that your future self will thank you for.",
    "Success doesn't come from what you do occasionally, it comes from what you do consistently."
];
function changeQuote() {
    const randomIndex = Math.floor(
        Math.random() * quotes.length
    );
    document.querySelector(".motivation p")
        .textContent = quotes[randomIndex];
}

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});
renderTasks();
changeQuote();