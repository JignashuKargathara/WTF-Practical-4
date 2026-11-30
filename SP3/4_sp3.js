
// Accessing HTML elements

let taskInput = document.getElementById("taskInput");

let taskList = document.getElementById("taskList");

let message = document.getElementById("message");


// Array to store tasks

let tasks = [];


// 1. Function to add a new task

function addTask() {

    let taskName = taskInput.value;

    if (taskName === "") {

        message.innerHTML = "Please enter a task!";

    } else {

        tasks.push({
            name: taskName,
            completed: false
        });

        taskInput.value = "";

        message.innerHTML = "Task added successfully!";

        displayTasks();

    }

}


// Add task using click event

document.getElementById("addBtn").addEventListener("click", addTask);


// 2. Function to display tasks

function displayTasks() {

    taskList.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = tasks[i].name;

        // Mark completed tasks

        if (tasks[i].completed === true) {

            li.classList.add("completed");

        }

        // Complete button

        let completeBtn = document.createElement("button");

        completeBtn.innerHTML = "Complete";

        completeBtn.onclick = function() {

            tasks[i].completed = !tasks[i].completed;

            displayTasks();

        };


        // Edit button

        let editBtn = document.createElement("button");

        editBtn.innerHTML = "Edit";

        editBtn.onclick = function() {

            let newTask = prompt("Enter updated task:", tasks[i].name);

            if (newTask !== null && newTask.trim() !== "") {

                tasks[i].name = newTask.trim();

                message.innerHTML = "Task updated successfully!";

                displayTasks();

            }

        };


        // Delete button

        let deleteBtn = document.createElement("button");

        deleteBtn.innerHTML = "Delete";

        deleteBtn.onclick = function() {

            tasks.splice(i, 1);

            message.innerHTML = "Task deleted successfully!";

            displayTasks();

        };


        // Add buttons to list item

        li.appendChild(completeBtn);

        li.appendChild(editBtn);

        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    }

    // Update task summary

    updateSummary();

}


// 3. Function to update task count

function updateSummary() {

    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {

        if (tasks[i].completed === true) {

            completedCount++;

        }

    }

    document.getElementById("total").innerHTML = tasks.length;

    document.getElementById("completed").innerHTML = completedCount;

}


// 4. Clear all tasks

document.getElementById("clearBtn").addEventListener("click", function() {

    tasks = [];

    displayTasks();

    message.innerHTML = "All tasks have been deleted!";

});


// 5. Add task using Enter key

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});
