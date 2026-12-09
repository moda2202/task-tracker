const appName = "Task Tracker";

const appVersion = "1.0.0";

const newTask = "Learn TypeScript";



const tasks: string[] = ["Learn TypeScript"," ","Practice CSS","Learn Git","","Update portfolio","Read documentation", ""];

const taskDescription = "Practice TypeScript fundamentals" ;

const displayTitle = newTask || "Untitled task";

const displayDescription = taskDescription || "No description provided";

const percentageBase = 100;

const priority: number = 3;

const estimatedMinutes: number = 60;

const  spentMinutes = 1;

const  isCompleted = false;


const priorityWarningMessage = "Warning: This task has high priority!";
const exceededTimeWarningMessage = "Warning: Estimated time exceeded!";
const noEstimatedTimeWarningMessage = "Warning: No estimated time remaining!";
const taskCompletedMessage = "Great job! This task is completed";



// Add new task title to the array 
if(newTask.length < 1){
    if(!tasks.includes(newTask)){
        tasks.push(newTask);
        console.log(`Task added: ${newTask}`)
    }else{
        console.log(`The ${newTask} Task already exists!`);
    }
}else {
    console.log("The Task title cannot be empty")
}

// Remove a task from the array according to its index
const taskToRemove = "learn Typescript";
const index = tasks.indexOf(taskToRemove);

if (index !== -1) {
    tasks.splice(index, 1);
    console.log(`Task removed: ${taskToRemove}`);
} else {
    console.log("Task not found!");
}


// Search for a specific task 
const searchTask = "Learn Git";

console.log(`\nSearch: ${searchTask}`);

if (tasks.includes(searchTask)) {
    console.log("Result: Task found!");
} else {
    console.log("Result: Task not found!");
}




// Display all tasks in the array, and their counts
console.log(`
===========================================
            TASK TRACKER
===========================================
`);

let taskCount = 0;

for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i].trim();

    if (task === "") {
        continue;
    }

    taskCount++;
    console.log(`${taskCount}. ${task}`);
}

if (taskCount === 0) {
    console.log("No tasks available.");
}

console.log(`
--------------------------------
Total tasks: ${taskCount}
================================
`);


// Display array information in reverse
console.log(`
===========================================
        Reversed array
===========================================`)
for (let i = 1; i <= tasks.length; i++) {
    const task = tasks[tasks.length - i].trim();

    if (task === "") {
        continue;
    }

    console.log(task);
}

console.log("================================\n\n")



// Display information and avoid empty elements
console.log(`
===========================================
    Avoid empty elements in the array
===========================================
`)
for(let i= 0 ; i < tasks.length; i++){
    // trim to remove the spaces
    if(tasks[i].trim() === ""){
        continue
    }
    console.log(tasks[i])
}

console.log("================================\n\n")



// Create new array with the first 3 elements without the empty
console.log(`
===========================================
    New array with the first 3 elements
===========================================
`)

const newArray: string[] = tasks.filter(task => task.trim() !== "").slice(0, 3);
for(let task of newArray ){
    console.log(task);
} 

console.log("================================\n\n")


// Display the first and last element after check if the array is empty
console.log(`
===========================================
    Display the first and last element
===========================================
`)

const nonEmptyTasks = tasks.filter(task => task.trim() !== "");

if (nonEmptyTasks.length > 0) {
    console.log("First task:", nonEmptyTasks[0]);
    console.log("Last task:", nonEmptyTasks[nonEmptyTasks.length - 1]);
} else {
    console.log("No tasks to display.");
}


console.log("================================\n\n")


const backupTasks: string[] = nonEmptyTasks.slice(0, 2);

if (!backupTasks.includes("Learn Python")){
    backupTasks.push("Learn Python");
}

console.log(tasks);
console.log(backupTasks);


if (estimatedMinutes <= 0) {
    console.log("The estimated time must be greater than zero.");

} else if (spentMinutes < 0) {
    console.log("The spent time cannot be negative.");

} else {

   const remainingMinutes = estimatedMinutes - spentMinutes;

    const hasExceededTime = remainingMinutes < 0;

    const displayRemainingMinutes = hasExceededTime ? 0 : remainingMinutes;

    const exceededTime = hasExceededTime ? -remainingMinutes : 0;

    const percentage = (spentMinutes / estimatedMinutes) * percentageBase;

    let taskStatus: string;

    if (isCompleted) {
        taskStatus = "Completed";
    } else if (spentMinutes > 0) {
        taskStatus = "In progress";
    } else {
        taskStatus = "Not started";
    }

    let priorityLabel: string;

    switch (priority) {
        case 1:
            priorityLabel = "Low";
            break;
        case 2 :
            priorityLabel = "Medium";
            break;
        case 3 :
            priorityLabel = "High";
            break;
        default:
            priorityLabel = "Unknown";
    }


    console.log(`
================================
${appName} - ${appVersion}
================================

Title: ${displayTitle}
Description: ${displayDescription}

Priority: ${priorityLabel}
Status: ${taskStatus}

--------------------------------
Time information
--------------------------------

Estimated time: ${estimatedMinutes} minutes
Spent time: ${spentMinutes} minutes
Remaining time: ${displayRemainingMinutes} minutes
Exceeded time: ${exceededTime} minutes
Time used: ${percentage}% `);


    if (priority === 3 && !isCompleted) {
        console.log(priorityWarningMessage);
    }

    if (hasExceededTime) {
        console.log(exceededTimeWarningMessage);
    } else if (remainingMinutes === 0 && !isCompleted) {
        console.log(noEstimatedTimeWarningMessage);
    }

    if (isCompleted) {
        console.log(taskCompletedMessage);
    }

}