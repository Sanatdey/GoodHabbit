export default function Feature() {

    return (
        <section className="bg-gray-900 text-white py-20 px-4 container mx-auto">
            <div className="absolute inset-0 -z-10 opacity-5">
                <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1440 320">
                    <defs>
                        <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="2" fill="currentColor" className="text-gray-600" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#dots)" />
                </svg>
            </div>
            <div className="max-w-4xl mx-auto text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 border-b-4 border-blue-500 inline-block pb-2">
                    Full Stack Developer Skills
                </h2>
                <p className="text-gray-400 text-lg mt-2">Building seamless, scalable web applications from front to back</p>
            </div>
            <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-4">
                <div className="bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-blue-500/30 transform hover:-translate-y-1 transition duration-300" data-aos="fade-up" data-aos-delay="100">
                    <div className="flex justify-center mb-5">
                        <i className="fas fa-code text-blue-400 text-5xl"></i>
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3 text-center">Frontend Development</h3>
                    <p className="text-gray-400 text-center">Expert in HTML, CSS, JavaScript, React, and Vue for crafting fast, responsive user interfaces.</p>
                </div>
                <div className="bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-green-500/30 transform hover:-translate-y-1 transition duration-300" data-aos="fade-up" data-aos-delay="200">
                    <div className="flex justify-center mb-5">
                        <i className="fas fa-server text-green-400 text-5xl"></i>
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3 text-center">Backend Development</h3>
                    <p className="text-gray-400 text-center">Experienced in Node.js, Express, Python, MySQL, and MongoDB for building secure and scalable APIs.</p>
                </div>
                <div className="bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-purple-500/30 transform hover:-translate-y-1 transition duration-300" data-aos="fade-up" data-aos-delay="300">
                    <div className="flex justify-center mb-5">
                        <i className="fas fa-cloud-upload-alt text-purple-400 text-5xl"></i>
                    </div>
                    <h3 className="text-2xl font-semibold text-white mb-3 text-center">DevOps & Deployment</h3>
                    <p className="text-gray-400 text-center">Skilled with Docker, GitHub Actions, AWS, and CI/CD pipelines to automate and scale application delivery.</p>
                </div>
            </div>
        </section>
    );
};