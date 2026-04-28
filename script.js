let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveUser() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;

  if (!name || !age || !gender) {
    alert("Please fill all details");
    return;
  }

  localStorage.setItem("user", JSON.stringify({ name, age, gender }));

  document.getElementById("userForm").style.display = "none";
  document.getElementById("app").style.display = "block";

  document.getElementById("welcomeText").innerText = `Hello, ${name}!`;
  renderTasks();
}

function loadUser() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (user) {
    document.getElementById("userForm").style.display = "none";
    document.getElementById("app").style.display = "block";
    document.getElementById("welcomeText").innerText = `Hello, ${user.name}!`;
    renderTasks();
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById("taskInput").value;

  if (title === "") return;

  tasks.push({ title, completed: false });
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.title}
      </span>
      <div>
        <input type="checkbox" onclick="toggleTask(${index})" ${task.completed ? "checked" : ""}>
        <button onclick="deleteTask(${index})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });
}

loadUser();