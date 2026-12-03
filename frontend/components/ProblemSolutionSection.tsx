"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./motion/primitives";

const PROGRESS_TRACKS = [
  {
    avatar: "/images/michael.jpg",
    name: "Aarav S.",
    progress: 86,
  },
  {
    avatar: "/images/sophia.jpg",
    name: "Priya K.",
    progress: 48,
  },
  {
    avatar: "/images/emily.jpg",
    name: "Ananya I.",
    progress: 72,
  },
  {
    avatar: "/images/hero-arch.jpg",
    name: "Vikram M.",
    progress: 38,
  },
];

export function ProblemSolutionSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="features"
      className="py-24 sm:py-28 bg-[#070708] text-white scroll-mt-20 select-none relative"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Copy Column */}
          <div className="md:col-span-6 space-y-4">
            <Reveal direction="left" duration={0.6}>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-[1.18] font-sans">
                Faster, Smarter Pipeline Management
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-zinc-400 leading-relaxed max-w-md">
                Our intuitive platform provides everything you need to efficiently manage your
                properties, from real-time portal scraping to detailed buyer MatchScore™ tracking.
              </p>
            </Reveal>
          </div>

          {/* Right Stacked Avatar Progress Bars */}
          <div className="md:col-span-6 space-y-3.5">
            {PROGRESS_TRACKS.map((track, idx) => (
              <motion.div
                key={track.name}
                initial={{ opacity: shouldReduceMotion ? 1 : 0, x: shouldReduceMotion ? 0 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.09, ease: [0.16, 1, 0.3, 1] }}
                className={`flex items-center gap-3.5 p-2 rounded-full bg-[#111114] border border-white/[0.06] shadow-inner ${
                  idx === 1 ? "md:ml-10" : idx === 2 ? "md:ml-5" : idx === 3 ? "md:ml-14" : ""
                }`}
              >
                <img
                  src={track.avatar}
                  alt={track.name}
                  className="w-8 h-8 rounded-full object-cover border border-white/15 shrink-0"
                />
                <div className="flex-1 h-2 rounded-full bg-[#1B1B1F] overflow-hidden mr-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${track.progress}%` }}
                    viewport={{ once: true }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.95,
                      delay: 0.15 + idx * 0.1,
                      ease: "easeOut",
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-[#E6632E] via-[#FF8452] to-[#FFD2B8] shadow-[0_0_12px_rgba(255,132,82,0.55)]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
