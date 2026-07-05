const taskList = document.getElementById("taskList");

function addTask(){

const task=document.getElementById("taskInput").value;
const date=document.getElementById("taskDate").value;

if(task===""){
alert("Enter a Task");
return;
}

const li=document.createElement("li");

li.innerHTML=`
<strong>${task}</strong><br>
📅 ${date || "No Date"}

<div class="actions">
<button onclick="completeTask(this)">Complete</button>

<button onclick="editTask(this)">Edit</button>

<button onclick="deleteTask(this)">Delete</button>
</div>
`;

taskList.appendChild(li);

document.getElementById("taskInput").value="";
document.getElementById("taskDate").value="";
}

function completeTask(btn){

btn.parentElement.parentElement.classList.toggle("completed");

}

function deleteTask(btn){

btn.parentElement.parentElement.remove();

}

function editTask(btn){

const li=btn.parentElement.parentElement;

const text=li.querySelector("strong").innerText;

const newTask=prompt("Edit Task",text);

if(newTask){

li.querySelector("strong").innerText=newTask;

}

}