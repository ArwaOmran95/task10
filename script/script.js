var tasks=["task1" , "task2" , "task3"]



function displaytasks(){
    console.clear();
    tasks.forEach(function (tasks , index){
    console.log( (index+1) + "=>" + tasks);
});
}


function Addtasks(){
     var taskName=prompt("enter new task name");
    tasks.push(taskName);
    console.log(tasks);
    displaytasks();
}

function updatetask(){
    var selectedindex=prompt("enter a index for task update");
    var taskupdated=prompt("enter a name for new task");
     tasks.splice(selectedindex-1 , 1 , taskupdated)
    displaytasks();
}
function deletetask(){
     var selectedindex=prompt("enter task number to delete");
     tasks.splice(selectedindex , 1)
     displaytasks();
}