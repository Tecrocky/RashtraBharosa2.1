import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Scale, ShieldCheck, CheckCircle2, FileText } from "lucide-react";
import AboutSubnav from "@/components/about/AboutSubnav";
import PageHeader from "@/components/PageHeader";
import MetaTags from "@/components/MetaTags";

const CorporateGovernance: React.FC = () => {
  return (
    <div className="bg-white text-slate-800 font-sans antialiased min-h-screen">
      <MetaTags
        title="Corporate Governance | Rashtra Bharosa Group"
        description="Fiduciary responsibility, statutory compliance, and ethical charters of Rashtra Bharosa Group."
        url="https://www.rashtrabharosagroup.com/about/corporate-governance"
      />

      <PageHeader
        badge="Governance & Ethics"
        title="Corporate Governance & Ethics Charter"
        description="Statutory compliance, independent board committees, and ethical operational standards across the conglomerate."
        breadcrumbs={[{ label: "About Us", path: "/about" }, { label: "Governance" }]}
      />

      <AboutSubnav />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        
        {/* Core Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <Scale className="text-brand-blue" size={24} />
            <h3 className="text-base font-bold text-slate-900">Board Independence</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Clear separation between shareholder promoter leadership and independent board committees overseeing audit, nomination, and remuneration.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <ShieldCheck className="text-brand-blue" size={24} />
            <h3 className="text-base font-bold text-slate-900">Statutory Compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Strict adherence to Indian Companies Act 2013, DGMS safety norms in mining, Ministry of Environment guidelines, and clinical healthcare standards.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
            <FileText className="text-brand-blue" size={24} />
            <h3 className="text-base font-bold text-slate-900">Fiduciary Transparency</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Arm's-length commercial dealings, transparent vendor procurement tenders, and rigorous internal audit controls.
            </p>
          </div>
        </section>

        {/* Narrative & Committees */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block">
              Governance Framework
            </span>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Institutional Accountability Across Verticals
            </h2>
            <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
              <p>
                Rashtra Bharosa Group operates under a centralized governance architecture designed to safeguard long-term stakeholder trust while enabling entrepreneurial autonomy within each subsidiary.
              </p>
              <p>
                The Board of Directors functions as the primary fiduciary steward, reviewing macro capital allocations, environmental sustainability scores, legal compliance, and executive remuneration.
              </p>
              <p>
                Specialized standing committees meet regularly to audit subsidiary financials, evaluate enterprise risks in extractive industries, and uphold zero-tolerance anti-corruption policies.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-slate-50 p-6 rounded-xl border border-slate-200 space-y-4">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Standing Board Committees
            </h3>
            <ul className="space-y-3 text-xs text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Audit & Financial Oversight Committee</strong>
                  Independent review of internal controls, statutory audits, and capital deployment.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Nomination & Remuneration Committee</strong>
                  Executive officer appraisals, succession planning, and board diversity.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Safety, Health & Environmental Committee</strong>
                  Zero-harm mandates across mining, EPC construction sites, and medical clinics.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-slate-900">Ethics & Whistleblower Secretariat</strong>
                  Direct independent confidential reporting line for governance and statutory concerns.
                </div>
              </li>
            </ul>
          </div>
        </section>

      </main>
    </div>
  );
};

export default CorporateGovernance;
