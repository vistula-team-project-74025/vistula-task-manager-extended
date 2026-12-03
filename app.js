let config;
let categories = [];

async function api(path, options = {}) {
  const response = await fetch(config.supabaseUrl + "/rest/v1/" + path, {
    ...options,
    headers: {
      apikey: config.supabaseAnonKey,
      "Content-Type": "application/json",  
      Prefer: "return=representation",
      ...(options.headers || {})
    }
  });
  if (!response.ok) {
    throw new Error(await response.text());
  }
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

// GET /categories?select=*
async function loadCategories() {
  categories = await api("categories?select=*&order=id");
  fillCategorySelect(document.getElementById("taskCategory"), false);
  fillCategorySelect(document.getElementById("filterCategory"), true);
}

function fillCategorySelect(select, withAll) {
  select.innerHTML = "";
  if (withAll) {
    const all = document.createElement("option");
    all.value = "all";
    all.textContent = "All categories";
    select.appendChild(all);
  }
  categories.forEach((c) => {
    const option = document.createElement("option");
    option.value = c.id;
    option.textContent = c.name;
    select.appendChild(option);
  });
}

// POST /categories
async function addCategory() {
  const input = document.getElementById("categoryName");
  const name = input.value.trim();
  if (!name) return;
  await api("categories", { method: "POST", body: JSON.stringify({ name }) });
  input.value = "";
  await loadCategories();
}

// POST /tasks
async function addTask() {
  const title = document.getElementById("taskTitle").value.trim();
  const description = document.getElementById("taskDescription").value.trim();
  const categoryId = Number(document.getElementById("taskCategory").value);
  if (!title) return;
  await api("tasks", {
    method: "POST",
    body: JSON.stringify({ title, description, category_id: categoryId })
  });
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDescription").value = "";
  await loadTasks();
}

// GET /tasks?select=*,categories(name) with optional filters
async function loadTasks() {
  let path = "tasks?select=*,categories(name)&order=id";
  const cat = document.getElementById("filterCategory").value;
  const status = document.getElementById("filterStatus").value;
  if (cat !== "all") path += "&category_id=eq." + cat;
  if (status !== "all") path += "&completed=eq." + status;

  const tasks = await api(path);
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.onchange = () => updateTask(task.id, { completed: checkbox.checked });

    const text = document.createElement("span");
    const categoryName = task.categories ? task.categories.name : "No category";
    text.textContent = " " + task.title + " (" + categoryName + ") " + (task.description || "") + " ";

    const select = document.createElement("select");
    categories.forEach((c) => {
      const option = document.createElement("option");
      option.value = c.id;
      option.textContent = c.name;
      if (c.id === task.category_id) option.selected = true;
      select.appendChild(option);
    });
    select.onchange = () => updateTask(task.id, { category_id: Number(select.value) });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      const newTitle = prompt("New title:", task.title);
      if (newTitle) updateTask(task.id, { title: newTitle });
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(task.id);

    li.append(checkbox, text, select, editBtn, deleteBtn);
    list.appendChild(li);
  });
}

// PATCH /tasks?id=eq.1
async function updateTask(id, changes) {
  await api("tasks?id=eq." + id, { method: "PATCH", body: JSON.stringify(changes) });
  await loadTasks();
}

// DELETE /tasks?id=eq.1
async function deleteTask(id) {
  await api("tasks?id=eq." + id, { method: "DELETE" });
  await loadTasks();
}

async function start() {
  const response = await fetch("config.json");
  config = await response.json();
  document.getElementById("addCategoryBtn").onclick = addCategory;
  document.getElementById("addTaskBtn").onclick = addTask;
  document.getElementById("applyFiltersBtn").onclick = loadTasks;
  await loadCategories();
  await loadTasks();
}

start().catch((error) => alert("Error: " + error.message));