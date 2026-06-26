"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = ["About", "Experience", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const style = document.createElement("style");
      style.id = "hide-nextjs-dev-hud";
      style.innerHTML = `
        nextjs-portal,
        nextjs-error-indicator,
        nextjs-route-announcer,
        [data-nextjs-dialog-overlay],
        [data-nextjs-dialog-portal],
        [data-nextjs-toast] {
          display: none !important;
          visibility: hidden !important;
          opacity: 0 !important;
          pointer-events: none !important;
        }
      `;
      document.head.appendChild(style);
    }
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-white/10"
      >
        {/* Left: Logo/Name */}
        <div className="text-xl md:text-2xl font-bold tracking-widest text-zinc-900 dark:text-white">
          SRAVYA
        </div>

        {/* Center: Email */}
        <div
          onClick={() => window.dispatchEvent(new CustomEvent("open-email-modal"))}
          className="hidden md:block text-sm tracking-widest text-zinc-600 dark:text-zinc-400 font-medium hover:text-zinc-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          sravyadhadi@gmail.com
        </div>

        {/* Right: Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const targetId = link === "About" ? "about" : link === "Experience" ? "exp" : link === "Projects" ? "project" : link.toLowerCase();
            return (
              <a href={`#${targetId}`} key={link} className="relative group cursor-pointer block">
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300 transition-colors group-hover:text-zinc-900 dark:group-hover:text-white uppercase tracking-wider">
                  {link}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-pink-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-zinc-900 dark:text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white/90 dark:bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => {
              const targetId = link === "About" ? "about" : link === "Experience" ? "exp" : link === "Projects" ? "project" : link.toLowerCase();
              return (
                <motion.a
                  key={link}
                  href={`#${targetId}`}
                  className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-widest hover:text-pink-500 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </motion.a>
              );
            })}
            <div
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.dispatchEvent(new CustomEvent("open-email-modal"));
              }}
              className="mt-8 text-sm tracking-widest text-zinc-500 hover:text-pink-500 transition-colors cursor-pointer"
            >
              sravyadhadi@gmail.com
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
