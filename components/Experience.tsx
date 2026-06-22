"use client";

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

const experiences = [
  {
    title: "Wake Up Beside The Water",
    desc: "Step directly onto the mossy banks. Universal glass panels dissolve the barrier between your bed and the morning tide ripples.",
    iconPath: "/images/experience/e1.png"
  },
  {
    title: "Unique Container Living",
    desc: "Industrial engineering reimagined. Raw architectural steel modules converted into bespoke, luxury woodland sanctuaries.",
    iconPath: "/images/experience/e2.png"
  },
  {
    title: "Sunrise & Sunset Views",
    desc: "Perfect structural alignment. Witness the golden hours break and fade across the pristine mountain treeline horizons.",
    iconPath: "/images/experience/e3.png"
  },
  {
    title: "Cozy Stay",
    desc: "Climate-controlled wood interiors, minimalist design, premium linens, and integrated sub-floor heating elements.",
    iconPath: "/images/experience/e4.png"
  },
  {
    title: "Stargazing",
    desc: "Zero light pollution. Lie back beneath a custom glass ceiling aperture built explicitly for tracing constellations.",
    iconPath: "/images/experience/e5.png"
  },
  {
    title: "Peace & Serenity",
    desc: "Deafening quiet. Located miles away from thoroughfares inside an exclusive, protected timber reserve canvas.",
    iconPath: "/images/experience/e6.png"
  },
  {
    title: "Camping-Inspired Experience",
    desc: "The rawness of the wild combined with premium structural security. Think outdoor showers and hanging hammocks.",
    iconPath: "/images/experience/e7.png"
  },
  {
    title: "Cook & Dine In Nature",
    desc: "A fully equipped iron deck kitchen setup. Sear food over premium hardwood fires under the open evening canopy.",
    iconPath: "/images/experience/e8.png"
  }
];

export default function ManualStructuredCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDragging(false);
  const handleMouseUp = () => setIsDragging(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; 
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="bg-[#030303] py-28 relative overflow-hidden">
      
      {/* FIXED: Using a standard native style tag instead of `style jsx global`.
        This stops Next.js from auto-generating mismatched hashes across components.
      */}
      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      
      {/* LEFT-ALIGNED TRACK */}
      <div 
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        className={`flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar pb-12 pl-[6vw] sm:pl-[10vw] lg:pl-[12vw] scroll-pl-[6vw] sm:scroll-pl-[10vw] lg:scroll-pl-[12vw] scroll-smooth ${isDragging ? 'cursor-grabbing snap-none' : 'cursor-grab snap-x snap-mandatory'}`}
      >
        
        {/* --- FIRST SLIDE: THE INTRO CARD --- */}
        <div className="w-[82vw] sm:w-[56vw] lg:w-[40vw] shrink-0 snap-start select-none pointer-events-none">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
            className="w-full bg-[#0a0a0a] rounded-[48px] p-8 sm:p-10 lg:p-12 flex flex-col justify-between text-left min-h-[500px] sm:min-h-[580px] relative border border-white/[0.02]"
          >
            
            <div className="flex justify-between items-start w-full mb-10">
              <h3 className="text-3xl sm:text-4xl lg:text-[40px] font-medium text-white tracking-tight leading-[1.15]">
                Experiences<br />waiting for you
              </h3>
              
              <svg 
                className="w-8 h-8 sm:w-10 sm:h-10 text-white shrink-0 mt-1" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full mt-auto">
              {experiences.map((exp, idx) => (
                <motion.img
                  key={`grid-${idx}`}
                  initial={{ opacity: 0, scale: 0.5, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (idx * 0.08), duration: 0.5, type: "spring", stiffness: 100 }}
                  src={exp.iconPath}
                  alt={exp.title}
                  className="w-full aspect-square object-contain"
                  draggable="false"
                />
              ))}
            </div>
            
          </motion.div>
        </div>

        {/* --- STANDARD EXPERIENCE CARDS --- */}
        {experiences.map((exp, idx) => (
          <div
            key={idx}
            className="w-[82vw] sm:w-[56vw] lg:w-[40vw] shrink-0 snap-start select-none"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              className="w-full bg-[#090909] rounded-[48px] p-8 sm:p-12 lg:p-16 flex flex-col items-center text-center hover:bg-[#0c0c0c] transition-colors duration-500 min-h-[500px] sm:min-h-[580px] relative justify-between group border border-white/[0.02]"
            >
              <div className="flex flex-col items-center w-full">
                
                <div className="relative mb-12 flex items-center justify-center w-full pointer-events-none">
                  
                  {/* Spreading Waves */}
                  <motion.div 
                    className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-white/[0.08]"
                    animate={{ scale: [1, 2.2], opacity: [0.3, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 0 }}
                  />
                  <motion.div 
                    className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border border-white/[0.08]"
                    animate={{ scale: [1, 2.2], opacity: [0.3, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: "linear", delay: 3.5 }}
                  />

                  {/* Core Icon Container */}
                  <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#111] flex items-center justify-center p-10 relative shadow-inner overflow-hidden z-10 border border-white/[0.02]">
                    <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent opacity-100" />
                    
                    <motion.img 
                      src={exp.iconPath} 
                      alt={exp.title}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="w-full h-full object-contain brightness-95 relative z-20" 
                      draggable="false"
                    />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-tight px-2 leading-tight group-hover:text-[#f5f5f5] transition-colors duration-300">
                  {exp.title}
                </h3>
                
                <p className="text-sm sm:text-[15px] text-[#555] leading-relaxed font-sans font-light max-w-sm mt-3 group-hover:text-[#777] transition-colors duration-500">
                  {exp.desc}
                </p>
              </div>
              
              <div className="h-2" />
            </motion.div>
          </div>
        ))}

        {/* Spacer block at the end */}
        <div className="w-[10vw] lg:w-[40vw] shrink-0" />

      </div>
    </section>
  );
}