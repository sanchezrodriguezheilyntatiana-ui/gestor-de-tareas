// Seleccionar elementos del DOM
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");

// Array para almacenar tareas
let tasks = [];

// Renderizar lista dinámicamente
function renderTasks() {
  taskList.innerHTML = ""; 
  const fragment = document.createDocumentFragment();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    li.dataset.index = index; 

    if (task.completed) li.classList.add("completed");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.classList.add("delete-btn");

    li.appendChild(deleteBtn);
    fragment.appendChild(li);
  });

  taskList.appendChild(fragment);
}

// Evento: agregar tarea
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text === "") return alert("Escribe una tarea válida.");

  tasks.push({ text, completed: false });
  input.value = "";
  renderTasks();
});

// Delegación de eventos en lista
taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const index = li.dataset.index;

  if (e.target.classList.contains("delete-btn")) {
    tasks.splice(index, 1); 
  } else {
    tasks[index].completed = !tasks[index].completed; 
  }
  renderTasks();
});
