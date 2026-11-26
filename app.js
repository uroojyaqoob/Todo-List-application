let taskInput = document.getElementById("taskInput");
let taskForm = document.getElementById("taskForm");
let taskList = document.getElementById("taskList");
let submitBtn = document.getElementById("submitBtn");
let resetBtn = document.getElementById("resetBtn");
let message = document.getElementById("message");
let tasks = [];
let editingTaskId = null;
let nextId = 1;
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    let taskValue = taskInput.value.trim();
    if (taskValue === "") {
        showMessage(
            "Task has not been added. Please enter a task.",
            "error"
        );
        taskInput.focus();
        return;
    }
    if (editingTaskId !== null) {
        let task = tasks.find(function(item) {
            return item.id === editingTaskId;
        });
        if (task) {
            task.text = taskValue;
            showMessage(
                "Task updated successfully!",
                "success"
            );
        }
        editingTaskId = null;
        submitBtn.textContent = "Add Task";
    }
    else {
        let newTask = {
            id: nextId,
            text: taskValue
        };
        tasks.push(newTask);
        nextId++;
        showMessage(
            "Task added successfully!",
            "success"
        );
    }
    taskInput.value = "";
    renderTasks();
});
function renderTasks() {
    taskList.innerHTML = "";
    if (tasks.length === 0) {
        let emptyItem = document.createElement("li");
        emptyItem.className = "empty-message";
        emptyItem.textContent = "No tasks added yet.";
        taskList.appendChild(emptyItem);
        return;
    }
    tasks.forEach(function(task) {
        let li = document.createElement("li");
        let span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;
        let actions = document.createElement("div");
        actions.className = "actions";
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";
        editBtn.addEventListener("click", function() {
            taskInput.value = task.text;

            editingTaskId = task.id;

            submitBtn.textContent = "Update Task";

            showMessage(
                "Now edit your task and click Update Task.",
                "success"
            );

            taskInput.focus();

        });

        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(item) {
                return item.id !== task.id;
            });

            if (editingTaskId === task.id) {

                editingTaskId = null;
                taskInput.value = "";
                submitBtn.textContent = "Add Task";

            }

            showMessage(
                "Task deleted successfully!",
                "success"
            );

            renderTasks();

        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);


        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);

    });

}

taskInput.addEventListener("input", function() {

    message.textContent = "";
    message.className = "";

});

resetBtn.addEventListener("click", function() {

    tasks = [];

    editingTaskId = null;

    taskInput.value = "";

    submitBtn.textContent = "Add Task";

    showMessage(
        "All tasks have been cleared!",
        "success"
    );

    renderTasks();

});
renderTasks();
