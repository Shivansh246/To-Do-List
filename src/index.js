import { createTodo } from "../modules/todo.js";
import { createProject } from "../modules/project.js";
import { renderTodos, renderProjects } from "../dom/ui.js";

const projects = [];
const todo1 = createTodo(
    "study dsa",
    "complete 2 leetcode problems",
    "2026-08-25",
    "high"
);
const dsa = createProject("Leetcode");
dsa.todos.push(todo1);
const dbms = createProject("DBMS");
projects.push(dsa,dbms);
renderProjects(projects);


const todoForm = document.querySelector("#todo-form");
todoForm.addEventListener("submit",(even) =>{
    event.preventDefault();
    const title=document.querySelector("#title");
    const desc=document.querySelector("#desc");
    const duedate=document.querySelector("#duedate");
    const priority=document.querySelector("#priority");
    
    const todo=createTodo(title,desc,duedate,priority)
    console.log(todo);
})