import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, CheckCircle, Send, AlertCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MetaTags from "@/components/MetaTags";
import { Button } from "@/components/ui/button";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    department: "General Enquiry",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-white text-slate-800 font-sans antialiased min-h-screen">
      <MetaTags
        title="Contact Us | Rashtra Bharosa Group"
        description="Connect with Rashtra Bharosa Group Corporate Secretariat, investor relations, media, and procurement departments."
        url="https://www.rashtrabharosagroup.com/contact"
      />

      <PageHeader
        badge="Connect With Us"
        title="Contact Corporate Secretariat"
        description="Reach our corporate headquarters in Bhubaneswar, Odisha for official enquiries, partnerships, and procurement."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left: Office Information */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand-blue uppercase tracking-widest block">
                Headquarters
              </span>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Rashtra Bharosa Group Limited
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Official corporate registry and apex management secretariat.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="text-[#041633] shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="block text-slate-900 font-semibold">Registered Corporate Office</strong>
                  <span className="text-slate-600 leading-relaxed block mt-0.5">
                    B1/1-6, Bhimpur, Forest Park,<br />
                    Bhubaneswar, Khordha, Odisha — 751009, India
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-200">
                <Mail className="text-[#041633] shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="block text-slate-900 font-semibold">Official Correspondence</strong>
                  <a
                    href="mailto:info@rashtrabharosagroup.com"
                    className="text-[#041633] hover:text-brand-gold font-medium block mt-0.5"
                  >
                    info@rashtrabharosagroup.com
                  </a>
                  <a
                    href="mailto:management@rashtrabharosagroup.com"
                    className="text-slate-500 hover:text-[#041633] text-xs block"
                  >
                    management@rashtrabharosagroup.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-200">
                <Phone className="text-[#041633] shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="block text-slate-900 font-semibold">Secretariat Desk</strong>
                  <a
                    href="tel:+911169270434"
                    className="text-[#041633] hover:text-brand-gold font-bold text-sm block mt-0.5"
                  >
                    +91 11 6927 0434
                  </a>
                  <span className="text-slate-500 text-xs block mt-0.5">
                    Monday to Friday: 09:30 AM – 06:00 PM IST
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                Direct Department Portals
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#041633]">
                <Link to="/tenders" className="hover:text-brand-gold">→ Tenders & NITs</Link>
                <Link to="/careers" className="hover:text-brand-gold">→ Careers Desk</Link>
                <Link to="/media" className="hover:text-brand-gold">→ Press Centre</Link>
                <Link to="/partners" className="hover:text-brand-gold">→ Partnerships</Link>
              </div>
            </div>
          </div>

          {/* Right: Clean Standard Contact Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Send an Official Enquiry</h3>
            <p className="text-xs text-slate-500 mb-6">
              Please provide verified contact information to receive direct correspondence from the corporate secretariat.
            </p>

            {submitted ? (
              <div className="p-8 text-center bg-emerald-50 border border-emerald-200 rounded-xl space-y-3">
                <CheckCircle className="text-emerald-600 mx-auto" size={32} />
                <h4 className="text-base font-bold text-slate-900">Enquiry Dispatched Successfully</h4>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Thank you for contacting Rashtra Bharosa Group. Your correspondence has been logged and routed to the designated secretariat desk.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 bg-slate-900 text-white text-xs font-bold uppercase rounded-lg hover:bg-slate-800"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Subransu Mohanty"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#041633]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Corporate Email *</label>
                    <input
                      type="email"
                      required
                      placeholder="name@enterprise.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#041633]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Phone / Mobile</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#041633]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-slate-700">Organization / Enterprise</label>
                    <input
                      type="text"
                      placeholder="Company name"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#041633]"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Department / Reason *</label>
                  <select
                    value={formData.department}
                    onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#041633]"
                  >
                    <option>General Corporate Enquiry</option>
                    <option>Procurement & Tenders</option>
                    <option>Partnership & Joint Ventures</option>
                    <option>Investor & Treasury Relations</option>
                    <option>Media & Communications</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-slate-700">Detailed Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Please specify your proposal, enquiry scope, or agenda..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-[#041633]"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#041633] hover:bg-[#062B63] text-white py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg shadow-sm"
                >
                  <Send size={14} className="mr-2" />
                  Dispatch Enquiry to Secretariat
                </Button>
              </form>
            )}
          </div>

        </div>

      </main>
    </div>
  );
};

export default Contact;
