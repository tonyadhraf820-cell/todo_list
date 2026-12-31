import "./main.css";

import { myArr } from "./index.js";
import { saveProjects } from "./storage.js";
export default function loadDom() {
  const nav = document.createElement("nav");
  const container = document.createElement("div");
  container.classList.add("container");

  for (let i = 0; i < myArr.length; i++) {
    const projectList = document.createElement("ul");

    const projectTitle = document.createElement("h3");
    projectTitle.textContent = myArr[i].title;

    projectList.append(projectTitle);

    for (let j = 0; j < myArr[i]["todosArray"].length; j++) {
      const li = document.createElement("li");
      li.dataset.id = myArr[i].id;
      li.dataset.arrayId = myArr[i]["todosArray"][j].id;
      li.textContent = myArr[i]["todosArray"][j].title;
      projectList.append(li);
    }
    nav.append(projectList);
  }

  nav.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li) return;
    container.replaceChildren();
    const targetProject = myArr.find((project) => li.dataset.id === project.id);
    const targetTodo = targetProject.todosArray.find(
      (todo) => li.dataset.arrayId === todo.id,
    );
    console.log(targetTodo);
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
      todoDetails.style.opacity === "0.5"
        ? (todoDetails.style.opacity = "1")
        : (todoDetails.style.opacity = "0.5");
    });

    const todoDelete = document.createElement("div");
    todoDelete.classList.add("todoDelete");
    todoDelete.textContent = "delete";

    todoDelete.addEventListener("click", function () {
      if (targetProject) {
        targetProject.todosArray = targetProject.todosArray.filter(
          (todo) => todo.id !== li.dataset.arrayId,
        );
      }

      saveProjects(myArr);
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
    container.append(todoDetails);
  });
  document.body.append(nav, container);
}
