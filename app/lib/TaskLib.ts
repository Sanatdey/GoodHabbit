import { getConection } from "./MongoDB";
import Task from "@/app/models/Task";
import PlanTask from "@/app/models/PlanTask";
import mongoose from "mongoose";
import { convertToTaskT } from "../Utils/TaskUtil";

export async function getAllTask() {
    await getConection();
    const tasks = await Task.find();
    const taskTs = tasks.map((task) => convertToTaskT(task));
    return taskTs;
}

export async function getPlanTask(id: string) {
    const planId = new mongoose.Types.ObjectId(id);
    await getConection();
    const pTasks = await PlanTask.find({planId : planId});
    return pTasks;
}

export async function getAllTaskForPlan(id: string) {
    const ptId = await getPlanTask(id);
    console.log("from TaskLib pid : ",ptId);
    await getConection();
    const result = await Promise.all(
            ptId.map(async (p) =>  await Task.findOne({_id : p.taskId}) )
        );
    return result;
}

export async function insertUpdateTask(data: any) {
    await getConection();
    let updatedTask = null;
    if(data._id){
        updatedTask = await Task.findByIdAndUpdate(
        data._id,
        data,
        { new: true }
        );
    }else{
        updatedTask = await Task.create(data);
    }
    console.log(updatedTask);
    let updatedPT = null
    if(data.planId ){
        const taskId = new mongoose.Types.ObjectId(updatedTask._id);
        const planId = new mongoose.Types.ObjectId(data.planId);

        updatedPT = await PlanTask.findOneAndUpdate(
        { taskId ,planId},
        {
            $set: {
            taskId,
            planId,
            },
        },
        {
            upsert: true,
        }
        );
    }
    console.log("from TaskLib :",updatedPT);
    return updatedTask;
    
    
}