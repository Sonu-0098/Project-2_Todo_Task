// create an empty array for tasks storing
let arrTasks = [];

// call the functions
loadTasks();
displayTasks();

// create a function for display tasks and value take from arrTasks variable
function displayTasks(){
    let html = "";
    for(let i = 0; i < arrTasks.length; i++){
        html += "<li>" + arrTasks[i] + " <button onclick = 'removeTask("+i+")'> X </button> </li>";
    }
    document.getElementById("list").innerHTML = html;
}

// creat a function for addTask for html variable and task take from user task-box
function addTask(){
    let tasks = document.getElementById("task-box");
    let text = tasks.value;
    if(text === ""){
        return alert("Please Add Your Task First");
    }
    arrTasks.push(text);
    tasks.value = "";
    saveData();
    displayTasks();
}

// function for remove particular task 
function removeTask(i){
    arrTasks.splice( i, 1);
    saveData();
    displayTasks();
}

// function for clearAll tasks 
function clearAll(){
    arrTasks = [];
    saveData();
    displayTasks();
}

// function for saveData taks
function saveData(){
    localStorage.setItem("arrTasks", JSON.stringify(arrTasks));
}

//function for load saved tasks
function loadTasks(){
    let saved = localStorage.getItem("arrTasks");
    if(saved !== null){
        arrTasks = JSON.parse(saved);
    }
}



