"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ReturnOnInvestment() {
  const deliverables = [
    {
      title: "High-Velocity Consumer Scale",
      highlight: "100K+ Weekend Footfall",
    },
    {
      title: "Hyper-Targeted Demographic Access",
      highlight: "1000+ Campus Network",
    },
    {
      title: "High-Conversion Experiential Branding",
      highlight: "100% Activation & Market Monopoly",
    },
    {
      title: "High-Impact Digital Content Amplification",
      highlight: "10M+ Social media Impressions",
    },
  ];

  return (
    <section className="bg-[#05020A] relative overflow-hidden text-dhwani-white py-24 min-h-[800px] flex items-center border-t border-dhwani-highlight/20 font-sans">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-40 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1A0B2E]/50 via-transparent to-transparent blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10 w-full max-w-7xl">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* ================= LEFT COLUMN: TEXT DATA ================= */}
          <div className="lg:w-[55%] flex flex-col items-start z-20">
            
            <motion.p 
              className="text-dhwani-gold italic font-bold text-lg md:text-xl mb-4 drop-shadow-md"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              Why Partner With Us?
            </motion.p>
            
            <motion.h2 
              className="text-6xl md:text-[80px] lg:text-[90px] font-block leading-[0.85] uppercase tracking-tighter drop-shadow-2xl mb-6"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <span className="text-white block">RETURN</span>
              <span className="text-white block">ON INVESTMENT</span>
            </motion.h2>

            <motion.p 
              className="text-white/90 text-2xl md:text-3xl font-sans mb-12 tracking-wide drop-shadow-sm"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Core Value Deliverables
            </motion.p>

            <div className="flex flex-col gap-8 w-full">
              {deliverables.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="flex gap-4 items-start group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <span className="text-white text-2xl md:text-3xl font-bold mt-1 group-hover:text-dhwani-gold transition-colors">
                    {index + 1}.
                  </span>
                  <div className="flex flex-col">
                    <h3 className="text-white font-bold text-xl md:text-2xl tracking-wide group-hover:translate-x-2 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <p className="text-dhwani-gold font-semibold text-sm md:text-base mt-2 group-hover:translate-x-2 transition-transform duration-300 delay-75">
                      {item.highlight}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
            
          </div>

          {/* ================= RIGHT COLUMN: GRAPHIC ================= */}
          <motion.div 
            className="lg:w-[45%] flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* The wireframe hands graphic */}
            <div className="relative w-full max-w-[500px] aspect-square rounded-[40px] overflow-hidden mix-blend-screen shadow-[0_0_100px_rgba(139,18,255,0.2)]">
              <img 
                src="/roi-graphic.png" 
                alt="Return On Investment Network Graphic" 
                className="w-full h-full object-cover transform scale-110 hover:scale-100 transition-transform duration-1000"
              />
              
              {/* Optional overlay gradient to ensure it blends nicely */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#05020A] via-transparent to-[#05020A] opacity-50 pointer-events-none"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#05020A] via-transparent to-transparent opacity-80 pointer-events-none"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
