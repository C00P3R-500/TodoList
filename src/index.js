import "./style.css";

const project = document.querySelector(".project-status");
const tasks = document.querySelector(".tasks");

const projectForm = document.querySelector("#project-form");
const dialog = document.querySelector("#addDialog");
const addProjectBtn = document.querySelector("#addProjectBtn");
const closeProjectBtn = document.querySelector("#closeProjectBtn");

project.addEventListener("click", () => {
    tasks.classList.toggle("show");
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

    dialog.close();
    projectForm.reset();
});