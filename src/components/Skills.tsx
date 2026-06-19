"use client";

import React, { useState, useRef } from "react";
import { resumeData } from "../data/resumeData";
import { motion, useInView } from "framer-motion";
import { Star, Layout, Database, Settings } from "lucide-react";

interface SkillBarProps {
  name: string;
  proficiency: number;
}

function SkillBar({ name, proficiency }: SkillBarProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex flex-col gap-1.5 w-full">
      <div className="flex justify-between items-center text-xs font-semibold text-zinc-700 dark:text-zinc-300">
        <span>{name}</span>
        <span>{proficiency}%</span>
      </div>
      <div className="h-2 w-full bg-zinc-200/50 dark:bg-zinc-800/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${proficiency}%` } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="h-full bg-linear-to-r from-blue-500 to-violet-600 rounded-full"
        />
      </div>
    </div>
  );
}

interface CircularIndicatorProps {
  name: string;
  proficiency: number;
}

function CircularSkillIndicator({ name, proficiency }: CircularIndicatorProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const radius = 35;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (proficiency / 100) * circumference;

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-4 rounded-xl glass-effect border border-zinc-200/50 dark:border-zinc-800/50 w-28 h-28 hover:scale-105 transition-transform duration-300">
      <div className="relative w-18 h-18">
        <svg className="w-full h-full rotate-[-90deg]">
          {/* Background circle */}
          <circle
            cx="36"
            cy="36"
            r={radius}
            fill="transparent"
            stroke="rgba(120,120,120,0.15)"
            strokeWidth={strokeWidth}
          />
          {/* Foreground circle */}
          <motion.circle
            cx="36"
            cy="36"
            r={radius}
            fill="transparent"
            stroke="url(#blue-purple-grad)"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={isInView ? { strokeDashoffset } : {}}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
          
          <defs>
            <linearGradient id="blue-purple-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold">
          {proficiency}%
        </div>
      </div>
      <span className="text-[10px] font-bold text-center mt-2 text-zinc-600 dark:text-zinc-400 truncate w-full">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Data Analytics & ML":
        return <Database size={18} className="text-blue-500" />;
      case "Full-Stack Development":
        return <Layout size={18} className="text-purple-500" />;
      default:
        return <Settings size={18} className="text-amber-500" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative bg-zinc-50/50 dark:bg-zinc-950/20 border-y border-zinc-200/40 dark:border-zinc-800/40">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full z-10 relative">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
          >
            Core Competencies
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400"
          >
            A breakdown of my technical toolkit, categorised by professional application.
          </motion.p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {resumeData.skills.map((skillGroup, idx) => (
            <button
              key={skillGroup.category}
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                activeTab === idx
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-black shadow-md"
                  : "glass-effect text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50"
              }`}
            >
              {getCategoryIcon(skillGroup.category)}
              {skillGroup.category}
            </button>
          ))}
        </div>

        {/* Tab Panel */}
        <motion.div
          ref={sectionRef}
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Progress Bars */}
          <div className="lg:col-span-7 glass-effect rounded-3xl p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col gap-6">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
              <Star size={18} className="text-amber-500 fill-amber-500" />
              Proficiency Details
            </h3>
            {resumeData.skills[activeTab].items.map((skill) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                proficiency={skill.proficiency}
              />
            ))}
          </div>

          {/* Right Column: Visual Circles */}
          <div className="lg:col-span-5 flex flex-wrap gap-4 justify-center lg:justify-start lg:pl-4">
            {resumeData.skills[activeTab].items.map((skill) => (
              <CircularSkillIndicator
                key={skill.name}
                name={skill.name}
                proficiency={skill.proficiency}
              />
            ))}
          </div>
        </motion.div>

        {/* Key Competency Summary Notes */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl border border-zinc-200/30 dark:border-zinc-800/30 bg-transparent text-center">
            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-1">Data Modeling</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Formulating structured SQL queries and entity relationship layouts to keep production datasets secure and responsive.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-200/30 dark:border-zinc-800/30 bg-transparent text-center">
            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-1">Machine Learning</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Applying CatBoost for tabular classifications, TensorFlow for time-series, and VAEs/GANs for generative synthesis.
            </p>
          </div>
          <div className="p-6 rounded-2xl border border-zinc-200/30 dark:border-zinc-800/30 bg-transparent text-center">
            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 mb-1">Web Architectures</h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Connecting Django servers with client interfaces, handling plugins, endpoints, and SEO search configurations.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
