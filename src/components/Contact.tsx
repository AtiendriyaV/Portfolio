"use client";

import React, { useState } from "react";
import { resumeData } from "../data/resumeData";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("sending");
    
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Reset status after 5 seconds
      setTimeout(() => setStatus("idle"), 5000);
    }, 1500);
  };

  const contactDetails = [
    {
      icon: <Mail className="text-blue-500" size={20} />,
      label: "Email Me",
      value: resumeData.contact.email,
      href: `mailto:${resumeData.contact.email}`
    },
    {
      icon: <Phone className="text-purple-500" size={20} />,
      label: "Call Me",
      value: resumeData.contact.phone,
      href: `tel:${resumeData.contact.phone.replace(/\s+/g, "")}`
    },
    {
      icon: <MapPin className="text-rose-500" size={20} />,
      label: "Location",
      value: "Moradabad, Uttar Pradesh, India",
      href: "https://maps.google.com/?q=Moradabad,UttarPradesh,India"
    }
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-zinc-50/50 dark:bg-zinc-950/20 border-t border-zinc-200/40 dark:border-zinc-800/40">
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
            Get In Touch
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400"
          >
            Let&rsquo;s collaborate on data analytics, full-stack tools, or technical guidance programs.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <h3 className="text-2xl font-bold tracking-tight mb-2">
              Let&rsquo;s discuss your next project.
            </h3>
            
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
              Feel free to reach out via the form, directly by phone/email, or check out my profiles on GitHub and LinkedIn. I respond to inquiries within 24 hours.
            </p>

            <div className="flex flex-col gap-4">
              {contactDetails.map((detail, idx) => (
                <a
                  key={idx}
                  href={detail.href}
                  target={detail.label === "Location" ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex gap-4 p-5 rounded-2xl glass-effect border border-zinc-200/50 dark:border-zinc-800/50 hover:scale-[1.01] hover:shadow-md transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 shrink-0 h-12 w-12 flex items-center justify-center">
                    {detail.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      {detail.label}
                    </span>
                    <p className="font-semibold text-sm sm:text-base text-zinc-900 dark:text-zinc-100 mt-0.5">
                      {detail.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-effect rounded-3xl p-8 border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col gap-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full text-sm rounded-xl p-3.5 glass-input"
                    placeholder="Enter your name"
                  />
                </div>
                
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-sm rounded-xl p-3.5 glass-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full text-sm rounded-xl p-3.5 glass-input"
                  placeholder="Inquiry subject"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-sm rounded-xl p-3.5 glass-input resize-none"
                  placeholder="Write your message details..."
                />
              </div>

              <div className="relative mt-2">
                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-sm font-semibold"
                    >
                      <CheckCircle2 size={18} />
                      Your message has been sent successfully. Thank you!
                    </motion.div>
                  ) : (
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-zinc-950 text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-100 font-semibold text-sm transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-md"
                    >
                      {status === "sending" ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          Send Message
                          <Send size={14} />
                        </>
                      )}
                    </button>
                  )}
                </AnimatePresence>
              </div>

            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
