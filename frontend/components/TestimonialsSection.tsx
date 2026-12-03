"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const TESTIMONIALS = [
  {
    image: "/images/michael.jpg",
    quote: "PropFlow transformed our agency deal velocity!",
    name: "Vikram Malhotra",
    role: "Principal Broker • Crest Realty",
  },
  {
    image: "/images/sophia.jpg",
    quote: "The best tool for lead matching and site visit planning.",
    name: "Sarah Deshmukh",
    role: "Managing Partner • SkyLine Estates",
  },
  {
    image: "/images/hero-arch.jpg",
    quote: "Streamlined all our portal listings, saving us hours daily.",
    name: "Rohan Kulkarni",
    role: "Director • MetroHomes MMR",
  },
  {
    image: "/images/emily.jpg",
    quote: "Incredibly intuitive and boosted team closures immediately.",
    name: "Emily Cortez",
    role: "VP Sales • UrbanNest Developers",
  },
];

export function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="pb-24 pt-6 bg-[#070708] text-white scroll-mt-20 select-none"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative h-[380px] sm:h-[410px] rounded-2xl overflow-hidden border border-white/[0.08] bg-[#101013]"
            >
              {/* Portrait Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-80"
              />

              {/* Bottom Dark Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/75 to-transparent" />

              {/* Content Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5 space-y-3">
                {/* 5-Star Rating Row */}
                <div className="flex items-center gap-1 text-[#FF8452]">
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <svg
                      key={starIdx}
                      viewBox="0 0 24 24"
                      className="w-3 h-3 fill-[#FF8452] text-[#FF8452]"
                    >
                      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="text-sm sm:text-[15px] font-semibold text-white leading-snug font-sans">
                  {item.quote}
                </p>

                <div className="pt-1">
                  <div className="text-xs font-medium text-zinc-200">{item.name}</div>
                  <div className="text-[11px] text-zinc-400">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
