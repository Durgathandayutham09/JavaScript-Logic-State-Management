const count = document.getElementById("count");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filtered = tasks.filter(task => {

        if(currentFilter === "active")
            return !task.completed;

        if(currentFilter === "completed")
            return task.completed;

        return true;

    });

    filtered.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

    li.innerHTML = `
    <span class="${task.completed ? "completed" : ""}">
        ${task.text}
    </span>

    <div class="actions">
        <button class="complete">
            <i class="fa-solid fa-check"></i>
        </button>

        <button class="edit">
            <i class="fa-solid fa-pen"></i>
        </button>

        <button class="delete">
            <i class="fa-solid fa-trash"></i>
        </button>
    </div>
`;
        taskList.appendChild(li);

    });
    const completed = tasks.filter(task => task.completed).length;
count.textContent = `${tasks.length} Tasks • ${completed} Completed`;

}

function addTask(){

    const text = taskInput.value.trim();

    if(text==="") return;

    tasks.push({

        id:Date.now(),

        text:text,

        completed:false

    });

    taskInput.value="";

    saveTasks();

    renderTasks();

}

addBtn.addEventListener("click",addTask);

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter")
        addTask();

});

taskList.addEventListener("click",function(e){

    const li = e.target.closest("li");

if (!li) return;

const id = Number(li.dataset.id);
const task = tasks.find(t => t.id === id);

if (e.target.closest(".delete")) {

    tasks = tasks.filter(t => t.id !== id);

}

if (e.target.closest(".complete")) {

    task.completed = !task.completed;

}

if (e.target.closest(".edit")) {

    const newText = prompt("Edit Task", task.text);

    if (newText !== null && newText.trim() !== "") {

        task.text = newText.trim();

    }

}

    saveTasks();

    renderTasks();

});

filters.forEach(button=>{

button.addEventListener("click",()=>{

document.querySelector(".active").classList.remove("active");

button.classList.add("active");

currentFilter=button.dataset.filter;

renderTasks();

});

});

renderTasks();