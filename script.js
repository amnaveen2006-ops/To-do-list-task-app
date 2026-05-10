document.addEventListener("DOMContentLoaded", function () {

    // SELECT ELEMENTS
    let taskForm = document.getElementById("taskForm");
    let taskInput = document.getElementById("taskInput");
    let taskList = document.getElementById("taskList");
    let addBtn = document.getElementById("addBtn");

    // EDIT ID
    let editTask = null;

    // FORM SUBMIT
    taskForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let taskValue = taskInput.value.trim();

        // EMPTY VALIDATION
        if (taskValue === "") {
            alert("Please enter a task");
            return;
        }

        // UPDATE TASK
        if (editTask != null) {

            let textElement = editTask.querySelector(".task-text");

            textElement.innerText = taskValue;

            editTask = null;

            addBtn.innerText = "Add Task";

        } else {

            // CREATE LI
            let li = document.createElement("li");

            li.className =
                "list-group-item d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center shadow-sm";

            // TASK TEXT
            let taskText = document.createElement("span");

            taskText.className = "task-text fw-semibold";

            taskText.innerText = taskValue;

            // BUTTON CONTAINER
            let buttonDiv = document.createElement("div");

            buttonDiv.className = "mt-3 mt-md-0 d-flex gap-2";

            // DONE BUTTON
            let doneBtn = document.createElement("button");

            doneBtn.innerText = "Done";

            doneBtn.className = "btn btn-success btn-sm";

            doneBtn.addEventListener("click", function () {

                taskText.classList.toggle("completed");

            });

            // EDIT BUTTON
            let editBtn = document.createElement("button");

            editBtn.innerText = "Edit";

            editBtn.className = "btn btn-warning btn-sm";

            editBtn.addEventListener("click", function () {

                taskInput.value = taskText.innerText;

                editTask = li;

                addBtn.innerText = "Update Task";

            });

            // DELETE BUTTON
            let deleteBtn = document.createElement("button");

            deleteBtn.innerText = "Delete";

            deleteBtn.className = "btn btn-danger btn-sm";

            deleteBtn.addEventListener("click", function () {

                li.remove();

            });

            // APPEND BUTTONS
            buttonDiv.appendChild(doneBtn);
            buttonDiv.appendChild(editBtn);
            buttonDiv.appendChild(deleteBtn);

            // APPEND TO LI
            li.appendChild(taskText);
            li.appendChild(buttonDiv);

            // APPEND TO TASK LIST
            taskList.appendChild(li);
        }

        // RESET INPUT
        taskForm.reset();

    });

});
