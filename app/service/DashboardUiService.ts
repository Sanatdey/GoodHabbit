//import { ReadFile } from "@/app/lib/FileSystem.server";
import data from "@/app/Data/Dashboard.json";


import { DashboardT, PlanT, TaskT } from "../Types/UiComponents";

export async function getDashboardUiData() {
    //return await ReadFile("app/Data/Dashboard.json") as DashboardT;
    return data.dashboard as DashboardT;
};

export async function getPlanData() {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/plans`);
    if(response.status == 200){
        const data = await response.json();
        return data as PlanT[];
    }
    return [];
}

export async function getTaskData()  {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/tasks`);
    if(response.status == 200){
        const data = await response.json();
        return data as TaskT[];
    }
    return [];
}


