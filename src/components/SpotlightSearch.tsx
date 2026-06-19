"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, Sparkles, Folder, Briefcase, Award, Moon, Sun, FileText, ArrowRight } from "lucide-react";
import { resumeData } from "../data/resumeData";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

interface SpotlightSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: "navigation" | "project" | "experience" | "skill" | "certification" | "action";
  action: () => void;
  icon: React.ReactNode;
}

export default function SpotlightSearch({ isOpen, onClose }: SpotlightSearchProps) {
  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close on Escape, toggle on Ctrl/Cmd + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  const handleScrollTo = (id: string) => {
    onClose();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    onClose();
    window.open(resumeData.contact.resumeUrl, "_blank");
  };

  // Compile search database
  const searchItems: SearchItem[] = [
    // Navigation
    {
      id: "nav-about",
      title: "Go to About",
      subtitle: "Learn about my career story and background",
      category: "navigation",
      action: () => handleScrollTo("about"),
      icon: <Sparkles size={16} />
    },
    {
      id: "nav-skills",
      title: "Go to Skills",
      subtitle: "Review my technical capabilities",
      category: "navigation",
      action: () => handleScrollTo("skills"),
      icon: <Award size={16} />
    },
    {
      id: "nav-experience",
      title: "Go to Experience",
      subtitle: "Explore my professional work timeline",
      category: "navigation",
      action: () => handleScrollTo("experience"),
      icon: <Briefcase size={16} />
    },
    {
      id: "nav-projects",
      title: "Go to Projects",
      subtitle: "Browse ML/AI and Full-Stack developments",
      category: "navigation",
      action: () => handleScrollTo("projects"),
      icon: <Folder size={16} />
    },
    {
      id: "nav-contact",
      title: "Go to Contact",
      subtitle: "Get in touch or send an inquiry",
      category: "navigation",
      action: () => handleScrollTo("contact"),
      icon: <Briefcase size={16} />
    },
    // Actions
    {
      id: "action-theme",
      title: `Switch Theme to ${theme === "light" ? "Dark" : "Light"}`,
      subtitle: "Toggle between light and dark UI themes",
      category: "action",
      action: () => {
        toggleTheme();
        onClose();
      },
      icon: theme === "light" ? <Moon size={16} /> : <Sun size={16} />
    },
    {
      id: "action-resume",
      title: "Download Resume",
      subtitle: "Open Google Drive link to view/download resume",
      category: "action",
      action: downloadResume,
      icon: <FileText size={16} />
    },
    // Projects
    ...resumeData.projects.map((p) => ({
      id: `project-${p.title.replace(/\s+/g, "-").toLowerCase()}`,
      title: p.title,
      subtitle: `Project (Category: ${p.category}) - ${p.technologies.slice(0, 3).join(", ")}`,
      category: "project" as const,
      action: () => handleScrollTo("projects"),
      icon: <Folder size={16} />
    })),
    // Experience
    ...resumeData.experience.map((e) => ({
      id: `experience-${e.company.replace(/\s+/g, "-").toLowerCase()}`,
      title: `${e.role} at ${e.company}`,
      subtitle: `Experience (${e.period})`,
      category: "experience" as const,
      action: () => handleScrollTo("experience"),
      icon: <Briefcase size={16} />
    })),
    // Certifications
    ...resumeData.certifications.map((c) => ({
      id: `cert-${c.title.replace(/\s+/g, "-").toLowerCase()}`,
      title: c.title,
      subtitle: `Certification - ${c.organization} (${c.status})`,
      category: "certification" as const,
      action: () => handleScrollTo("education"),
      icon: <Award size={16} />
    }))
  ];

  // Filter items based on query
  const filteredItems = searchItems.filter((item) => {
    const searchStr = `${item.title} ${item.subtitle} ${item.category}`.toLowerCase();
    return searchStr.includes(query.toLowerCase());
  });

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (!isOpen || filteredItems.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        filteredItems[selectedIndex].action();
      }
    };
    window.addEventListener("keydown", handleKeys);
    return () => window.removeEventListener("keydown", handleKeys);
  }, [isOpen, filteredItems, selectedIndex]);

  // Reset index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-md flex items-start justify-center pt-[15vh] px-4"
        >
          <motion.div
            initial={{ scale: 0.95, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            ref={containerRef}
            className="w-full max-w-2xl rounded-2xl glass-effect shadow-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col max-h-[60vh]"
          >
            {/* Input Bar */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-zinc-200/50 dark:border-zinc-800/50">
              <Search className="text-zinc-400 dark:text-zinc-500 shrink-0" size={20} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, history or type commands..."
                className="w-full bg-transparent border-none text-zinc-900 dark:text-zinc-50 text-base placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-hidden focus:ring-0"
              />
              <span className="hidden sm:inline-block text-[10px] font-bold tracking-widest uppercase bg-zinc-200/60 dark:bg-zinc-800/60 px-2 py-1 rounded text-zinc-500 dark:text-zinc-400 shrink-0">
                ESC
              </span>
            </div>

            {/* Results */}
            <div className="overflow-y-auto no-scrollbar flex-1 p-2">
              {filteredItems.length > 0 ? (
                <div className="flex flex-col gap-1">
                  {filteredItems.map((item, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={item.action}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full flex items-center justify-between text-left p-3 rounded-xl transition-all duration-150 ${
                          isSelected
                            ? "bg-blue-500 text-white shadow-xs"
                            : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span
                            className={`p-2 rounded-lg shrink-0 ${
                              isSelected
                                ? "bg-white/20 text-white"
                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                            }`}
                          >
                            {item.icon}
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold truncate leading-tight">
                              {item.title}
                            </p>
                            <p
                              className={`text-xs truncate mt-0.5 ${
                                isSelected ? "text-blue-100" : "text-zinc-400 dark:text-zinc-500"
                              }`}
                            >
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        {isSelected && (
                          <motion.span
                            layoutId="arrow-shortcut"
                            className="text-white shrink-0 pr-1"
                          >
                            <ArrowRight size={16} />
                          </motion.span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <span className="p-3 rounded-full bg-zinc-100 dark:bg-zinc-900 text-zinc-400 dark:text-zinc-600 mb-3">
                    <Search size={24} />
                  </span>
                  <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                    No results found for &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-1">
                    Try searching for custom terms like &ldquo;Machine Learning&rdquo; or &ldquo;Django&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Footer Help */}
            <div className="hidden sm:flex items-center justify-between px-4 py-2.5 border-t border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-950/20 text-[10px] text-zinc-400 dark:text-zinc-500 font-medium">
              <div className="flex gap-4">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>Atiendriya Verma Portfolio Commands</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
