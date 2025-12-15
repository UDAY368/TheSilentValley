'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      // Handle background style
      setScrolled(window.scrollY > 20);

      // Handle active section
      const sections = ['home', 'guru', 'vision', 'attractions', 'programs', 'facilities', 'donors', 'testimonials'];

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if section is active (top is within viewport or close to it)
          // 150px offset to trigger slightly before the section hits top
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'My Guru', href: '#guru' },
    { name: 'Vision', href: '#vision' },
    { name: 'Attractions', href: '#attractions' },
    { name: 'Programs', href: '#programs' },
    { name: 'Facilities', href: '#facilities' },
    { name: 'Donate', href: '#donors' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${scrolled
          ? 'bg-white/10 backdrop-blur-lg shadow-sm py-2 border-b border-white/10'
          : 'bg-transparent py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0 flex items-center gap-3">
              <div
                className={`relative w-12 h-12 overflow-hidden rounded-full border-2 cursor-pointer transition-colors shadow-lg ${scrolled ? 'border-primary/20 hover:border-primary' : 'border-white/20 hover:border-white'}`}
                onClick={() => setIsModalOpen(true)}
                title="Click to enlarge logo"
              >
                <Image
                  src="/images/Logo_3.png"
                  alt="Silent Valley Logo"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <Link href="/" className={`text-2xl font-serif font-bold tracking-wide transition-colors ${scrolled ? 'text-gray-900' : 'text-white drop-shadow-md'}`}>
                Silent Valley
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-6">
                {navLinks.map((link) => (
                  link.name === 'Donate' ? (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="px-5 py-2.5 text-sm font-bold tracking-wide text-white bg-green-600 rounded-full hover:bg-green-700 shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-105"
                    >
                      {link.name}
                    </Link>
                  ) : (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`relative group px-3 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-white/80'} ${activeSection === link.href.substring(1) && scrolled ? '!text-primary' : ''}`}
                    >
                      {link.name}
                      <span className={`absolute left-0 -bottom-1 h-0.5 transition-all duration-300 ${scrolled ? 'bg-primary' : 'bg-green-400'} ${activeSection === link.href.substring(1) ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-80'}`}></span>
                    </Link>
                  )
                ))}
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                type="button"
                className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-transform active:scale-95 ${scrolled ? 'text-gray-700 hover:text-primary' : 'text-white hover:text-green-300'}`}
                aria-controls="mobile-menu"
                aria-expanded="false"
              >
                <span className="sr-only">Open main menu</span>
                {!isOpen ? (
                  <svg className="block h-7 w-7 drop-shadow-sm" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="block h-7 w-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden absolute top-20 left-4 right-4 bg-black/90 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-white/10 transform transition-all duration-300 origin-top ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
            }`}
          id="mobile-menu"
        >
          <div className="px-2 pt-2 pb-3 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-100 hover:text-green-400 hover:bg-white/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Logo Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg aspect-square bg-white p-2 rounded-full shadow-2xl animate-in fade-in zoom-in duration-300 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute -top-12 right-0 md:-right-12 text-white hover:text-accent transition-colors"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src="/images/Logo_3.png"
                alt="Silent Valley Logo Large"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
