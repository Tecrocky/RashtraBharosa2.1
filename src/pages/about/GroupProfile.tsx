import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, CheckCircle2, Building2, MapPin, Calendar, User } from "lucide-react";
import AboutSubnav from "@/components/about/AboutSubnav";
import PageHeader from "@/components/PageHeader";
import MetaTags from "@/components/MetaTags";
import founderSigningImg from "@/assets/highlights/photos/founder-document-signing.jpeg";
import founderCeoStrategyImg from "@/assets/highlights/photos/founder-group-ceo-strategy-meeting.webp";

const GroupProfile: React.FC = () => {
  return (
    <div className="bg-white text-slate-800 font-sans antialiased min-h-screen">
      <MetaTags
        title="About Us | Rashtra Bharosa Group"
        description="Rashtra Bharosa Group is a diversified Indian industrial conglomerate headquartered in Bhubaneswar, Odisha."
        url="https://www.rashtrabharosagroup.com/about"
      />

      <PageHeader
        badge="About The Conglomerate"
        title="Group Overview & Corporate Profile"
        description="Headquartered in Bhubaneswar, Odisha — building long-term sovereign value across natural resources, infrastructure, healthcare, technology, and agriculture."
        breadcrumbs={[{ label: "About Us", path: "/about" }, { label: "Overview" }]}
      />

      <AboutSubnav />

      {/* Main Container */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        
        {/* At a Glance Grid */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Founding</span>
            <p className="text-sm font-bold text-slate-900">18 April 2025</p>
            <span className="text-xs text-slate-500">Incorporated 09 July 2025</span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Founder & Promoter</span>
            <p className="text-sm font-bold text-slate-900">Subransu Mohanty</p>
            <span className="text-xs text-slate-500">Promoter & Executive Director</span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Headquarters</span>
            <p className="text-sm font-bold text-slate-900">Bhubaneswar, Odisha</p>
            <span className="text-xs text-slate-500">Forest Park, Corporate Hub</span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">Core Sectors</span>
            <p className="text-sm font-bold text-slate-900">7 Operating Verticals</p>
            <span className="text-xs text-slate-500">Mining, Infra, Tech, Health</span>
          </div>
        </section>

        {/* Narrative & Executive Image */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block">
              Institutional Heritage
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Rooted in Trust, Rising with Bharat
            </h2>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                <strong>Rashtra Bharosa Group</strong> is an Indian multi-business group founded with the objective of developing national industrial capacity and delivering essential services across core sectors.
              </p>
              <p>
                The Group’s operations encompass mechanized raw mineral extraction, heavy EPC civil infrastructure, super-specialty tertiary clinical care, indigenous enterprise AI and robotics, precision agricultural polymers, and sustainable real estate.
              </p>
              <p>
                Anchored by strict corporate governance and conservative capital deployment, each business functions as an autonomous operating subsidiary backed by group-level financial strength and institutional oversight.
              </p>
            </div>

            <div className="pt-2">
              <Link
                to="/businesses"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#041633] hover:text-brand-gold transition-colors"
              >
                <span>Explore All 7 Operating Businesses</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[4/3] bg-slate-100">
              <img
                src={founderSigningImg}
                alt="Corporate Foundation & Charter"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-2">
              Corporate foundation and legal charter execution, Bhubaneswar.
            </p>
          </div>
        </section>

        {/* Core Principles */}
        <section className="space-y-6 pt-10 border-t border-slate-200">
          <div className="max-w-2xl">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block mb-1">
              Guiding Ethos
            </span>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Foundational Principles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-brand-blue flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900">Institutional Fiduciary Trust</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Operating under statutory compliance, arm’s-length commercial practices, and strict board-level fiduciary transparency.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900">Sovereign Asset Creation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Reinvesting operating cash flows into core domestic assets—mines, arterial infrastructure, medical centres, and indigenous technology.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white shadow-xs space-y-2">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-sm">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900">Sustainable Growth</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Committed to environmental reclamation, zero-harm safety standards, and tangible socio-economic value for local communities.
              </p>
            </div>
          </div>
        </section>

        {/* Executive Governance Alignment */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-10 border-t border-slate-200">
          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm aspect-[4/3] bg-slate-100">
              <img
                src={founderCeoStrategyImg}
                alt="Executive Strategic Alignment"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs text-slate-500 italic mt-2">
              Executive leadership during strategic review at Corporate Headquarters.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block">
              Governance Framework
            </span>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Independent Board Oversight & Operational Command
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The Group maintains a clear separation between macro capital allocation, independent board stewardship, and subsidiary operational execution. This structure empowers business heads while ensuring consistent group-wide accountability.
            </p>
            <div className="pt-2">
              <Link
                to="/about/leadership"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#041633] hover:text-brand-gold transition-colors"
              >
                <span>View Leadership Directory</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
};

export default GroupProfile;
