import { createTodo } from "../modules/todo.js";
import { createProject } from "../modules/project.js";
import { renderTodos, renderProjects } from "../dom/ui.js";

const projects = [];
let currentProject=null;
const todoDialog=document.querySelector("#todo-dialog");
const addBtn = document.querySelector("#add-todo-btn");
const cancelBtn=document.querySelector("#cancel-btn");

addBtn.addEventListener("click",()=>{
    todoDialog.showModal(); 
})
cancelBtn.addEventListener("click",()=>{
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
    const project=createProject(projectName);
    projects.push(project);
    renderProjects(projects,
        (project)=>{
        currentProject=project;
        renderTodos(project.todos);
        },(project)=>{
            if(currentProject===project){
                currentProject=null;
                document.querySelector("#todos");
                document.querySelector("#todos").innerHTML = "";
            }
    })
    projectDialog.close();
})

const todoForm = document.querySelector("#todo-form");
todoForm.addEventListener("submit",(event) =>{
    event.preventDefault();
    const title=document.querySelector("#title").value;
    const desc=document.querySelector("#desc").value;
    const duedate=document.querySelector("#duedate").value;
    const priority=document.querySelector("#priority").value;
    
    const todo=createTodo(title,desc,duedate,priority)
    currentProject.todos.push(todo);
    renderTodos(currentProject.todos);
    todoDialog.close();
})
