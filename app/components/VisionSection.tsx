"use client";

import Image from 'next/image';

const visionCards = [
    {
        title: "Sanctuary of Peace",
        description: "Where silence is not just the absence of noise, but a presence of peace.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        )
    },
    {
        title: "Our Mission",
        description: "To provide a space for seekers to reconnect with nature and discover inner stillness.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    },
    {
        title: "Nature's Embrace",
        description: "A retreat from chaos, surrounded by lush greenery and sacred stillness.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: "The Teacher",
        description: "Here, nature becomes your guide, and silence becomes your teacher.",
        icon: (
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
        )
    }
];

export default function VisionSection() {
    return (
        <section id="vision" className="py-24 bg-gradient-to-br from-green-50 to-white relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-0"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-lime-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -z-0"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Our Philosophy</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                        A Vision of Silence
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-lime-400 mx-auto rounded-full"></div>
                </div>

                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* Left Side: Cards Grid */}
                    <div className="lg:col-span-8 grid md:grid-cols-2 gap-6">
                        {visionCards.map((card, index) => (
                            <div
                                key={index}
                                className="bg-white p-8 rounded-2xl shadow-lg border border-green-50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                            >
                                <div className="mb-4 p-3 bg-green-50 rounded-xl w-fit group-hover:bg-primary/10 transition-colors">
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-3 font-serif">
                                    {card.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Right Side: Founder Profile */}
                    <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left h-full justify-center">
                        <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-8 rounded-full p-2 bg-white shadow-2xl border border-green-100 mx-auto lg:mx-0">
                            <div className="relative w-full h-full rounded-full overflow-hidden">
                                <Image
                                    src="/images/founder.jpeg"
                                    alt="Prakruthi Umamahesh"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            {/* Decorative badge */}
                            <div className="absolute bottom-2 right-2 bg-primary text-white p-2 rounded-full shadow-lg border-4 border-white">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                        </div>

                        <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-primary w-full relative">
                            <div className="absolute -top-3 left-8 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                Original Visionary
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 font-serif mb-1">
                                Prakruthi Umamahesh
                            </h3>
                            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-4">
                                Founder
                            </p>
                            <p className="text-gray-500 text-sm italic">
                                "Prakruthi Wisdom Foundation Global"
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
