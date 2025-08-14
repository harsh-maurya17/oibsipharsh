function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskText = taskInput.value.trim();

  if (!taskText) {
    alert("Please enter a task!");
    return;
  }

  const timestamp = new Date().toLocaleString();
  const li = createTaskItem(taskText, timestamp, false);

  document.getElementById("pendingList").appendChild(li);
  taskInput.value = "";
}

function createTaskItem(text, time, isCompleted) {
  const li = document.createElement("li");
  li.className = "task-item";

  const taskDiv = document.createElement("div");
  const span = document.createElement("span");
  span.textContent = text;

  const timeDiv = document.createElement("div");
  timeDiv.className = "time";
  timeDiv.textContent = isCompleted ? "Completed: " + time : "Added: " + time;

  taskDiv.appendChild(span);
  taskDiv.appendChild(timeDiv);

  const buttonsDiv = document.createElement("div");
  buttonsDiv.className = "buttons";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.onclick = () => {
    const newText = prompt("Edit your task:", span.textContent);
    if (newText) span.textContent = newText;
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.onclick = () => li.remove();

  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = isCompleted ? "Undo" : "Done";
  toggleBtn.onclick = () => {
    li.remove();
    const newTime = new Date().toLocaleString();
    const targetList = isCompleted ? "pendingList" : "completedList";
    const newTask = createTaskItem(span.textContent, newTime, !isCompleted);
    document.getElementById(targetList).appendChild(newTask);
  };

  buttonsDiv.appendChild(editBtn);
  buttonsDiv.appendChild(deleteBtn);
  buttonsDiv.appendChild(toggleBtn);

  li.appendChild(taskDiv);
  li.appendChild(buttonsDiv);

  return li;
}
