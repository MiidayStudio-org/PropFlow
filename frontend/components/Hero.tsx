"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Sparkles,
  Search,
  Clock,
  Zap,
  Users,
  Building2,
  Calendar,
  Plus,
  Layers,
} from "./icons";
import { useStats, useProperties, useLeads, formatINR } from "@/lib/api";
import { Bob, ScrollFloat } from "./motion/primitives";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [activeView, setActiveView] = useState<"list" | "kanban" | "calendar" | "grid">("kanban");
  const { data: stats } = useStats();
  const { properties } = useProperties();
  const { leads } = useLeads();

  const totalProperties = stats?.scrapedProperties || properties.length || 0;
  const activeLeadsCount = stats?.activeLeads || leads.length || 0;

  // Build 3 Kanban columns from live API data (with tidy fallback structure when empty)
  const col1Cards =
    leads.length > 0
      ? leads.slice(0, 2).map((l) => ({
          id: l.id,
          tag: l.intent === "High" ? "High Priority" : "Active Lead",
          tagStyle:
            l.intent === "High"
              ? "bg-[#FF7A45]/15 text-[#FF9B71] border-[#FF7A45]/30"
              : "bg-zinc-800 text-zinc-300 border-white/10",
          title: `${l.name} — ${l.bhk}`,
          desc: `Looking in ${l.location} • Budget ${l.budget}`,
          meta: `${l.matchScore}% Match`,
        }))
      : [
          {
            id: "k1",
            tag: "New Lead",
            tagStyle: "bg-[#FF7A45]/15 text-[#FF9B71] border-[#FF7A45]/30",
            title: "2 BHK Requirement — Dombivli",
            desc: "Pre-approved buyer seeking ready possession near station.",
            meta: "Live Sync",
          },
          {
            id: "k2",
            tag: "Inbound",
            tagStyle: "bg-zinc-800 text-zinc-300 border-white/10",
            title: "3 BHK Sea View Inquiry",
            desc: "Captured via portal webhook & enriched automatically.",
            meta: "Pending Match",
          },
        ];

  const col2Cards =
    properties.length > 0
      ? properties.slice(0, 2).map((p) => ({
          id: p.id,
          tag: p.sourcePortal || "Scraped",
          tagStyle: "bg-amber-500/15 text-amber-300 border-amber-500/25",
          title: p.title,
          desc: `${p.location} • ${p.type} • ${p.price}`,
          meta: `${p.matchCount} Matches`,
        }))
      : [
          {
            id: "k3",
            tag: "Housing.com",
            tagStyle: "bg-amber-500/15 text-amber-300 border-amber-500/25",
            title: "Lodha Palava Lakeshore Greens",
            desc: "Dombivli East • 2 BHK (720 SqFt) • ₹85 L",
            meta: "96% Match",
          },
          {
            id: "k4",
            tag: "99acres",
            tagStyle: "bg-zinc-800 text-zinc-300 border-white/10",
            title: "Raymond Realty TenX Habitat",
            desc: "Thane West • 2 BHK Premium • ₹1.40 Cr",
            meta: "92% Match",
          },
        ];

  const col3Cards = [
    {
      id: "k5",
      tag: "Confirmed",
      tagStyle: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
      title: "Weekend Site Walkthrough",
      desc: "WhatsApp location pin & brochure dispatched automatically.",
      meta: "Sunday 11:30 AM",
    },
    {
      id: "k6",
      tag: "Deal Room",
      tagStyle: "bg-[#FF7A45]/15 text-[#FF9B71] border-[#FF7A45]/30",
      title: "Negotiation & Commission Guard",
      desc: "2.0% brokerage locked • Token agreement ready.",
      meta: stats?.activePipeline ? formatINR(stats.activePipeline) : "Active Pipeline",
    },
  ];

  return (
    <section className="relative pt-32 sm:pt-40 pb-20 bg-[#070708] text-white overflow-hidden select-none">
      {/* 1. TOP DOWNWARD WARM ORANGE SPOTLIGHT CONE */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[480px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(255, 118, 60, 0.24) 0%, rgba(255, 118, 60, 0.08) 45%, transparent 80%)",
        }}
      />

      {/* 2. SUBTLE ARCHITECTURAL GRID OVERLAY (MASKED RADIALLY) */}
      <div
        className="absolute inset-x-0 top-0 h-[620px] pointer-events-none opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 65% 75% at 50% 25%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 75% at 50% 25%, black 20%, transparent 80%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 3. TOP HERO HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-zinc-300 tracking-wide mb-3"
          >
            <Sparkles size={12} className="text-[#FF8452]" />
            <span>New AI Features</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-[86px] font-bold tracking-[-0.03em] leading-[1.02] bg-gradient-to-b from-[#FFE0CC] via-[#FA9F73] to-[#E6632E] bg-clip-text text-transparent pb-2 font-sans"
          >
            PropFlow
          </motion.h1>

          <motion.p
            initial={{ opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-3 text-sm sm:text-[15px] text-zinc-400 font-normal leading-relaxed max-w-md mx-auto"
          >
            Prioritize What Matters — Streamline Your Property Workflow and Focus on What Drives Closings!
          </motion.p>
        </div>

        {/* 4. INTERACTIVE KANBAN / CRM DASHBOARD MOCKUP WITH FLOATING CHIPS */}
        <div className="relative max-w-5xl mx-auto mt-6">
          {/* Warm Orange Ambient Glow Behind & Beneath Mockup */}
          <div
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[80%] h-[280px] rounded-full blur-[90px] pointer-events-none"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 115, 55, 0.28) 0%, rgba(233, 91, 36, 0.1) 50%, transparent 80%)",
            }}
          />

          {/* Floating Chip 1: Top-Left */}
          <div className="hidden lg:block absolute -top-5 -left-6 z-30">
            <Bob delay={0} distance={6} duration={3.6}>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#141416]/95 border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.65)] text-xs font-medium text-zinc-200 backdrop-blur-md">
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[#FF8452]">
                  <Clock size={11} />
                </span>
                <span>MatchScore™ Tracking</span>
              </div>
            </Bob>
          </div>

          {/* Floating Chip 2: Bottom-Left */}
          <div className="hidden lg:block absolute bottom-12 -left-10 z-30">
            <Bob delay={0.6} distance={6} duration={4.0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#141416]/95 border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.65)] text-xs font-medium text-zinc-200 backdrop-blur-md">
                <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[#FF8452]">
                  <Zap size={11} />
                </span>
                <span>Real-Time Collaboration</span>
              </div>
            </Bob>
          </div>

          {/* Floating Chip 3: Middle-Right */}
          <div className="hidden lg:block absolute top-1/2 -right-8 z-30">
            <Bob delay={0.3} distance={6} duration={3.8}>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#141416]/95 border border-white/10 shadow-[0_12px_32px_rgba(0,0,0,0.65)] text-xs font-medium text-zinc-200 backdrop-blur-md">
                <span className="w-5 h-5 rounded-full bg-[#FF8452]/20 flex items-center justify-center text-[#FF8452]">
                  <Sparkles size={11} />
                </span>
                <span>AI Integration</span>
              </div>
            </Bob>
          </div>

          {/* Main Dashboard Product Window */}
          <ScrollFloat offset={14}>
            <div className="relative rounded-2xl bg-[#101012]/95 border border-white/[0.09] shadow-[0_28px_90px_rgba(0,0,0,0.85)] overflow-hidden backdrop-blur-md">
              {/* Top Window Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.07] bg-[#131316]">
                <div className="flex items-center gap-3 text-xs">
                  <div className="flex items-center gap-2 font-semibold text-white">
                    <span className="w-5 h-5 rounded-md bg-white text-[#070708] flex items-center justify-center font-bold text-[10px]">
                      P
                    </span>
                    <span>PropFlow</span>
                  </div>
                  <span className="text-zinc-600 hidden sm:inline">/</span>
                  <span className="text-zinc-400 hidden sm:inline">Maharashtra</span>
                  <span className="text-zinc-600 hidden sm:inline">/</span>
                  <span className="text-zinc-200 font-medium hidden sm:inline">Active Pipeline</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    <img
                      src="/images/michael.jpg"
                      alt="Agent"
                      className="w-6 h-6 rounded-full object-cover border border-[#131316]"
                    />
                    <img
                      src="/images/sophia.jpg"
                      alt="Agent"
                      className="w-6 h-6 rounded-full object-cover border border-[#131316]"
                    />
                    <img
                      src="/images/emily.jpg"
                      alt="Agent"
                      className="w-6 h-6 rounded-full object-cover border border-[#131316]"
                    />
                  </div>
                  <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1A1A1E] border border-white/[0.06] text-[11px] text-zinc-400">
                    <Search size={11} />
                    <span>Search</span>
                  </div>
                </div>
              </div>

              {/* Mockup Body: Left Sidebar + Right Board */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[400px]">
                {/* Left Mockup Sidebar */}
                <div className="hidden md:flex md:col-span-3 lg:col-span-2 flex-col justify-between border-r border-white/[0.06] bg-[#0D0D0F] p-3.5 text-[11px] text-zinc-400">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 px-2 py-1.5 rounded-md text-zinc-300 hover:bg-white/5">
                        <Search size={12} /> <span>Search</span>
                      </div>
                      <div className="flex items-center justify-between px-2 py-1.5 rounded-md bg-white/[0.06] text-white font-medium">
                        <span className="flex items-center gap-2">
                          <Users size={12} className="text-[#FF8452]" /> Leads
                        </span>
                        <span className="text-[10px] text-zinc-400">{activeLeadsCount}</span>
                      </div>
                      <div className="flex items-center justify-between px-2 py-1.5 rounded-md text-zinc-400 hover:bg-white/5">
                        <span className="flex items-center gap-2">
                          <Building2 size={12} /> Properties
                        </span>
                        <span className="text-[10px] text-zinc-500">{totalProperties}</span>
                      </div>
                      <div className="flex items-center gap-2 px-2 py-1.5 rounded-md text-zinc-400 hover:bg-white/5">
                        <Calendar size={12} /> <span>Site Visits</span>
                      </div>
                    </div>

                    <div>
                      <div className="px-2 text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                        Markets
                      </div>
                      <div className="space-y-1">
                        <div className="px-2 py-1 rounded-md text-zinc-200 bg-white/[0.04] flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF8452]" />
                          Dombivli East
                        </div>
                        <div className="px-2 py-1 rounded-md text-zinc-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                          Thane West
                        </div>
                        <div className="px-2 py-1 rounded-md text-zinc-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-600" />
                          Worli & Pune
                        </div>
                      </div>
                    </div>
                  </div>

                  <a
                    href="/dashboard"
                    className="mt-4 block text-center py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/10 text-zinc-200 font-medium transition-colors"
                  >
                    Open Full CRM →
                  </a>
                </div>

                {/* Right Mockup Main Board */}
                <div className="md:col-span-9 lg:col-span-10 p-4 sm:p-5 bg-[#101012]">
                  {/* Board Title & Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <div>
                      <h2 className="text-base sm:text-lg font-semibold text-white">
                        Deal Pipeline
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <div className="flex items-center bg-[#18181B] border border-white/[0.07] rounded-lg p-0.5">
                        {(["list", "kanban", "calendar", "grid"] as const).map((view) => (
                          <button
                            key={view}
                            type="button"
                            onClick={() => setActiveView(view)}
                            className={`px-2.5 py-1 rounded-md capitalize transition-colors cursor-pointer ${
                              activeView === view
                                ? "bg-white/10 text-white font-medium"
                                : "text-zinc-400 hover:text-zinc-200"
                            }`}
                          >
                            {view}
                          </button>
                        ))}
                      </div>

                      <span className="px-2.5 py-1 rounded-md bg-gradient-to-r from-[#FF8452] to-[#E95B24] text-white font-semibold">
                        Filter (3)
                      </span>
                      <a
                        href="/dashboard"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.07] hover:bg-white/10 text-zinc-200 font-medium"
                      >
                        <Plus size={11} />
                        <span>Add Lead</span>
                      </a>
                    </div>
                  </div>

                  {/* 3-Column Kanban Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    {/* Column 1 */}
                    <div className="rounded-xl bg-[#151518]/80 border border-white/[0.06] p-3 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-medium text-zinc-300 pb-1">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-zinc-400" />
                          New Leads
                        </span>
                        <span className="text-[10px] text-zinc-500">{col1Cards.length}</span>
                      </div>
                      {col1Cards.map((card) => (
                        <div
                          key={card.id}
                          className="p-3 rounded-lg bg-[#1B1B1F] border border-white/[0.06] space-y-2 hover:border-[#FF7A45]/40 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${card.tagStyle}`}
                            >
                              {card.tag}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-medium">
                              {card.meta}
                            </span>
                          </div>
                          <h3 className="text-xs font-semibold text-white line-clamp-1">
                            {card.title}
                          </h3>
                          <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Column 2 */}
                    <div className="rounded-xl bg-[#151518]/80 border border-white/[0.06] p-3 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-medium text-zinc-300 pb-1">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-[#FF8452]" />
                          Scraped & Matched
                        </span>
                        <span className="text-[10px] text-zinc-500">{col2Cards.length}</span>
                      </div>
                      {col2Cards.map((card) => (
                        <div
                          key={card.id}
                          className="p-3 rounded-lg bg-[#1B1B1F] border border-white/[0.06] space-y-2 hover:border-[#FF7A45]/40 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${card.tagStyle}`}
                            >
                              {card.tag}
                            </span>
                            <span className="text-[10px] text-[#FF8452] font-semibold">
                              {card.meta}
                            </span>
                          </div>
                          <h3 className="text-xs font-semibold text-white line-clamp-1">
                            {card.title}
                          </h3>
                          <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Column 3 */}
                    <div className="rounded-xl bg-[#151518]/80 border border-white/[0.06] p-3 space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-medium text-zinc-300 pb-1">
                        <span className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400" />
                          Site Visits & Closing
                        </span>
                        <span className="text-[10px] text-zinc-500">{col3Cards.length}</span>
                      </div>
                      {col3Cards.map((card) => (
                        <div
                          key={card.id}
                          className="p-3 rounded-lg bg-[#1B1B1F] border border-white/[0.06] space-y-2 hover:border-[#FF7A45]/40 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${card.tagStyle}`}
                            >
                              {card.tag}
                            </span>
                            <span className="text-[10px] text-zinc-400 font-medium">
                              {card.meta}
                            </span>
                          </div>
                          <h3 className="text-xs font-semibold text-white line-clamp-1">
                            {card.title}
                          </h3>
                          <p className="text-[11px] text-zinc-400 line-clamp-2 leading-relaxed">
                            {card.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollFloat>
        </div>

        {/* 5. TRUSTED BY LOGO STRIP */}
        <div className="mt-16 sm:mt-20 text-center">
          <p className="text-[11px] uppercase tracking-widest text-zinc-500 font-medium mb-7">
            Trusted by modern real estate teams & portals
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14 text-zinc-500">
            <span className="text-sm sm:text-base font-bold tracking-tight opacity-70 hover:opacity-100 transition-opacity flex items-center gap-1.5">
              <Layers size={15} /> 99acres
            </span>
            <span className="text-sm sm:text-base font-extrabold tracking-widest uppercase opacity-65 hover:opacity-100 transition-opacity">
              HOUSING
            </span>
            <span className="text-sm sm:text-base font-bold italic opacity-65 hover:opacity-100 transition-opacity">
              MagicBricks
            </span>
            <span className="text-sm sm:text-base font-semibold tracking-widest uppercase opacity-65 hover:opacity-100 transition-opacity">
              LODHA
            </span>
            <span className="text-sm sm:text-base font-bold tracking-tight opacity-65 hover:opacity-100 transition-opacity">
              Godrej
            </span>
            <span className="text-sm sm:text-base font-semibold tracking-wider opacity-65 hover:opacity-100 transition-opacity">
              RUSTOMJEE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
