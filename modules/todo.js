function createTodo(title,description,duedate,priority,) {
    return {
        title:title,
        description:description,
        duedate:duedate,
        priority:priority,
        completed:false,
    };
}

export { createTodo };