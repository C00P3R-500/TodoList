import { loadProjects } from "./storage.js";

export const projects = loadProjects();

export function newProject(title, dueDate, priority) {
    const project = {
        title: title,
        dueDate: dueDate,
        priority: priority,
        tasks: [],
        isOpen: false
    };

    projects.push(project);
}

export function newTask(title, project) {
    const task = {
        title: title
    };

    project.tasks.push(task);
}

export function importantProjects(projects) {
    const iProjects = []

    for(const project of projects) {
        if(project.priority === "Urgent" || project.priority === "High"){
            iProjects.push(project);
        }
    }
    return iProjects;
}