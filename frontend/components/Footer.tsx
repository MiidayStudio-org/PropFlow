"use client";

import React from "react";

export function Footer() {
  return (
    <footer className="bg-[#070708] text-zinc-400 py-10 px-6 sm:px-8 border-t border-white/[0.06] font-sans select-none">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center">
            <svg
              viewBox="0 0 512 512"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
            >
              <path
                d="M166 438V240C166 190.294 206.294 150 256 150C305.706 150 346 190.294 346 240V438H296V240C296 217.909 278.091 200 256 200C233.909 200 216 217.909 216 240V438H166Z"
                fill="#070708"
              />
              <circle cx="260" cy="295" r="18" fill="#070708" />
            </svg>
          </div>
          <span className="font-semibold text-white">PropFlow</span>
          <span className="text-zinc-600">•</span>
          <span>© {new Date().getFullYear()} PropFlow Technologies</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#why-propflow" className="hover:text-white transition-colors">
            Why PropFlow?
          </a>
          <a href="#testimonials" className="hover:text-white transition-colors">
            Testimonials
          </a>
          <a href="/dashboard" className="hover:text-white transition-colors">
            Dashboard
          </a>
          <a href="/login" className="hover:text-white transition-colors">
            Login
          </a>
        </div>
      </div>
    </footer>
  );
}
