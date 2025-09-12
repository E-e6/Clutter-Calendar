// DOM elements
const addEventBtn = document.getElementById('add-event');
const eventsList = document.getElementById('events-list');
const addTaskBtn = document.getElementById('add-task');
const tasksList = document.getElementById('tasks-list');

// Load saved events/tasks from localStorage
window.addEventListener('load', () => {
    const savedEvents = JSON.parse(localStorage.getItem('events') || '[]');
    const savedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');

    savedEvents.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        eventsList.appendChild(li);
    });

    savedTasks.forEach(text => {
        const li = document.createElement('li');
        li.textContent = text;
        tasksList.appendChild(li);
    });
});

// Save to localStorage helper
function saveState() {
    localStorage.setItem('events', JSON.stringify([...eventsList.children].map(li => li.textContent)));
    localStorage.setItem('tasks', JSON.stringify([...tasksList.children].map(li => li.textContent)));
}

// Add event
addEventBtn.addEventListener('click', () => {
    const date = document.getElementById('event-date').value;
    const title = document.getElementById('event-title').value;
    if(date && title) {
        const li = document.createElement('li');
        li.textContent = date + ": " + title;
        eventsList.appendChild(li);
        document.getElementById('event-date').value = '';
        document.getElementById('event-title').value = '';
        saveState();
    }
});

// Add task
addTaskBtn.addEventListener('click', () => {
    const task = document.getElementById('task-input').value;
    if(task) {
        const li = document.createElement('li');
        li.textContent = task;
        tasksList.appendChild(li);
        document.getElementById('task-input').value = '';
        saveState();
    }
});
