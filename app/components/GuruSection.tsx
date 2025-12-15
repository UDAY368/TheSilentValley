import Image from "next/image";

export default function GuruSection() {
    return (
        <section id="guru" className="py-24 bg-gradient-to-b from-green-50 to-white relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <div className="absolute top-10 left-10 w-64 h-64 bg-green-300 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-lime-200 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block animate-fade-in">Guiding Light</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">My Guru</h2>
                    <h3 className="text-2xl md:text-3xl font-serif text-green-700 italic">Brahmarshi Patriji</h3>
                    <div className="w-24 h-1 bg-green-500 mx-auto rounded-full mt-6"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Column: Image */}
                    <div
                        className="relative h-[500px] w-full lg:h-[600px] rounded-[3rem] overflow-hidden shadow-2xl group animate-fade-in-up"
                    >
                        <Image
                            src="/images/guru.jpeg"
                            alt="Brahmarshi Patriji"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                        <div className="absolute bottom-8 left-8 text-white">
                            <p className="text-lg font-serif italic opacity-90">"Truth lived, not preached."</p>
                        </div>
                    </div>

                    {/* Right Column: Content Cards */}
                    <div className="space-y-6">
                        {/* Card 1 */}
                        <div
                            className="bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:shadow-xl hover:border-green-300 transition-all duration-300 group hover:-translate-y-1"
                        >
                            <h4 className="text-xl font-bold text-green-800 mb-3 flex items-center gap-2">
                                <span className="p-2 bg-green-100 rounded-lg text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                                </span>
                                Sacred Companionship
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                Prakruthi Umamahesh spent over 30 years in close association with Brahmarshi Patriji, absorbing the essence of meditation through silence and lived experience. This sacred companionship shaped his life, vision, and way of being.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div
                            className="bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:shadow-xl hover:border-green-300 transition-all duration-300 group hover:-translate-y-1"
                        >
                            <h4 className="text-xl font-bold text-green-800 mb-3 flex items-center gap-2">
                                <span className="p-2 bg-green-100 rounded-lg text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                                </span>
                                Wisdom & Expression
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                From this depth, he has written three spiritual books, born from inner realization. Through many videos and talks, he shares simple, practical meditation wisdom.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div
                            className="bg-white p-8 rounded-3xl shadow-lg border border-green-100 hover:shadow-xl hover:border-green-300 transition-all duration-300 group hover:-translate-y-1"
                        >
                            <h4 className="text-xl font-bold text-green-800 mb-3 flex items-center gap-2">
                                <span className="p-2 bg-green-100 rounded-lg text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                </span>
                                Living the Vision
                            </h4>
                            <p className="text-gray-600 leading-relaxed">
                                He is the visionary behind Silent Valley, a sacred space dedicated to silence, nature, and inner awakening. His work reflects a quiet continuation of Patriji’s vision — truth lived, not preached.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
