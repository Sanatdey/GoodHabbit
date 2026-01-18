export default function About() {
    return (
        <section id="about" className="py-20 md:px-4 lg:px-4 bg-gray-900">
            <div className="container mx-auto px-4">
                <div className="mb-12">

                    <h2 className="text-purple-400 text-lg mb-2" data-aos="fade-down">
                        About Us
                    </h2>
                    <h3 className="mb-4 text-3xl font-bold text-white section-title" data-aos="fade-down">
                        Capturing Moments That Last Forever
                    </h3>
                    <p className="mb-8 max-w-3xl text-gray-400" data-aos="fade-down">
                        With over a decade of experience in professional photography,
                        we've mastered the art of storytelling through our lens. Our passion lies in capturing authentic moments and turning them into timeless memories.
                    </p>

                    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

                        <div className="rounded-lg border border-gray-800 bg-[#1A1A1A] p-6 text-center">
                            <h4 className="mb-2 text-3xl font-bold text-purple-400">10+</h4>
                            <p className="text-gray-400">Years Experience</p>
                        </div>
                        <div className="rounded-lg border border-gray-800 bg-[#1A1A1A] p-6 text-center">
                            <h4 className="mb-2 text-3xl font-bold text-purple-400">10+</h4>
                            <p className="text-gray-400">Years Experience</p>
                        </div>
                        <div className="rounded-lg border border-gray-800 bg-[#1A1A1A] p-6 text-center">
                            <h4 className="mb-2 text-3xl font-bold text-purple-400">10+</h4>
                            <p className="text-gray-400">Years Experience</p>
                        </div>
                        <div className="rounded-lg border border-gray-800 bg-[#1A1A1A] p-6 text-center">
                            <h4 className="mb-2 text-3xl font-bold text-purple-400">10+</h4>
                            <p className="text-gray-400">Years Experience</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};