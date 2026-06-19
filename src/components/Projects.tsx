"use client";

import React, { useState } from "react";
import { resumeData } from "../data/resumeData";
import { Code } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Custom SVG Icons to avoid import compatibility issues with Lucide brand icons
const Github = ({ size = 20 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "ML/AI", "Full-Stack", "Simulation/Design"];

  const filteredProjects =
    filter === "All"
      ? resumeData.projects
      : resumeData.projects.filter((p) => p.category === filter);

  // Helper to generate unique gradient backgrounds for projects
  const getCardBackground = (title: string) => {
    if (title.includes("Titanic")) {
      return "from-slate-700 to-indigo-900";
    } else if (title.includes("Renewable")) {
      return "from-teal-600 to-emerald-800";
    } else if (title.includes("Text to Image")) {
      return "from-purple-600 to-pink-900";
    } else if (title.includes("Health Care")) {
      return "from-rose-600 to-orange-800";
    } else {
      return "from-cyan-600 to-blue-800";
    }
  };

  return (
    <section id="projects" className="py-24 relative bg-zinc-50/50 dark:bg-zinc-950/20 border-y border-zinc-200/40 dark:border-zinc-800/40">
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
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400"
          >
            A curated showcase of engineering builds spanning artificial intelligence, full-stack tools, and physical simulations.
          </motion.p>
        </div>

        {/* Categories Selector */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-300 ${
                filter === cat
                  ? "bg-zinc-900 text-white dark:bg-white dark:text-black shadow-md"
                  : "glass-effect text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.title}
                className="group glass-effect rounded-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
              >
                {/* Visual Header (Gradient Representation of App) */}
                <div
                  className={`w-full h-48 bg-gradient-to-br ${getCardBackground(
                    project.title
                  )} flex items-center justify-center p-6 relative overflow-hidden`}
                >
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.15),transparent)] pointer-events-none" />
                  
                  <div className="absolute top-3 left-3 bg-black/30 backdrop-blur-md text-[9px] font-extrabold uppercase tracking-widest text-zinc-100 px-2 py-0.5 rounded border border-white/10">
                    {project.category}
                  </div>

                  <Code className="text-white/20 group-hover:scale-110 transition-transform duration-500" size={64} />
                  
                  {/* Title overlay */}
                  <span className="absolute bottom-4 left-4 right-4 text-white font-bold text-lg leading-tight select-none">
                    {project.title}
                  </span>
                </div>

                {/* Body Content */}
                <div className="p-6 flex flex-col flex-1">
                  {/* Period */}
                  <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-3">
                    {project.period}
                  </span>

                  {/* Bullet description list */}
                  <ul className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 flex flex-col gap-2.5 flex-1 mb-6 list-none pl-0">
                    {project.description.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2 items-start leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies used */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-bold tracking-wide px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 border border-zinc-200/10 dark:border-zinc-800/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>



                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
