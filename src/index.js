import "./main.css";

import { Project } from "./logic.js";
import { saveProjects, loadProjects } from "./storage.js";
import loadDom from "./dom.js";
// localStorage.clear();
const savedProjects = loadProjects();
let myArr = [];
if (savedProjects) {
  myArr = savedProjects;
} else {
  const myProject = new Project("one");
  myProject.addTodo("first", "des", "11/2", 1);
  const myProject2 = new Project("two");
  myProject2.addTodo("second", "des", "11/2", 1);
  myProject2.addTodo("third", "des", "22/1", 1);
  myArr = [myProject, myProject2];
  saveProjects(myArr);
}
export { myArr };
loadDom();
console.log(myArr);
