'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function DonationSection() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const handleCopy = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsModalOpen(false);
            }
        };

        if (isModalOpen) {
            window.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isModalOpen]);

    const CopyIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
    );

    const CheckIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
    );

    const PhonePeIcon = () => (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-10 h-10">
            <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="#5F259F" />
            <path d="M16.14 6.88L13.82 4.56C13.68 4.42 13.48 4.34 13.28 4.34H6.5V19.66H9.19V14.28L11.88 16.97C12.02 17.11 12.22 17.19 12.42 17.19H17.5V11.81L16.14 10.45V13.84H14.12L9.2 8.92V9.66H13.62V6.88H16.14Z" fill="white" />
        </svg>
    );

    return (
        <section id="donors" className="py-24 bg-gradient-to-b from-white to-green-50/30">
            <div className="max-w-6xl mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Support Our Divine Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        Your contribution helps us maintain the sanctity of Silent Valley and build a haven for seekers of peace.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {/* Left Column: QR Code Card */}
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-green-100 flex flex-col items-center justify-center transform hover:scale-[1.01] transition-transform duration-300 h-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-lime-400"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="relative mb-8">
                                <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-lime-200 rounded-full blur-xl opacity-30"></div>
                                <div
                                    className="relative w-80 h-80 sm:w-96 sm:h-96 cursor-pointer group"
                                    onClick={() => setIsModalOpen(true)}
                                >
                                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors rounded-xl flex items-center justify-center">
                                        <span className="opacity-0 group-hover:opacity-100 bg-white/90 px-4 py-2 rounded-full text-sm font-medium text-primary shadow-sm transition-opacity">
                                            Click to Expand
                                        </span>
                                    </div>
                                    <Image
                                        src="/images/QR_Code.jpeg"
                                        alt="Donation QR Code"
                                        fill
                                        className="object-contain rounded-xl"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 uppercase tracking-wide">Scan to Donate</h3>
                            <p className="text-gray-500 mt-2 text-sm text-center">Use any UPI App (GPay, PhonePe, Paytm)</p>
                        </div>
                    </div>

                    {/* Right Column: Bank Details + PhonePe Merged */}
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-green-100 relative overflow-hidden h-full flex flex-col justify-center">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-green-50 rounded-bl-full -mr-10 -mt-10 z-0"></div>

                        <div className="relative z-10 space-y-8">

                            {/* Header */}
                            <h3 className="text-2xl font-bold text-gray-800 flex items-center justify-center md:justify-start gap-3">
                                <span className="w-1.5 h-8 bg-primary rounded-full"></span>
                                Bank Transfer Details
                            </h3>

                            {/* PhonePe Section (Integrated) */}
                            <div className="bg-[#5f259f]/5 p-6 rounded-2xl border border-[#5f259f]/10 flex flex-col sm:flex-row items-center justify-between gap-6 group hover:bg-[#5f259f]/10 transition-colors">
                                <div className="text-center sm:text-left">
                                    <p className="text-xs font-semibold text-[#5f259f] uppercase tracking-wider mb-1">PhonePe Transfer</p>
                                    <p className="text-2xl font-bold text-gray-900 font-mono whitespace-nowrap">+91 9502001495</p>
                                </div>
                                <button
                                    onClick={() => handleCopy('+919502001495', 'phone')}
                                    className="px-5 py-2.5 bg-white hover:bg-[#5f259f] text-[#5f259f] hover:text-white rounded-xl shadow-sm transition-all duration-300 font-medium border border-[#5f259f]/20 flex items-center gap-2 whitespace-nowrap"
                                >
                                    {copiedField === 'phone' ? <><CheckIcon /> Copied!</> : <><CopyIcon /> Copy Number</>}
                                </button>
                            </div>

                            <div className="w-full h-px bg-gray-100"></div>

                            {/* Bank Details Grid */}
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account Name</p>
                                    <p className="text-xl md:text-2xl font-medium text-gray-900 font-serif text-pretty leading-tight">Prakruthi Wisdom Foundation Global</p>
                                </div>

                                <div className="group bg-green-50/50 p-5 rounded-xl border border-green-100 hover:border-green-200 transition-colors">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                        <div>
                                            <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">Account Number</p>
                                            <p className="text-2xl font-bold text-gray-900 font-mono">7668576213</p>
                                        </div>
                                        <button
                                            onClick={() => handleCopy('7668576213', 'account')}
                                            className="px-4 py-2 bg-white hover:bg-primary hover:text-white rounded-lg transition-colors text-primary border border-primary/20 text-sm font-medium flex items-center gap-2"
                                        >
                                            {copiedField === 'account' ? <CheckIcon /> : <CopyIcon />}
                                            {copiedField === 'account' ? 'Copied' : 'Copy'}
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Bank</p>
                                        <p className="text-lg font-medium text-gray-800">Indian Bank</p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Branch</p>
                                        <p className="text-lg font-medium text-gray-800">Ameerpet – Begumpet</p>
                                    </div>
                                    <div className="space-y-1 sm:col-span-2 flex justify-between items-center group/ifsc">
                                        <div>
                                            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">IFSC Code</p>
                                            <p className="text-lg font-medium text-gray-800 font-mono">IDIB000B057</p>
                                        </div>
                                        <button
                                            onClick={() => handleCopy('IDIB000B057', 'ifsc')}
                                            className="text-xs text-primary px-3 py-1 rounded bg-green-50 hover:bg-green-100 transition-colors opacity-0 group-hover/ifsc:opacity-100"
                                        >
                                            {copiedField === 'ifsc' ? 'Copied!' : 'Copy'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 animate-in fade-in duration-200"
                    onClick={() => setIsModalOpen(false)}
                >
                    <div
                        className="relative w-full max-w-lg aspect-square bg-white p-2 rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors p-2"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <div className="relative w-full h-full rounded-xl overflow-hidden bg-gray-50">
                            <Image
                                src="/images/QR_Code.jpeg"
                                alt="Donation QR Code Large"
                                fill
                                className="object-contain"
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>
                        <p className="absolute -bottom-8 left-0 right-0 text-center text-white/60 text-sm">Tap anywhere outside to close</p>
                    </div>
                </div>
            )}
        </section>
    );
}
