import "./main.css";

import { myArr } from "./index.js";
import { saveProjects } from "./storage.js";
import { Project } from "./logic.js";
const nav = document.createElement("nav");
const container = document.createElement("div");
container.classList.add("container");

function renderNav() {
  nav.replaceChildren();
  const dialog = document.querySelector("#todo-dialog");
  const newTodo = document.createElement("button");
  newTodo.classList.add("newTodo");
  newTodo.textContent = "Add Todo";
  newTodo.addEventListener("click", (event) => {
    event.preventDefault();
    dialog.showModal();
  });
  nav.append(newTodo);

  for (let i = 0; i < myArr.length; i++) {
    const deleteProjectBtn = document.createElement("button");
    deleteProjectBtn.classList.add("deleteProject");
    deleteProjectBtn.textContent = "Delete Project";
    deleteProjectBtn.addEventListener("click", () => {
      const index = myArr.findIndex((project) => project.id === myArr[i].id);
      if (index !== -1) {
        myArr.splice(index, 1);
      }
      saveProjects(myArr);
      renderNav();
      container.replaceChildren();
    });

    const projectList = document.createElement("ul");
    const projectTitle = document.createElement("h3");
    projectTitle.textContent = `Project: ${myArr[i].title}`;

    projectList.append(projectTitle, deleteProjectBtn);

    for (let j = 0; j < myArr[i]["todosArray"].length; j++) {
      const li = document.createElement("li");
      if (myArr[i]["todosArray"][j].finished) {
        li.classList.add("finished");
      }
      li.dataset.id = myArr[i].id;
      li.dataset.arrayId = myArr[i]["todosArray"][j].id;
      li.textContent = myArr[i]["todosArray"][j].title;
      projectList.append(li);
    }

    nav.append(projectList);
  }
}

export default function loadDom() {
  const dialog = document.querySelector("#todo-dialog");

  const cancelBtn = document.querySelector("#cancel-btn");
  const form = document.querySelector("#todo-form");

  cancelBtn.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  form.addEventListener("submit", () => {
    const title = document.querySelector("#title-input").value;
    const description = document.querySelector("#desc-input").value;
    const date = document.querySelector("#date-input").value;
    const priority = document.querySelector("#priority-input").value;
    let projectName = document.querySelector("#project-input").value;
    if (projectName === "") projectName = "all";
    const existingProject = myArr.find(
      (project) => project.title.toLowerCase() === projectName.toLowerCase(),
    );
    if (existingProject) {
      existingProject.addTodo(title, description, date, priority);
    } else {
      const createdProject = new Project(projectName);
      myArr.push(createdProject);
      createdProject.addTodo(title, description, date, priority);
    }
    form.reset();
    renderNav();
  });
  renderNav();

  function renderTodoDetails(targetProject, targetTodo, li) {
    const todoTitle = document.createElement("div");
    todoTitle.classList.add("todoTitle");
    todoTitle.textContent = targetTodo.title;

    const todoDescription = document.createElement("div");
    todoDescription.classList.add("todoDescription");
    todoDescription.textContent = targetTodo.description;

    const todoDueDate = document.createElement("div");
    todoDueDate.classList.add("todoDueDate");
    todoDueDate.textContent = targetTodo.dueDate;

    const todoPriority = document.createElement("div");
    todoPriority.classList.add("todoPriority");
    todoPriority.textContent = targetTodo.priority;

    const todoFinished = document.createElement("div");
    todoFinished.classList.add("todoFinished");
    todoFinished.textContent = targetTodo.finished;
    todoFinished.addEventListener("click", function () {
      targetTodo.toggleFinished();
      todoFinished.textContent = targetTodo.finished;
      todoDetails.style.opacity = targetTodo.finished ? "0.5" : "1";
      li.classList.toggle("finished", targetTodo.finished);
      saveProjects(myArr);
    });

    const todoDelete = document.createElement("div");
    todoDelete.classList.add("todoDelete");
    todoDelete.textContent = "delete";

    todoDelete.addEventListener("click", function () {
      targetProject.removeTodo(targetTodo.id);
      li.remove();
      container.replaceChildren();
    });

    const todoDetails = document.createElement("div");
    todoDetails.classList.add("todoDetails");
    todoDetails.append(
      todoTitle,
      todoDescription,
      todoDueDate,
      todoPriority,
      todoFinished,
      todoDelete,
    );
    todoDetails.style.opacity = targetTodo.finished ? "0.5" : "1";
    container.append(todoDetails);
  }

  nav.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li) return;
    container.replaceChildren();
    const targetProject = myArr.find((project) => li.dataset.id === project.id);
    const targetTodo = targetProject.todosArray.find(
      (todo) => li.dataset.arrayId === todo.id,
    );
    renderTodoDetails(targetProject, targetTodo, li);
  });

  document.body.append(nav, container);
}
