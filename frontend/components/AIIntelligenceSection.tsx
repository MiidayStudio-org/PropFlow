"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Search, Building2, MapPin, ArrowRight } from "./icons";
import {
  useLeads,
  useMatches,
  useProperties,
  formatINR,
  cleanPhoneForWhatsApp,
} from "@/lib/api";
import { CountUp, Reveal } from "./motion/primitives";

export function AIIntelligenceSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const { leads, loading: leadsLoading } = useLeads();
  const topLead = leads.length > 0 ? leads[0] : null;
  const { matches, loading: matchesLoading } = useMatches(topLead?.id || null);
  const { properties, loading: propsLoading } = useProperties(
    selectedCity === "All" ? undefined : { city: selectedCity }
  );

  const topMatch = matches.length > 0 ? matches[0] : null;
  const matchScore = topMatch ? topMatch.totalScore : 0;

  const searchInputValue = topLead
    ? `Buyer: ${topLead.name} | Budget: ${topLead.budget} | Locality: ${topLead.location} | ${topLead.bhk}`
    : "No leads yet — Add your first lead in CRM to run live MatchScore™";

  const waUrl = topLead?.phone
    ? `https://wa.me/${cleanPhoneForWhatsApp(topLead.phone)}?text=${encodeURIComponent(
        `Hi ${topLead.name}, we found a matching property for you: ${
          topMatch?.property.title || "Luxury Flat"
        }!`
      )}`
    : "/dashboard";

  const cities = ["All", "Mumbai", "Thane", "Pune"];

  return (
    <section
      id="ai-intelligence"
      className="py-20 sm:py-28 bg-[#070708] text-white scroll-mt-20 select-none relative overflow-hidden"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full blur-[120px] pointer-events-none opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 118, 60, 0.16) 0%, transparent 75%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Reveal direction="up" duration={0.5}>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#151518] border border-white/10 text-[11px] font-medium text-[#FF8452] mb-4">
              <Sparkles size={12} />
              <span>PropFlow MatchScore™ Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white font-sans">
              Live Scraped Inventory & AI Matching
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Every scraped listing from Maharashtra micro-markets is deduplicated in PostgreSQL
              and scored in real time against active buyer requirements.
            </p>
          </Reveal>
        </div>

        {/* 1. AI MatchScore Simulator Card */}
        <div className="rounded-2xl bg-[#101013] border border-white/[0.08] p-5 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.6)] mb-8">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.07] mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF8B5A] to-[#E65C25] text-white flex items-center justify-center shadow-[0_0_20px_rgba(255,107,53,0.4)]">
                <Sparkles size={16} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Live Vector MatchScore™ Breakdown
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Budget Fit (40 pts) • BHK Fit (30 pts) • Locality Fit (30 pts)
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#FF8452]/10 border border-[#FF8452]/25 text-[#FF8452] text-[11px] font-semibold">
              Live Database Engine
            </span>
          </div>

          {/* Lead Query Bar */}
          <div className="relative mb-5">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="text"
              readOnly
              value={searchInputValue}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#16161A] border border-white/[0.07] text-xs text-zinc-200 focus:outline-none"
            />
          </div>

          {/* Progress Bar + Breakdown */}
          <div className="p-4 rounded-xl bg-[#151518] border border-white/[0.06] mb-5">
            <div className="flex items-center justify-between text-xs mb-2">
              <span className="text-zinc-400">Computed MatchScore™ Precision</span>
              <span className="font-bold text-[#FF8452]">
                <CountUp value={matchScore} suffix="%" />
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${matchScore}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1.0,
                  ease: "easeOut",
                }}
                className="h-full rounded-full bg-gradient-to-r from-[#E6632E] via-[#FF8452] to-[#FFD2B8]"
              />
            </div>

            {topMatch && (
              <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-white/[0.06] text-center text-[11px]">
                <div>
                  <span className="text-zinc-500 block">Budget Fit</span>
                  <span className="font-semibold text-white">{topMatch.budgetScore} / 40</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">BHK Fit</span>
                  <span className="font-semibold text-white">{topMatch.bhkScore} / 30</span>
                </div>
                <div>
                  <span className="text-zinc-500 block">Locality Fit</span>
                  <span className="font-semibold text-white">{topMatch.localityScore} / 30</span>
                </div>
              </div>
            )}
          </div>

          {/* Top Matched Property Result */}
          {topMatch ? (
            <div className="rounded-xl bg-[#151518] border border-white/[0.07] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={
                    topMatch.property.imageUrl ||
                    "/images/light-villa.jpg"
                  }
                  alt={topMatch.property.title}
                  className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0"
                />
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#FF8452]">
                    Top Matched Inventory
                  </span>
                  <h4 className="text-sm font-semibold text-white mt-0.5">
                    {topMatch.property.title}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {formatINR(topMatch.property.numericPrice)} • {topMatch.property.location}
                  </p>
                </div>
              </div>
              <a
                href={waUrl}
                target={topLead?.phone ? "_blank" : undefined}
                rel={topLead?.phone ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#FF8B5A] to-[#E65C25] text-white text-xs font-semibold shadow-[0_0_24px_rgba(255,107,53,0.35)] shrink-0"
              >
                <span>Schedule Visit</span>
                <ArrowRight size={13} />
              </a>
            </div>
          ) : leadsLoading || matchesLoading ? (
            <div className="p-5 text-center text-xs text-zinc-400 rounded-xl bg-[#151518] border border-white/[0.06]">
              Computing real-time MatchScore™...
            </div>
          ) : (
            <div className="p-5 text-center rounded-xl bg-[#151518] border border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <p className="text-xs font-semibold text-white">
                  No leads yet — Add your first buyer lead
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Create a lead in the CRM dashboard to see instant property scoring.
                </p>
              </div>
              <a
                href="/dashboard"
                className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs font-medium text-white transition-colors shrink-0"
              >
                Add Lead in CRM →
              </a>
            </div>
          )}
        </div>

        {/* 2. Live Scraped Properties Grid Preview */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-300">
              <Building2 size={15} className="text-[#FF8452]" />
              <span>Live Scraped Properties ({properties.length})</span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#101013] border border-white/[0.07] p-1 rounded-full text-[11px]">
              {cities.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => setSelectedCity(city)}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    selectedCity === city
                      ? "bg-[#FF8452] text-white font-semibold"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>

          {propsLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-44 rounded-2xl bg-[#101013] border border-white/[0.06] animate-pulse"
                />
              ))}
            </div>
          ) : properties.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {properties.slice(0, 3).map((prop) => (
                <div
                  key={prop.id}
                  className="rounded-2xl bg-[#101013] border border-white/[0.07] p-4 flex flex-col justify-between hover:border-[#FF8452]/40 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="px-2 py-0.5 rounded-full bg-[#FF8452]/10 text-[#FF8452] border border-[#FF8452]/20 font-semibold">
                        {prop.sourcePortal || "Housing.com"}
                      </span>
                      <span className="text-zinc-400 font-medium">{prop.type}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-white line-clamp-1">
                      {prop.title}
                    </h4>
                    <p className="text-[11px] text-zinc-400 flex items-center gap-1">
                      <MapPin size={11} className="text-[#FF8452]" />
                      {prop.location}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{prop.price}</span>
                    <a
                      href="/dashboard"
                      className="text-[11px] font-medium text-[#FF8452] hover:underline"
                    >
                      {prop.matchCount} Buyer Matches →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center rounded-2xl bg-[#101013] border border-white/[0.07] text-xs text-zinc-400">
              No scraped properties found for this filter.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
