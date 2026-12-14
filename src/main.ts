// ========================================
// Data
// ========================================

const tasks: string[] = [
    "Learn TypeScript",
    "Practice CSS",
    "Learn Git",
    "Update portfolio",
    "Read documentation"
];

// ========================================
// Functions
// ========================================

// Check if a task exists in the array
function taskExists(title: string): boolean {
    return tasks.includes(title);
}

// Add new task title to the array
function addTask(title: string): void {
    // trim to remove the spaces
    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (taskExists(trimmedTitle)) {
        console.log("Task already exists!");
        return;
    }

    tasks.push(trimmedTitle);
    console.log(`Task added: ${trimmedTitle}`);
}

// Remove a task from the array according to its index
function removeTask(title: string): void {
    const index = tasks.indexOf(title);

    if (index === -1) {
        console.log("Task not found!");
        return;
    }

    tasks.splice(index, 1);
    console.log(`Task removed: ${title}`);
}

function getTaskCount(taskList: string[] = tasks): number {
    return taskList.length;
}

function searchTasks(query: string): string[] {
    const searchText = query.toLowerCase();
    return tasks.filter(task => task.toLowerCase().includes(searchText));
}

function getSortedTasks(): string[] {
    return tasks.toSorted();
}

// Display all tasks in the array, and their counts
function displayTasks(taskList: string[] = tasks): void {
    const taskCount = getTaskCount(taskList);

    console.log(`
================================
          TASK TRACKER
================================
`);

    if (taskCount === 0) {
        console.log("No tasks available.");
    }

    taskList.forEach((task, index) => {
        console.log(`${index + 1}. ${task}`);
    });

    console.log(`
--------------------------------
Total tasks: ${taskCount}
================================
`);
}

function getBackup(): string[] {
    return [...tasks];
}

function clearTasks(): void {
    tasks.splice(0, tasks.length);
    console.log("All tasks removed!");
}

// ========================================
// Application
// ========================================

// Display information and avoid empty elements
addTask("Learn React");
addTask("Learn React");
addTask("");
addTask("   ");
addTask("  Learn Python  ");
addTask("Learn Git");

// Search before removing Practice CSS
displayTasks(searchTasks("learn"));
console.log(searchTasks("LEARN"));
console.log(searchTasks("css"));
console.log(searchTasks("portfolio"));
console.log(searchTasks("something"));

removeTask("Practice CSS");
removeTask("Learn Java");

console.log(taskExists("Learn Git"));
console.log(taskExists("Learn Java"));

displayTasks();
console.log(`Total tasks: ${getTaskCount()}`);

const sortedTasks = getSortedTasks();
console.log("Original tasks:", tasks);
console.log("Sorted tasks:");
displayTasks(sortedTasks);

const backupTasks = getBackup();
backupTasks.push("Backup task");
console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);

clearTasks();
displayTasks();

addTask("Learn TypeScript");
addTask("Learn Git");
displayTasks();

