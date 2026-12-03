"use client";

import React from "react";
import { ScaleIn, Magnetic } from "./motion/primitives";
import { ArrowRight } from "./icons";

export function FinalCTASection() {
  return (
    <section
      id="cta"
      className="py-24 sm:py-32 bg-[#070708] text-white relative overflow-hidden select-none scroll-mt-20"
    >
      {/* Ambient Warm Orange Glow on Right Side */}
      <div
        className="absolute right-[-120px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 118, 60, 0.25) 0%, rgba(233, 91, 36, 0.06) 55%, transparent 80%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center relative z-10 flex flex-col items-center">
        <ScaleIn duration={0.6}>
          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-medium tracking-tight leading-[1.28] text-white font-sans">
            Take the first step towards stress-free deal management{" "}
            <span className="text-zinc-500">
              with PropFlow. Simplify your leads, boost broker productivity, and gain real-time
              insights, everything you need in one place.{" "}
            </span>
            <span className="text-zinc-400">Get started now!</span>
          </h2>
        </ScaleIn>

        <div className="mt-10">
          <Magnetic strength={8}>
            <a
              href="/dashboard"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-b from-[#FF8B5A] to-[#E65C25] hover:from-[#FF996E] hover:to-[#F06832] text-white text-sm font-semibold shadow-[0_0_32px_rgba(255,107,53,0.45)] transition-all duration-200"
            >
              <span>Get Started</span>
              <ArrowRight size={15} />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
