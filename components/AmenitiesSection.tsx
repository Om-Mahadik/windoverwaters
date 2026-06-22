'use client';

import React, { useEffect, useState, useRef } from 'react';
import { 
  Compass, 
  Flame, 
  Coffee, 
  Wind, 
  Droplets, 
  WifiOff 
} from 'lucide-react';

const amenitiesData = [
  { icon: Compass, title: 'Off-Grid Isolation', desc: 'Tucked deep within pristine pine cover for complete peace.', speedFactor: -0.04 },
  { icon: Flame, title: 'Private Firepit', desc: 'Pre-stocked with seasoned cedar firewood for crisp nights.', speedFactor: 0.03 },
  { icon: Droplets, title: 'Wood Hot Tub', desc: 'Naturally heated fresh spring water looking into the wild.', speedFactor: -0.02 },
  { icon: Coffee, title: 'Pour-Over Bar', desc: 'Locally roasted signature beans and custom brewing tools.', speedFactor: 0.05 },
  { icon: Wind, title: 'Sleek HVAC', desc: 'Completely hidden, high-efficiency climate architecture.', speedFactor: -0.01 },
  { icon: WifiOff, title: 'Digital Detox', desc: 'Optional structural shielding to entirely unplug.', speedFactor: 0.04 },
];

export default function ParallaxAmenities() {
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const topOfSection = containerRef.current.offsetTop;
      
      // Run calculations exclusively when the element sits in the viewport bounds
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setScrollY(window.scrollY - topOfSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize safely on layout paint
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="w-full bg-[#050505] text-[#f4f4f5] py-32 px-6 sm:px-12 overflow-hidden relative border-t border-zinc-900/50"
    >
      {/* Background Architectural Grid Subtle Shift */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none will-change-transform"
        style={{
          transform: `translateY(${scrollY * 0.08}px)`,
          backgroundImage: `linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="max-w-5xl mx-auto">
        {/* Left-Aligned Header Block */}
        <div className="mb-24 max-w-md">
          <span className="text-[10px] font-mono tracking-[0.3em] text-zinc-500 uppercase block mb-3">
            [ OUTPOST AMENITIES ]
          </span>
          <h2 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-100">
            Raw simplicity, refined from within.
          </h2>
        </div>

        {/* Dynamic Float Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {amenitiesData.map((item, index) => {
            const IconComponent = item.icon;
            
            // Generate customized dynamic offset matching the previous page logic
            const currentTranslate = scrollY * item.speedFactor;

            return (
              <div
                key={index}
                className="
                  w-full p-8 rounded-xl bg-zinc-900/10 border border-white/[0.02]
                  hover:bg-zinc-900/40 hover:border-white/[0.05] shadow-[0_20px_50px_rgba(0,0,0,0.4)]
                  transition-all duration-500 ease-out flex flex-col justify-between aspect-[4/3]
                  will-change-transform group relative
                "
                style={{
                  transform: `translateY(${currentTranslate}px)`,
                }}
              >
                {/* Thin Outline Structural Icon */}
                <div className="w-10 h-10 rounded-lg bg-zinc-950 border border-white/[0.03] flex items-center justify-center text-zinc-500 group-hover:text-zinc-200 group-hover:border-white/[0.08] transition-all duration-500">
                  <IconComponent className="w-4 h-4 stroke-[1.25]" />
                </div>

                {/* Minimalist Grid Content Typography */}
                <div className="mt-6">
                  <h3 className="text-lg font-light text-zinc-200 tracking-wide mb-2 group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-500 font-light leading-relaxed group-hover:text-zinc-400 transition-colors duration-500">
                    {item.desc}
                  </p>
                </div>

                {/* Corner Technical Alignment Mark */}
                <div className="absolute top-4 right-4 text-[9px] font-mono text-zinc-700 select-none group-hover:text-zinc-500 transition-colors">
                  +{index + 1}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}