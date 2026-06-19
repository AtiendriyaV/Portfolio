"use client";

import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import EducationCertifications from "../components/EducationCertifications";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";
import SpotlightSearch from "../components/SpotlightSearch";

export default function Home() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Bind Ctrl+K and Cmd+K for Spotlight search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Floating Spotlight Command Palette */}
      <SpotlightSearch
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Navigation Bar */}
      <Navbar onSearchClick={() => setIsSearchOpen(true)} />

      {/* Main Content Layout */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero />

        {/* Story Section */}
        <About />

        {/* Skills Section */}
        <Skills />

        {/* Timeline Work History Section */}
        <Experience />

        {/* Featured Projects Grid */}
        <Projects />

        {/* Education Credentials Details */}
        <EducationCertifications />

        {/* Contact Form Details */}
        <Contact />
      </main>

      {/* Footer Branding & Copyright */}
      <Footer />

      {/* Interactive AI Chatbot Resume Assistant */}
      <Chatbot />
    </div>
  );
}
