import { createTodo } from "../modules/todo.js";
import { createProject } from "../modules/project.js";
import { renderTodos, renderProjects } from "../dom/ui.js";

const projects = [];
let currentProject=null;
let editingTodo=null;
let editingProject = null;
function resetTodoForm() {
    todoForm.reset();
    editingTodo = null;
}
const todoDialog=document.querySelector("#todo-dialog");
const addBtn = document.querySelector("#add-todo-btn");
const cancelBtn=document.querySelector("#cancel-btn");

addBtn.addEventListener("click",()=>{
    resetTodoForm();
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
            document.querySelector("#duedate").value = todo.duedate;
            document.querySelector("#priority").value = todo.priority;
            editingTodo=todo;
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
    
    const title=document.querySelector("#title").value;
    const desc=document.querySelector("#desc").value;
    const duedate=document.querySelector("#duedate").value;
    const priority=document.querySelector("#priority").value;
    if(editingTodo===null){
        const todo=createTodo(title,desc,duedate,priority)
        currentProject.todos.push(todo);
    }else{
        editingTodo.title = title;
        editingTodo.description = desc;
        editingTodo.dueDate = duedate;
        editingTodo.priority = priority;

        editingTodo = null;
    }
    renderTodos(currentProject.todos,(todo)=>{
            document.querySelector("#title").value = todo.title;
            document.querySelector("#desc").value = todo.description;
            document.querySelector("#duedate").value = todo.duedate;
            document.querySelector("#priority").value = todo.priority;
            editingTodo=todo;
            todoDialog.showModal();
        });
        resetTodoForm();
    todoDialog.close();
})
