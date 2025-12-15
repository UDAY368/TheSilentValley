"use client";

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const programs = [
    {
        title: "Silent Meditation Retreats",
        description: "Deep dive into inner silence with structured retreat programs.",
        subItems: ["2-Day Introductory", "3-Day Deepening", "7-Day Deep Silence"],
        image: "/images/Silent Meditation Retreats.jpg",
        icon: (
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: "from-green-500 to-green-700"
    },
    {
        title: "Pyramid Meditation",
        description: "Experience high-energy meditation within the sacred geometry of the Shambhala Pyramid.",
        image: "/images/Pyramid Meditation.jpg",
        icon: (
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3l9 18H3L12 3z" />
            </svg>
        ),
        color: "from-lime-500 to-green-600"
    },
    {
        title: "Nature Meditation",
        description: "Connect with the elements. Meditate under the canopy of trees and by the sacred river.",
        image: "/images/Nature Meditation.jpg",
        icon: (
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        color: "from-emerald-500 to-teal-700"
    },
    {
        title: "Manifestation Workshops",
        description: "Learn mindfulness techniques to manifest positive change and spiritual awareness.",
        image: "/images/Manifestation Workshops.jpg",
        icon: (
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        ),
        color: "from-green-600 to-green-800"
    },
    {
        title: "Youth Awareness Camps",
        description: "Spiritual awareness camps designed specifically to guide the youth towards inner peace.",
        image: "/images/Youth Awareness Camps.jpg",
        icon: (
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        ),
        color: "from-teal-500 to-green-700"
    }
];

export default function MeditationProgramsSection() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    // Adjusted transform: -50% is a safe bet for ensuring we reach the end with the new padding
    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

    return (
        <section ref={targetRef} id="programs" className="relative h-[250vh] bg-green-50">
            {/* Sticky Container */}
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

                {/* Fixed Background Elements */}
                <div className="absolute inset-0 bg-[url('/pattern.png')] opacity-5 pointer-events-none -z-10"></div>

                {/* Header Section */}
                <div className="w-full text-center z-20 px-4 pt-16 md:pt-20 pb-8 shrink-0">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block animate-fade-in">Transform Your Life</span>
                    <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-4 drop-shadow-sm">
                        Meditation Programs
                    </h2>
                    <p className="text-green-700 italic max-w-xl mx-auto opacity-80 text-sm md:text-base">Scroll to explore our offerings</p>
                </div>

                {/* Animated Horizontal Scroll Container */}
                <div className="flex-grow flex items-center w-full">
                    {/* Symmetric padding and container-based spacing */}
                    <motion.div style={{ x }} className="flex gap-6 px-8 md:px-24 items-center">
                        {programs.map((program, index) => (
                            <div
                                key={index}
                                // Consistent compact width
                                className="relative min-w-[260px] md:min-w-[25vw] max-w-[340px] h-[360px] md:h-[450px] bg-white rounded-3xl overflow-hidden shadow-xl border border-green-100 flex flex-col group shrink-0"
                            >
                                {/* Card Image */}
                                <div className="relative h-1/2 w-full overflow-hidden">
                                    <Image
                                        src={program.image}
                                        alt={program.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

                                    <div className="absolute top-4 right-4 p-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 shadow-lg">
                                        <div className="scale-75 origin-center">
                                            {program.icon}
                                        </div>
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="relative p-5 md:p-6 flex-grow flex flex-col bg-white -mt-8 rounded-t-3xl mx-4 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.2)]">
                                    <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-2 font-serif group-hover:text-primary transition-colors">
                                        {program.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed mb-4 text-xs md:text-sm line-clamp-3">
                                        {program.description}
                                    </p>

                                    {program.subItems && (
                                        <div className="mt-auto pt-3 border-t border-gray-100">
                                            {/* Beautiful Chips Layout */}
                                            <div className="flex flex-wrap gap-2">
                                                {program.subItems.map((sub, i) => (
                                                    <span
                                                        key={i}
                                                        className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] md:text-xs font-medium bg-green-50 text-green-700 border border-green-100 hover:bg-green-100 transition-colors"
                                                    >
                                                        {sub}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
