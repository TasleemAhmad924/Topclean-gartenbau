'use client';

import React from 'react';
import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
    const [result, setResult] = React.useState("");
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        setResult("");

        const formData = new FormData(event.currentTarget);
        // access_key is already in the form as a hidden input, so we don't need to append it again.

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setResult("Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.");
                (event.target as HTMLFormElement).reset();
            } else {
                console.error("Web3Forms Error:", data);
                setResult(data.message || "Es ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.");
            }
        } catch (error) {
            console.error("Error", error);
            setResult("Es ist ein Fehler aufgetreten. Bitte überprüfen Sie Ihre Internetverbindung.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-[#1A2E22] mb-6">Lassen Sie uns starten.</h2>
                        <p className="text-base md:text-lg text-gray-600 mb-12">
                            Erzählen Sie uns von Ihrem Vorhaben. Wir beraten Sie persönlich und unverbindlich vor Ort.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#F2F2EE] rounded-full flex items-center justify-center text-[#1A2E22] shrink-0">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1A2E22]">Telefon</h4>
                                    <a href="tel:+4915560657183" className="text-gray-600 hover:text-[#1A2E22] transition-colors block">+49 15560 657183</a>
                                    <div className="text-sm text-gray-500 mt-2 space-y-0.5">
                                        <p>Mo - Sa: 07:00 - 17:00 Uhr</p>
                                        <p>So: Geschlossen</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#F2F2EE] rounded-full flex items-center justify-center text-[#1A2E22] shrink-0">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1A2E22]">E-Mail</h4>
                                    <a href="mailto:info@topclean-gartenbau.de" className="text-gray-600 hover:text-[#1A2E22] transition-colors">info@topclean-gartenbau.de</a>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#F2F2EE] rounded-full flex items-center justify-center text-[#1A2E22] shrink-0">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1A2E22]">Einsatzgebiet</h4>
                                    <p className="text-gray-600">Lübeck & 100km Umkreis</p>
                                </div>
                            </div>

                            <div className="p-6 bg-[#F2F2EE]/50 rounded-2xl border border-[#F2F2EE] mt-8">
                                <h4 className="font-bold text-[#1A2E22] mb-2 flex items-center gap-2">
                                    <Instagram size={18} className="text-[#1A2E22]" />
                                    Folgen Sie uns auf Instagram
                                </h4>
                                <p className="text-gray-600 text-sm mb-4">Inspirationen, aktuelle Projekte und Einblicke in unsere Arbeit.</p>
                                <a
                                    href="https://www.instagram.com/garten_landschaftsbau.topclean/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#1A2E22] text-sm font-bold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors shadow-sm"
                                >
                                    <Instagram size={16} />
                                    Profil besuchen
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-[#F8F8F6] rounded-[2rem] p-6 md:p-10"
                    >
                        <form className="space-y-4" onSubmit={onSubmit}>
                            {/* Hidden Web3Forms Fields */}
                            <input type="hidden" name="access_key" value="a13dd8a8-1ace-4c7b-a5dc-eee4a7e22024" />
                            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />
                            <input type="hidden" name="subject" value="Neue Anfrage über Kontaktformular" />

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-2">Name</label>
                                <input type="text" name="name" required className="w-full bg-white border-none rounded-xl px-6 py-4 text-[#1A2E22] focus:ring-2 focus:ring-[#D4E87C] outline-none shadow-sm min-h-[56px]" placeholder="Ihr Name" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-2">Telefon</label>
                                    <input type="tel" name="phone" className="w-full bg-white border-none rounded-xl px-6 py-4 text-[#1A2E22] focus:ring-2 focus:ring-[#D4E87C] outline-none shadow-sm min-h-[56px]" placeholder="Ihre Nummer" />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-2">E-Mail</label>
                                    <input type="email" name="email" required className="w-full bg-white border-none rounded-xl px-6 py-4 text-[#1A2E22] focus:ring-2 focus:ring-[#D4E87C] outline-none shadow-sm min-h-[56px]" placeholder="Ihre E-Mail" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-2">Worum geht es?</label>
                                <div className="relative">
                                    <select name="category" className="w-full bg-white border-none rounded-xl px-6 py-4 text-[#1A2E22] focus:ring-2 focus:ring-[#D4E87C] outline-none shadow-sm appearance-none min-h-[56px]">
                                        <option value="Allgemeine Anfrage">Allgemeine Anfrage</option>
                                        <option value="Interesse an Abo-System">Interesse an Abo-System</option>
                                        <option value="Neubau / Umgestaltung">Neubau / Umgestaltung</option>
                                        <option value="Pflege / Schnitt">Pflege / Schnitt</option>
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">▼</div>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2 ml-2">Nachricht</label>
                                <textarea name="message" required rows={4} className="w-full bg-white border-none rounded-xl px-6 py-4 text-[#1A2E22] focus:ring-2 focus:ring-[#D4E87C] outline-none shadow-sm resize-none" placeholder="Wie können wir Ihnen helfen?"></textarea>
                            </div>

                            <div className="pt-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-[#1A2E22] text-white font-bold text-lg py-5 rounded-xl hover:bg-black transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer min-h-[56px] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                                >
                                    {isSubmitting ? 'Wird gesendet...' : 'Nachricht absenden'}
                                </button>
                            </div>

                            {result && (
                                <div className={`text-center p-4 rounded-xl text-sm font-medium ${result.includes("erfolgreich") ? "bg-[#D4E87C]/20 text-[#1A2E22]" : "bg-red-50 text-red-600"}`}>
                                    {result}
                                </div>
                            )}
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
