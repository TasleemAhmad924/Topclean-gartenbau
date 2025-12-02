'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Sprout, ArrowRight } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll locking
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setIsOpen(false);
    if (pathname === '/') {
      e.preventDefault();
      const element = document.getElementById(id);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
  };

  const navItems = [
    { label: 'Leistungen', id: 'services' },
    { label: 'Referenzen', id: 'referenzen' },
    { label: 'Abo-System', id: 'abos' },
    { label: 'FAQ', id: 'faq' }
  ];

  const isHome = pathname === '/';
  const showSolid = !isHome || scrolled || isOpen;

  return (
    <>
      <header className={`fixed top-0 w-full z-[100] transition-all duration-300 ${showSolid ? 'py-2' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`relative z-[100] rounded-full transition-all duration-300 flex items-center justify-between px-6 py-3 ${showSolid ? 'glass-panel shadow-lg' : 'bg-transparent'}`}>

            {/* Logo area */}
            <Link
              href="/"
              className="flex items-center gap-2 cursor-pointer relative z-50"
              onClick={(e) => handleNavClick(e, 'hero')}
            >
              <div className="w-8 h-8 bg-[#1A2E22] rounded-full flex items-center justify-center text-[#D4E87C]">
                <Sprout size={18} fill="currentColor" />
              </div>
              <span className="font-bold text-lg tracking-tight text-[#1A2E22]">
                Topclean
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={`/#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-[#1A2E22] rounded-full hover:bg-black/5 transition-all cursor-pointer min-h-[44px] flex items-center"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link
                href="/#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="bg-[#1A2E22] hover:bg-black text-white px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-105 flex items-center gap-2 cursor-pointer min-h-[44px]"
              >
                Anfrage <ArrowRight size={14} />
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-[#1A2E22] cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center relative z-50"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Menü schließen" : "Menü öffnen"}
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ opacity: 0, rotate: -90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: 90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={24} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ opacity: 0, rotate: 90 }}
                    animate={{ opacity: 1, rotate: 0 }}
                    exit={{ opacity: 0, rotate: -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={24} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay & Content */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
                onClick={() => setIsOpen(false)}
              />

              {/* Menu Container */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="absolute top-full left-4 right-4 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 flex flex-col gap-1 md:hidden z-50 overflow-hidden"
              >
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <Link
                      href={`/#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 font-medium text-[#1A2E22] cursor-pointer min-h-[44px] flex items-center"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: navItems.length * 0.05 + 0.1 }}
                >
                  <Link
                    href="/#contact"
                    onClick={(e) => handleNavClick(e, 'contact')}
                    className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 font-bold text-[#1A2E22] cursor-pointer min-h-[44px] flex items-center border-t border-gray-100 mt-1"
                  >
                    Kontakt aufnehmen
                  </Link>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Navigation;
