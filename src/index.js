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
  const myProject = new Project("All");
  myArr = [myProject];
  saveProjects(myArr);
}
export { myArr };

loadDom();
console.log(myArr);
