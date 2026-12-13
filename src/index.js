import "./style.css";
import { content, showProjects } from "./dom.js";
import { projects, newProject, importantProjects } from "./data.js";


const projectForm = document.querySelector("#project-form");
const dialog = document.querySelector("#addP-Dialog");
const addProjectBtn = document.querySelector("#addProjectBtn");
const closeProjectBtn = document.querySelector("#closeProjectBtn");

const projectsBtn = document.querySelector("#projectsBtn");
const importantBtn = document.querySelector("#importantBtn");

projectsBtn.addEventListener("click", () => {
    showProjects(projects);
});

importantBtn.addEventListener("click", () => {
    showProjects(importantProjects(projects));
});

addProjectBtn.addEventListener("click", () => {
    dialog.showModal();
});

closeProjectBtn.addEventListener("click", () => {
    dialog.close();
});

projectForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.querySelector("#Title").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#Priority").value;

    newProject(title, dueDate, priority);
    showProjects(projects);

    dialog.close();
    projectForm.reset();
});

showProjects(projects);
