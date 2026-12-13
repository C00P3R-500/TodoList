import down from "./dropDown.svg";
import up from "./dropUp.svg";
import deleteIcon from "./blackDelete.svg";
import { saveProjects } from "./storage.js";

export const content = document.querySelector(".content");
const Tdialog = document.querySelector("#addT-Dialog");
const closeTaskBtn = document.querySelector("#closeTaskBtn");


export function showProjects(projects) {

    content.innerHTML = "";

    if(projects.length === 0) {
        const noProjects = document.createElement("em");
        noProjects.textContent = "No Current Projects Add One!";
        content.appendChild(noProjects);
    }

    for(const project of projects) {
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project");
        content.appendChild(projectDiv);

        const infoDiv = document.createElement("div");
        infoDiv.classList.add("project-info");
        projectDiv.appendChild(infoDiv);

        const containerOne = document.createElement("div");
        containerOne.classList.add("project-container");
        infoDiv.appendChild(containerOne);

        const deleteBtn = document.createElement("img");
        deleteBtn.src = deleteIcon;
        deleteBtn.classList.add("delete-project");
        deleteBtn.addEventListener("click", () => {
            const index = projects.indexOf(project);
            projects.splice(index, 1);
            showProjects(projects);
        });
        containerOne.appendChild(deleteBtn);

        const textDiv = document.createElement("div");
        textDiv.classList.add("project-text");
        textDiv.textContent = project.title; 
        containerOne.appendChild(textDiv);

        const containerTwo = document.createElement("div");
        containerTwo.classList.add("project-container");
        infoDiv.appendChild(containerTwo);

        const priorityDiv = document.createElement("div");
        priorityDiv.classList.add("project-priority");
        priorityDiv.textContent = project.priority; 
        containerTwo.appendChild(priorityDiv);

        const projectDate = document.createElement("div");
        projectDate.classList.add("project-date");
        projectDate.textContent = project.dueDate;
        containerTwo.appendChild(projectDate);

        const numberTasks = document.createElement("div");
        numberTasks.classList.add("project-text");
        numberTasks.textContent = "0/0"; 
        containerTwo.appendChild(numberTasks);

        const dropUp = document.createElement("img");
        dropUp.src = up;
        dropUp.classList.add("project-dropdown");
        dropUp.addEventListener("click", () => {
            tasks.classList.toggle("show");
    
            if (tasks.classList.contains("show")) {
            dropUp.src = down;
            } else {
            dropUp.src = up;
            }
            });
        containerTwo.appendChild(dropUp);

        const tasks = document.createElement("div");
        tasks.classList.add("tasks");
        projectDiv.appendChild(tasks);

        const noTasks = document.createElement("em");
        noTasks.innerHTML = "No Current Tasks Add One!";
        tasks.appendChild(noTasks);

        const taskBtn = document.createElement("button");
        taskBtn.innerHTML = "ADD TASK";
        taskBtn.classList.add("addTaskBtn");
        taskBtn.addEventListener("click", () => {
            Tdialog.showModal();
        });
        closeTaskBtn.addEventListener("click", () => {
            Tdialog.close();
        })
        tasks.appendChild(taskBtn);
    }
    saveProjects(projects);    
}