export const projects = [];

export function newProject (title, dueDate, priority, ) {
    const project = {
        title: title,
        dueDate: dueDate,
        priority: priority
    };

    projects.push(project);
}