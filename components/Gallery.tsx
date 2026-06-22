"use client";

import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const libraryImages = [
  { id: 1, url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[3/4]", category: "exterior" },
  { id: 2, url: "https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[2/3]", category: "interior" },
  { id: 3, url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[1/1]", category: "exterior" },
  { id: 4, url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[4/5]", category: "interior" },
  { id: 5, url: "https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[3/2]", category: "nature" },
  { id: 6, url: "https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[2/3]", category: "nature" },
  { id: 7, url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[3/4]", category: "nature" },
  { id: 8, url: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?q=80&w=1000&auto=format&fit=crop", aspect: "aspect-[4/5]", category: "interior" },
];

const categories = ["all", "exterior", "interior", "nature"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, 
    }
  }
};

const cardVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.96 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1] 
    }
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 }
  }
};

export default function StaggeredPinterestGallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const yColumn1 = useTransform(scrollYProgress, [0, 1], ["0px", "-40px"]);
  const yColumn2 = useTransform(scrollYProgress, [0, 1], ["0px", "-160px"]);
  const yColumn3 = useTransform(scrollYProgress, [0, 1], ["0px", "-80px"]);

  const filteredImages = libraryImages.filter(img => 
    activeCategory === "all" ? true : img.category === activeCategory
  );

  const col1 = filteredImages.filter((_, idx) => idx % 3 === 0);
  const col2 = filteredImages.filter((_, idx) => idx % 3 === 1);
  const col3 = filteredImages.filter((_, idx) => idx % 3 === 2);

  return (
    <section ref={targetRef} className="bg-[#030303] py-20 px-4 md:px-12 relative min-h-screen overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Gallery Header */}
        <div className="mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
          <div>
            <span className="text-[10px] font-mono tracking-[0.4em] text-[#444] block mb-1">
              // ARCHIVE MATRIX
            </span>
            <h2 className="text-2xl font-light tracking-tight text-[#ededed] uppercase">
              The Retreat Collection
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex gap-2 max-w-full overflow-x-auto no-scrollbar scroll-smooth bg-[#0a0a0a] p-1.5 rounded-full select-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-mono tracking-wider uppercase px-5 py-2 rounded-full transition-all duration-300 relative ${
                  activeCategory === cat ? 'text-white font-medium' : 'text-[#666] hover:text-[#aaa]'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div 
                    layoutId="activeCategoryIndicator"
                    className="absolute inset-0 bg-[#141414] rounded-full z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* --- MOBILE DISPLAY (Staggered Dual-Column) --- */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            exit="hidden"
            className="grid grid-cols-2 gap-4 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {filteredImages.filter((_, idx) => idx % 2 === 0).map((img) => (
                <motion.div 
                  variants={cardVariants}
                  key={img.id}
                  onClick={() => setSelectedImage(img.url)}
                  className={`w-full ${img.aspect} overflow-hidden bg-[#0d0d0d] rounded-2xl cursor-pointer`}
                >
                  <img src={img.url} alt="Staycation View" className="w-full h-full object-cover" loading="lazy" />
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col gap-4 pt-8">
              {filteredImages.filter((_, idx) => idx % 2 !== 0).map((img) => (
                <motion.div 
                  variants={cardVariants}
                  key={img.id}
                  onClick={() => setSelectedImage(img.url)}
                  className={`w-full ${img.aspect} overflow-hidden bg-[#0d0d0d] rounded-2xl cursor-pointer`}
                >
                  <img src={img.url} alt="Staycation View" className="w-full h-full object-cover" loading="lazy" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* --- DESKTOP DISPLAY (Asymmetrical Staggered Parallax Masonry) --- */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory + "-desktop"}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            exit="hidden"
            className="hidden md:grid grid-cols-3 gap-6 items-start"
          >
            
            {/* Column 1 */}
            <motion.div style={{ y: yColumn1 }} className="flex flex-col gap-6">
              {col1.map((img) => (
                <motion.div
                  variants={cardVariants}
                  key={img.id}
                  onClick={() => setSelectedImage(img.url)}
                  className="overflow-hidden bg-[#0a0a0a] rounded-2xl group cursor-pointer relative"
                >
                  <div className={`w-full ${img.aspect} overflow-hidden rounded-2xl`}>
                    <img 
                      src={img.url} 
                      alt="Staycation Frame" 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-[0.25,1,0.5,1]"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Column 2 */}
            <motion.div style={{ y: yColumn2 }} className="flex flex-col gap-6 pt-20">
              {col2.map((img) => (
                <motion.div
                  variants={cardVariants}
                  key={img.id}
                  onClick={() => setSelectedImage(img.url)}
                  className="overflow-hidden bg-[#0a0a0a] rounded-2xl group cursor-pointer relative"
                >
                  <div className={`w-full ${img.aspect} overflow-hidden rounded-2xl`}>
                    <img 
                      src={img.url} 
                      alt="Staycation Frame" 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-[0.25,1,0.5,1]"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Column 3 */}
            <motion.div style={{ y: yColumn3 }} className="flex flex-col gap-6 pt-10">
              {col3.map((img) => (
                <motion.div
                  variants={cardVariants}
                  key={img.id}
                  onClick={() => setSelectedImage(img.url)}
                  className="overflow-hidden bg-[#0a0a0a] rounded-2xl group cursor-pointer relative"
                >
                  <div className={`w-full ${img.aspect} overflow-hidden rounded-2xl`}>
                    <img 
                      src={img.url} 
                      alt="Staycation Frame" 
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700 ease-[0.25,1,0.5,1]"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>
        </AnimatePresence>

      </div>

      {/* --- LIGHTBOX OVERLAY --- */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 md:p-12 backdrop-blur-md cursor-zoom-out"
          >
            <div className="absolute top-6 right-6 font-mono text-[10px] tracking-widest text-[#555] uppercase select-none pointer-events-none">
              [ Click anywhere to close ]
            </div>
            
            <motion.div
              initial={{ scale: 0.97, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.97, y: 10 }}
              transition={{ type: "spring", damping: 30, stiffness: 150 }}
              className="max-w-6xl max-h-[85vh] overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Expanded View"
                className="w-full h-full object-contain max-h-[85vh] rounded-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}