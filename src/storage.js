import { Todo, Project } from "./logic.js";

export function saveProjects(projects) {
  const stringProjects = JSON.stringify(projects);
  localStorage.setItem("projects", stringProjects);
}

export function loadProjects() {
  if (localStorage.getItem("projects") === null) return;

  const parsedProjects = JSON.parse(localStorage.getItem("projects"));
  const projects = [];

  for (let project of parsedProjects) {
    const todos = [];

    for (let todo of project.todosArray) {
      todos.push(
        new Todo(
          todo.title,
          todo.description,
          todo.dueDate,
          todo.priority,
          todo.id,
          todo.finished,
        ),
      );
    }

    const myProject = new Project(project.title, project.id, todos);
    projects.push(myProject);
  }
  return projects;
}
