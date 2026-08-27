import { createTodo } from "../modules/todo.js";
import { createProject } from "../modules/project.js";
import { renderTodos, renderProjects } from "../dom/ui.js";

const projects = [];
let currentProject=null;
let editingTodo=null;
let editingProject = null;
let editingTodoProject = null;

function resetTodoForm() {
    todoForm.reset();
    editingTodo = null;
    editingTodoProject = null;
}
const todoDialog=document.querySelector("#todo-dialog");
const addTodoBtn = document.querySelector("#add-todo-btn");
const cancelBtn=document.querySelector("#cancel-btn");

addTodoBtn.addEventListener("click",()=>{
    resetTodoForm();
    populateProjectDropDown();
    todoDialog.showModal(); 
})
cancelBtn.addEventListener("click",()=>{
    resetTodoForm();
    todoDialog.close();
})

const projectDialog = document.querySelector("#project-dialog");
const addProjectBtn = document.querySelector("#add-project-btn");
const cancelProjectBtn = document.querySelector("#cancel-project-btn");
const projectForm = document.querySelector("#project-form");

addProjectBtn.addEventListener("click", () => {
    projectDialog.showModal();
});

cancelProjectBtn.addEventListener("click", () => {
    projectDialog.close();
});

projectForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    const projectName=document.querySelector("#project-name").value;
    if(editingProject===null){
        const project=createProject(projectName);
        projects.push(project);
    }else{
        editingProject.name=projectName;
        editingProject=null;
    }
    renderProjects(projects,
        (project)=>{
        currentProject=project;
        renderTodos(project.todos,(todo)=>{
            document.querySelector("#title").value = todo.title;
            document.querySelector("#desc").value = todo.description;
            document.querySelector("#dueDate").value = todo.dueDate;
            document.querySelector("#priority").value = todo.priority;
            editingTodo=todo;
            populateProjectDropDown();
            todoDialog.showModal();
        });
        },(project)=>{
            if(currentProject===project){
                currentProject=null;
                document.querySelector("#todos");
                document.querySelector("#todos").innerHTML = "";
            }
        },
        (project) => {
            editingProject=project;
            document.querySelector("#project-name").value = project.name;
            projectDialog.showModal();
        })
    projectDialog.close();
})

const todoForm = document.querySelector("#todo-form");
todoForm.addEventListener("submit",(event) =>{
    event.preventDefault();
    const projectName=document.querySelector("#todo-project").value;
    const project = projects.find(project =>project.name===projectName);
    const title=document.querySelector("#title").value;
    const desc=document.querySelector("#desc").value;
    const dueDate=document.querySelector("#dueDate").value;
    const priority=document.querySelector("#priority").value;
    if(editingTodo===null){
        const todo=createTodo(title,desc,dueDate,priority)
        project.todos.push(todo);
    }else{
        const oldProject = editingTodoProject;

        editingTodo.title = title;
        editingTodo.description = desc;
        editingTodo.dueDate = dueDate;
        editingTodo.priority = priority;

        if(oldProject!==project){
            const index=oldProject.todos.indexOf(editingTodo);
            oldProject.todos.splice(index,1);
            project.todos.push(editingTodo);
        }
        editingTodo = null;
    }
    renderTodos(project.todos,(todo)=>{
            document.querySelector("#title").value = todo.title;
            document.querySelector("#desc").value = todo.description;
            document.querySelector("#dueDate").value = todo.dueDate;
            document.querySelector("#priority").value = todo.priority;
            editingTodo=todo;   
            editingTodoProject = project;

            populateProjectDropDown();
            document.querySelector("#todo-project").value=project.name;

            todoDialog.showModal();
        });
        resetTodoForm();
    todoDialog.close();
})

function populateProjectDropDown(){
    const projectSelect = document.querySelector("#todo-project");
    projectSelect.innerHTML="";
    projects.forEach(project =>{
        const option = document.createElement("option");
        option.value = project.name;
        option.textContent=project.name;
        projectSelect.appendChild(option);
    })
}