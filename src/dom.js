import down from "./dropDown.svg";
import up from "./dropUp.svg";
import deleteIcon from "./blackDelete.svg";
import { saveProjects } from "./storage.js";
import { newTask } from "./data.js";

export const content = document.querySelector(".content");
export const Tdialog = document.querySelector("#addT-Dialog");
export const closeTaskBtn = document.querySelector("#closeTaskBtn");
export let selectedProject = null;


function showTasks(project, projects, taskDiv) {
    taskDiv.textContent = "";
    for(const task of project.tasks){
        const taskContainer = document.createElement("div");
        taskContainer.classList.add("taskContainer");
        taskDiv.appendChild(taskContainer); 

        const deleteBtn = document.createElement("img");
        deleteBtn.src = deleteIcon;
        deleteBtn.classList.add("delete-project");
        deleteBtn.addEventListener("click", () => {
            const index = project.tasks.indexOf(task);
            project.tasks.splice(index, 1);
            project.taskNumber --;
            if(task.completed === true) {
                project.taskCompleted --;
            }
            saveProjects(projects);
            showProjects(projects);
        });

        taskContainer.appendChild(deleteBtn);

        const taskTitle = document.createElement("div");
        taskTitle.textContent = task.title;
        taskContainer.appendChild(taskTitle);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("checkbox");

        checkbox.addEventListener("change", () => {
            if(checkbox.checked) {
                project.taskCompleted ++;
            }
            else {
                project.taskCompleted --;
            }

            console.log(project.taskCompleted);
            task.completed = checkbox.checked;
            showProjects(projects);
            saveProjects(projects);
        });

        checkbox.checked = task.completed;

        taskContainer.appendChild(checkbox);
    }
}


export function showProjects(projects) {

    content.innerHTML = "";

    if(projects.length === 0) {
        const noProjects = document.createElement("em");
        noProjects.textContent = "No Current Projects Add One!";
        content.appendChild(noProjects);
    }

    for(const project of projects) {
        const taskDiv = document.createElement("div");
        taskDiv.innerHTML = "";
        
        const projectDiv = document.createElement("div");
        projectDiv.classList.add("project");
        if(project.taskNumber > 0 && project.taskNumber === project.taskCompleted) {
            projectDiv.style.backgroundColor = "lightGreen";
        }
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

        if(project.taskNumber >= 1) {
            numberTasks.textContent = project.taskCompleted + "/" + project.taskNumber;
        }
        else {
            numberTasks.textContent = "0/0";
        }
         
        containerTwo.appendChild(numberTasks);

        const dropUp = document.createElement("img");
        dropUp.src = up;
        dropUp.classList.add("project-dropdown");

        dropUp.addEventListener("click", () => {
            project.isOpen = !project.isOpen;
    
            if (project.isOpen === true) {
                dropUp.src = down;
                taskDiv.classList.add("show");
            } else {
                dropUp.src = up;
                taskDiv.classList.remove("show");
            }
            });
        containerTwo.appendChild(dropUp);

        taskDiv.classList.add("tasks");
        projectDiv.appendChild(taskDiv); 
        if (project.isOpen) {
            taskDiv.classList.add("show");
            dropUp.src = down;
        }      

        if(project.tasks.length === 0){
            const noTasks = document.createElement("em");
            noTasks.innerHTML = "No Current Tasks Add One!";
            taskDiv.appendChild(noTasks);
        }
        else {
            showTasks(project, projects, taskDiv);
        }

        const taskBtn = document.createElement("button");
        taskBtn.innerHTML = "ADD TASK";
        taskBtn.classList.add("addTaskBtn");

        taskBtn.addEventListener("click", () => {
            selectedProject = project;
            Tdialog.showModal();
        });

        closeTaskBtn.addEventListener("click", () => {
            Tdialog.close();
        });

        taskDiv.appendChild(taskBtn);
  
    }
    saveProjects(projects);  
}