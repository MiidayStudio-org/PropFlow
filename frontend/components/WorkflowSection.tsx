"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Layers, Database, Sparkles, Handshake } from "./icons";
import { Reveal } from "./motion/primitives";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Scrape",
    desc: "Collect fresh property listings automatically from Maharashtra real estate portals.",
    icon: Layers,
  },
  {
    step: "02",
    title: "Enrich",
    desc: "Deduplicate by external ID, normalize INR pricing, carpet area, and BHK specs in PostgreSQL.",
    icon: Database,
  },
  {
    step: "03",
    title: "Match",
    desc: "Score every buyer against scraped inventory using weighted Budget, BHK, and Locality vectors.",
    icon: Sparkles,
  },
  {
    step: "04",
    title: "Convert",
    desc: "Dispatch WhatsApp walkthroughs, schedule site visits, and protect broker commissions.",
    icon: Handshake,
  },
];

export function WorkflowSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="workflow"
      className="py-20 sm:py-28 bg-[#070708] text-white scroll-mt-20 select-none relative"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <Reveal direction="up" duration={0.5}>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
              From First Scrape to Closed Deal
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              One continuous real estate operating pipeline connecting portal ingestion, AI
              matching, site visits, and commission tracking.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-[#101013] border border-white/[0.07] p-6 flex flex-col justify-between hover:border-[#FF8452]/40 transition-colors group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-[#18181C] border border-white/10 flex items-center justify-center text-[#FF8452] group-hover:bg-[#FF8452]/15 transition-colors">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-mono font-semibold text-zinc-500">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-white font-sans">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/[0.05] flex items-center justify-between text-[11px] text-zinc-500">
                  <span>Automated Stage</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF8452]" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
