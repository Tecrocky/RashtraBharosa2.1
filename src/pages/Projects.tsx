import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MetaTags from "@/components/MetaTags";

import healthcareImg from "@/assets/healthcare.webp";
import realestateImg from "@/assets/realestate.webp";
import soilImg from "@/assets/soil.webp";
import mineFieldPhoto1 from "@/assets/projects/MININGING/mines_area-20260923-0001.webp";

interface ProjectItem {
  id: string;
  title: string;
  sector: string;
  location: string;
  status: string;
  image: string;
  desc: string;
}

const projectsList: ProjectItem[] = [
  {
    id: "odisha-iron-ore",
    title: "Barbil High-Grade Iron Ore Complex",
    sector: "Mining",
    location: "Keonjhar, Odisha",
    status: "Active Extraction",
    image: mineFieldPhoto1,
    desc: "Mechanized open-cast iron ore extraction facility supplying high-grade lump and fines with automated railway dispatch lines.",
  },
  {
    id: "reyansh-elanza",
    title: "Reyansh Elanza Luxury Community",
    sector: "Real Estate",
    location: "Bhubaneswar, Odisha",
    status: "Under Construction",
    image: realestateImg,
    desc: "Master-planned residential enclave with sustainable IGBC green building compliance and integrated community infrastructure.",
  },
  {
    id: "bbsr-hospital",
    title: "RashBhar Super-Specialty Hospital",
    sector: "Healthcare",
    location: "Bhubaneswar, Odisha",
    status: "Advanced Development",
    image: healthcareImg,
    desc: "500-bed multi-specialty clinical hub equipped with advanced cardiology catheterization suites and trauma care units.",
  },
  {
    id: "agrigel-enhancer",
    title: "AgriGel™ Rural Moisture Pilot",
    sector: "Agriculture",
    location: "Mayurbhanj & Ganjam, Odisha",
    status: "Operational Deployment",
    image: soilImg,
    desc: "Field-scale trials and farmer distribution of biodegradable hydrogel polymer, reducing crop irrigation requirements by 50%.",
  },
];

const categories = ["All", "Mining", "Real Estate", "Healthcare", "Agriculture"];

const Projects: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = projectsList.filter((p) => {
    const matchCat = selectedCat === "All" || p.sector.toLowerCase() === selectedCat.toLowerCase();
    const matchQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.location.toLowerCase().includes(query.toLowerCase()) ||
      p.sector.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  return (
    <div className="bg-white text-slate-800 font-sans antialiased min-h-screen">
      <MetaTags
        title="Key Projects | Rashtra Bharosa Group"
        description="Key infrastructure, industrial, healthcare, and urban developments by Rashtra Bharosa Group."
        url="https://www.rashtrabharosagroup.com/projects"
      />

      <PageHeader
        badge="Asset Portfolio"
        title="Key Projects & Developments"
        description="Strategic infrastructure, mineral concessions, healthcare facilities, and sustainable communities."
        breadcrumbs={[{ label: "Projects" }]}
      />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
        
        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  selectedCat === cat
                    ? "bg-[#041633] text-white"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search projects..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#041633]"
            />
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <div
              key={proj.id}
              className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-[#041633]/90 text-brand-gold text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                    {proj.sector}
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                    <MapPin size={13} />
                    <span>{proj.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">{proj.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    {proj.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 flex items-center justify-between text-xs border-t border-slate-50 mt-2">
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                  {proj.status}
                </span>
                <Link
                  to={`/projects/${proj.id}`}
                  className="inline-flex items-center gap-1 font-bold text-[#041633] hover:text-brand-gold uppercase tracking-wider text-[11px]"
                >
                  <span>View Details</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </main>
    </div>
  );
};

export default Projects;
