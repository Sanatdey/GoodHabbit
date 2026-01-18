"use client";

import { useEffect, useState } from "react";
import {  PlanT , TaskT} from "@/app/Types/UiComponents";

export default function useDashboard(){

    const [mode, setMode] = useState<"Dashboard" | "Plan" | "Goal" | "Analytics" | "Blog" | "Settings" | null>("Dashboard");
    const [plan, setPlan] = useState<PlanT | null>(null);
    const [plans, setPlans] = useState<PlanT[] | []>([]);
    const [tasks, setTasks] = useState<TaskT[] | []>([]);
    const [selectedPlan, setSelectedPlan] = useState<string>("");

    const onSelect = (id: string) => {
        setSelectedPlan(id);
    }
    const choosePlanHandler = (plans: PlanT[]) => {
        if(plans && plans.length > 0) {
            setPlan(plans[0]);
        }
    }

    useEffect(() => {
        console.log("My Plan : " , plan);
        setSelectedPlan("");
    },[plan]);


    return {
        plan,
        setPlan,
        plans,
        setPlans,
        tasks,
        setTasks,
        mode,
        setMode,
        selectedPlan,
        onSelect,
        choosePlanHandler
    };
}