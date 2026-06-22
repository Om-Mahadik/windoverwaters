"use client";

import React from 'react';
import { motion } from 'framer-motion';

export default function CompactProductRow() {
  return (
    <section className="bg-[#030303] py-12 px-6 flex items-center justify-center">
      
      {/* Sales-Focused Square Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
        className="group w-full max-w-sm bg-[#0a0a0a] rounded-3xl p-4 flex items-start gap-5 border border-white/5 hover:border-white/10 shadow-2xl select-none transition-all duration-300"
      >
        
        {/* LEFT SIDE: Square Image Container */}
        <div className="w-28 h-28 shrink-0 rounded-2xl overflow-hidden bg-[#111] border border-white/5 relative">
          <img 
            src="/images/twopeople.png" 
            alt="Wind Over Waters" 
            className="w-full h-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
            draggable="false"
          />
        </div>

        {/* RIGHT SIDE: Vertical Stack */}
        <div className="flex-1 flex flex-col justify-between h-28 py-0.5">
          
          <div className="min-w-0 text-left">
            <span className="text-[9px] font-bold tracking-[0.25em] uppercase text-white/30 mb-1.5 block">
              Boutique Retreat
            </span>
            
            <h4 className="text-lg font-medium text-white tracking-tight leading-tight mb-1">
              Wind Over Waters
            </h4>
            <p className="text-xs text-white/50 font-light leading-snug">
              Luxury nature escape
            </p>
          </div>

          {/* Button below text */}
          <button className="w-full py-2.5 rounded-xl bg-white text-black text-[11px] font-bold tracking-widest uppercase hover:bg-neutral-200 active:scale-[0.98] transition-all duration-200 shadow-lg">
            Book Now
          </button>
        </div>

      </motion.div>
    </section>
  );
}