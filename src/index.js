import "./style.css";
import { content, showProjects, selectedProject, Tdialog } from "./dom.js";
import { projects, newProject, importantProjects, newTask, completedProjects } from "./data.js";


const projectForm = document.querySelector("#project-form");
const taskForm = document.querySelector("#task-form");
const dialog = document.querySelector("#addP-Dialog");
const addProjectBtn = document.querySelector("#addProjectBtn");
const closeProjectBtn = document.querySelector("#closeProjectBtn");

const projectsBtn = document.querySelector("#projectsBtn");
const importantBtn = document.querySelector("#importantBtn");
const completedBtn = document.querySelector("#completedBtn")

projectsBtn.addEventListener("click", () => {
    showProjects(projects);
});

importantBtn.addEventListener("click", () => {
    showProjects(importantProjects(projects));
});

completedBtn.addEventListener("click", () => {
    showProjects(completedProjects(projects));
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

taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = document.querySelector("#taskTitle").value;

    newTask(title, selectedProject);
    showProjects(projects);

    Tdialog.close();
    taskForm.reset();
});

showProjects(projects);
