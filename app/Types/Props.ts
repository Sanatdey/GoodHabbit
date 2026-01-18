import { FormData, UserT } from "./auth";
import { DashboardT, PlanT, TaskT } from "./UiComponents";

export interface LoginProps {
  formData: FormData;
  banner : any;
  onChange: (data: Partial<FormData>) => void;
  onSubmit: () => void;
  changeMode: (e :any) => void;
}

export interface RegisterProps {
  formData: FormData;
  banner: any
  onChange: (data: Partial<FormData>) => void;
  onSubmit: () => void;
  changeMode: (e :any) => void;
}

export interface Banner {
  type: string ;
  msg : string ;
};

export interface DashboardProp {
  user : UserT | null,
  // mode : "Dashboard" | "Plan" | "Goal" | "Analytics" | "Blog" | "Settings" | null,
  // setMode : any, 
  dashboardData : DashboardT |  null , 
  // plan : PlanT | null, 
  planData : PlanT[] | [], 
  taskData : TaskT[] | []
}
