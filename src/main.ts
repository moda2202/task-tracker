// ========================================
// Types
// ========================================

type Task = {
    id: string;
    title: string;
    description?: string;
    priority: number;
    isCompleted: boolean;
    estimatedMinutes: number;
    spentMinutes: number;
    createdAt: string;
};

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================

function addTask(
    title: string,
    priority: number,
    estimatedMinutes: number,
    description?: string
): Task | undefined {
    const trimmedTitle = title.trim();

    if (trimmedTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (![1, 2, 3].includes(priority)) {
        console.log("Priority must be 1, 2 or 3!");
        return;
    }

    if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
        console.log("Estimated time must be a finite number greater than zero!");
        return;
    }

    const task: Task = {
        id: crypto.randomUUID(),
        title: trimmedTitle,
        priority,
        isCompleted: false,
        estimatedMinutes,
        spentMinutes: 0,
        createdAt: new Date().toISOString()
    };

    if (description !== undefined) {
        task.description = description;
    }

    tasks.push(task);
    return task;
}

function getTasks(): Task[] {
    return tasks;
}

function getTaskById(id: string): Task | undefined {
    return tasks.find(task => task.id === id);
}

function updateTask(
    id: string,
    title: string,
    priority: number,
    estimatedMinutes: number,
    description?: string
): void {
    const task = getTaskById(id);
    if (!task) {
        console.log("Task not found!");
        return;
    }

    // Validate all changes before updating the existing task.
    const trimmedTitle = title.trim();
    if (trimmedTitle === "") {
        console.log("Task title cannot be empty!");
        return;
    }

    if (![1, 2, 3].includes(priority)) {
        console.log("Priority must be 1, 2 or 3!");
        return;
    }

    if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
        console.log("Estimated time must be a finite number greater than zero!");
        return;
    }

    task.title = trimmedTitle;
    task.priority = priority;
    task.estimatedMinutes = estimatedMinutes;

    if (description === undefined) {
        delete task.description;
    } else {
        task.description = description;
    }

    console.log(`Task updated: ${task.title}`);
}

function completeTask(id: string): void {
    const task = getTaskById(id);
    if (!task) {
        console.log("Task not found!");
        return;
    }

    task.isCompleted = true;
    console.log(`Task completed: ${task.title}`);
}

function reopenTask(id: string): void {
    const task = getTaskById(id);
    if (!task) {
        console.log("Task not found!");
        return;
    }

    task.isCompleted = false;
    console.log(`Task reopened: ${task.title}`);
}

function addSpentTime(id: string, minutes: number): void {
    const task = getTaskById(id);
    if (!task) {
        console.log("Task not found!");
        return;
    }

    if (!Number.isFinite(minutes) || minutes <= 0) {
        console.log("Spent time must be a finite number greater than zero!");
        return;
    }

    task.spentMinutes += minutes;
    console.log(`Added ${minutes} minutes to ${task.title}.`);
}

// Remove a task from the array according to its index
function removeTask(id: string): void {
    const index = tasks.findIndex(task => task.id === id);
    if (index === -1) {
        console.log("Task not found!");
        return;
    }

    const [removedTask] = tasks.splice(index, 1);
    console.log(`Task removed: ${removedTask.title}`);
}

function searchTasks(query: string): Task[] {
    const searchText = query.toLowerCase();
    return tasks.filter(task => task.title.toLowerCase().includes(searchText));
}

function getCompletedTasks(): Task[] {
    return tasks.filter(task => task.isCompleted);
}

function getPendingTasks(): Task[] {
    return tasks.filter(task => !task.isCompleted);
}

