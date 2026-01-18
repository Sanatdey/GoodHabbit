import { TaskT } from "../Types/UiComponents";


export function createEmptyTaskT(){
    const task : TaskT = {
    id: "",
    name: "",
    target: "",
    };
    return task;
}

export function convertToTaskT(task: any){
    const taskT : TaskT = createEmptyTaskT();
    taskT.id = task._id;
    taskT.name = task.name;
    taskT.target = task.target;
    return taskT;
}

export function convertFromTaskT(taskT: TaskT){
    return {
        _id: taskT.id,
        name: taskT.name,
        target: taskT.target
    };
}