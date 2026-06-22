"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const menuLinks = [
  { name: "Home", href: "#" },
  { name: "Pricing", href: "#" },
  { name: "Gallery", href: "#" },
  { name: "Contact Us", href: "#" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-6">

      {/* Logo */}
      <Image
        src="/images/logo-black-bg.png"
        alt="Logo"
        width={90}
        height={90}
        className="object-contain"
        priority
      />

      {/* Menu - Layout positions untouched */}
      <div className="relative">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-sm font-medium tracking-wide uppercase text-white hover:text-white/70 focus:outline-none transition-colors duration-200 select-none h-6 flex items-center justify-end"
        >
          <span className="relative overflow-hidden block h-4 w-14 text-right">
            <span className={`block transition-transform duration-300 ${isOpen ? '-translate-y-full' : 'translate-y-0'}`}>
              Menu
            </span>
            <span className={`block absolute top-0 right-0 transition-transform duration-300 ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
              Close
            </span>
          </span>
        </button>

        {/* Big, Premium Floating Dropdown Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ 
                opacity: 1, 
                y: 0,
                scale: 1,
                transition: { duration: 0.4, ease: [0.215, 0.61, 0.355, 1] } 
              }}
              exit={{ 
                opacity: 0, 
                y: -10,
                scale: 0.98,
                transition: { duration: 0.25 } 
              }}
              // Increased width (w-72 sm:w-80), padding (p-8), and rounded corners (rounded-[32px])
              className="absolute top-10 right-0 w-72 sm:w-80 bg-[#0a0a0a]/98 border border-white/5 backdrop-blur-3xl rounded-[32px] p-8 flex flex-col gap-6 shadow-[0_30px_60px_rgba(0,0,0,0.7)] z-50"
            >
              {/* Navigation Links with typography upgrade */}
              <div className="flex flex-col gap-2">
                {menuLinks.map((link, idx) => (
                  <div key={idx} className="overflow-hidden py-0.5">
                    <motion.a
                      href={link.href}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: idx * 0.04 + 0.1, duration: 0.4 } }}
                      onClick={() => setIsOpen(false)}
                      // Switched to a larger, cleaner size (text-2xl sm:text-3xl) with smooth indent on hover
                      className="block text-2xl sm:text-3xl font-light tracking-tight text-white/50 hover:text-white transition-all duration-300 text-left transform hover:translate-x-2"
                    >
                      {link.name}
                    </motion.a>
                  </div>
                ))}
              </div>

              {/* Minimal Divider */}
              <div className="h-[1px] bg-white/5 w-full" />

              {/* Enhanced Action Button */}
              <button className="w-full py-3.5 rounded-xl bg-white text-black text-sm font-semibold tracking-wide uppercase hover:bg-neutral-200 active:scale-[0.98] transition-all duration-200 shadow-lg">
                Book Now
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </nav>
  );
}