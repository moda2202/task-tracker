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
let editingTaskId: string | null = null;

// ========================================
// DOM Elements
// ========================================

const searchInput = document.querySelector<HTMLInputElement>("#task-search");
const statusFilter = document.querySelector<HTMLSelectElement>("#status-filter");
const priorityFilter = document.querySelector<HTMLSelectElement>("#priority-filter");

const form = document.querySelector<HTMLFormElement>("#task-form");
const formSection = document.querySelector<HTMLElement>("#task-form-section");
const formHeading = document.querySelector("#form-heading");
const titleInput = document.querySelector<HTMLInputElement>("#task-title");
const descriptionInput = document.querySelector<HTMLTextAreaElement>("#task-description");
const priorityInput = document.querySelector<HTMLSelectElement>("#task-priority");
const estimatedMinutesInput = document.querySelector<HTMLInputElement>("#task-estimated-minutes");

// ========================================
// Functions
// ========================================


function validateTask(
    title: string,
    estimatedMinutes: number,
    description?: string
): string | null {
    if (title.trim() === "") {
        return "Task title cannot be empty!";
    }

    if (title.trim().length > 80) {
        return "Task title cannot exceed 80 characters!";
    }

    if (description && description.trim().length > 300) {
        return "Description cannot exceed 300 characters!";
    }

    if (
        !Number.isFinite(estimatedMinutes) ||
        estimatedMinutes <= 0 ||
        !Number.isInteger(estimatedMinutes)
    ) {
        return "Estimated time must be a positive whole number!";
    }

    return null;
}

