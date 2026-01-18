

import DashBoard from "../components/dashboard/DashBoard";
import ErrorPage from "../components/ui/Error";
import { getAuthUser } from "../service/UserService";
import { UserT } from "@/app/Types/auth";
import { getDashboardUiData, getPlanData, getTaskData } from "@/app/service/DashboardUiService";
import { DashboardT, TaskT, PlanT } from "@/app/Types/UiComponents";

export default async function DashboardPage() {
  const user: UserT | null = await getAuthUser();
  console.log("user from dashboard : ", user);

  const [dashboardData, planData, taskData] = await Promise.all([
    getDashboardUiData(),
    getPlanData(),
    getTaskData(),
  ]);


  if (!user) {
    return (
      <ErrorPage
        code="403"
        msg="You are not Authorised"
        desc="Sorry, you aren't authorized to access this page."
      />
    );
  }

  return <DashBoard user={user} planData={planData} taskData={taskData} dashboardData={dashboardData}/>;
}
