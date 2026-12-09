import React from "react";
import { Link } from "react-router-dom";
import {
  ExternalLink,
  ShieldCheck,
  Truck,
  HardHat,
  Users,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Building2,
  Sparkles,
  PhoneCall,
  Mail,
  FileText,
} from "lucide-react";
import MetaTags from "@/components/MetaTags";
import { Button } from "@/components/ui/button";
import saeshaLogo from "@/assets/ventures/Where we invested/saesha.webp";
import stockInfraHeavy from "@/assets/stock/infra_highway.webp";
import stockInfraCranes from "@/assets/stock/infra_cranes.webp";

const SaeshaOverview: React.FC = () => {
  const saeshaSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Saesha Industrial Enterprises",
    "parentOrganization": {
      "@type": "Organization",
      "name": "Rashtra Bharosa Group"
    },
    "url": "https://saeshaenterprises.in/",
    "description": "Specialized industrial solutions provider across Eastern India: heavy earthmoving equipment, commercial vehicle fleets, and certified industrial manpower.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bhubaneswar",
      "addressRegion": "Odisha",
      "addressCountry": "IN"
    }
  };

  const capabilities = [
    {
      icon: Truck,
      title: "Heavy Equipment Fleet",
      desc: "Tier-1 excavators, dumpers, wheel loaders, and motor graders mobilized for round-the-clock mining and EPC operations.",
    },
    {
      icon: HardHat,
      title: "Commercial Vehicle Fleet",
      desc: "High-capacity tipper trucks, specialized transit mixers, and bulk cargo prime movers engineered for difficult terrain.",
    },
    {
      icon: Users,
      title: "Certified Industrial Manpower",
      desc: "DGMS-compliant heavy machine operators, mechanical supervisors, certified riggers, and field maintenance engineers.",
    },
    {
      icon: ShieldCheck,
      title: "Rapid Site Mobilization",
      desc: "Zero-lag fleet dispatch protocols across Keonjhar, Angul, Jajpur, Jharsuguda, and major Odisha-Jharkhand industrial corridors.",
    },
  ];

  return (
    <div className="bg-white text-slate-900 font-sans antialiased min-h-screen selection:bg-[#062B63] selection:text-white">
      <MetaTags
        title="Saesha Industrial Enterprises | Operating Business • Rashtra Bharosa Group"
        description="Specialized industrial solutions across Eastern India: heavy earthmoving equipment, commercial vehicle fleets, certified industrial manpower, and rapid logistics deployment."
        keywords="Saesha Industrial Enterprises, Heavy Equipment Rental, Commercial Fleet Odisha, Industrial Manpower, Rashtra Bharosa Group, Mining Fleet"
        url="https://www.rashtrabharosagroup.com/ventures/saesha"
        schema={saeshaSchema}
      />

      {/* Hero Section */}
      <section className="relative pt-44 pb-16 lg:pt-52 lg:pb-20 overflow-hidden bg-[#041633] text-white">
        <div className="absolute inset-0 bg-gradient-to-t from-[#020b1c] via-[#041633]/90 to-transparent z-0 pointer-events-none" />
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-[1400px] w-full mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-4xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/10 text-brand-gold border border-white/20 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-gold" />
              <span>Operating Business • Industrial Solutions & Fleet Provisioning</span>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-1">
              <div className="bg-white p-4 rounded-2xl shadow-2xl inline-flex items-center justify-center w-fit border border-white/20">
                <img
                  src={saeshaLogo}
                  alt="Saesha Industrial Enterprises"
                  className="h-14 sm:h-16 w-auto max-w-[260px] object-contain"
                />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase">
                  Saesha Industrial Enterprises
                </h1>
                <p className="text-sm sm:text-base font-semibold text-brand-gold uppercase tracking-widest mt-1">
                  Keeping Industry Moving — Exclusively Odisha
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl pt-2">
              A specialized industrial enterprise delivering high-reliability equipment leasing, bulk transport fleets, certified industrial manpower, and rapid site mobilization across Eastern India's core mining and infrastructure hubs.
            </p>

            {/* Direct Official Site Action */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="https://saeshaenterprises.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-gold hover:bg-brand-richgold text-[#041633] text-xs font-bold uppercase tracking-wider transition-all shadow-lg hover:shadow-brand-gold/30"
              >
                <span>Visit Official Site</span>
                <ArrowUpRight size={15} />
              </a>

              <Link
                to="/businesses"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold uppercase tracking-wider border border-white/20 transition-all"
              >
                <span>All Group Businesses</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Highlights */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] font-bold text-brand-blue uppercase tracking-widest block mb-1">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Mission-Critical Fleet & Industrial Deployment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div
                  key={i}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-[#041633]">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900">{cap.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{cap.desc}</p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] font-bold text-brand-blue">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    <span>Active in Odisha & Jharkhand</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Narrative Editorial & Alignment */}
      <section className="py-16 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-[11px] font-bold text-brand-blue uppercase tracking-widest block">
                Enterprise Profile
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Empowering Heavy Industry with Speed and Fiduciary Reliability
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p>
                  Saesha Industrial Enterprises operates as an agile execution arm within the Rashtra Bharosa Group ecosystem, backed through promoter equity and strategic alignment by Royal Birds Group.
                </p>
                <p>
                  Specializing in Eastern India’s rigorous heavy industrial corridors, the enterprise bridges resource gaps for core industries—providing immediate access to certified machinery, heavy tippers, commercial haulage fleets, and safety-trained operators without capital lock-in for project principals.
                </p>
                <p>
                  From large-scale pit-to-port mineral haulage to civil EPC project mobilizations, Saesha maintains strict preventive maintenance standards, zero-downtime mechanical support teams, and complete statutory labor compliance.
                </p>
              </div>

              <div className="pt-3">
                <a
                  href="https://saeshaenterprises.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#041633] hover:text-brand-blue tracking-wider uppercase transition-colors"
                >
                  <span>Explore machinery catalog & fleet specs at saeshaenterprises.in</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            {/* Visual Callout */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#041633] to-[#020b1c] rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
              <div className="space-y-4 relative z-10">
                <span className="px-3 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-[10px] font-bold uppercase tracking-wider inline-block">
                  Direct Portal Redirection
                </span>
                <h3 className="text-xl font-bold tracking-tight">
                  Looking for official tenders, equipment rates, or empanelment?
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Visit the dedicated corporate website of Saesha Industrial Enterprises to view live fleet availability, download equipment specifications, and connect with regional field offices.
                </p>
                <div className="pt-2">
                  <a
                    href="https://saeshaenterprises.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand-gold hover:bg-brand-richgold text-[#041633] text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                  >
                    <span>Launch saeshaenterprises.in</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SaeshaOverview;
