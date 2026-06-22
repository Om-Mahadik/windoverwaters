"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function ParaSection() {
  const headingLine1 = "Escape the Noise.";
  const headingLine2 = "Wake Up to Nature.";

  // Core character animation variant
  const letterVariants = (letterIndex: number) => ({
    hidden: { 
      opacity: 0, 
      y: 15 
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 120, // Snappier spring
        damping: 14,
        delay: letterIndex * 0.025, // Forces a rapid, distinct letter-by-letter sequence
      },
    },
  });

  // Fade-in variant for paragraphs and buttons that appear smoothly right after letters finish
  const fadeUpVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 60,
        damping: 15,
        delay: 0.8, // Appears seamlessly as the text finishing typing
      },
    },
  };

  return (
    <section className="flex min-h-[450px] w-full items-center justify-center bg-black px-6 py-16 text-white md:px-12">
      <div className="mx-auto max-w-3xl w-full">
        
        {/* Headline & Emojis Wrap */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          
          {/* Accessible Hidden Screen Reader text */}
          <h1 className="sr-only">
            {headingLine1} {headingLine2}
          </h1>
          
          {/* Visual Letter-by-Letter Animated Text */}
          <div className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl leading-[1.15]" aria-hidden="true">
            {/* Line 1 */}
            <span className="block overflow-hidden">
              {headingLine1.split("").map((char, index) => (
                <motion.span 
                  key={`line1-${index}`} 
                  variants={letterVariants(index)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.span>
              ))}
            </span>
            
            {/* Line 2 */}
            <span className="block overflow-hidden">
              {headingLine2.split("").map((char, index) => (
                // We add line1 length to index so line 2 timing sequences perfectly right after line 1
                <motion.span 
                  key={`line2-${index}`} 
                  variants={letterVariants(headingLine1.length + index)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  className="inline-block whitespace-pre"
                >
                  {char}
                </motion.span>
              ))}
            </span>
          </div>

          {/* Micro-animated Emojis */}
          <motion.div 
            variants={fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex items-center gap-2 text-4xl md:text-5xl lg:text-6xl self-start sm:self-auto"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2"
            >
              <span role="img" aria-label="sprout" className="inline-block transform -rotate-12">🌱</span>
              <span role="img" aria-label="relieved face">😌</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Subheading / Description */}
        <motion.p
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-base text-zinc-500 md:text-lg lg:text-xl max-w-2xl mb-10 font-normal leading-relaxed"
        >
          Experience peaceful mornings, cozy evenings, and breathtaking views just a short drive from Pune.
        </motion.p>

        {/* CTA Button */}
        <motion.div 
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.button
            whileHover="hover"
            whileTap={{ scale: 0.98 }}
            className="group flex items-center justify-between gap-4 rounded-full bg-white px-8 py-4 text-base font-medium text-black transition-colors duration-300"
          >
            <span>Book Now</span>
            <motion.div
              variants={{ hover: { x: 5 } }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <ArrowRight className="h-5 w-5 stroke-[2]" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}