"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AmbientWindOverlay() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // 1. Slow, wandering "Ghibli-style" dust/spores
  const dustParticles = Array.from({ length: 25 }).map((_, i) => {
    // Generate random, smooth sweeping curves for each particle
    const randomWanderX = () => (Math.random() - 0.5) * 150; // Sweeps left/right up to 75px
    const randomWanderY = () => (Math.random() - 0.5) * 150; // Sweeps up/down up to 75px

    return {
      id: i,
      left: `${Math.random() * 100}vw`,
      top: `${Math.random() * 100}vh`,
      size: Math.random() * 4 + 2, // Slightly larger (2px to 6px) for cartoon feel
      duration: Math.random() * 20 + 25, // SUPER slow: 25 to 45 seconds to complete one loop
      delay: Math.random() * 10,
      // Array of waypoints to create a wavy, circular/figure-8 path
      xPath: [0, randomWanderX(), randomWanderX(), randomWanderX(), 0],
      yPath: [0, randomWanderY(), randomWanderY(), randomWanderY(), 0],
    };
  });

  // 2. Slow, wavy cartoon wind streaks
  const windStreaks = Array.from({ length: 5 }).map((_, i) => {
    const directionMultiplier = Math.random() > 0.5 ? 1 : -1;
    
    return {
      id: i,
      top: `${Math.random() * 70 + 15}vh`, 
      height: Math.random() * 3 + 2, // Thicker lines (2px to 5px)
      width: Math.random() * 150 + 100, // Longer, softer tails
      duration: Math.random() * 4 + 5, // Slowed down significantly (5 to 9 seconds)
      delay: Math.random() * 3,
      // The wind will bob up and down in a sine-wave pattern as it flies across
      yPath: [
        0, 
        40 * directionMultiplier, 
        -30 * directionMultiplier, 
        20 * directionMultiplier, 
        0
      ],
    };
  });

  return (
    <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
      
      {/* --- LAYER 1: WANDERING SPORES/DUST --- */}
      {dustParticles.map((particle) => (
        <motion.div
          key={`dust-${particle.id}`}
          className="absolute rounded-full bg-white blur-[1.5px]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            x: particle.xPath,
            y: particle.yPath,
            opacity: [0, 0.5, 0.8, 0.5, 0], // Soft pulsing glow
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut", // Smooth, rounded movement between waypoints
          }}
        />
      ))}

      {/* --- LAYER 2: SLOW WAVY WIND GUSTS --- */}
      {windStreaks.map((streak) => (
        <motion.div
          key={`wind-${streak.id}`}
          className="absolute bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-[100%]"
          style={{
            top: streak.top,
            height: streak.height,
            width: streak.width,
            left: '-20vw',
          }}
          animate={{
            x: ['0vw', '30vw', '70vw', '110vw', '140vw'], // Progresses across the screen
            y: streak.yPath, // Bobs up and down at the same time
            opacity: [0, 0, 0.8, 0, 0] // Fades in near the middle, fades out before leaving
          }}
          transition={{
            duration: streak.duration,
            delay: streak.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 5 + 6, // Random pause between 6 and 11 seconds
            ease: "easeInOut", // Makes the wave curve soft and cartoonish
          }}
        />
      ))}
      
    </div>
  );
}