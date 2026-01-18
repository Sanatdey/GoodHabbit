import { StatT , TaskT } from "@/app/Types/UiComponents";

export default function Stat({mode,stat, onSelect, selected} : {mode: string,stat : any, onSelect : any , selected : string}) {
    const tasks: TaskT[]= stat.task && stat.task ;
    return (
        <div className={`rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg ${ mode != "Dashboard" ? "hover:bg-purple-100" : ""} ${ selected == stat.id ? "bg-purple-300 border-4 border-purple" : "bg-white"} transition-shadow`}
        onClick={()=>{
            onSelect(stat.id ? stat.id : "");
        }}
        >
            <div className="flex items-center justify-between ">
                <div>
                    <p className="text-sm font-medium text-gray-600">{stat.des1}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.val1}</p>
                    <div className="flex items-center mt-2">
                        <span className="text-green-600 text-sm font-medium flex items-center">
                            <i className="fas fa-arrow-up mr-1"></i>
                            {stat.val2}
                        </span>
                        <span className="text-gray-500 text-sm ml-2">{stat.des2}</span>
                    </div>
                    <br/>
                    <ul className="text-gray-500 text-sm ml-2">
                        {tasks && tasks.map((task) => <li>{(task.name.startsWith("No") ? "⛔ " :  "✅ ") +task.name+ " - " + task.target + " Days "}</li>)}
                    </ul>
                </div>
                <div className="w-12 h-12 bg-cordes-blue bg-opacity-10 rounded-lg flex items-center justify-center">
                    <i className="fas fa-dollar-sign text-cordes-blue text-xl"></i>
                </div>
            </div>
        </div>
    );
}