"use client";

import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "./icons";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: shouldReduceMotion ? 0 : -18, opacity: shouldReduceMotion ? 1 : 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070708]/90 backdrop-blur-md border-b border-white/[0.06] py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex items-center justify-between relative">
          {/* Left Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-12 lg:gap-20 text-xs font-medium text-zinc-400"
            aria-label="Primary Left Navigation"
          >
            <a href="#features" className="hover:text-white transition-colors">
              Features
            </a>
            <a href="#testimonials" className="hover:text-white transition-colors">
              Testimonials
            </a>
          </nav>

          {/* Centered App Icon Logo (White Rounded Squircle + PropFlow Arch) */}
          <a
            href="/"
            className="flex flex-col items-center group focus-visible:outline-none mx-auto md:mx-0"
            aria-label="PropFlow Home"
          >
            <div className="w-9 h-9 rounded-[10px] bg-white flex items-center justify-center shadow-[0_0_24px_rgba(255,255,255,0.2)] group-hover:scale-105 transition-transform">
              <svg
                viewBox="0 0 512 512"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
              >
                <path
                  d="M166 438V240C166 190.294 206.294 150 256 150C305.706 150 346 190.294 346 240V438H296V240C296 217.909 278.091 200 256 200C233.909 200 216 217.909 216 240V438H166Z"
                  fill="#070708"
                />
                <circle cx="260" cy="295" r="18" fill="#070708" />
              </svg>
            </div>
          </a>

          {/* Right Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-12 lg:gap-20 text-xs font-medium text-zinc-400"
            aria-label="Primary Right Navigation"
          >
            <a href="#why-propflow" className="hover:text-white transition-colors">
              Why PropFlow?
            </a>
            <a href="/dashboard" className="hover:text-white transition-colors">
              Launch CRM
            </a>
          </nav>

          {/* Mobile Menu Trigger */}
          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-zinc-300 hover:text-white border border-white/10"
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Glowing Warm Orange Light Bar Centered Under Logo */}
        <div className="hidden md:flex justify-center mt-4 pointer-events-none">
          <div className="w-48 h-[2px] bg-gradient-to-r from-transparent via-[#FF8452] to-transparent shadow-[0_0_18px_rgba(255,122,69,0.9)]" />
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="md:hidden mt-3 border-b border-white/10 bg-[#0A0A0C]/95 backdrop-blur-xl px-6 py-5 space-y-3">
          <nav className="flex flex-col space-y-3 text-sm font-medium text-zinc-300">
            <a href="#features" onClick={() => setIsOpen(false)} className="hover:text-white">
              Features
            </a>
            <a href="#why-propflow" onClick={() => setIsOpen(false)} className="hover:text-white">
              Why PropFlow?
            </a>
            <a href="#testimonials" onClick={() => setIsOpen(false)} className="hover:text-white">
              Testimonials
            </a>
            <a
              href="/dashboard"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-gradient-to-r from-[#FF8452] to-[#E95B24] text-white text-xs font-semibold"
            >
              Launch CRM
            </a>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
