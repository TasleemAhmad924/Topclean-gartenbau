'use client';

import React from 'react';
import { motion } from 'framer-motion';

const FAQ = () => {
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);

    const faqs = [
        {
            q: "Wie läuft die Bezahlung im Abo?",
            a: "Sie erhalten monatlich eine transparente Rechnung. Die Zahlung erfolgt bequem per Überweisung oder Lastschrift – ganz wie Sie wünschen."
        },
        {
            q: "Kann ich das Abo pausieren oder kündigen?",
            a: "Ja, wir sind flexibel. Sie können Ihr Abo saisonal anpassen oder monatlich kündigen. Wir möchten Sie durch Leistung überzeugen, nicht durch Verträge binden."
        },
        {
            q: "Entsorgen Sie den Grünschnitt?",
            a: "Selbstverständlich. Wir nehmen alle Gartenabfälle mit und entsorgen sie fachgerecht. Ihr Garten bleibt sauber zurück."
        },
        {
            q: "Arbeiten Sie auch bei schlechtem Wetter?",
            a: "Grundsätzlich ja. Bei extremen Wetterlagen (Sturm, starker Frost) verschieben wir den Termin zu Ihrer Sicherheit und zum Schutz der Pflanzen zeitnah."
        }
    ];

    return (
        <section id="faq" className="py-16 md:py-24 bg-[#F2F2EE]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-10">
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.5 }}
                            className="text-3xl md:text-4xl font-bold text-[#1A2E22] mb-4"
                        >
                            Häufige Fragen.
                        </motion.h3>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-10%" }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-gray-600"
                        >
                            Hier beantworten wir häufige Fragen rund um unsere Leistungen und Pflege-Abos.<br />
                            Falls Ihre Frage nicht dabei ist, melden Sie sich einfach direkt bei uns.
                        </motion.p>
                    </div>
                    <div className="space-y-4">
                        {faqs.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-10%" }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="bg-white rounded-2xl shadow-sm overflow-hidden"
                            >
                                <button
                                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                    className="w-full px-6 py-5 text-left flex items-center justify-between font-bold text-[#1A2E22] hover:bg-gray-50 transition-colors cursor-pointer"
                                >
                                    {item.q}
                                    <span className={`transform transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                                        ▼
                                    </span>
                                </button>
                                <div
                                    className={`px-6 text-gray-600 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                                >
                                    {item.a}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FAQ;
