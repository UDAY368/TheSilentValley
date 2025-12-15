import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="relative bg-[#1a4031] text-white pt-20 pb-10 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 bg-[url('/pattern.png')] pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8 mb-16 items-start justify-items-center text-center md:text-left">

                    {/* Brand Section */}
                    <div className="space-y-6 max-w-xs">
                        <div className="flex items-center justify-center md:justify-start gap-3">
                            <span className="text-2xl font-serif font-bold tracking-wide">Silent Valley</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed">
                            A sacred space to reconnect with your inner silence. Surrounded by the healing embrace of nature, we invite you to journey within.
                        </p>
                        {/* Social Media Icons */}
                        <div className="flex items-center justify-center md:justify-start gap-4 pt-4">
                            <a
                                href="https://www.facebook.com/UmamaheshKummari?mibextid=rS40aB7S9Ucbxw6v"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-green-900 flex items-center justify-center transition-all duration-300 group"
                                aria-label="Visit us on Facebook"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                            </a>
                            <a
                                href="https://youtube.com/@prakruthiumamahesh?si=mQI2pwMrbCpSEaBI"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white hover:text-green-900 flex items-center justify-center transition-all duration-300 group"
                                aria-label="Visit us on YouTube"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 01-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 01-1.768-1.768C2 15.255 2 12 2 12s0-3.255.418-4.814a2.507 2.507 0 011.768-1.768C5.745 5 12 5 12 5s6.255 0 7.812.418zM15.194 12 10 15V9l5.194 3z" clipRule="evenodd" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Access */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-green-200">Quick Access</h3>
                        <ul className="space-y-4 text-sm text-gray-300">
                            <li><Link href="#vision" className="hover:text-white hover:translate-x-1 transition-all inline-block">Our Vision</Link></li>
                            <li><Link href="#attractions" className="hover:text-white hover:translate-x-1 transition-all inline-block">Attractions</Link></li>
                            <li><Link href="#programs" className="hover:text-white hover:translate-x-1 transition-all inline-block">Programs</Link></li>
                            <li><Link href="#facilities" className="hover:text-white hover:translate-x-1 transition-all inline-block">Facilities</Link></li>
                            <li><Link href="#donors" className="hover:text-white hover:translate-x-1 transition-all inline-block">Donate</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-6 text-green-200">Get in Touch</h3>
                        <ul className="space-y-6 text-sm text-gray-300">
                            <li className="flex items-start gap-4 justify-center md:justify-start">
                                <span className="text-xl mt-0.5 text-green-400">📍</span>
                                <a
                                    href="https://maps.app.goo.gl/m8JjNNRTEfPEC3pi7?g_st=awb"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-white transition-colors leading-relaxed text-left"
                                >
                                    Silent Valley Ashram<br />
                                    <span className="text-xs opacity-70">Click for Directions</span>
                                </a>
                            </li>
                            <li className="flex items-center gap-4 justify-center md:justify-start">
                                <span className="text-xl text-green-400">📞</span>
                                <a href="tel:+919502001495" className="hover:text-white transition-colors tracking-wide">
                                    +91 95020 01495
                                </a>
                            </li>
                            <li className="flex items-center gap-4 justify-center md:justify-start">
                                <span className="text-xl text-yellow-400">✉️</span>
                                <a href="mailto:PrakruthiSilentVally@gmail.com" className="hover:text-white transition-colors break-all">
                                    PrakruthiSilentVally@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
                    <p>&copy; {new Date().getFullYear()} Silent Valley Ashram. All rights reserved.</p>
                    <p className="flex items-center gap-2">
                        Designed with <span className="text-red-400">❤</span> for Peace
                    </p>
                </div>
            </div>
        </footer>
    );
}
