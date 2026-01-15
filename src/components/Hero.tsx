"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaCalendarAlt } from 'react-icons/fa';
import { BsArrowDown } from 'react-icons/bs';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Stagger major sections
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  };

  // Specific variant for the top pill to give it a nice pop
  const pillVariants = {
    hidden: { opacity: 0, y: -20, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } },
  };

  return (
    <section className="min-h-screen bg-[#1c1c1c] flex flex-col items-center justify-center relative overflow-hidden px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center w-full"
      >
        {/* Top Pill */}
        <motion.div
          variants={pillVariants}
          className="bg-white rounded-full px-2 py-1 flex items-center gap-3 mb-8 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          <div className="relative w-8 h-8">
            <Image
              src="/assets/2_Logo_Bulle.png"
              alt="Logo"
              fill
              className="object-contain"
            />
          </div>
          <span className="text-black font-bold uppercase text-sm tracking-wide pr-2">
            CRÉER UN SITE WEB <span className="underline decoration-2 underline-offset-4">VRAIMENT</span> UNIQUE
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.div
          variants={itemVariants}
          className="text-center max-w-4xl mx-auto mb-6"
        >
          <h1 className="text-4xl md:text-6xl font-medium text-white leading-tight">
            <motion.span 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.3, duration: 0.5 }}
              className="inline-block"
            >
              Votre <span className="text-[#4ade80]">site</span> doit <span className="text-[#4ade80]">donner envie</span> de
            </motion.span>
            <br className="hidden md:block" />
            <motion.span 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.5, duration: 0.5 }}
              className="inline-block"
            >
              <span className="text-[#4ade80]">rester</span>, pas de <span className="line-through decoration-[#1c1c1c] decoration-2 mx-1 text-[#4ade80]">revenir</span> <span className="line-through decoration-[#1c1c1c] decoration-2 mx-1">en</span>
            </motion.span>
            <br className="hidden md:block" />
            <motion.span 
              initial={{ opacity: 0, y: 10 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: 0.7, duration: 0.5 }}
              className="relative inline-block line-through decoration-[#1c1c1c] decoration-2 mx-1"
            >
               arrière.
            </motion.span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          variants={itemVariants}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            Design moderne, SEO solide, Suivi complet :<br />
            on construit un site qui retient vos visiteurs et vous apporte des résultats.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col md:flex-row items-center gap-4 relative"
        >
          {/* Primary Button */}
          <div className="relative group">
            {/* Glow effect behind the button */}
            <div className="absolute inset-0 bg-[#71ddae] blur-xl opacity-60 rounded-md -z-10 group-hover:opacity-80 transition-opacity duration-300"></div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#4ade80] text-black px-6 py-3 rounded-md font-bold flex items-center gap-2 shadow-lg hover:bg-[#4ade80]/90 transition-colors z-10"
            >
              <FaCalendarAlt />
              <span>Prendre RDV</span>
            </motion.button>
          </div>

          {/* Secondary Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border border-gray-600 text-white px-6 py-3 rounded-md font-medium flex items-center gap-2 hover:border-gray-400 transition-colors"
          >
            <span>Découvrir nos projets</span>
            <BsArrowDown />
          </motion.button>
          
           {/* Decorative Arrow (Desktop Only) */}
          <div className="hidden lg:block absolute -left-12 top-8 pointer-events-none">
               <div className="relative w-32 h-16">
                   <Image
                       src="/assets/3_Un_Ptit_Click.png"
                       alt="Un p'tit click ?"
                       fill
                       className="object-contain" 
                   />
               </div>
          </div>

        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
