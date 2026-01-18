
"use client";

import Header from "./Header";
import SideBar from "./SideBar";
import StatSection from "./StatSection";
import Chart from "../ui/Chart";
import TopList from "../ui/TopList";
import Action from "../ui/Action";
import MissedList from "../ui/MissedList";
import Status from "../ui/Status";
import { DashboardProp } from "@/app/Types/Props";
import useDashboard from "@/app/hooks/useDashboard";

export default function DashBoard({ user , dashboardData  , planData , taskData}: DashboardProp) {
    const {
        plan,
        setPlan,
        mode,
        setMode,
        onSelect,
        selectedPlan,
        choosePlanHandler
    } = useDashboard();

    return (
        <>
            <SideBar active={mode} setMode={setMode} name={user?.name} email={user?.email} />
            <div className="ml-64">
                <Header mode={mode} />
                <main className="p-6 bg-gray-200">
                    {
                        mode == "Dashboard" &&
                        <>
                            <StatSection mode={mode} stats={dashboardData?.stats} onSelect={onSelect} selected={selectedPlan} choosePlanHandler={choosePlanHandler}/>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                                <Chart />
                                <TopList />
                            </div>
                            <Action mode={mode} plan={plan?.val1} tasks={plan?.task}/>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <MissedList />
                                <Status />
                            </div>
                        </>
                    }
                    {
                        mode == "Plan" &&
                        <>
                            <StatSection mode={mode} stats={planData} onSelect={onSelect} selected={selectedPlan} choosePlanHandler={choosePlanHandler}/>
                            {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                                <Chart />
                                <TopList />
                            </div>
                            <Action />
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <MissedList />
                                <Status />
                            </div> */}
                        </>
                    }
                    {
                        mode == "Goal" &&
                        <>
                            {/*<div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6 mb-8">
                                <StatSection mode={mode} stats={planData} />
                            </div>
                             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                                <Chart />
                                <TopList />
                            </div>*/}
                            <Action mode={mode} tasks={taskData} plan={plan?.val1}/>
                            {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <MissedList />
                                <Status />
                            </div>  */}
                        </>
                    }
                </main>
            </div>

            {/* <script>
        // Initialize Chart.js with Cordes styling


        // Add some interactive functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Sidebar navigation active state
            const navLinks = document.querySelectorAll('nav a');
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    navLinks.forEach(l => l.classNameList.remove('bg-gray-700', 'text-white'));
                    navLinks.forEach(l => l.classNameList.add('text-gray-300'));
                    this.classNameList.add('bg-gray-700', 'text-white');
                    this.classNameList.remove('text-gray-300');
                });
            });

            // Set dashboard as active by default
            navLinks[0].classNameList.add('bg-gray-700', 'text-white');
            navLinks[0].classNameList.remove('text-gray-300');

            // Notification bell animation
            const bellIcon = document.querySelector('.fa-bell');
            if (bellIcon) {
                setInterval(() => {
                    bellIcon.classNameList.add('animate-pulse');
                    setTimeout(() => {
                        bellIcon.classNameList.remove('animate-pulse');
                    }, 1000);
                }, 5000);
            }

            // Stats cards hover effects
            const statsCards = document.querySelectorAll('.hover\\:shadow-md');
            statsCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-2px)';
                });
                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                });
            });
        });
    </script> */}
        </>
    );
}