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
dsa.todo.push(todo1);
const dbms = createProject("DBMS");
projects.push(dsa,dbms);
console.log(projects);
