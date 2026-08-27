function renderTodos(todos,onEdit) {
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

        const dueDate = document.createElement("p");
        dueDate.textContent = `Due: ${todo.dueDate}`;

        const priority = document.createElement("p");
        priority.textContent=`Priority: ${todo.priority}`;

        const status = document.createElement("p");
        status.textContent = `status: ${todo.completed?"completed":"not completed"}`;

        const deletebtn = document.createElement("button");
        deletebtn.textContent="Delete";

        const editBtn = document.createElement("button");
        editBtn.textContent="Edit"; 
        
        deletebtn.addEventListener("click",()=>{
            const index=todos.indexOf(todo);
            todos.splice(index,1);
            renderTodos(todos);
        });
        editBtn.addEventListener("click",()=>{
            onEdit(todo);
        });
        
        todoElement.appendChild(checkbox);
        todoElement.appendChild(title);
        todoElement.appendChild(desc);
        todoElement.appendChild(dueDate);
        todoElement.appendChild(priority);
        todoElement.appendChild(status);
        todoElement.appendChild(deletebtn);
        todoElement.appendChild(editBtn);

        todoContainer.appendChild(todoElement);
    })
}

function renderProjects(projects,onProjectClick,onProjectDelete,onProjectEdit) {
    const projectContainer = document.querySelector("#projects");
    projectContainer.innerHTML="";
    projects.forEach( project =>{
        const projectElement = document.createElement("div");
        projectElement.textContent=project.name;

        const deleteBtn=document.createElement("button");
        deleteBtn.textContent="Delete";
        deleteBtn.addEventListener("click",(event)=>{
            event.stopPropagation();// after clicking on delete the click will not bubble up and 
                                    // the project click listener will not listen to it.
            const index=projects.indexOf(project);
            projects.splice(index,1);
            onProjectDelete(project);
            renderProjects(projects,onProjectClick,onProjectDelete);
        })
        projectElement.appendChild(deleteBtn);
        projectElement.addEventListener("click",()=>{
            onProjectClick(project);
             document.querySelectorAll("#projects div").forEach(element => {
                element.classList.remove("selected");
            });

            projectElement.classList.add("selected");
        });

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", (event) => {
            event.stopPropagation();
            onProjectEdit(project);
        });
        projectContainer.appendChild(projectElement);
        projectElement.appendChild(editButton);        

    });
}

export { renderTodos, renderProjects };