'use client';

import React from 'react';
import { Shovel, Trees, Sprout, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Services = () => {
    return (
        <section id="services" className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16 md:mb-20 text-center max-w-2xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-5xl font-bold text-[#1A2E22] mb-6"
                    >
                        Unsere Leistungen.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-base md:text-lg text-gray-500"
                    >
                        Wir bieten Ihnen ein umfassendes Angebot für Ihren Garten. Klar strukturiert und transparent.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {/* Card 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="group rounded-[2rem] bg-[#F8F8F6] p-8 transition-all hover:bg-[#1A2E22] hover:text-white hover:shadow-2xl hover:shadow-[#1A2E22]/20 flex flex-col h-full"
                    >
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#D4E87C] transition-colors shrink-0">
                            <Shovel className="text-[#1A2E22]" size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Bau & Neuanlage</h3>
                        <p className="text-gray-500 mb-8 group-hover:text-gray-300 leading-relaxed flex-grow">
                            Wir realisieren Ihre Gartenträume von Grund auf. Ob Terrasse, Wege oder komplette Neugestaltung – wir schaffen solide Fundamente.
                        </p>
                        <ul className="space-y-3 mt-auto">
                            {['Zaunbau & Sichtschutz', 'Pflasterarbeiten', 'Steinsetzungen', 'Rollrasenverlegung'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4E87C]"></div> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Card 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="group rounded-[2rem] bg-[#F8F8F6] p-8 transition-all hover:bg-[#1A2E22] hover:text-white hover:shadow-2xl hover:shadow-[#1A2E22]/20 flex flex-col h-full"
                    >
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#D4E87C] transition-colors shrink-0">
                            <Trees className="text-[#1A2E22]" size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Pflege & Erhalt</h3>
                        <p className="text-gray-500 mb-8 group-hover:text-gray-300 leading-relaxed flex-grow">
                            Professionelle Pflege für dauerhafte Schönheit. Wir kümmern uns um den Erhalt Ihrer Grünanlagen, damit Sie genießen können.
                        </p>
                        <ul className="space-y-3 mt-auto">
                            {['Hecken- & Strauchschnitt', 'Baumpflege', 'Winterdienst', 'Unkrautentfernung'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4E87C]"></div> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Card 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="group rounded-[2rem] bg-[#F8F8F6] p-8 transition-all hover:bg-[#1A2E22] hover:text-white hover:shadow-2xl hover:shadow-[#1A2E22]/20 flex flex-col h-full"
                    >
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#D4E87C] transition-colors shrink-0">
                            <Sprout className="text-[#1A2E22]" size={28} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Bepflanzung</h3>
                        <p className="text-gray-500 mb-8 group-hover:text-gray-300 leading-relaxed flex-grow">
                            Kreative Pflanzkonzepte für jede Jahreszeit. Wir wählen die passenden Pflanzen für Ihren Standort und Boden.
                        </p>
                        <ul className="space-y-3 mt-auto">
                            {['Stauden & Gehölze', 'Heckenpflanzung', 'Großbaumverpflanzung', 'Bodenverbesserung'].map(item => (
                                <li key={item} className="flex items-center gap-3 text-sm font-medium">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4E87C]"></div> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>

                <div className="mt-12 text-center">
                    <a href="#contact" className="group inline-flex items-center gap-2 text-[#1A2E22] font-bold border-b-2 border-[#D4E87C] hover:border-[#1A2E22] transition-colors pb-0.5 min-h-[44px]">
                        Kostenlose Einschätzung anfragen
                        <ArrowRight
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 animate-[pulse-horizontal_3s_ease-in-out_infinite] md:animate-none"
                        />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Services;
