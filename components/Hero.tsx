'use client';

import React from 'react';
import { Check, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import NextImage from 'next/image';
import Link from 'next/link';

const Hero = () => {
    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 80; // Adjust for sticky header
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <section id="hero" className="relative min-h-[90vh] flex items-center bg-[#F2F2EE] pt-28 pb-16 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">

                <div className="space-y-6 md:space-y-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#1A2E22]/10 bg-white text-[#1A2E22] text-xs font-bold uppercase tracking-wider shadow-sm"
                    >
                        <motion.span
                            animate={{
                                scale: [1, 1.12, 1],
                                opacity: [0.9, 1, 0.9]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="w-2 h-2 rounded-full bg-[#D4E87C]"
                        ></motion.span>
                        Verfügbar für Neukunden 2026
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
                        className="text-4xl sm:text-5xl lg:text-7xl font-bold text-[#1A2E22] leading-[1.1] tracking-tight"
                    >
                        Schöner Garten.<br />
                        <span className="text-[#8B9D83]">Ganz ohne Stress.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                        className="text-base sm:text-lg text-gray-600 max-w-lg leading-relaxed"
                    >
                        Ihr Partner für hochwertige Außenanlagen. Wir übernehmen Neubau, Pflege und Bepflanzung – transparent, pünktlich und professionell.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                        className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto"
                    >
                        <Link
                            href="/#contact"
                            onClick={(e) => scrollTo('contact')}
                            className="bg-[#1A2E22] hover:bg-black text-white px-8 py-4 rounded-xl font-bold transition-all hover:-translate-y-1 shadow-xl shadow-[#1A2E22]/20 flex items-center justify-center gap-2 cursor-pointer min-h-[56px] w-full sm:w-auto"
                        >
                            Kostenlose Beratung
                        </Link>
                        <Link
                            href="/#services"
                            onClick={(e) => scrollTo('services')}
                            className="bg-white hover:bg-gray-50 text-[#1A2E22] border border-gray-200 px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 cursor-pointer min-h-[56px] w-full sm:w-auto"
                        >
                            Leistungen ansehen
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="pt-6 flex items-center gap-6 text-sm font-medium text-gray-500"
                    >
                        <span className="flex items-center gap-2"><Check size={16} className="text-[#1A2E22]" /> Regional</span>
                        <span className="flex items-center gap-2"><Check size={16} className="text-[#1A2E22]" /> Zuverlässig</span>
                        <span className="flex items-center gap-2"><Check size={16} className="text-[#1A2E22]" /> Fair</span>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, x: 20 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    className="relative h-[50vh] lg:h-[650px] w-full"
                >
                    <div className="absolute inset-0 bg-[#D4E87C] rounded-[2rem] md:rounded-[3rem] rotate-3 transform translate-x-2 translate-y-2"></div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <NextImage
                        src="/image-hero-section.jpg"
                        alt="Topclean Garten- & Landschaftsbau Referenzprojekt: Moderner Garten in Lübeck"
                        fill
                        priority
                        className="object-cover rounded-[2rem] md:rounded-[3rem] shadow-2xl grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />

                    {/* Floating Trust Element */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, x: -20 }}
                        animate={{ opacity: 1, y: 0, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="absolute bottom-6 left-6 md:-left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 max-w-[200px] hidden md:block z-20"
                    >
                        <div className="flex -space-x-3 mb-3">
                            {[1, 2, 3, 4].map(i => (
                                // eslint-disable-next-line @next/next/no-img-element
                                <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-500 overflow-hidden">
                                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                                </div>
                            ))}
                        </div>
                        <p className="text-xs font-bold text-[#1A2E22]">„Endlich ein zuverlässiger Partner.“</p>
                        <div className="flex gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={10} className="fill-[#D4E87C] text-[#D4E87C]" />)}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
