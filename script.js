// Event management
const addEventBtn = document.getElementById('add-event');
const eventsList = document.getElementById('events-list');

addEventBtn.addEventListener('click', () => {
    const date = document.getElementById('event-date').value;
    const title = document.getElementById('event-title').value;
    if(date && title) {
        const li = document.createElement('li');
        li.textContent = date + ": " + title;
        eventsList.appendChild(li);
        document.getElementById('event-date').value = '';
        document.getElementById('event-title').value = '';
    }
});

// Task management
const addTaskBtn = document.getElementById('add-task');
const tasksList = document.getElementById('tasks-list');

addTaskBtn.addEventListener('click', () => {
    const task = document.getElementById('task-input').value;
    if(task) {
        const li = document.createElement('li');
        li.textContent = task;
        tasksList.appendChild(li);
        document.getElementById('task-input').value = '';
    }
});
