window.onload = function () {
  renderTasks();

  // ⌨️ Pressionar Enter adiciona a tarefa
  const input = document.getElementById("taskInput");
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });
};


function getTasksFromStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasksToStorage(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text !== "") {
    const tasks = getTasksFromStorage();
    tasks.push({ text: text, done: false });
    saveTasksToStorage(tasks);
    input.value = "";
    renderTasks();
  }
}

function toggleTask(index) {
  const tasks = getTasksFromStorage();
  tasks[index].done = !tasks[index].done;
  saveTasksToStorage(tasks);
  renderTasks();
}

function deleteTask(index) {
  const tasks = getTasksFromStorage();
  tasks.splice(index, 1);
  saveTasksToStorage(tasks);
  renderTasks();
}

function editTask(index) {
  const tasks = getTasksFromStorage();
  const newText = prompt("Edit the task:", tasks[index].text);
  if (newText !== null && newText.trim() !== "") {
    tasks[index].text = newText.trim();
    saveTasksToStorage(tasks);
    renderTasks();
  }
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  const tasks = getTasksFromStorage();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";

    // ✅ Checkbox de conclusão
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.className = "task-checkbox";
    checkbox.onchange = () => toggleTask(index);

    // 📝 Texto da tarefa (clicável para editar)
    const span = document.createElement("span");
    span.className = "task-text" + (task.done ? " highlighted" : "");
    span.textContent = task.text;
    span.onclick = () => enableEditing(span, index);

    li.appendChild(checkbox);
    li.appendChild(span);
    taskList.appendChild(li);
  });
}

// 🛠️ Nova função: permitir edição inline
function enableEditing(spanElement, index) {
  const tasks = getTasksFromStorage();
  const li = spanElement.parentElement;
  li.innerHTML = "";

  const input = document.createElement("input");
  input.type = "text";
  input.value = tasks[index].text;
  input.className = "edit-input";

  const checkbox = createCheckbox(tasks[index].done, index);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "delete-btn";
  
  // SOLUÇÃO: impedir que o clique no botão tire o foco do input
  deleteBtn.onmousedown = (e) => {
    e.preventDefault();
  };

  deleteBtn.onclick = () => {
    deleteTask(index);
  };

  li.appendChild(checkbox);
  li.appendChild(input);
  li.appendChild(deleteBtn);

  input.focus();

  input.onblur = () => {
    const newText = input.value.trim();
    if (newText !== "") {
      tasks[index].text = newText;
      saveTasksToStorage(tasks);
    }
    renderTasks();
  };

  input.onkeydown = (e) => {
    if (e.key === "Enter") {
      input.blur();
    }
  };
}






// ✅ Auxiliar para recriar checkbox se apagar tudo no li
function createCheckbox(checked, index) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = checked;
  checkbox.className = "task-checkbox";
  checkbox.onchange = () => toggleTask(index);
  return checkbox;
}

