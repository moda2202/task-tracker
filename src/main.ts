const appName = "Task Tracker";

const appVersion = "1.0.0";

const taskTitle = "Learn TypeScript";

const taskDescription = "Practice TypeScript fundamentals" ;

const displayTitle = taskTitle || "Untitled task";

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
    Time used: ${percentage}% 
    `);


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