function getSortedTasks(): Task[] {
    return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

function getPriorityLabel(priority: number): string {
    switch (priority) {
        case 1:
            return "Low";
        case 2:
            return "Medium";
        case 3:
            return "High";
        default:
            return "Unknown";
    }
}

function getStatusLabel(isCompleted: boolean): string {
    return isCompleted ? "Completed" : "Not completed";
}

function getTaskCount(taskList: Task[] = tasks): number {
    return taskList.length;
}

// Display all tasks in the array, and their counts
function displayTasks(taskList: Task[] = tasks): void {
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
        const remainingMinutes = Math.max(0, task.estimatedMinutes - task.spentMinutes);
        const exceededMinutes = task.spentMinutes - task.estimatedMinutes;
        const createdDate = new Date(task.createdAt).toLocaleDateString("sv-SE");

        console.log(`${index + 1}. ${task.title}`);
        console.log("--------------------------------");
        console.log(`Description: ${task.description || "No description provided"}`);
        console.log(`Priority: ${getPriorityLabel(task.priority)}`);
        console.log(`Status: ${getStatusLabel(task.isCompleted)}`);
        console.log(`Estimated time: ${task.estimatedMinutes} minutes`);
        console.log(`Spent time: ${task.spentMinutes} minutes`);
        console.log(`Remaining time: ${remainingMinutes} minutes`);

        if (exceededMinutes > 0) {
            console.log(`Exceeded time: ${exceededMinutes} minutes`);
        }

        console.log(`Created: ${createdDate}\n`);
    });

    console.log(`================================
Total tasks: ${taskCount}
================================`);
}

function displayStatistics(): void {
    const total = getTaskCount();
    const completed = getTaskCount(getCompletedTasks());
    const pending = getTaskCount(getPendingTasks());
    const completionRate = total === 0 ? 0 : (completed / total) * 100;

    console.log(`
================================
          STATISTICS
================================

Total tasks: ${total}
Completed: ${completed}
Pending: ${pending}
Completion rate: ${completionRate}%

================================`);
}

function getBackup(): Task[] {
    return structuredClone(tasks);
}

// ========================================
// Application
// ========================================

// Check the empty list before adding any tasks.
displayTasks();
displayStatistics();

const typeScriptTask = addTask("Learn TypeScript", 3, 60, "Practice TypeScript fundamentals");
const cssTask = addTask("Practice CSS", 2, 45);
const gitTask = addTask("Learn Git", 1, 30);
addTask("", 2, 30);
addTask("   ", 2, 30);
addTask("Invalid priority", 5, 30);
addTask("Invalid time", 2, -10);
console.log("Valid tasks after the first seven calls:", getTaskCount());

addTask("  Update portfolio  ", 3, 90, "Add the latest project");
addTask("Read documentation", 1, 20, "Review array methods");
displayTasks(getTasks());

if (typeScriptTask) {
    console.log("Task found:", getTaskById(typeScriptTask.id));
    addSpentTime(typeScriptTask.id, 20);
    addSpentTime(typeScriptTask.id, 50);
    completeTask(typeScriptTask.id);
}

if (cssTask) {
    completeTask(cssTask.id);
    reopenTask(cssTask.id);
    addSpentTime(cssTask.id, 20);
    addSpentTime(cssTask.id, -5);
}

if (gitTask) {
    updateTask(gitTask.id, "  Learn Git branches  ", 2, 35, "Practice merging");
    completeTask(gitTask.id);
    updateTask(gitTask.id, "Learn Git", 1, 30);
    updateTask(gitTask.id, "   ", 1, 30);
}

// A duplicate title is allowed. Only remove the task with the new ID.
const duplicateTask = addTask("Learn Git", 2, 15, "Review commit history");
if (duplicateTask) {
    removeTask(duplicateTask.id);
}

const missingId = "missing-id";
console.log("Missing task:", getTaskById(missingId));
removeTask(missingId);

console.log("Search results:");
displayTasks(searchTasks("learn"));
console.log(searchTasks("LEARN"));
console.log(searchTasks("typescript"));
displayTasks(searchTasks("something else"));

console.log("Completed tasks:");
displayTasks(getCompletedTasks());
console.log("Pending tasks:");
displayTasks(getPendingTasks());
console.log("Sorted tasks:");
displayTasks(getSortedTasks());
displayStatistics();

// Changing a task in the backup must not change the original.
const backupTasks = getBackup();
const backupTask = backupTasks[0];
if (backupTask) {
    backupTask.title = "Modified backup task";
}

console.log("Original tasks:", tasks);
console.log("Backup tasks:", backupTasks);
