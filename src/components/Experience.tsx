"use client";

import React, { useRef } from "react";
import { resumeData } from "../data/resumeData";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface ExperienceCardProps {
  item: typeof resumeData.experience[0];
  index: number;
}

function ExperienceCard({ item, index }: ExperienceCardProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="relative pl-8 sm:pl-12 pb-12 group last:pb-0">
      {/* Vertical Connecting Line Circle Indicator */}
      <div className="absolute left-[3px] top-1.5 w-4 h-4 rounded-full bg-zinc-100 border-2 border-zinc-300 group-hover:border-blue-500 group-hover:bg-blue-500 transition-colors duration-300 dark:bg-zinc-900 dark:border-zinc-700 z-10" />

      {/* Timeline item container */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] as const }}
        className="glass-effect rounded-2xl p-6 sm:p-8 border border-zinc-200/50 dark:border-zinc-800/50 hover:shadow-lg transition-shadow duration-300"
      >
        {/* Header: Role, Period, Company */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-500">
              {item.company}
            </span>
            <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mt-0.5">
              {item.role}
            </h3>
          </div>
          
          <div className="flex flex-col sm:items-end text-xs text-zinc-500 dark:text-zinc-400 gap-1 shrink-0">
            <span className="flex items-center gap-1 font-semibold">
              <Calendar size={13} className="text-zinc-400" />
              {item.period}
            </span>
            <span className="flex items-center gap-1 sm:justify-end">
              <MapPin size={13} className="text-zinc-400" />
              {item.location}
            </span>
          </div>
        </div>

        {/* Highlights list */}
        <ul className="flex flex-col gap-2.5 mb-6 text-sm text-zinc-600 dark:text-zinc-400 list-none pl-0">
          {item.highlights.map((bullet, idx) => (
            <li key={idx} className="flex gap-2 items-start leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0 animate-pulse" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {/* Technology Badges */}
        <div className="flex flex-wrap gap-1.5">
          {item.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-bold tracking-wide px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200/30 dark:border-zinc-800/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const lineRef = useRef(null);
  const lineInView = useInView(lineRef, { once: true });

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
          >
            Professional Experience
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400"
          >
            A chronological timeline of my academic appointments, analyst roles, and technical internships.
          </motion.p>
        </div>

        {/* Timeline wrapper */}
        <div className="relative pl-2 sm:pl-4">
          {/* Vertical Connecting Line */}
          <motion.div
            ref={lineRef}
            initial={{ scaleY: 0 }}
            animate={lineInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute left-[10px] top-2 bottom-2 w-[1px] origin-top bg-zinc-200 dark:bg-zinc-800"
          />

          <div className="flex flex-col">
            {resumeData.experience.map((item, idx) => (
              <ExperienceCard key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
