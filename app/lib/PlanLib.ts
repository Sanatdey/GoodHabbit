import Plan from "@/app/models/Plan";
import { getConection } from "./MongoDB";
import { PlanT } from "../Types/UiComponents";
import { ConvertToPlanT } from "../Utils/PlanUtil";
import { getAllTaskForPlan } from "./TaskLib";

export async function getAllPlan() {
    await getConection();
    const plans = await Plan.find();
    const result = await Promise.all(
        plans.map(async (p) => {
            const tasks = await getAllTaskForPlan(p._id);
            return ConvertToPlanT(p, tasks);
        })
    );
    return result;
}

export async function getPlan(id : string){
    await getConection();
    const plan : any = Plan.findOne({_id:id});
    const tasks = await getAllTaskForPlan(plan._id);
    return ConvertToPlanT(plan, tasks);
}

export async function insertUpdatePlan(plan : any) {
    await getConection();
    let updatedPlan = null;
    if(plan.id){
        updatedPlan = Plan.updateOne({id: plan.id},plan);
    }else{
        updatedPlan = Plan.create(plan);
    }
    return updatedPlan;
    
}