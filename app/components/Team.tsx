export default function Team() {
    return (
        <section className="" >
        <div className="container mx-auto py-20 px-4 bg-gray-900">

            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-white mb-5">Meet Our Team</h1>
                <p className="text-gray-600 dark:text-gray-400 text-white">Our dedicated team of professionals is here to help you succeed.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <img src="https://res.cloudinary.com/djv4xa6wu/image/upload/v1735722161/AbhirajK/Abhirajk2.webp" alt="Team Member 1" className="w-full h-48 object-cover" />
                    <div className="p-6">
                        <h2 className="text-xl font-semibold">John Doe</h2>
                        <p className="text-gray-600 dark:text-gray-400">Full-Stack Developer</p>
                        <div className="flex items-center mt-4 space-x-3">
                            <a href="#" className="text-blue-500 hover:text-blue-600">[Facebook]</a>
                            <a href="#" className="text-blue-400 hover:text-blue-500">[Twitter]</a>
                            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900">[Portfolio]</a>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <img src="https://res.cloudinary.com/djv4xa6wu/image/upload/v1735722161/AbhirajK/Abhirajk3.webp" alt="Team Member 2" className="w-full h-48 object-cover" />
                    <div className="p-6">
                        <h2 className="text-xl font-semibold">Jane Smith</h2>
                        <p className="text-gray-600 dark:text-gray-400">UI/UX Designer</p>
                        <div className="flex items-center mt-4 space-x-3">
                            <a href="#" className="text-blue-500 hover:text-blue-600">[Facebook]</a>
                            <a href="#" className="text-blue-400 hover:text-blue-500">[Twitter]</a>
                            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900">[Portfolio]</a>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg overflow-hidden">
                    <img src="https://res.cloudinary.com/djv4xa6wu/image/upload/v1735722163/AbhirajK/Abhirajk%20mykare.webp" alt="Team Member 3" className="w-full h-48 object-cover" />
                    <div className="p-6">
                        <h2 className="text-xl font-semibold">Alex Johnson</h2>
                        <p className="text-gray-600 dark:text-gray-400">Project Manager</p>
                        <div className="flex items-center mt-4 space-x-3">
                            <a href="#" className="text-blue-500 hover:text-blue-600">[Facebook]</a>
                            <a href="#" className="text-blue-400 hover:text-blue-500">[Twitter]</a>
                            <a href="#" className="text-gray-600 dark:text-gray-300 hover:text-gray-900">[Portfolio]</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </section>
    );
}