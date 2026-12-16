const addForm = document.getElementById("task-form");
const addInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterBtns = document.querySelectorAll(".filter-btn");
let tasks = [];
let currentFilter = "All";

function updateCount() {
  const left = tasks.filter(function (t) {
    return !t.done;
  }).length;
  taskCount.textContent = left + " tasks left";
}

filterBtns.forEach((ele) => {
  ele.addEventListener("click", () => {
    currentFilter = ele.textContent;
    renderTasks();
  });
});

function visibleTasks() {
  if (currentFilter === "All") {
    return tasks;
  } else if (currentFilter === "Active") {
    return tasks.filter(function (t) {
      return !t.done;
    });
  } else {
    return tasks.filter(function (t) {
      return t.done;
    });
  }
}

function renderTasks() {
  taskList.textContent = "";
  visibleTasks().forEach(function (task) {
    const li = document.createElement("li");
    li.className = "task";

    const checkBox = document.createElement("input");
    checkBox.className = "task-check";
    checkBox.type = "checkbox";
    checkBox.addEventListener("click", function (e) {
      li.classList.toggle("done");
      task.done = checkBox.checked;
      updateCount();
    });
    li.appendChild(checkBox);


    const span = document.createElement("span");
    span.textContent = task.text;
    span.className = "task-text";
    li.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "&times;";
    deleteBtn.className = "task-delete";
    deleteBtn.ariaLabel = "Delete task";
    deleteBtn.addEventListener("click", function (e) {
      li.remove();
      tasks = tasks.filter(function (t) {
        return t.id !== task.id;
      });
      updateCount();
    });
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

addForm.addEventListener("submit", function (e) {
  e.preventDefault();
  if (addInput.value.trim() === "") return;

  const task = {
    id: Date.now(),
    text: addInput.value,
    done: false,
  };
  tasks.push(task);
  updateCount();

  const li = document.createElement("li");
  li.className = "task";

  const checkBox = document.createElement("input");
  checkBox.className = "task-check";
  checkBox.type = "checkbox";
  checkBox.addEventListener("click", function (e) {
    li.classList.toggle("done");
    task.done = checkBox.checked;
    updateCount();
  });
  li.appendChild(checkBox);

  const span = document.createElement("span");
  span.textContent = addInput.value;
  span.className = "task-text";
  li.appendChild(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "&times;";
  deleteBtn.className = "task-delete";
  deleteBtn.ariaLabel = "Delete task";
  deleteBtn.addEventListener("click", function (e) {
    li.remove();
    tasks = tasks.filter(function (t) {
      return t.id !== task.id;
    });
    updateCount();
  });
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
  addInput.value = "";
  console.log(tasks);
});
