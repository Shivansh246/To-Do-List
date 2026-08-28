import { createTodo } from "../modules/todo.js";
import { createProject } from "../modules/project.js";

import { renderTodos, renderProjects } from "../dom/ui.js";


const projects = [];

let currentProject = null;

let editingTodo = null;
let editingTodoProject = null;

let editingProject = null;

const todoDialog = document.querySelector("#todo-dialog");
const todoForm = document.querySelector("#todo-form");

const addTodoBtn = document.querySelector("#add-todo-btn");
const cancelBtn = document.querySelector("#cancel-btn");

const projectDialog = document.querySelector("#project-dialog");
const projectForm = document.querySelector("#project-form");

const addProjectBtn = document.querySelector("#add-project-btn");
const cancelProjectBtn = document.querySelector("#cancel-project-btn");


function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
}

function loadProjects() {
    const data = localStorage.getItem("projects");

    if (data !== null) {
        projects.push(...JSON.parse(data));
    }
}

function resetTodoForm() {
    todoForm.reset();

    editingTodo = null;
    editingTodoProject = null;
}


function resetProjectForm() {
    projectForm.reset();

    editingProject = null;
}

function populateProjectDropDown() {
    const projectSelect = document.querySelector("#todo-project");

    projectSelect.innerHTML = "";

    const defaultOption = document.createElement("option");

    defaultOption.value = "";
    defaultOption.textContent = "Select a project";
    defaultOption.disabled = true;
    defaultOption.selected = true;

    projectSelect.appendChild(defaultOption);

    projects.forEach(project => {
        const option = document.createElement("option");

        option.value = project.name;
        option.textContent = project.name;

        projectSelect.appendChild(option);
    });
}

function refreshProjects() {
    renderProjects(
        projects,

        // Project clicked
        project => {
            currentProject = project;

            renderTodos(
                project.todos,

                // Edit Todo
                todo => {
                    editingTodo = todo;
                    editingTodoProject = project;

                    populateProjectDropDown();

                    document.querySelector("#title").value = todo.title;
                    document.querySelector("#desc").value = todo.description;
                    document.querySelector("#dueDate").value = todo.dueDate;
                    document.querySelector("#priority").value = todo.priority;

                    document.querySelector("#todo-project").value =
                        project.name;

                    todoDialog.showModal();
                },

                // Delete Todo
                todo => {
                    const index = project.todos.indexOf(todo);

                    project.todos.splice(index, 1);

                    saveProjects();

                    renderCurrentProject();
                },

                // Toggle Todo
                (todo, completed) => {
                    todo.completed = completed;

                    saveProjects();

                    renderCurrentProject();
                }
            );
        },

        // Delete Project
        project => {
            const index = projects.indexOf(project);

            projects.splice(index, 1);

            if (currentProject === project) {
                currentProject = null;

                document.querySelector("#todos").innerHTML = "";
            }

            saveProjects();

            refreshProjects();
        },

        // Edit Project
        project => {
            editingProject = project;

            document.querySelector("#project-name").value = project.name;

            projectDialog.showModal();
        }
    );
}


function renderCurrentProject() {
    if (currentProject === null) {
        document.querySelector("#todos").innerHTML = "";
        return;
    }

    renderTodos(
        currentProject.todos,

        // Edit
        todo => {
            editingTodo = todo;
            editingTodoProject = currentProject;

            populateProjectDropDown();

            document.querySelector("#title").value = todo.title;
            document.querySelector("#desc").value = todo.description;
            document.querySelector("#dueDate").value = todo.dueDate;
            document.querySelector("#priority").value = todo.priority;

            document.querySelector("#todo-project").value =
                currentProject.name;

            todoDialog.showModal();
        },

        // Delete
        todo => {
            const index = currentProject.todos.indexOf(todo);

            currentProject.todos.splice(index, 1);

            saveProjects();

            renderCurrentProject();
        },

        // Toggle
        (todo, completed) => {
            todo.completed = completed;

            saveProjects();

            renderCurrentProject();
        }
    );
}

addTodoBtn.addEventListener("click", () => {
    resetTodoForm();

    populateProjectDropDown();

    todoDialog.showModal();
});


cancelBtn.addEventListener("click", () => {
    resetTodoForm();

    todoDialog.close();
});


todoForm.addEventListener("submit", event => {
    event.preventDefault();

    const projectName =
        document.querySelector("#todo-project").value;

    const project = projects.find(
        project => project.name === projectName
    );

    if (project === undefined) {
        return;
    }

    const title = document.querySelector("#title").value;
    const desc = document.querySelector("#desc").value;
    const dueDate = document.querySelector("#dueDate").value;
    const priority = document.querySelector("#priority").value;


    // CREATE TODO
    if (editingTodo === null) {
        const todo = createTodo(
            title,
            desc,
            dueDate,
            priority
        );

        project.todos.push(todo);
    }


    // EDIT TODO
    else {
        const oldProject = editingTodoProject;

        editingTodo.title = title;
        editingTodo.description = desc;
        editingTodo.dueDate = dueDate;
        editingTodo.priority = priority;


        // Move Todo to another project
        if (oldProject !== project) {
            const index = oldProject.todos.indexOf(editingTodo);

            if (index !== -1) {
                oldProject.todos.splice(index, 1);
            }

            project.todos.push(editingTodo);
        }
    }


    saveProjects();

    currentProject = project;

    resetTodoForm();

    todoDialog.close();

    renderCurrentProject();
});

addProjectBtn.addEventListener("click", () => {
    resetProjectForm();

    projectDialog.showModal();
});


cancelProjectBtn.addEventListener("click", () => {
    resetProjectForm();

    projectDialog.close();
});


projectForm.addEventListener("submit", event => {
    event.preventDefault();

    const projectName =
        document.querySelector("#project-name").value;
    const duplicate = projects.some(project =>
        project !== editingProject && project.name === projectName
    );

    if (duplicate) {
        alert("A project with this name already exists.");
        return;
    }

    // CREATE PROJECT
    if (editingProject === null) {
        const project = createProject(projectName);

        projects.push(project);
    }


    // EDIT PROJECT
    else {
        editingProject.name = projectName;
    }


    saveProjects();

    resetProjectForm();

    projectDialog.close();

    refreshProjects();
});

loadProjects();

refreshProjects();