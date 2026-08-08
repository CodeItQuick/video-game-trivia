/**
 * @param {number[][]} tasks
 * @return {number[]}
 */
var getOrder = function(tasks) {
    let finishedTasks = [];
    tasks = tasks.map((a, idx) => [...a, idx]);
    time = 0;
    tasks.forEach(function(x, idx) {
        if (idx === 0) {
            time = x[0];
        } else if (x[0] < time) {
            time = x[0];
        }
    });
    const initTasks = tasks.length;
    while (finishedTasks.length < initTasks) {
        // figure out availableTasks
        let addTasksRemaining = [];
        let chosenTask = [];
        let availableTasks = [];
        tasks.forEach(x => {
            if (x[0] <= time) {
                if (availableTasks.length) {
                    chosenTask = availableTasks[0]
                } else {
                    chosenTask = x;
                }
                if (x[1] === chosenTask[1]) {
                    if (x[2] < chosenTask[2]) {
                        // availableTasks.push(chosenTask);
                        chosenTask = x;
                    } else {
                        availableTasks.push(x)
                    }
                } else if (x[1] < chosenTask[1]) {
                    // availableTasks.push(chosenTask);
                    chosenTask = x;
                } else {
                    availableTasks.push(x);
                }
            } else {
                availableTasks.push(x);
            }
        })
        tasks = availableTasks;
        finishedTasks.push(chosenTask[2]);
        time += chosenTask[1]
    }
    return finishedTasks;
};