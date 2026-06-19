"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, User, Bot, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { resumeData } from "../data/resumeData";

interface Message {
  sender: "user" | "bot";
  text: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi there! I am Atiendriya's AI assistant. Ask me anything about their skills, experience, or projects!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const suggestions = [
    "Tell me about NIC Meity project",
    "What are your technical skills?",
    "Show details of Titanic ML model",
    "How can I contact you?"
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      let botResponse = "";
      const query = text.toLowerCase();

      if (query.includes("nic") || query.includes("meity") || query.includes("iams")) {
        botResponse = `At NIC (National Informatics Centre, Meity), Atiendriya worked on the Internal Audit Management System (IAMS). They designed database schemas with Django and SQL to handle governmental audit files securely.`;
      } else if (query.includes("skill") || query.includes("technolog")) {
        botResponse = `Atiendriya specializes in Python, Django, MySQL, Power BI, Machine Learning, HTML/CSS/JS, and simulation tools like Catia V5 and Ansys.`;
      } else if (query.includes("titanic") || query.includes("kaggle")) {
        botResponse = `The Titanic Survival Prediction Model was built using Kaggle's dataset. Atiendriya engineered features (family size, title, fare) and used CatBoost to achieve 80-84% accuracy.`;
      } else if (query.includes("contact") || query.includes("email") || query.includes("phone")) {
        botResponse = `You can email Atiendriya at ${resumeData.contact.email} or call them at ${resumeData.contact.phone}. They are located in Moradabad, Uttar Pradesh, India.`;
      } else if (query.includes("about") || query.includes("who is")) {
        botResponse = `Atiendriya Verma is a Data Analyst & Full-Stack Developer with an M.Tech from VIT Chennai. They have experience in data modeling, web apps, and machine learning, and enjoy training others.`;
      } else if (query.includes("education") || query.includes("vit") || query.includes("university")) {
        botResponse = `Atiendriya completed their M.Tech at VIT Chennai, and B.Tech at VIT Bhopal. Both are prestigious institutions in India.`;
      } else if (query.includes("experience") || query.includes("work") || query.includes("professor")) {
        botResponse = `Atiendriya is currently an Assistant Professor at MIT Moradabad. Previously, they worked as a Web & Data Analyst at Atlus LifeScience and a Web Application Developer at NIC.`;
      } else if (query.includes("image") || query.includes("gan") || query.includes("clip")) {
        botResponse = `They built a text-to-image generator using PyTorch, DCGANs, and Quantum VAEs, integrating CLIP-based embeddings to produce highly relevant visual outputs from text.`;
      } else if (query.includes("energy") || query.includes("tensorflow")) {
        botResponse = `The Renewable Energy project used TensorFlow to build deep forecasting algorithms for sustainability trends, collaborating on GitHub.`;
      } else if (query.includes("airship") || query.includes("ansys")) {
        botResponse = `Atiendriya completed shape optimization for an airship envelope using Ansys and SolidWorks, employing ML to calculate aerodynamic coefficients.`;
      } else {
        botResponse = `I'm not fully sure about that specific detail, but Atiendriya is proficient in Python, SQL, web development, and ML. You can check the other sections of the website, or email them directly at ${resumeData.contact.email}!`;
      }

      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-full bg-linear-to-tr from-blue-600 to-violet-600 text-white shadow-xl flex items-center justify-center cursor-pointer hover:shadow-blue-500/20 hover:shadow-2xl transition-all"
        aria-label="Open Chatbot"
      >
        <MessageSquare size={24} />
      </motion.button>

      {/* Chat Window Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
            className="fixed bottom-24 right-6 z-40 w-96 rounded-2xl glass-effect shadow-2xl overflow-hidden border border-zinc-200/50 dark:border-zinc-800/50 flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-50/50 dark:bg-zinc-950/20">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-blue-500/10 rounded-lg text-blue-500">
                  <Sparkles size={16} />
                </span>
                <div>
                  <h4 className="text-sm font-bold">Assistant</h4>
                  <span className="text-[10px] text-emerald-500 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 max-w-[85%] ${
                    msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`p-2 h-7 w-7 rounded-full flex items-center justify-center shrink-0 text-xs ${
                      msg.sender === "user"
                        ? "bg-zinc-800 text-white dark:bg-zinc-200 dark:text-black"
                        : "bg-blue-500/10 text-blue-500"
                    }`}
                  >
                    {msg.sender === "user" ? <User size={13} /> : <Bot size={13} />}
                  </div>
                  
                  <div
                    className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-blue-500 text-white rounded-tr-none shadow-xs"
                        : "bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 rounded-tl-none border border-zinc-200/30 dark:border-zinc-800/30"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%] mr-auto">
                  <div className="p-2 h-7 w-7 rounded-full bg-blue-500/10 text-blue-500 flex items-center justify-center shrink-0">
                    <Bot size={13} />
                  </div>
                  <div className="bg-zinc-100 dark:bg-zinc-900 p-3.5 rounded-2xl rounded-tl-none flex items-center justify-center gap-1 w-14">
                    <span className="w-1.5 h-1.5 bg-zinc-400 dark:bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 dark:bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-zinc-400 dark:bg-zinc-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            {messages.length === 1 && !isTyping && (
              <div className="px-4 py-2 border-t border-zinc-200/30 dark:border-zinc-800/30 bg-transparent flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="text-[10px] font-semibold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white border border-zinc-200 dark:border-zinc-800 rounded-full px-2.5 py-1 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-zinc-200/50 dark:border-zinc-800/50 flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="w-full text-xs sm:text-sm bg-zinc-100 dark:bg-zinc-900 rounded-xl px-4 py-2.5 focus:outline-hidden focus:ring-1 focus:ring-blue-500/30 border border-zinc-200/30 dark:border-zinc-800/30"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center justify-center shrink-0"
              >
                <Send size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
