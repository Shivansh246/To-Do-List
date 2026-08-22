function renderTodos(todos) {
    const todoContainer = document.querySelector("#todos");
    todoContainer.innerHTML="";
    todos.forEach(todo =>{
        const todoElement = document.createElement("div");
        
        const checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.checked=todo.completed;

        checkbox.addEventListener("change",()=>{
            todo.completed=checkbox.checked;
            renderTodos(todos);
        })
        const title = document.createElement("h3");
        title.textContent=todo.title;

        const desc = document.createElement("p");
        desc.textContent = todo.description;

        const duedate = document.createElement("p");
        duedate.textContent = `Due: ${todo.duedate}`;

        const priority = document.createElement("p");
        priority.textContent=`Priority: ${todo.priority}`;

        const status = document.createElement("p");
        status.textContent = `status: ${todo.completed?"completed":"not completed"}`;

        todoElement.appendChild(checkbox);
        todoElement.appendChild(title);
        todoElement.appendChild(desc);
        todoElement.appendChild(duedate);
        todoElement.appendChild(priority);
        todoElement.appendChild(status);

        todoContainer.appendChild(todoElement);
    })
}

function renderProjects(projects) {
    const projectContainer = document.querySelector("#projects");
    projectContainer.innerHTML="";
    projects.forEach( project =>{
        const projectElement = document.createElement("div");
        projectElement.textContent=project.name;
        projectElement.addEventListener("click",()=>{
            renderTodos(project.todos);
        })
        projectContainer.appendChild(projectElement);
    });
}

export { renderTodos, renderProjects };