import { PlanT , TaskT } from '../Types/UiComponents';
import { convertToTaskT } from './TaskUtil';


export function createEmptyPlanT(){
     const planT : PlanT = {
        id : "",
        des1: "",
        val1: "",
        des2: "",
        val2: "",
        task: []
    };
    return planT;
};


export function ConvertToPlanT(plan :any , tasks : any){
    const planT : PlanT = createEmptyPlanT();
    planT.id = plan._id;
    planT.des1 = plan.prefix;
    planT.val1 = plan.name;
    planT.des2 = "No of Challenge";
    planT.val2 = tasks.length;
    const taskTs = tasks.map( (task: any) => convertToTaskT(task) );
    planT.task = taskTs

    return planT;
}


export function ConvertFromPlanT(plan :PlanT){
    return {
        _id: plan.id,
        prefix: plan.des1,
        name: plan.val1
    };
}