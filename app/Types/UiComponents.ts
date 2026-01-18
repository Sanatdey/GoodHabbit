export interface StatT{
    des1 : string;
    val1: string;
    des2: string;
    val2: string;
};

export interface DashboardT{
    title: string,
    welcomeMessage: string,
    stats : StatT[];
}


export interface PlanT{
    id : string
    des1: string;
    val1: string;
    des2: string;
    val2: string;
    task: TaskT[];
};

export interface TaskT{
    id: string,
    name: string,
    target: string,
}