function addTask(
    title: string,
    priority: Priority,
    estimatedMinutes: number,
    description?: string
): Task | undefined {
    const validationError = validateTask(title, estimatedMinutes, description);
    if (validationError !== null) {
        return undefined;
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
    const validationError = validateTask(title, estimatedMinutes, description);
    if (validationError !== null) {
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

function getVisibleTasks(): Task[] {
    const searchText = searchInput?.value ?? "";
    const selectedStatus = statusFilter?.value ?? "all";
    const selectedPriority = priorityFilter?.value ?? "all";

    let visibleTasks = searchTasks(searchText);

    if (selectedStatus !== "all") {
        visibleTasks = visibleTasks.filter(task => task.status === selectedStatus);
    }

    if (selectedPriority !== "all") {
        visibleTasks = visibleTasks.filter(task => task.priority === selectedPriority);
    }

    return visibleTasks;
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



function getBackup(): Task[] {
    return structuredClone(tasks);
}


// ========================================
// Rendering
// ========================================

function showFormError(message: string): void {
    const errorElement = document.querySelector("#form-error");
    if (errorElement) {
        errorElement.textContent = message;
    }
}

function showFeedback(message: string): void {
    const feedbackElement = document.querySelector("#app-feedback");
    if (feedbackElement) {
        feedbackElement.textContent = message;
    }
}

function updateCharacterCounters(): void {
    const titleCounter = document.querySelector("#title-counter");
    const descriptionCounter = document.querySelector("#description-counter");

    if (titleInput && titleCounter) {
        titleCounter.textContent = `${titleInput.value.length} / 80 characters`;
    }

    if (descriptionInput && descriptionCounter) {
        descriptionCounter.textContent = `${descriptionInput.value.length} / 300 characters`;
    }
}

function openTaskForm(task?: Task): void {
    if (!form || !formSection || !formHeading || !titleInput ||
        !descriptionInput || !priorityInput || !estimatedMinutesInput) {
        return;
    }

    form.reset();
    showFormError("");
    showFeedback("");

    if (task) {
        editingTaskId = task.id;
        formHeading.textContent = "Edit task";
        titleInput.value = task.title;
        descriptionInput.value = task.description ?? "";
        priorityInput.value = task.priority;
        estimatedMinutesInput.valueAsNumber = task.estimatedMinutes;
    } else {
        editingTaskId = null;
        formHeading.textContent = "New task";
    }

    updateCharacterCounters();
    formSection.hidden = false;
    titleInput.focus();
}

function closeTaskForm(): void {
    editingTaskId = null;

    if (form && formSection) {
        form.reset();
        showFormError("");
        updateCharacterCounters();
        formSection.hidden = true;
    }
}

function createTaskCard(task: Task): HTMLLIElement {
    const taskCard = document.createElement("li");
    taskCard.classList.add("task-card");
    taskCard.dataset.taskId = task.id;

    const header = document.createElement("div");
    header.classList.add("task-header")

    const content = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = task.title;

    const description = document.createElement("p");
    description.classList.add("task-description");
    description.textContent = task.description ?? "No description provided";

    taskCard.append(header);
    header.append(content);
    content.append(title, description);

    const meta = document.createElement("div");
    meta.classList.add("task-meta");

    const priority = document.createElement("span");

    priority.classList.add("badge", `priority-${task.priority}`);

    priority.textContent = getPriorityLabel(task.priority);

    const status = document.createElement("span");

    status.classList.add("badge", `status-${task.status}`);

    status.textContent = getStatusLabel(task.status);

    meta.append(priority, status);

    taskCard.append(meta);


    const time = document.createElement("div");
    time.classList.add("task-time");
    
    const estimated= document.createElement("span");
    estimated.textContent = `Estimated: ${task.estimatedMinutes} min`;

    const spent= document.createElement("span");
    spent.textContent = `Spent: ${task.spentMinutes} min`;

    const remainingMinutes = Math.max(0, task.estimatedMinutes - task.spentMinutes);
    const exceededMinutes = task.spentMinutes - task.estimatedMinutes;

    const remaining= document.createElement("span");
    remaining.textContent = `Remaining: ${remainingMinutes} min`;


    time.append(estimated, spent, remaining);

    if (exceededMinutes > 0) {
        const exceeded = document.createElement("span");
        exceeded.classList.add("time-exceeded");
        exceeded.textContent = `Exceeded: ${exceededMinutes} min`;

        time.append(exceeded);
    }

    taskCard.append(time);

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const statusSelect = document.createElement("select");

    const statuses: TaskStatus[] = ["todo", "in-progress", "completed"];

    statuses.forEach((status) => {
        const option = document.createElement("option");
        option.value = status;
        option.textContent = getStatusLabel(status);
        statusSelect.append(option);
    });

    statusSelect.value = task.status;

    statusSelect.addEventListener("change", () => {
    const newStatus = statusSelect.value;

    if (
        newStatus === "todo" ||
        newStatus === "in-progress" ||
        newStatus === "completed"
    ) {
        updateTaskStatus(task.id, newStatus);
        renderApp();
    }
    });


    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.textContent = "Edit";
    editButton.classList.add("button");
    editButton.setAttribute("aria-label", `Edit ${task.title}`);

    editButton.addEventListener("click", () => {
        openTaskForm(task);
    });

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("button", "button-danger")
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", () => {
        removeTask(task.id);
        renderApp();
    });


    actions.append(statusSelect, editButton, deleteButton);
    taskCard.append(actions);



    return taskCard;
}

function renderTasks(taskList: Task[] = tasks): void {
    const taskListElement = document.querySelector("#task-list");
    const emptyState = document.querySelector<HTMLElement>("#empty-state");
    const taskCountElement = document.querySelector("#task-count");

    if (!taskListElement || !emptyState || !taskCountElement) {
        return;
    }
    taskListElement.replaceChildren()
    const taskCount = getTaskCount(taskList);
    taskCountElement.textContent = `${taskCount} ${taskCount === 1? "task" : "tasks"}`
    emptyState.hidden = taskCount > 0;

    taskList.forEach((task) => {
    const taskCard = createTaskCard(task)
    taskListElement.append(taskCard);
});
}

function renderStatistics(): void {
    const totalTasks = getTaskCount();
    const totalElement = document.querySelector("#total-tasks");
    const todoTasks = getTasksByStatus("todo").length
    const todoElement = document.querySelector("#todo-tasks");

    const inProgressTasks = getTasksByStatus("in-progress").length;
    const inProgressElement = document.querySelector("#in-progress-tasks");

    const completedTasks = getTasksByStatus("completed").length;
    const completedElement = document.querySelector("#completed-tasks");
    const completionRateElement = document.querySelector("#completion-rate");
    const progressElement = document.querySelector<HTMLProgressElement>("#completion-progress");
    const completionRate = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100 );
    
    if (!totalElement || !todoElement || !inProgressElement || !completedElement || !completionRateElement || !progressElement){
        return
    }

    
    totalElement.textContent = String(totalTasks); 
    todoElement.textContent = String(todoTasks);
    inProgressElement.textContent = String(inProgressTasks);
    completedElement.textContent = String(completedTasks);
    completionRateElement.textContent = `${completionRate}%`;
    progressElement.value = completionRate;
}


function renderApp (): void {
    renderTasks(getVisibleTasks());
    renderStatistics();
}

// ========================================
// Event handling
// ========================================

function initializeFormEvents(): void {
    const newTaskButton = document.querySelector<HTMLButtonElement>("#new-task-button");
    const cancelTaskButton = document.querySelector<HTMLButtonElement>("#cancel-task-button");

    if (!form || !formSection || !titleInput || !descriptionInput ||
        !priorityInput || !estimatedMinutesInput) {
        return;
    }

    if (newTaskButton) {
        newTaskButton.disabled = false;
        newTaskButton.addEventListener("click", () => {
            openTaskForm();
        });
    }

    cancelTaskButton?.addEventListener("click", closeTaskForm);
    titleInput.addEventListener("input", updateCharacterCounters);
    descriptionInput.addEventListener("input", updateCharacterCounters);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !formSection.hidden) {
            closeTaskForm();
        }
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        showFormError("");
        showFeedback("");

        const title = titleInput.value.trim();
        const description = descriptionInput.value.trim();
        const priority = priorityInput.value;
        const estimatedMinutes = estimatedMinutesInput.valueAsNumber;

        if (priority !== "low" && priority !== "medium" && priority !== "high") {
            showFormError("Invalid priority!");
            return;
        }

        const validationError = validateTask(title, estimatedMinutes, description);
        if (validationError !== null) {
            showFormError(validationError);
            return;
        }

        let feedbackMessage: string;

        if (editingTaskId !== null) {
            const existingTask = getTaskById(editingTaskId);
            if (!existingTask) {
                showFormError("Task not found!");
                return;
            }

            updateTask(editingTaskId, title, priority, estimatedMinutes, description);
            feedbackMessage = "Task updated successfully!";
        } else {
            const task = addTask(title, priority, estimatedMinutes, description);
            if (!task) {
                showFormError("Could not create task!");
                return;
            }

            feedbackMessage = "Task created successfully!";
        }

        renderApp();
        closeTaskForm();
        showFeedback(feedbackMessage);
    });

    updateCharacterCounters();
}

function initializeEvents(): void {
    initializeFormEvents();

    if (!searchInput || !statusFilter || !priorityFilter){
        return
    }
    searchInput.disabled = false;
    statusFilter.disabled = false;
    priorityFilter.disabled = false;

    searchInput.addEventListener("input", renderApp);
    statusFilter.addEventListener("change", renderApp);
    priorityFilter.addEventListener("change", renderApp);

}

// ========================================
// Application
// ========================================



const typeScriptTask = addTask("Learn TypeScript", "high", 60, "Practice TypeScript fundamentals");
const cssTask = addTask("Practice CSS", "medium", 45);
const gitTask = addTask("Learn Git","low", 30);


addTask("  Update portfolio  ", "high", 90, "Add the latest project");
addTask("Read documentation", "low", 20, "Review array methods");


if (typeScriptTask) {
    addSpentTime(typeScriptTask.id, 20);
    addSpentTime(typeScriptTask.id, 50);
    updateTaskStatus(typeScriptTask.id, "completed");
}

if (cssTask) {
    updateTaskStatus(cssTask.id, "in-progress");
    addSpentTime(cssTask.id, 20);
}

if (gitTask) {
    updateTaskStatus(gitTask.id, "completed");
}




renderApp();
initializeEvents();