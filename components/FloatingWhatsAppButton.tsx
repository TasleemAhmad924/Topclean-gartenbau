'use client';

import React from 'react';
import Image from 'next/image';

const FloatingWhatsAppButton = () => {
    return (
        <a
            href="https://wa.me/4915560657183"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-14 h-14 md:w-16 md:h-16 bg-[#25D366] rounded-full shadow-lg ring-2 ring-white hover:scale-110 transition-transform duration-300"
            aria-label="Chat on WhatsApp"
        >
            <div className="relative w-8 h-8 md:w-10 md:h-10">
                <Image
                    src="/icons8-whatsapp-100.png"
                    alt="WhatsApp"
                    fill
                    className="object-contain"
                />
            </div>
        </a>
    );
};

export default FloatingWhatsAppButton;
