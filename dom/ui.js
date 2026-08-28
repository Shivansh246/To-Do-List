function renderTodos(todos, onEdit, onDelete, onToggle) {
    const todoContainer = document.querySelector("#todos");

    todoContainer.innerHTML = "";

    todos.forEach(todo => {
        const todoElement = document.createElement("div");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        checkbox.addEventListener("change", () => {
            onToggle(todo, checkbox.checked);
        });

        const title = document.createElement("h3");
        title.textContent = todo.title;

        const desc = document.createElement("p");
        desc.textContent = todo.description;

        const dueDate = document.createElement("p");
        dueDate.textContent = `Due: ${todo.dueDate}`;

        const priority = document.createElement("p");
        priority.textContent = `Priority: ${todo.priority}`;
        priority.classList.add(`priority-${todo.priority}`);

        const status = document.createElement("p");
        status.textContent = `Status: ${
            todo.completed ? "completed" : "not completed"
        }`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            onDelete(todo);
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", () => {
            onEdit(todo);
        });

        todoElement.appendChild(checkbox);
        todoElement.appendChild(title);
        todoElement.appendChild(desc);
        todoElement.appendChild(dueDate);
        todoElement.appendChild(priority);
        todoElement.appendChild(status);
        todoElement.appendChild(deleteBtn);
        todoElement.appendChild(editBtn);

        todoContainer.appendChild(todoElement);
    });
}


function renderProjects(
    projects,
    onProjectClick,
    onProjectDelete,
    onProjectEdit
) {
    const projectContainer = document.querySelector("#projects");

    projectContainer.innerHTML = "";

    projects.forEach(project => {
        const projectElement = document.createElement("div");

        const projectName = document.createElement("span");
        projectName.textContent = project.name;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", event => {
            event.stopPropagation();

            onProjectDelete(project);
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", event => {
            event.stopPropagation();

            onProjectEdit(project);
        });

        projectElement.appendChild(projectName);
        projectElement.appendChild(editBtn);
        projectElement.appendChild(deleteBtn);

        projectElement.addEventListener("click", () => {
            onProjectClick(project);

            document
                .querySelectorAll("#projects div")
                .forEach(element => {
                    element.classList.remove("selected");
                });

            projectElement.classList.add("selected");
        });

        projectContainer.appendChild(projectElement);
    });
}


export { renderTodos, renderProjects };