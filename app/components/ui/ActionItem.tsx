import { TaskT } from "@/app/Types/UiComponents";
import { useState } from "react";

export default function ActionItem({ mode, date, task }: { mode: string, date: string, task: TaskT }) {
    const [remark, setRemark] = useState(" ❌️ ");
    return (
        <tr className="hover:bg-gray-50">
            {mode == "Goal" &&
                <td className="px-6 py-4 whitespace-nowrap">
                    <input type="checkbox" onChange={(e) => {
                        console.log(e.target.checked);
                        if (e.target.checked) {
                            setRemark(" ✅ ");
                        } else {
                            setRemark(" ❌️ ");
                        }

                    }} />
                </td>
            }
            <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                    <div>
                        <div className="text-sm font-medium text-gray-900">{task.name}</div>
                    </div>
                </div>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{date}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">{task.target}</td>
            <td className="px-6 py-4 whitespace-nowrap">
                200
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                    Completed
                </span>
            </td>
            {mode == "Goal" &&
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full ">
                        {remark}
                    </span>
                </td>
            }
        </tr>
    );
}