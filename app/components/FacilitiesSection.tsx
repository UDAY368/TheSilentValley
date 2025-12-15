"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const facilities = [
    {
        title: "Natural Dining Hall",
        description: "Eco-friendly bamboo structure with pure, sattvic, silent dining.",
        image: "/images/Natural Dining Hall.jpg",
    },
    {
        title: "Eco-Friendly Rooms",
        description: "Individual rooms designed for peaceful, silent stay.",
        image: "/images/Eco-Friendly Rooms.jpg",
    },
    {
        title: "Bamboo Conference Hall",
        description: "For meditation sessions, retreats, and spiritual workshops.",
        image: "/images/Bamboo Conference Hall.jpg",
    },
    {
        title: "Buddha Pond",
        description: "A serene space for meditation, peace, and deep rest.",
        image: "/images/Buddha Pond.jpg",
    },
    {
        title: "Herbal Garden",
        description: "A healing garden with aromatic medicinal plants.",
        image: "/images/Herbal Garden.jpg",
    },
    {
        title: "Nature Trail Path",
        description: "A walking path designed for meditation in the midst of nature.",
        image: "/images/Nature Trail Path.jpg",
    }
];

export default function FacilitiesSection() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-60%"]);

    return (
        <section id="facilities" ref={targetRef} className="relative h-[250vh] bg-stone-50">
            <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

                {/* Header */}
                <div className="relative z-10 px-4 mb-8 md:mb-12 text-center max-w-4xl mx-auto pt-16">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Future Vision</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4 drop-shadow-sm">
                        Upcoming Facilities
                    </h2>
                    <div className="w-24 h-1 bg-green-500 mx-auto rounded-full"></div>
                </div>

                {/* Carousel */}
                <div className="flex-grow flex items-center w-full">
                    <motion.div style={{ x }} className="flex gap-8 px-8 md:px-24 items-center">
                        {facilities.map((items, index) => (
                            <div
                                key={index}
                                className="group relative h-[400px] w-[300px] md:h-[500px] md:w-[400px] shrink-0 overflow-hidden rounded-3xl shadow-2xl transition-all duration-500 hover:scale-[1.02]"
                            >
                                <Image
                                    src={items.image}
                                    alt={items.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />

                                {/* Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 p-8 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2 leading-tight">
                                        {items.title}
                                    </h3>
                                    <p className="text-gray-200 text-sm md:text-base line-clamp-3 leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity">
                                        {items.description}
                                    </p>
                                    <div className="mt-4 w-12 h-1 bg-green-500 rounded-full"></div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
