"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center relative overflow-hidden bg-[#05020A]">
      
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="object-cover w-full h-full scale-105"
        >
          <source src="/aftermovie.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Dark Purple Glassmorphic Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A0B2E]/90 via-[#05020A]/70 to-[#05020A] pointer-events-none"></div>
        
        {/* Radial vignette for focus */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#05020A]/40 to-[#05020A]/90 pointer-events-none"></div>
      </div>

      {/* Main Center Content */}
      <div className="container mx-auto px-4 flex flex-col items-center justify-center text-center relative z-10 pt-16">
        
        <motion.h2 
          className="font-block text-dhwani-gold text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-6 font-bold uppercase tracking-[0.2em] transform drop-shadow-lg"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Kerala&apos;s largest cultural fest
        </motion.h2>
        
        <motion.h1 
          className="font-block text-4xl sm:text-7xl md:text-9xl lg:text-[14rem] font-black text-white tracking-tighter leading-none mb-6 uppercase drop-shadow-[0_10px_30px_rgba(229,22,46,0.3)] whitespace-nowrap"
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          DHWANI&apos;26
        </motion.h1>
        
        <motion.h3 
          className="font-block text-white/90 text-lg sm:text-2xl md:text-4xl lg:text-5xl mt-2 transform drop-shadow-md px-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
        >
          The Cultural Legacy of CET
        </motion.h3>
        
        <motion.div 
          className="mt-16 z-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a
            href="#sponsorship"
            className="px-10 py-4 bg-gradient-to-r from-dhwani-accent to-[#B829FF] text-white font-block text-xl uppercase tracking-widest rounded-full shadow-[0_0_40px_rgba(139,18,255,0.4)] hover:shadow-[0_0_60px_rgba(139,18,255,0.8)] hover:scale-105 transition-all duration-300 inline-block border border-white/20"
          >
            Sponsorship Tiers
          </a>
        </motion.div>

      </div>

    </section>
  );
}
