import Stat from "@/app/components/ui/Stat";
import { StatT, PlanT } from "@/app/Types/UiComponents";

export default function StatSection({ mode, stats, onSelect, selected , choosePlanHandler }: { mode: string, stats: any, onSelect: any, selected: string , choosePlanHandler : any}) {
    const statList: StatT[] = stats;
    const planList: PlanT[] = stats;
    if (mode == 'Dashboard')
        return ( 
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statList.map((stat) => <Stat key={stat.des1 + stat.des2} mode={mode} stat={stat} onSelect={onSelect} selected={selected} />) }
            </div>
            );
    return (
        <div className="container mx-auto items-center justify-between">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-8">
                {planList.map((stat) => <Stat key={stat.id} mode={mode} stat={stat} onSelect={onSelect} selected={selected} />)}
            </div>
            { selected != "" &&
            <button
                type = "button"
                onClick={() => {
                    const plan = planList.filter((stat)=> stat.id == selected ) as PlanT[];
                    console.log("onclick : ",selected, plan);
                    choosePlanHandler(plan);
                }}
                className = "inline-block rounded bg-purple-500 px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-white shadow-primary-3 transition duration-150 ease-in-out hover:bg-purple-600 hover:shadow-primary-2 focus:bg-purple-700 focus:shadow-primary-2 focus:outline-none focus:ring-0 active:bg-purple-600 active:shadow-primary-2 motion-reduce:transition-none dark:shadow-black/30 dark:hover:shadow-dark-strong dark:focus:shadow-dark-strong dark:active:shadow-dark-strong container mx-auto items-center justify-between " >
                Choose Plan
            </button >   }
        </div>

);

};