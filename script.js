let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const priority = document.getElementById("priority");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    document.getElementById("totalTasks").innerText = tasks.length;

    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("completedTasks").innerText = completed;
    document.getElementById("pendingTasks").innerText =
        tasks.length - completed;
        let percentage =
tasks.length === 0 ? 0 :
Math.round((completed / tasks.length) * 100);

document.getElementById("progressBar").style.width =
percentage + "%";

document.getElementById("progressText").innerText =
percentage + "% Completed";
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${task.completed ? 'completed' : ''}">
                ${task.text} (${task.priority})
            </span>

            <div>
                <button onclick="toggleTask(${index})">✔</button>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();
    const dueDate = document.getElementById("dueDate").value;

    if (text === "") {
        alert("Enter a task");
        return;
    }
    
    tasks.push({
       
        text: taskInput.value,
        priority: priority.value,
        dueDate: dueDate,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

/* Notes Section */

function saveNote() {
    const note = document.getElementById("noteInput").value;

    localStorage.setItem("studyNote", note);

    document.getElementById("savedNote").innerText = note;
}

window.onload = function () {

    renderTasks();

    const savedNote = localStorage.getItem("studyNote");

    if (savedNote) {
        document.getElementById("savedNote").innerText = savedNote;
    }
};

/* Pomodoro Timer */

let time = 25 * 60;
let timerRunning = false;
let interval;

function startTimer() {

    if (timerRunning) return;

    timerRunning = true;

    interval = setInterval(() => {

        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        document.getElementById("timer").innerText =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        if (time <= 0) {
            clearInterval(interval);
            alert("Pomodoro Session Complete!");
            timerRunning = false;
        }

        time--;

    }, 1000);
}

function resetTimer() {

    clearInterval(interval);

    timerRunning = false;

    time = 25 * 60;

    document.getElementById("timer").innerText = "25:00";
}
function searchTasks(){

let input =
document.getElementById("searchTask")
.value.toLowerCase();

let li =
document.querySelectorAll("#taskList li");

li.forEach(item=>{

if(
item.innerText.toLowerCase()
.includes(input)
){
item.style.display="flex";
}
else{
item.style.display="none";
}

});

}
function toggleTheme(){

document.body
.classList.toggle("dark");

localStorage.setItem(
"theme",
document.body.classList.contains("dark")
);

}

if(
localStorage.getItem("theme")
==="true"
){
document.body.classList.add("dark");
}
function updateStreak(){

let streak=
 parseInt(localStorage.getItem("streak")) || 0;

streak++;

localStorage.setItem(
"streak",
streak
);

document.getElementById(
"streak"
).innerText=streak;

}

updateStreak();