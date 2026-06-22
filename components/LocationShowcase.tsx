'use client';

import React from 'react';

export default function LocationShowcase() {
  return (
    <section className="w-full bg-[#050505] text-[#f4f4f5] py-28 px-4 sm:px-6 relative border-t border-zinc-900/40">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        
        {/* Left Side: Editorial Location Context Data */}
        <div className="flex flex-col justify-center h-full">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 mb-6">
            Where the wild meets the waters.
          </h2>
          
          <p className="text-sm font-light leading-relaxed text-zinc-400 mb-8 max-w-sm">
            Tucked along the serene edge of the lake backwaters in Maharashtra. Accessible yet deeply isolated from the urban sprawl.
          </p>

          {/* Minimalist Telemetry Grid */}
          <div className="grid grid-cols-2 gap-y-6 gap-x-4 border-t border-zinc-900/60 pt-6">
            <div>
              <span className="text-[10px] font-mono text-zinc-600 block uppercase tracking-wider">Region</span>
              <span className="text-sm font-normal text-zinc-300 mt-1 block">Mulshi / Tamhini Ghat</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-600 block uppercase tracking-wider">Coordinates</span>
              <span className="text-sm font-normal text-zinc-300 mt-1 block">18.3860° N, 73.5746° E</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-600 block uppercase tracking-wider">Drive Time</span>
              <span className="text-sm font-normal text-zinc-300 mt-1 block">~3 Hours from Mumbai</span>
              <span className="text-sm font-normal text-zinc-300 mt-1 block">~1.5 Hours from Pune</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-zinc-600 block uppercase tracking-wider">Proximity</span>
              <span className="text-sm font-normal text-zinc-300 mt-1 block">Waterfront Edge</span>
            </div>
          </div>
        </div>

        {/* Right Side: Interactive Framing for Google Maps Embed */}
        <div className="lg:col-span-2 w-full relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-zinc-950 border border-white/[0.04] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] group">
          
          {/* Native Map Element */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3786.150494325252!2d73.57458687663359!3d18.386000582681614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2990030fdf32f%3A0xa894c86bb422981f!2sWind%20over%20Waters!5e0!3m2!1sen!2sin!4v1782121156110!5m2!1sen!2sin" 
            className="w-full h-full border-0 opacity-75 contrast-[1.05] invert-[0.9] hue-rotate-[180deg] brightness-[0.85] group-hover:opacity-100 group-hover:contrast-100 group-hover:invert-0 group-hover:hue-rotate-0 group-hover:brightness-100 transition-all duration-700 ease-out"
            allowFullScreen={true}
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />

          {/* Premium Ambient Dark Vignette Filter Box Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10 pointer-events-none" />
          
          {/* Outer Border Glow Framing */}
          <div className="absolute inset-0 border border-white/[0.02] rounded-2xl pointer-events-none group-hover:border-white/10 transition-colors duration-700" />

          {/* Open in Google Maps Button */}
          <a 
            href="https://www.google.com/maps/search/?api=1&query=18.3860,73.5746"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-zinc-900/90 hover:bg-zinc-100 text-zinc-400 hover:text-zinc-950 text-[10px] font-mono tracking-wider uppercase px-4 py-2 rounded-lg border border-white/[0.08] hover:border-transparent transition-all duration-300 backdrop-blur-md shadow-lg"
          >
            Open in Google Maps
          </a>

        </div>

      </div>
    </section>
  );
}