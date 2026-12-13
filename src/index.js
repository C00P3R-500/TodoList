import "./style.css";
import dropDown from "./dropDown.svg";
import dropUp from "./dropUp.svg";
import { content, showProjects } from "./dom.js";
import { projects, newProject } from "./data.js";

const projectDropdown = document.querySelector(".project-dropdown");
const tasks = document.querySelector(".tasks");

const projectForm = document.querySelector("#project-form");
const dialog = document.querySelector("#addDialog");
const addProjectBtn = document.querySelector("#addProjectBtn");
const closeProjectBtn = document.querySelector("#closeProjectBtn");

projectDropdown.addEventListener("click", () => {
    tasks.classList.toggle("show");

    if (tasks.classList.contains("show")) {
        projectDropdown.src = dropDown;
    } else {
        projectDropdown.src = dropUp;
}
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


