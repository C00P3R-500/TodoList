import { loadProjects } from "./storage.js";

export const projects = loadProjects();

export function newProject(title, dueDate, priority) {
    const project = {
        title: title,
        dueDate: dueDate,
        priority: priority,
        tasks: [],
        isOpen: false,
        taskNumber: 0,
        taskCompleted: 0
    };

    projects.push(project);
}

export function newTask(title, project) {
    const task = {
        title: title,
        completed: false
    };

    project.taskNumber ++;
    console.log(project.taskNumber);
    console.log(project.taskCompleted);
    project.tasks.push(task);
}

export function importantProjects(projects) {
    const iProjects = [];

    for(const project of projects) {
        if(project.priority === "Urgent" || project.priority === "High"){
            iProjects.push(project);
        }
    }
    return iProjects;
}

export function completedProjects(projects) {
    const cProjects = [];

    for(const project of projects){
        if(project.taskNumber > 0 && project.taskNumber === project.taskCompleted) {
            cProjects.push(project);
        } 
    }
    return cProjects;
}