'use client';

import React from 'react';
import { Truck, Trash2, Clock, Percent, Check, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const AboSection = () => {
    const benefits = [
        { icon: <Truck size={24} />, title: "Keine Anfahrt", desc: "Wir berechnen keine Anfahrtskosten." },
        { icon: <Trash2 size={24} />, title: "Entsorgung inklusive", desc: "Grünschnitt-Entsorgung inklusive." },
        { icon: <Clock size={24} />, title: "100% Planbar", desc: "Feste Termine, kein Hinterherlaufen." },
        { icon: <Percent size={24} />, title: "Abo-Rabatt", desc: "Günstiger als Einzelbuchungen." },
    ];

    const plans = [
        { title: "Basis", count: "3", sub: "Frühjahr, Sommer, Herbst", feats: ["Grober Rückschnitt", "Laubentfernung", "Grundreinigung"] },
        { title: "Standard", count: "6", sub: "Monatlich (April - Sept)", isPopular: true, feats: ["Alles aus Basis", "Rasenschnitt", "Unkraut & Düngung"] },
        { title: "Premium", count: "12", sub: "Ganzjährig inkl. Winter", feats: ["Monatliche Kontrolle", "Winterdienst", "Rundum-Sorglos"] },
    ];

    const scrollToContact = () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="abos" className="py-16 md:py-24 bg-[#1A2E22] text-white relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4E87C] rounded-full blur-[120px] opacity-10 pointer-events-none translate-x-1/2 -translate-y-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5 }}
                        className="text-[#D4E87C] font-bold tracking-widest uppercase text-xs"
                    >
                        Pflege-Abo
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold mt-4 mb-4"
                    >
                        Ein gepflegter Garten.<br />Das ganze Jahr.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-gray-400 max-w-xl mx-auto text-lg"
                    >
                        Wählen Sie das passende Paket für Ihren Garten. Volle Kostenkontrolle und maximale Entlastung.
                    </motion.p>
                </div>

                {/* --- Highlighted Benefits Grid --- */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-16">
                    {benefits.map((benefit, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
                            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm flex flex-col items-center text-center hover:bg-white/10 transition-colors"
                        >
                            <div className="text-[#D4E87C] mb-3">{benefit.icon}</div>
                            <h4 className="font-bold text-lg mb-1">{benefit.title}</h4>
                            <p className="text-sm text-gray-400">{benefit.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.6, delay: 0.3 + (idx * 0.1) }}
                            className={`relative flex flex-col p-8 rounded-[2rem] transition-transform duration-300 h-full ${plan.isPopular ? 'bg-[#D4E87C] text-[#1A2E22] transform md:-translate-y-4 shadow-2xl z-10' : 'bg-[#F2F2EE] text-[#1A2E22]'}`}
                        >
                            {plan.isPopular && (
                                <div className="absolute top-4 right-4 bg-[#1A2E22] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    Beliebt
                                </div>
                            )}
                            <div className="mb-2 text-sm font-bold uppercase tracking-wider opacity-60">{plan.title}</div>
                            <div className="flex items-baseline gap-1 mb-1">
                                <span className="text-5xl font-bold">{plan.count}x</span>
                                <span className="text-lg opacity-70">/ Jahr</span>
                            </div>
                            <p className="text-sm font-medium mb-8 opacity-80 pb-6 border-b border-black/10">{plan.sub}</p>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.feats.map((feat, i) => (
                                    <li key={i} className="flex items-center gap-3 text-sm font-semibold">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.isPopular ? 'bg-[#1A2E22] text-[#D4E87C]' : 'bg-[#D4E87C] text-[#1A2E22]'}`}>
                                            <Check size={12} strokeWidth={3} />
                                        </div>
                                        {feat}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={scrollToContact}
                                className={`w-full py-4 rounded-xl font-bold text-sm transition-all cursor-pointer min-h-[56px] mt-auto ${plan.isPopular ? 'bg-[#1A2E22] text-white hover:bg-black shadow-lg hover:shadow-xl' : 'bg-white border border-gray-200 hover:border-[#1A2E22] hover:bg-gray-50'}`}
                            >
                                Jetzt anfragen
                            </button>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-16">
                    <p className="text-gray-400 mb-4">Unsicher welches Paket passt?</p>
                    <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="group inline-flex items-center gap-2 text-white font-bold border-b-2 border-[#D4E87C] hover:text-[#D4E87C] hover:border-white transition-colors pb-0.5 min-h-[44px]">
                        Wir beraten Sie unverbindlich.
                        <ArrowRight
                            size={20}
                            className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 animate-[pulse-horizontal_3s_ease-in-out_infinite] md:animate-none"
                        />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default AboSection;
