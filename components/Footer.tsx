import React from 'react';
import { Sprout } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#1A2E22] text-white py-12 md:py-16 pb-24 md:pb-16 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#1A2E22]">
                        <Sprout size={18} fill="currentColor" />
                    </div>
                    <span className="font-bold text-lg tracking-tight">Topclean</span>
                </div>

                <div className="text-gray-400 text-sm">
                    © 2025 Topclean Garten- & Landschaftsbau. Alle Rechte vorbehalten.
                </div>

                <div className="flex gap-6 text-sm font-medium text-gray-300">
                    <a href="/impressum" className="hover:text-white transition-colors">Impressum</a>
                    <a href="/datenschutz" className="hover:text-white transition-colors">Datenschutz</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
