"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useStats, formatINR } from "@/lib/api";
import { Reveal, CountUp } from "./motion/primitives";

export function ScraperEngineSection() {
  const shouldReduceMotion = useReducedMotion();
  const { data: stats } = useStats();

  const propertiesCount = stats?.scrapedProperties ?? 0;
  const matchAccuracy = stats?.matchAccuracyPct ?? 0;

  return (
    <section
      id="why-propflow"
      className="py-20 sm:py-28 bg-[#070708] text-white scroll-mt-20 select-none relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <Reveal direction="up" duration={0.55}>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
              Save time and close more deals
            </h2>
            <p className="mt-3.5 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Elevate your agency productivity. Manage properties effortlessly by scraping,
              matching, and visualizing everything in one central hub.
            </p>
          </Reveal>
        </div>

        {/* 4-Card Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Card 1: Top-Left Wide (Real-Time Portal Sync + Dotted Globe) */}
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl bg-[#101013] border border-white/[0.07] p-6 sm:p-7 relative overflow-hidden min-h-[290px] flex flex-col justify-between group"
          >
            {/* Subtle Ambient Glow */}
            <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-80 h-44 bg-[#FF7A45]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-md">
              <h3 className="text-base sm:text-lg font-semibold text-white font-sans">
                Real-Time Portal Sync
              </h3>
              <p className="mt-2 text-xs sm:text-[13px] text-zinc-400 leading-relaxed">
                Extract seamlessly across 99acres, Housing.com, and MagicBricks. Stay synced in
                real time, deduplicated automatically into PostgreSQL with zero stale listings.
              </p>
            </div>

            {/* Dotted Globe Graphic with Glowing Orange Pins */}
            <div className="relative mt-6 h-40 w-full flex items-end justify-center overflow-hidden">
              <svg
                viewBox="0 0 360 170"
                className="w-full max-w-[340px] h-full opacity-90"
                fill="none"
              >
                {/* Orbital Arcs */}
                <ellipse
                  cx="180"
                  cy="145"
                  rx="165"
                  ry="65"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <ellipse
                  cx="180"
                  cy="145"
                  rx="125"
                  ry="95"
                  stroke="rgba(255,132,82,0.18)"
                  strokeWidth="1"
                />

                {/* Dotted Globe Silhouette */}
                <circle
                  cx="180"
                  cy="145"
                  r="105"
                  fill="url(#globeGrad)"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth="1"
                />

                {/* Dot Grid Pattern on Globe */}
                {Array.from({ length: 7 }).map((_, row) =>
                  Array.from({ length: 13 }).map((__, col) => {
                    const cx = 90 + col * 15;
                    const cy = 60 + row * 14;
                    const dist = Math.hypot(cx - 180, cy - 145);
                    if (dist > 96) return null;
                    return (
                      <circle
                        key={`${row}-${col}`}
                        cx={cx}
                        cy={cy}
                        r="1.3"
                        fill="rgba(255,255,255,0.22)"
                      />
                    );
                  })
                )}

                {/* Glowing Location Pins */}
                <g>
                  <circle cx="122" cy="112" r="10" fill="rgba(255,122,69,0.2)" />
                  <circle cx="122" cy="112" r="4" fill="#FF8452" />
                </g>
                <g>
                  <circle cx="235" cy="98" r="12" fill="rgba(255,122,69,0.24)" />
                  <circle cx="235" cy="98" r="4.5" fill="#FF8452" />
                </g>
                <g>
                  <circle cx="182" cy="75" r="8" fill="rgba(255,210,184,0.2)" />
                  <circle cx="182" cy="75" r="3" fill="#FFD2B8" />
                </g>

                <defs>
                  <radialGradient id="globeGrad" cx="0.5" cy="0.2" r="0.8">
                    <stop offset="0%" stopColor="#1D1D22" />
                    <stop offset="100%" stopColor="#0C0C0E" />
                  </radialGradient>
                </defs>
              </svg>

              {/* Floating Location Pill */}
              <div className="absolute left-6 sm:left-12 bottom-10 px-3 py-1.5 rounded-lg bg-[#1A1A1E]/95 border border-white/10 text-[11px] font-medium text-zinc-200 shadow-lg">
                Mumbai • Pune
              </div>
            </div>
          </motion.div>

          {/* Card 2: Top-Right Narrow (Advanced Analytics + 3 Vertical Orange Bars) */}
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 rounded-2xl bg-[#101013] border border-white/[0.07] p-6 sm:p-7 flex items-center gap-6 min-h-[290px] relative overflow-hidden"
          >
            {/* 3 Vertical Gradient Bars */}
            <div className="flex items-end gap-2.5 h-36 shrink-0 pl-1">
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "55%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="w-5 rounded-t-full rounded-b-md bg-gradient-to-b from-[#FF8452]/70 to-[#1A1A1E]"
              />
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "82%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-5 rounded-t-full rounded-b-md bg-gradient-to-b from-[#FFD2B8] via-[#FF8452] to-[#1A1A1E] shadow-[0_0_20px_rgba(255,132,82,0.35)]"
              />
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "96%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.3 }}
                className="w-5 rounded-t-full rounded-b-md bg-gradient-to-b from-[#FF8452] via-[#E6632E] to-[#1A1A1E] shadow-[0_0_24px_rgba(255,107,53,0.4)]"
              />
            </div>

            <div className="space-y-2.5">
              <h3 className="text-base sm:text-lg font-semibold text-white font-sans">
                Advanced Analytics
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Unlock live insights into property velocity and buyer intent, helping you close
                data-driven deals with ease.
              </p>
              <div className="pt-2 flex items-center gap-4 text-[11px] font-medium text-zinc-300">
                <span>
                  <strong className="text-[#FF8452]">
                    <CountUp value={propertiesCount} />
                  </strong>{" "}
                  Listings
                </span>
                <span>
                  <strong className="text-[#FF8452]">
                    <CountUp value={matchAccuracy} decimals={1} suffix="%" />
                  </strong>{" "}
                  Match
                </span>
              </div>
              {stats?.activePipeline ? (
                <div className="text-[11px] text-zinc-500">
                  Pipeline: <span className="text-zinc-200 font-semibold">{formatINR(stats.activePipeline)}</span>
                </div>
              ) : null}
            </div>
          </motion.div>

          {/* Card 3: Bottom-Left (Seamless Integrations + App Icon Tile) */}
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-6 rounded-2xl bg-[#101013] border border-white/[0.07] p-6 sm:p-7 flex items-center gap-6 min-h-[210px] relative overflow-hidden"
          >
            {/* Subtle Grid Behind Icon */}
            <div
              className="absolute left-0 top-0 bottom-0 w-44 opacity-30 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Dark 3D-style Calendar / Integration Squircle */}
            <div className="relative z-10 w-24 h-24 rounded-2xl bg-[#17171B] border border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.7)] flex items-center justify-center shrink-0">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#27272D] to-[#141417] border border-white/15 flex flex-col items-center justify-center relative">
                <span className="w-full h-2.5 bg-[#FF7A45] rounded-t-lg block" />
                <span className="flex-1 flex items-center justify-center text-sm font-bold text-white">
                  31
                </span>
              </div>
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#FF8452] shadow-[0_0_12px_rgba(255,132,82,0.9)]" />
            </div>

            <div className="relative z-10 space-y-2">
              <h3 className="text-base sm:text-lg font-semibold text-white font-sans">
                Seamless Integrations with Your Favorite Portals
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Connect PropFlow with WhatsApp Business, 99acres, and Housing.com to streamline
                follow-ups and boost conversions.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Bottom-Right (AI Matchmaking Made Simple + Progress Rows + Glowing Bolt) */}
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-6 rounded-2xl bg-[#101013] border border-white/[0.07] p-6 sm:p-7 flex flex-col justify-between min-h-[210px] relative overflow-hidden"
          >
            <div className="space-y-1.5 max-w-md relative z-10">
              <h3 className="text-base sm:text-lg font-semibold text-white font-sans">
                AI Matchmaking Made Simple
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Score buyer budget, BHK, and locality fit automatically. Track every walkthrough
                and close deals faster with weighted MatchScore™ intelligence.
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4 relative z-10">
              {/* 2 Mini Progress Rows */}
              <div className="flex-1 space-y-2.5 max-w-[240px]">
                <div className="flex items-center gap-2.5 p-1.5 rounded-full bg-[#18181C] border border-white/[0.06]">
                  <img
                    src="/images/michael.jpg"
                    alt="Broker"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden mr-1.5">
                    <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#E6632E] to-[#FF9B71]" />
                  </div>
                </div>
                <div className="flex items-center gap-2.5 p-1.5 rounded-full bg-[#18181C] border border-white/[0.06] ml-4">
                  <img
                    src="/images/sophia.jpg"
                    alt="Broker"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <div className="flex-1 h-1.5 rounded-full bg-zinc-800 overflow-hidden mr-1.5">
                    <div className="h-full w-[58%] rounded-full bg-gradient-to-r from-[#E6632E] to-[#FF9B71]" />
                  </div>
                </div>
              </div>

              {/* Glowing 3D-Style Coral-Orange Lightning Bolt */}
              <div className="relative shrink-0 pr-2">
                <div className="absolute inset-0 bg-[#FF7A45]/30 blur-2xl rounded-full pointer-events-none" />
                <svg
                  viewBox="0 0 64 76"
                  className="w-16 h-20 relative z-10 drop-shadow-[0_10px_25px_rgba(255,107,53,0.55)]"
                  fill="none"
                >
                  <path
                    d="M36 4L10 42H30L24 72L54 32H34L36 4Z"
                    fill="url(#boltGrad)"
                    stroke="#FFD2B8"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <defs>
                    <linearGradient id="boltGrad" x1="10" y1="4" x2="54" y2="72" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFAD85" />
                      <stop offset="50%" stopColor="#FF7A45" />
                      <stop offset="100%" stopColor="#C84316" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
