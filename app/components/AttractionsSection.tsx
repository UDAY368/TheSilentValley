"use client";

import Image from 'next/image';

const attractions = [
    {
        title: "Shambhala Pyramid",
        image: "/images/Shambhala Pyramid.jpeg",
        content: (
            <>
                <h4 className="text-xl font-semibold text-primary mb-2">Under Construction – Stone Pyramid</h4>
                <p className="text-gray-600 mb-4 italic">"From timeless stones, the Shambhala Pyramid is emerging ... a powerful call towards inner silence."</p>
                <p className="text-gray-700 leading-relaxed">
                    A unique stone structure created with natural rock columns, designed as a special space for deep, transformative meditation.
                </p>
            </>
        )
    },
    {
        title: "Buddha Vihara Pond",
        image: "/images/Buddha Vihara Pond.jpeg",
        content: (
            <>
                <p className="text-2xl text-gray-700 font-serif italic mb-4">"A Symbol of Silence"</p>
                <p className="text-gray-600 leading-relaxed">
                    Reflecting the stillness of the mind, this serene water body invites you to sit, pause, and reconnect with your inner peace.
                </p>
            </>
        )
    },
    {
        title: "Rock Garden",
        image: "/images/Rock Garden.jpg",
        content: (
            <>
                <p className="text-xl text-gray-700 leading-relaxed">
                    A peaceful space crafted with natural stones, arranging the raw beauty of earth into a harmonious sanctuary for contemplation.
                </p>
            </>
        )
    },
    {
        title: "Forest Meditation",
        image: "/images/Forest Meditation.jpg",
        content: (
            <>
                <h4 className="text-xl font-semibold text-primary mb-3">Meditating amidst the forest breeze</h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                    The sound of birds and the soothing touch of nature brings complete relaxation to body and mind.
                </p>
                <p className="text-gray-600 italic">
                    Immerse yourself in the healing embrace of the wild, where silence speaks louder than words.
                </p>
            </>
        )
    }
];

export default function AttractionsSection() {
    return (
        <section id="attractions" className="py-24 bg-white relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-green-50/50 via-white to-white pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase mb-2 block">Discover Our Sacred Spaces</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6">
                        Main Attractions
                    </h2>
                    <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-lime-400 mx-auto rounded-full"></div>
                </div>

                <div className="space-y-24">
                    {attractions.map((item, index) => (
                        <div
                            key={index}
                            className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Image Side */}
                            <div className="w-full lg:w-1/2 group">
                                <div className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl transform transition-transform duration-700 hover:scale-[1.02]">
                                    <div className="absolute inset-0 bg-gray-900/10 group-hover:bg-transparent transition-colors z-10"></div>
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                </div>
                            </div>

                            {/* Content Side */}
                            <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">
                                <h3 className="text-3xl lg:text-4xl font-serif font-bold text-gray-900 leading-tight">
                                    {item.title}
                                </h3>
                                <div className="w-16 h-1 bg-primary/30 mx-auto lg:mx-0 rounded-full"></div>
                                <div className="text-lg text-gray-600 leading-relaxed">
                                    {item.content}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
