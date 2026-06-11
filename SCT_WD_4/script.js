const taskList = document.getElementById("taskList");

function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskDateTime = document.getElementById("taskDateTime");

    const taskText = taskInput.value.trim();
    const taskTime = taskDateTime.value;

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.classList.add("task-info");

    taskInfo.innerHTML =
        `<strong>${taskText}</strong><br>
         <small>${taskTime || "No Date/Time Selected"}</small>`;

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("task-buttons");

    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Complete";
    completeBtn.classList.add("complete-btn");

    completeBtn.onclick = () => {
        taskInfo.classList.toggle("completed");
    };

    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("edit-btn");

    editBtn.onclick = () => {

        const updatedTask = prompt(
            "Edit Task",
            taskInfo.querySelector("strong").innerText
        );

        if(updatedTask){
            taskInfo.querySelector("strong").innerText =
                updatedTask;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = () => {
        li.remove();
    };

    buttonContainer.appendChild(completeBtn);
    buttonContainer.appendChild(editBtn);
    buttonContainer.appendChild(deleteBtn);

    li.appendChild(taskInfo);
    li.appendChild(buttonContainer);

    taskList.appendChild(li);

    taskInput.value = "";
    taskDateTime.value = "";
}