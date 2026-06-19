"use client";

import React, { useState, useEffect, useRef } from "react";
import { resumeData } from "../data/resumeData";
import { Award, Briefcase, GraduationCap, Heart } from "lucide-react";
import { motion, useInView } from "framer-motion";

interface StatCardProps {
  value: number;
  label: string;
  suffix: string;
}

function StatCounter({ value, label, suffix }: StatCardProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      if (end === 0) return;
      const duration = 2000; // 2 seconds
      const incrementTime = Math.floor(duration / end);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, Math.max(incrementTime, 30));

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="glass-effect rounded-2xl p-6 text-center border border-zinc-200/50 dark:border-zinc-800/50 hover:shadow-lg transition-all duration-300">
      <h3 className="text-4xl font-extrabold text-blue-600 dark:text-blue-400 mb-2">
        {count}
        {suffix}
      </h3>
      <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-medium">
        {label}
      </p>
    </div>
  );
}

export default function About() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const points = [
    {
      icon: <GraduationCap className="text-blue-500" size={20} />,
      title: "Academic Background",
      desc: "Postgraduate specialization in Computer Science with a strong background in analytical methods."
    },
    {
      icon: <Briefcase className="text-purple-500" size={20} />,
      title: "Data Analytics & Full-Stack",
      desc: "Bridging the gap between raw data insights (SQL, Power BI) and functional applications (Django, JavaScript)."
    },
    {
      icon: <Award className="text-amber-500" size={20} />,
      title: "Technical Mentoring",
      desc: "Experienced in leading workshops, refining resumes, and guiding students to maximize their engineering careers."
    },
    {
      icon: <Heart className="text-rose-500" size={20} />,
      title: "Technical Writer & Educator",
      desc: "Passionate about decomposing advanced machine learning algorithms into clear, accessible articles."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 md:px-8 w-full relative z-10">
        
        {/* Section Heading */}
        <div ref={titleRef} className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
          >
            About Me
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400"
          >
            A look into my professional background, key statistics, and core career values.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Description and Core Values */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Transforming complex data into functional web platforms.
            </h3>
            
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-base">
              My engineering philosophy revolves around clarity and usability. Whether writing clean Django database queries, training deep generative image networks, or analyzing site metrics in Google Search Console, I focus on delivering reliable pipelines and actionable results.
            </p>
            
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-base mb-4">
              Having trained over 200 students as an Assistant Professor, I bring strong communication, leadership, and structured problem-solving skills to every technical challenge.
            </p>

            {/* Core Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
              {points.map((pt, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-zinc-100/30 dark:hover:bg-zinc-900/30 transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 shrink-0 h-10 w-10 flex items-center justify-center">
                    {pt.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 mb-1">
                      {pt.title}
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {pt.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 lg:pl-6"
          >
            {resumeData.statistics.map((stat, i) => (
              <StatCounter
                key={i}
                value={stat.value}
                label={stat.label}
                suffix={stat.suffix}
              />
            ))}
            
            {/* Ambient visual card */}
            <div className="col-span-2 glass-effect rounded-2xl p-6 border border-zinc-200/50 dark:border-zinc-800/50 relative overflow-hidden flex flex-col justify-between min-h-48 group">
              <div className="absolute inset-0 bg-linear-to-tr from-blue-500/5 to-violet-500/5 pointer-events-none group-hover:opacity-100 opacity-50 transition-opacity duration-500" />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500">Core Mission</span>
                <h4 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 mt-1.5 leading-snug">
                  &ldquo;Striving to simplify complex technological landscapes, making them accessible to developers and end-users.&rdquo;
                </h4>
              </div>
              <div className="flex items-center justify-between border-t border-zinc-200/50 dark:border-zinc-800/50 pt-4 mt-6 text-xs text-zinc-500">
                <span>Atiendriya Verma</span>
                <span>Data & Dev Specialist</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
