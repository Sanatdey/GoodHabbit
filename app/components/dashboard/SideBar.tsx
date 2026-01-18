export default function SideBar({active, name , email, setMode }: {active : string | null , name: string | undefined , email: string | undefined, setMode :(mode:"Dashboard" | "Plan" | "Goal" | "Analytics" | "Blog" | "Settings" | null) => void}) {

    return (
        <div className="fixed inset-y-0 left-0 w-64 bg-cordes-dark shadow-xl z-50">
            <div className="flex items-center justify-center h-16 bg-purple-700">
                <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                        <img src="https://www.svgrepo.com/show/521354/face-in-clouds.svg" className="bg-white rounded" alt="Landwind Logo" />
                    </div>
                    <span className="text-white text-xl font-bold">GoodHabbit</span>
                </div>
            </div>
            <nav className="mt-8 px-4">
                <div className="space-y-2">
                    <a href="#" className= {`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors group ${ active == 'Dashboard' && 'bg-gray-700' } `}
                    onClick={() => {
                        setMode("Dashboard");
                    }}
                    >
                        <i className="fas fa-home mr-3 text-cordes-accent group-hover:text-white"></i>
                        Dashboard
                    </a>
                    <a href="#" className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors group ${ active === 'Plan' && 'bg-gray-700' } `}
                     onClick={() => {
                        setMode("Plan");
                    }}
                    >
                        <i className="fas fa-users mr-3 text-gray-400 group-hover:text-white"></i>
                        Plan
                    </a>
                    <a href="#" className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors group ${ active === 'Goal' && 'bg-gray-700' } `}
                     onClick={() => {
                        setMode("Goal");
                    }}
                    >
                        <i className="fas fa-chart-bar mr-3 text-gray-400 group-hover:text-white"></i>
                        Goal
                    </a>
                    <a href="#" className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors group ${ active === 'Analytics' && 'bg-gray-700' } `}
                     onClick={() => {
                        setMode("Analytics");
                    }}
                    >
                        <i className="fas fa-shopping-cart mr-3 text-gray-400 group-hover:text-white"></i>
                        Analytics
                    </a>
                    <a href="#" className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors group ${ active === 'Blog' && 'bg-gray-700' } `}
                     onClick={() => {
                        setMode("Blog");
                    }}
                    >
                        <i className="fas fa-box mr-3 text-gray-400 group-hover:text-white"></i>
                        Blog
                    </a>
                    <a href="#" className={`flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white rounded-lg transition-colors group ${ active === 'Settings' && 'bg-gray-700' } `}
                     onClick={() => {
                        setMode("Settings");
                    }}
                    >
                        <i className="fas fa-cog mr-3 text-gray-400 group-hover:text-white"></i>
                        Settings
                    </a>
                </div>
            </nav>

            <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-gray-800 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                        <img src="https://cdn-icons-png.flaticon.com/512/17003/17003310.png" alt="Admin" className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="text-white text-sm font-medium">{name}</p>
                            <p className="text-gray-400 text-xs">{email}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

}