"use client";

import React from "react";
import { resumeData } from "../data/resumeData";
import { FileText, ArrowRight, Mail, ArrowDown, MapPin } from "lucide-react";
import { motion } from "framer-motion";

// Custom SVG Icons to avoid import compatibility issues with Lucide brand icons
const Github = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };


  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Glows (Mesh Blobs) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="mesh-blob-1" />
        <div className="mesh-blob-2" />
        <div className="mesh-blob-3" />
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-effect text-xs font-semibold text-blue-600 dark:text-blue-400 mb-6 border border-blue-500/10"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
            Available for Opportunities
          </motion.div>

          {/* Name & Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 select-none leading-[1.1]"
          >
            <span className="text-gradient block">Atiendriya Verma</span>
            <span className="text-2xl sm:text-3xl md:text-4xl font-medium text-zinc-500 dark:text-zinc-400 mt-2 block">
              Data Analyst & Full-Stack Developer
            </span>
          </motion.h1>

          {/* Short Bio */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mb-8 leading-relaxed font-normal"
          >
            {resumeData.aboutMe}
          </motion.p>

          {/* Location Tag */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mb-8"
          >
            <MapPin size={14} className="text-blue-500" />
            <span>Moradabad, Uttar Pradesh, India</span>
          </motion.div>

          {/* Call to Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-100 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg shadow-black/5 hover:translate-y-[-2px]"
            >
              Let's Connect
              <ArrowRight size={16} />
            </a>

            <a
              href={resumeData.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 glass-effect text-zinc-900 dark:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/40 rounded-full font-semibold text-sm transition-all duration-300 hover:translate-y-[-2px]"
            >
              <FileText size={16} />
              Download Resume
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-4 mt-12"
          >
            <a
              href={resumeData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-effect text-zinc-600 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:scale-110 transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={resumeData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full glass-effect text-zinc-600 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:scale-110 transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${resumeData.contact.email}`}
              className="p-3 rounded-full glass-effect text-zinc-600 dark:text-zinc-400 hover:text-blue-500 dark:hover:text-blue-400 hover:scale-110 transition-all duration-300"
              aria-label="Email Address"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Animated Profile/Visual */}
        <div className="lg:col-span-5 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
          >
            {/* Spinning Glow Circle */}
            <div className="absolute inset-0 rounded-full bg-linear-to-tr from-blue-500/30 to-violet-500/30 dark:from-blue-500/20 dark:to-violet-500/20 blur-xl animate-pulse" />

            {/* Rotating border rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-2 border border-dashed border-zinc-300/40 dark:border-zinc-700/40 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-6 border border-zinc-200/20 dark:border-zinc-800/20 rounded-full"
            />

            {/* Center Monogram Badge */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="absolute inset-10 rounded-full glass-effect flex flex-col items-center justify-center shadow-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden group cursor-pointer"
            >
              <span className="text-7xl sm:text-8xl font-black tracking-tighter text-linear bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-500 select-none">
                AV
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mt-2 select-none">
                Data & Code
              </span>
              
              {/* Inner glowing circle */}
              <div className="absolute inset-0 border border-white/10 rounded-full pointer-events-none group-hover:bg-blue-500/5 transition-colors duration-500" />
            </motion.div>

            {/* Floating Floating Dots/Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[15%] left-[5%] glass-effect px-3 py-1.5 rounded-full shadow-md text-[10px] font-semibold flex items-center gap-1.5 border border-zinc-200/50 dark:border-zinc-800/50"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Machine Learning
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-[20%] right-[2%] glass-effect px-3 py-1.5 rounded-full shadow-md text-[10px] font-semibold flex items-center gap-1.5 border border-zinc-200/50 dark:border-zinc-800/50"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              Data Analyst
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-[10%] left-[10%] glass-effect px-3 py-1.5 rounded-full shadow-md text-[10px] font-semibold flex items-center gap-1.5 border border-zinc-200/50 dark:border-zinc-800/50"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
              Full Stack
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-zinc-400 dark:text-zinc-500 cursor-pointer">
        <a href="#about" className="flex flex-col items-center gap-1.5 group">
          <span className="text-[10px] font-bold uppercase tracking-widest group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
            Discover
          </span>
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-5 h-8 rounded-full border-2 border-zinc-300 dark:border-zinc-800 flex justify-center p-1"
          >
            <motion.div className="w-1 h-1.5 rounded-full bg-blue-500" />
          </motion.div>
        </a>
      </div>
    </section>
  );
}
