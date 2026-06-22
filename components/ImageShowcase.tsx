'use client';

import React from 'react';
import Image from 'next/image';

const slides = [1, 2, 3, 4, 5, 6];

export default function HorizontalSnapGallery() {
  return (
    <section className="w-full bg-[#050505] py-20 flex flex-col justify-center overflow-hidden select-none">
      
      {/* 
        Horizontal Scroll Container 
        - uses 'snap-x' and 'snap-mandatory' for native mobile card popping
        - Hides scrollbars safely via Tailwind utilities to prevent any Hydration mismatches
      */}
      <div className="w-full flex gap-6 overflow-x-auto snap-x snap-mandatory px-8 sm:px-[25vw] scroll-smooth py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((id, index) => (
          <div
            key={id}
            className="relative min-w-[85vw] sm:min-w-[40vw] aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-900 border border-white/[0.04] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.9)] snap-center group transition-all duration-500"
          >
            {/* Image Window */}
            <div className="absolute inset-0 w-full h-full transform scale-[1.02] group-hover:scale-105 transition-transform duration-700 ease-out">
              <Image
                src="/images/twopeople.png"
                alt={`Forest Container Staycation ${id}`}
                fill
                sizes="(max-width: 768px) 85vw, 40vw"
                className="object-cover opacity-60 contrast-[1.1] brightness-[0.75] group-hover:opacity-100 group-hover:brightness-100 transition-all duration-700 ease-out"
                priority={index < 2}
              />
            </div>

            {/* Premium Subtle Ambient Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            
            {/* Minimal Subtle Progress Counter on card bottom-left */}
            <div className="absolute bottom-6 left-6 font-mono text-[10px] tracking-widest text-zinc-500/80">
              0{id} / 0{slides.length}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}