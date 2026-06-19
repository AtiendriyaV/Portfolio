"use client";

import React, { useRef } from "react";
import { resumeData } from "../data/resumeData";
import { GraduationCap, Award, ExternalLink, Calendar, MapPin } from "lucide-react";
import { motion, useInView } from "framer-motion";

export default function EducationCertifications() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
          >
            Education & Credentials
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400"
          >
            A summary of academic degrees and technical training achievements.
          </motion.p>
        </div>

        {/* Dual Column Layout */}
        <div ref={containerRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Column: Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-xl font-bold flex items-center gap-3 border-b border-zinc-200/50 dark:border-zinc-800/50 pb-4 text-zinc-900 dark:text-zinc-100">
              <span className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
                <GraduationCap size={20} />
              </span>
              Academic Journey
            </h3>

            <div className="flex flex-col gap-6 relative pl-6 border-l border-zinc-200 dark:border-zinc-800">
              {resumeData.education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline point */}
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-zinc-100 border-2 border-zinc-300 dark:bg-zinc-900 dark:border-zinc-700 group-hover:border-blue-500 group-hover:bg-blue-500 transition-colors duration-300" />
                  
                  <div className="glass-effect rounded-2xl p-6 border border-zinc-200/50 dark:border-zinc-800/50 hover:shadow-md transition-shadow duration-300">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                      Vellore Institute of Technology
                    </span>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-1">
                      {edu.degree}
                    </h4>
                    <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400 mt-1">
                      {edu.institution}
                    </p>
                    
                    <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-500 mt-4 pt-4 border-t border-zinc-200/30 dark:border-zinc-800/30">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} />
                        {edu.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-xl font-bold flex items-center gap-3 border-b border-zinc-200/50 dark:border-zinc-800/50 pb-4 text-zinc-900 dark:text-zinc-100">
              <span className="p-2 bg-purple-500/10 rounded-lg text-purple-500">
                <Award size={20} />
              </span>
              Certifications & Badges
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {resumeData.certifications.map((cert, idx) => (
                <div
                  key={idx}
                  className="glass-effect rounded-2xl p-5 border border-zinc-200/50 dark:border-zinc-800/50 hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <span className="p-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-lg text-zinc-500 dark:text-zinc-400">
                        <Award size={16} />
                      </span>
                      <span
                        className={`text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full border ${
                          cert.status === "Completed"
                            ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-amber-500/5 border-amber-500/10 text-amber-600 dark:text-amber-400"
                        }`}
                      >
                        {cert.status}
                      </span>
                    </div>
                    
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 line-clamp-2 leading-snug">
                      {cert.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-3 border-t border-zinc-200/30 dark:border-zinc-800/30 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
                    <span>{cert.organization}</span>
                    <a
                      href={cert.link || "#"}
                      className="text-blue-500 dark:text-blue-400 hover:underline flex items-center gap-0.5"
                    >
                      Verify
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
