'use client';

import React from 'react';
import { ArrowRight, MapPin, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import NextImage from 'next/image';

type Project = {
    id: string;
    category: string;
    type: 'before-after' | 'single';
    images: string[]; // [before, after] for before-after, [single] for single
    title: string;
    location: string;
    description: string;
};

const projects: Project[] = [
    {
        id: 'hecke',
        category: 'Heckenschnitt',
        type: 'before-after',
        images: ['/referenzen/hecke-before.jpg', '/referenzen/hecke-after.jpg'],
        title: 'Heckenschnitt & Form',
        location: 'Lübeck',
        description: 'Professioneller Rückschnitt und präzise Formgebung für ein gepflegtes und gesundes Wachstum.'
    },
    {
        id: 'vorgarten',
        category: 'Neugestaltung',
        type: 'before-after',
        images: ['/referenzen/vorgarten-before.jpg', '/referenzen/vorgarten-after.jpg'],
        title: 'Vorgarten Design',
        location: 'Stockelsdorf',
        description: 'Komplette Umgestaltung des Eingangsbereichs mit neuer Bepflanzung und modernen Wegen.'
    },
    {
        id: 'terrasse',
        category: 'Aufbereitung',
        type: 'before-after',
        images: ['/referenzen/terrasse-before.jpg', '/referenzen/terrasse-after.jpg'],
        title: 'Terrassensanierung',
        location: 'Bad Schwartau',
        description: 'Gründliche Reinigung und Aufbereitung der Terrassenfläche für eine neuwertige Optik.'
    },
    {
        id: 'einfahrt',
        category: 'Pflasterarbeiten',
        type: 'single',
        images: ['/referenzen/einfahrt-pflaster.JPG'],
        title: 'Einfahrt & Wege',
        location: 'Lübeck',
        description: 'Fachgerechte Verlegung von hochwertigem Pflaster für eine langlebige und belastbare Einfahrt.'
    },
    {
        id: 'rollrasen',
        category: 'Rasen',
        type: 'single',
        images: ['/referenzen/rollrasen.JPG'],
        title: 'Premium Rollrasen',
        location: 'Travemünde',
        description: 'Verlegung von sattgrünem Premium-Rollrasen für eine sofort nutzbare Rasenfläche.'
    },
    {
        id: 'gartenhaus',
        category: 'Holzbau',
        type: 'single',
        images: ['/referenzen/haus-gartenhaus.jpg'],
        title: 'Gartenhaus',
        location: 'Lübeck',
        description: 'Harmonische Integration eines neuen Gartenhauses in das bestehende Gartenkonzept.'
    }
];

const References = () => {
    return (
        <section id="referenzen" className="py-24 md:py-32 bg-[#F2F2EE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section - Centered */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5 }}
                        className="text-[#1A2E22] font-bold tracking-widest uppercase text-xs mb-3 block"
                    >
                        Portfolio
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold text-[#1A2E22] tracking-tight mb-6"
                    >
                        Ausgewählte Projekte.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-gray-600 leading-relaxed"
                    >
                        Ein Bild sagt mehr als tausend Worte. Hier sehen Sie, wie wir Gärten verwandeln – von der Skizze bis zur Realität.
                    </motion.p>
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.5, delay: 0.1 + (idx * 0.1) }} // Staggered delay
                            className="group relative h-[450px] rounded-[2rem] overflow-hidden cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500 bg-white"
                        >
                            {/* Image Logic */}
                            <div className="absolute inset-0 w-full h-full">
                                {project.type === 'before-after' ? (
                                    <>
                                        {/* After Image (Default) */}
                                        <NextImage
                                            src={project.images[1]}
                                            alt={`${project.title} Nachher - Topclean Gartenbau Lübeck`}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />

                                        {/* Before Image (Hover) */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10">
                                            <NextImage
                                                src={project.images[0]}
                                                alt={`${project.title} Vorher - Topclean Gartenbau Lübeck`}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            />
                                        </div>

                                        {/* Labels */}
                                        <div className="absolute top-6 right-6 z-20">
                                            <span className="inline-block px-3 py-1 rounded-lg bg-[#1A2E22] text-[#D4E87C] text-[10px] font-bold tracking-wider uppercase shadow-sm transition-opacity duration-300 group-hover:opacity-0">
                                                Nachher
                                            </span>
                                            <span className="absolute top-0 right-0 inline-block px-3 py-1 rounded-lg bg-white text-[#1A2E22] text-[10px] font-bold tracking-wider uppercase shadow-sm opacity-0 transition-opacity duration-300 group-hover:opacity-100 whitespace-nowrap">
                                                Vorher
                                            </span>
                                        </div>
                                    </>
                                ) : (
                                    // Single Image
                                    <NextImage
                                        src={project.images[0]}
                                        alt={`${project.title} - Topclean Gartenbau Lübeck`}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                )}
                            </div>

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#1A2E22] via-[#1A2E22]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">

                                {/* Top Badge (Category) */}
                                <div className="self-start">
                                    <span className="inline-block px-4 py-1.5 rounded-full bg-[#D4E87C] text-[#1A2E22] text-xs font-bold tracking-wider uppercase shadow-sm">
                                        {project.category}
                                    </span>
                                </div>

                                {/* Bottom Info */}
                                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex items-center gap-2 text-[#D4E87C] text-sm font-medium mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        <MapPin size={14} /> {project.location}
                                    </div>

                                    <div className="flex justify-between items-end gap-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-white mb-2 leading-tight">
                                                {project.title}
                                            </h3>
                                            <p className="text-gray-300 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div className="w-12 h-12 rounded-full bg-[#1A2E22] border border-[#D4E87C] text-[#D4E87C] flex items-center justify-center transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 shrink-0 shadow-lg">
                                            <ArrowUpRight size={24} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default References;
