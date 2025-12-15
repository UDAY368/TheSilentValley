import Footer from "./components/Footer";
import DonationSection from "./components/DonationSection";
import FacilitiesSection from "./components/FacilitiesSection";
import VisionSection from "./components/VisionSection";
import AttractionsSection from "./components/AttractionsSection";
import MeditationProgramsSection from "./components/MeditationProgramsSection";
import GuruSection from "./components/GuruSection"; // Added import for GuruSection
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/deep_forest_hero.png"
            alt="Silent Valley Deep Forest"
            fill
            className="object-cover opacity-90"
            priority
          />
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-serif tracking-wide drop-shadow-lg">
            Silent Valley
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 mb-8 font-light tracking-wider drop-shadow-md">
            The Sacred Meditation Ashram
          </p>
          <a
            href="#vision"
            className="inline-block px-8 py-3 bg-primary hover:bg-green-700 text-white text-lg font-medium rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg border border-white/20"
          >
            Explore Our Vision
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* My Guru Section */}
      <GuruSection />

      {/* Vision Section */}
      <VisionSection />

      {/* Attractions Section */}
      <AttractionsSection />

      {/* Meditation Programs Section */}
      <MeditationProgramsSection />

      {/* Facilities Section */}
      <FacilitiesSection />

      {/* Donors Section */}
      <DonationSection />

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-16">Voices of Peace</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              { name: "Sarah J.", quote: "A life-changing experience. The silence here is unlike anything I've ever felt." },
              { name: "David M.", quote: "The perfect place to reconnect. Highly recommended for serious meditators." },
              { name: "Anjali R.", quote: "Walking through the nature trails gave me a sense of peace I haven't felt in years." }
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-green-100 italic relative hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <span className="text-6xl text-primary/10 absolute top-4 left-4 font-serif">"</span>
                <p className="text-gray-700 mb-6 relative z-10 leading-relaxed min-h-[80px] flex items-center">{t.quote}</p>
                <div className="font-bold text-primary flex items-center gap-2">
                  <span className="w-8 h-px bg-primary/30"></span>
                  {t.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
