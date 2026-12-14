// ========================================
// Types
// ========================================

type Priority = "low" | "medium" | "high";

type TaskStatus = "todo" | "in-progress" | "completed";

interface Task  {
    id: string;
    title: string;
    description?: string;
    priority: Priority;
    status: TaskStatus;
    estimatedMinutes: number;
    spentMinutes: number;
    createdAt: string;
}

// ========================================
// Data
// ========================================

const tasks: Task[] = [];

// ========================================
// Functions
// ========================================


function validateTask(title: string, estimatedMinutes: number): boolean{
    const trimmedTitle = title.trim();
    if (title === "") {
        console.log("Task title cannot be empty!");
        return false;
    }

    if (!Number.isFinite(estimatedMinutes) || estimatedMinutes <= 0) {
        console.log("Estimated time must be a finite number greater than zero!");
        return false;
    }
    return true;
}

function addTask(
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): Task | undefined {
    
    
    if(!validateTask(title, estimatedMinutes)){
        return undefined
    }
    const trimmedTitle = title.trim();
    const task: Task = {
        id: crypto.randomUUID(),
        title : trimmedTitle,
        description: description?.trim() || undefined,
        priority,
        status : "todo",
        estimatedMinutes,
        spentMinutes: 0,
        createdAt: new Date().toISOString()
    };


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
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): void {
    const task = getTaskById(id);
    if (!task) {
        console.log("Task not found!");
        return;
    }

    // Validate all changes before updating the existing task.
   
     if(!validateTask(title, estimatedMinutes)){
        return;
    }
    const trimmedTitle = title.trim();
    task.title = trimmedTitle;
    task.priority = priority;
    task.estimatedMinutes = estimatedMinutes;

    task.description=  description?.trim() || undefined;
   
    console.log(`Task updated: ${task.title}`);
}

function updateTaskStatus(id: string, status : TaskStatus): void {
    const task = getTaskById(id);
    if (!task) {
        console.log("Task not found!");
        return;
    }

    task.status = status;
    console.log(`Task ${task.title} status updated to ${task.status}`);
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

function getTasksByStatus( status: TaskStatus) : Task[] {
    return tasks.filter(task => task.status === status );
}


function getCompletedTasks(): Task[] {
    return getTasksByStatus("completed")
}

function getPendingTasks(): Task[] {
    return tasks.filter(task => task.status !== "completed");
}

function getSortedTasks(): Task[] {
    return tasks.toSorted((a, b) => a.title.localeCompare(b.title));
}

function getPriorityLabel(priority: Priority): string {
    switch (priority) {
        case "low":
            return "Low";
        case "medium":
            return "Medium";
        case "high":
            return "High";
    }
}

function getStatusLabel(status: TaskStatus): string {
    switch (status) {
        case "todo":
            return "To do";
        case "in-progress":
            return "In progress";
        case "completed":
            return "Completed";
    }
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
        const displayDescription = task.description  ?? "No description provided";

        console.log(`${index + 1}. ${task.title}`);
        console.log("--------------------------------");
        console.log(`Description: ${displayDescription}`);
        console.log(`Priority: ${getPriorityLabel(task.priority)}`);
        console.log(`Status: ${getStatusLabel(task.status)}`);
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

const typeScriptTask = addTask("Learn TypeScript", "high", 60, "Practice TypeScript fundamentals");
const cssTask = addTask("Practice CSS", "medium", 45);
const gitTask = addTask("Learn Git","low", 30);
addTask("", "medium", 30);
addTask("   ", "medium", 30);
addTask("Invalid time", "medium", 0);
addTask("Invalid time", "medium", -10);
console.log("Valid tasks after the first seven calls:", getTaskCount());

addTask("  Update portfolio  ", "high", 90, "Add the latest project");
addTask("Read documentation", "low", 20, "Review array methods");
displayTasks(getTasks());

if (typeScriptTask) {
    console.log("Task found:", getTaskById(typeScriptTask.id));
    addSpentTime(typeScriptTask.id, 20);
    addSpentTime(typeScriptTask.id, 50);
    updateTaskStatus(typeScriptTask.id, "completed");
}

if (cssTask) {
    updateTaskStatus(cssTask.id, "todo");
    updateTaskStatus(cssTask.id, "in-progress");
    addSpentTime(cssTask.id, 20);
    addSpentTime(cssTask.id, -5);
}

if (gitTask) {
    updateTask(gitTask.id, "  Learn Git branches  ", "medium", 35, "Practice merging");
    updateTaskStatus(gitTask.id, "completed");
    updateTask(gitTask.id, "Learn Git", "low", 30);
    updateTask(gitTask.id, "   ", "low", 30);
}

// A duplicate title is allowed. Only remove the task with the new ID.
const duplicateTask = addTask("Learn Git", "medium", 15, "Review commit history");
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
