'use client';

import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';

export default function MultiLayerParallax() {
  const [scrollY, setScrollY] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      // Get bounding position to ensure parallax only runs when section is visible
      const rect = sectionRef.current.getBoundingClientRect();
      const topOfSection = sectionRef.current.offsetTop;
      
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        // Calculate scroll relative to this component
        setScrollY(window.scrollY - topOfSection);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initialize position safely after mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full h-[80vh] md:h-screen bg-[#050505] overflow-hidden flex items-center justify-center"
    >
      {/* LAYER 1: Background Nature (Moves slowest)
        - Translates down slightly to create deep background distance
      */}
      <div 
        className="absolute inset-0 w-full h-[120%] -top-[10%] will-change-transform"
        style={{
          transform: `translateY(${scrollY * 0.15}px)`,
        }}
      >
        <Image
          src="/images/1.png"
          alt="Forest Background"
          fill
          priority
          className="object-cover brightness-[0.7]"
        />
      </div>

      {/* LAYER 2: The Staycation Container House (Moves at mid-speed)
        - Acts as the anchoring focal point of the section
      */}
      <div 
        className="absolute inset-0 w-full h-[110%] top-0 will-change-transform z-10"
        style={{
          transform: `translateY(${scrollY * 0.05}px)`,
        }}
      >
        <Image
          src="/images/2.png"
          alt="Container Staycation Cutout"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* LAYER 3: The Two People Foreground (Moves fastest upward)
        - Gives that instant "pop" of 3D depth over the house
      */}
      <div 
        className="absolute inset-0 w-full h-[115%] -bottom-[5%] will-change-transform z-20"
        style={{
          transform: `translateY(${scrollY * -0.1}px) scale(1.02)`,
        }}
      >
        <Image
          src="/images/3.png"
          alt="People in Foreground"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Optional Premium Vignette: Ties all layers together seamlessly at the bottom */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent z-30 pointer-events-none" />
    </section>
  );
}