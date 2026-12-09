import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Brain, Bot, Droplets, ShieldCheck, ExternalLink } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MetaTags from "@/components/MetaTags";

import techImg from "@/assets/technology.webp";
import soilImg from "@/assets/soil.webp";
import hqImg from "@/assets/hq.webp";

const rAndDPrograms = [
  {
    title: "RashtrAI — Sovereign Enterprise AI",
    sector: "Artificial Intelligence",
    lead: "Indigenous LLMs and autonomous workflow agents engineered for heavy industry, mining safety, and enterprise operations.",
    link: "/innovation/rashtrai",
    image: techImg,
    badge: "AI Platform",
    highlights: [
      "In-country zero-leakage secure data infrastructure",
      "Automated sensor telemetry and failure prediction",
      "Sovereign multi-lingual enterprise agent architecture",
    ],
  },
  {
    title: "VED Ri — Heavy Embodied Robotics",
    sector: "Robotics & Tele-Operations",
    lead: "Autonomous exploration rovers, tele-operated drill monitoring systems, and hazardous site intervention robots.",
    link: "/innovation/ved-ri",
    image: hqImg,
    badge: "Robotics Lab",
    highlights: [
      "Hazardous mining pit tele-operations",
      "LIDAR 3D spatial mapping and defect telemetry",
      "Extreme environmental resilience testing",
    ],
  },
  {
    title: "AgriGel™ — Biodegradable Soil Hydrogel",
    sector: "Agricultural Chemistry",
    lead: "Non-toxic superabsorbent agricultural polymer formulated to retain soil moisture and reduce crop irrigation water by up to 50%.",
    link: "/innovation/agrigel",
    image: soilImg,
    badge: "Crop Sciences",
    highlights: [
      "Up to 50% reduction in farm irrigation demand",
      "100% biodegradable organic-compatible chemistry",
      "Enhanced nutrient uptake and drought buffering",
    ],
  },
];

const Innovation: React.FC = () => {
  return (
    <div className="bg-white text-slate-800 font-sans antialiased min-h-screen">
      <MetaTags
        title="Innovation & R&D | Rashtra Bharosa Group"
        description="Sovereign research and development initiatives across AI, robotics, and agricultural science."
        url="https://www.rashtrabharosagroup.com/innovation"
      />

      <PageHeader
        badge="Sovereign R&D"
        title="Research, Technology & Innovation"
        description="Developing indigenous high-impact technologies for national industrial efficiency, safety, and sustainable resource use."
        breadcrumbs={[{ label: "Innovation" }]}
      />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        
        {/* Strategic Framing */}
        <section className="max-w-3xl space-y-3">
          <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block">
            R&D Philosophy
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Applied Science for Tangible Industrial Impact
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Our research investments are dedicated to solving core operational challenges in India's physical economy: safeguarding workforce safety in mining, optimizing agricultural water usage, and building sovereign computing platforms.
          </p>
        </section>

        {/* 3 Core R&D Pillars */}
        <section className="space-y-10">
          {rAndDPrograms.map((prog, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl border border-slate-200 bg-slate-50"
            >
              <div className="lg:col-span-5 aspect-[16/10] rounded-xl overflow-hidden bg-slate-200 border border-slate-200">
                <img src={prog.image} alt={prog.title} className="w-full h-full object-cover" />
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white border border-slate-200 text-[#041633]">
                    {prog.badge}
                  </span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    {prog.sector}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">{prog.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{prog.lead}</p>

                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider block">
                    Core Capabilities:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-600">
                    {prog.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <Link
                    to={prog.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#041633] hover:text-brand-gold transition-colors"
                  >
                    <span>Read Technical Monograph</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>

      </main>
    </div>
  );
};

export default Innovation;
