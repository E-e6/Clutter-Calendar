// -------------------------
// LocalStorage helpers
// -------------------------
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

// -------------------------
// Events
// -------------------------
const addEventBtn = document.getElementById('add-event');
const eventsList = document.getElementById('events-list');

let events = loadData("events");

function renderEvents() {
    eventsList.innerHTML = "";
    events.forEach((event, index) => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = event.date + ": " + event.title;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");
        removeBtn.addEventListener('click', () => {
            events.splice(index, 1);
            saveData("events", events);
            renderEvents();
        });

        li.appendChild(span);
        li.appendChild(removeBtn);
        eventsList.appendChild(li);
    });
}

addEventBtn.addEventListener('click', () => {
    const date = document.getElementById('event-date').value;
    const title = document.getElementById('event-title').value;

    if (date && title) {
        events.push({ date, title });
        saveData("events", events);
        renderEvents();

        document.getElementById('event-date').value = '';
        document.getElementById('event-title').value = '';
    }
});

// -------------------------
// Tasks
// -------------------------
const addTaskBtn = document.getElementById('add-task');
const tasksList = document.getElementById('tasks-list');

let tasks = loadData("tasks");

function renderTasks() {
    tasksList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        const span = document.createElement('span');
        span.textContent = task;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");
        removeBtn.addEventListener('click', () => {
            tasks.splice(index, 1);
            saveData("tasks", tasks);
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(removeBtn);
        tasksList.appendChild(li);
    });
}

addTaskBtn.addEventListener('click', () => {
    const task = document.getElementById('task-input').value;

    if (task) {
        tasks.push(task);
        saveData("tasks", tasks);
        renderTasks();

        document.getElementById('task-input').value = '';
    }
});

// -------------------------
// Initial render on page load
// -------------------------
renderEvents();
renderTasks();