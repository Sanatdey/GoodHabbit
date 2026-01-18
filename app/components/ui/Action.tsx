"use client";

import { useState } from "react";
import { PlanT, TaskT } from "@/app/Types/UiComponents";
import ActionItem from "./ActionItem";

export default function Action({mode,tasks, plan} : {mode:string,tasks: TaskT[] | undefined, plan: string | undefined}) {

    const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-8">
            <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900">{plan}</h3>
                        <p className="text-gray-600 text-sm">Check what you have achieved today</p>
                    </div>
                    <div className="flex space-x-3">
                        <input
                            type="date"
                            defaultValue={date}
                            className="border px-3 py-2 rounded"
                            onChange={(e) => setDate(e.target.value)}
                        />
                        <button className="px-4 py-2 bg-cordes-blue text-white rounded-lg hover:bg-cordes-dark transition-colors">
                            <i className="fas fa-plus mr-2"></i>Add Order
                        </button>
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            { mode == "Goal" && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mark</th>}
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completed</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            { mode == "Goal" && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Remark</th> }
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        
                        {tasks?.map((task) => <ActionItem key={task.name} mode={mode} date={date} task={task} />)}
                        
                    </tbody>
                </table>
            </div>
        </div>
    );
}