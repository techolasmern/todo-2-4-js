// // localStorage.setItem("token", "1234");

// const token = localStorage.getItem("token");

// console.log(token);

// // sessionStorage.setItem("t1", "123");

// const t1 = sessionStorage.getItem("t1");
// console.log(t1);

// todo list -> tasks

const createTaskObject = (task_title) => {
    const date = new Date();;
    const obj = {
        id: Date.now(), // current time in milliseconds
        title: task_title,
        completed: false,
        createdAt: date.toLocaleString("en-IN")
    };
    return obj;
}

const getTasks = () => {
    const tasks = localStorage.getItem("todo_list");
    if (tasks) {
        return JSON.parse(tasks);
    }
    return [];
}

const createTask = (newTask) => {
    const taskObj = createTaskObject(newTask);
    const tasks = getTasks();
    tasks.push(taskObj);
    localStorage.setItem("todo_list", JSON.stringify(tasks));
}

const updateTask = (taskId, new_title) => {
    const tasks = getTasks();
    const updatedTasks = tasks.map((task) => {
        if (taskId === task.id) {
            return { ...task, title: new_title }
        }
        return task;
    })
    localStorage.setItem("todo_list", JSON.stringify(updatedTasks));
    return true
}

const deleteTask = (taskId) => {
    const tasks = getTasks();
    const updatedTasks = tasks.filter((task) => taskId !== task.id);
    localStorage.setItem("todo_list", JSON.stringify(updatedTasks));
    return true;
}

const toggleTaskStatus = (taskId) => {
    const tasks = getTasks();
    const updatedTasks = tasks.map((task) => {
        if (taskId === task.id) {
            return { ...task, completed: !task.completed }
        }
        return task;
    })
    localStorage.setItem("todo_list", JSON.stringify(updatedTasks));
    return true
}

// createTask("Buy Groceries");
// updateTask(1773825841710, "Buy a car")
// deleteTask(1773825841710);
// toggleTaskStatus(1773825854881);

const tasks = getTasks();
console.log(tasks);

// JSON

// const obj = {
//     name: "John Doe",
//     age: 30,
//     city: "New York"
// }

// // json -> javaScript object notation
// const jsonStr = JSON.stringify(obj);
// console.log(jsonStr);

// const toObj = JSON.parse(jsonStr);
// console.log(toObj);
