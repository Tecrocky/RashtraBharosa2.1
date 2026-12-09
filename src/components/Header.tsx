import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Search,
  Building2,
  Globe,
  FolderKanban,
  Sparkles,
  Handshake,
  Mail,
  FileText,
  Users,
  Newspaper,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";

interface NavDropdownItem {
  name: string;
  desc?: string;
  path: string;
  isExternal?: boolean;
}

const aboutLinks: NavDropdownItem[] = [
  { name: "Group Overview & Heritage", desc: "Foundational charter & sovereign ethos", path: "/about" },
  { name: "Group Holdings Structure", desc: "Institutional vertical architecture", path: "/about/group-structure" },
  { name: "Corporate Governance", desc: "Board oversight & ethics charter", path: "/about/corporate-governance" },
  { name: "Strategic Journey", desc: "Milestones and roadmap", path: "/about/strategic-journey" },
  { name: "Office of the Founder", desc: "Subransu Mohanty (Founder & Promoter)", path: "/about/founder" },
  { name: "Office of the Chairman", desc: "Vikramaditya Singh Rathore", path: "/about/chairman" },
  { name: "Office of the Group CEO", desc: "Prinseesh Yashraj Pratap", path: "/about/ceo" },
  { name: "Leadership Directory", desc: "Board, promoter & executive secretariat", path: "/about/leadership" },
];

const businessLinks: NavDropdownItem[] = [
  { name: "RashBhar Mining", desc: "Natural resources & bulk minerals", path: "/ventures/mining" },
  { name: "Innovex Construction", desc: "Heavy EPC & civil infrastructure", path: "/ventures/infrastructure" },
  { name: "RashBhar Health Care", desc: "Cardiology & clinical infra", path: "/ventures/healthcare" },
  { name: "RashBhar Technology", desc: "Enterprise AI & sovereign deep-tech", path: "/ventures/technology" },
  { name: "RashBhar Soil & Soul", desc: "AgriGel™ & crop science", path: "/ventures/agriculture" },
  { name: "RashBhar Real Estate", desc: "Grade-A urban developments", path: "/ventures/real-estate" },
  { name: "Royal Birds Group", desc: "Capital & strategic treasury", path: "/ventures/investments" },
  { name: "Saesha Industrial Enterprises", desc: "Heavy equipment & fleet logistics", path: "/ventures/saesha" },
];

const portalLinks: NavDropdownItem[] = [
  { name: "Tenders & Procurement", desc: "Active NITs & national bids", path: "/tenders" },
  { name: "Vendor Registration", desc: "Contractor & supplier empanelment", path: "/tenders?tab=register" },
  { name: "Executive Careers", desc: "Leadership & engineering openings", path: "/careers" },
  { name: "Press & Media Centre", desc: "Official dispatches & coverage", path: "/media" },
];

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (name: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
    setActiveDropdown(name);
  };

  const handleMouseLeave = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] w-full bg-[#030e22]/90 backdrop-blur-md border-b border-white/10 shadow-lg transition-all duration-200">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Brand Wordmark & Emblem */}
        <Link
          to="/"
          className="flex items-center gap-3 group shrink-0"
          aria-label="Rashtra Bharosa Group Home"
        >
          <img
            src={logo}
            alt="Rashtra Bharosa Group"
            className="h-9 w-9 object-contain drop-shadow transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="text-white font-bold text-sm sm:text-base tracking-tight leading-none group-hover:text-brand-gold transition-colors">
              Rashtra Bharosa Group
            </span>
            <span className="text-brand-gold text-[9px] font-semibold tracking-[0.16em] uppercase mt-1">
              Rooted in Trust, Rising with Bharat
            </span>
          </div>
        </Link>

        {/* Clean Enterprise Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-white/90">
          
          {/* 1. About Us (Dropdown) */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("about")}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to="/about"
              className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:text-brand-gold hover:bg-white/[0.06] transition-colors ${
                location.pathname.startsWith("/about") ? "text-brand-gold bg-white/10" : ""
              }`}
            >
              <span>About Us</span>
              <ChevronDown size={13} className="text-white/60 group-hover:text-brand-gold" />
            </Link>

            {activeDropdown === "about" && (
              <div className="absolute top-full left-0 mt-1.5 w-72 bg-[#041633] border border-white/15 rounded-xl shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-2xl">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b border-white/10 mb-1">
                  Conglomerate Profile
                </div>
                {aboutLinks.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.path}
                    className="block px-3 py-2 rounded-lg hover:bg-white/[0.08] transition-colors group"
                  >
                    <div className="text-white text-xs font-semibold group-hover:text-brand-gold transition-colors">
                      {item.name}
                    </div>
                    {item.desc && (
                      <div className="text-[10px] text-slate-400 group-hover:text-slate-300 normal-case font-normal mt-0.5">
                        {item.desc}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 2. Businesses (Dropdown) */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("businesses")}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              to="/businesses"
              className={`flex items-center gap-1 px-3 py-2 rounded-lg hover:text-brand-gold hover:bg-white/[0.06] transition-colors ${
                location.pathname.startsWith("/businesses") || location.pathname.startsWith("/ventures")
                  ? "text-brand-gold bg-white/10"
                  : ""
              }`}
            >
              <span>Businesses</span>
              <ChevronDown size={13} className="text-white/60 group-hover:text-brand-gold" />
            </Link>

            {activeDropdown === "businesses" && (
              <div className="absolute top-full left-0 mt-1.5 w-80 bg-[#041633] border border-white/15 rounded-xl shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-2xl">
                <div className="flex items-center justify-between px-3 py-1.5 border-b border-white/10 mb-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Operating Portfolio
                  </span>
                  <Link
                    to="/businesses"
                    className="text-[10px] font-bold text-brand-gold hover:underline"
                  >
                    View All →
                  </Link>
                </div>
                {businessLinks.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.path}
                    className="block px-3 py-2 rounded-lg hover:bg-white/[0.08] transition-colors group"
                  >
                    <div className="text-white text-xs font-semibold group-hover:text-brand-gold transition-colors flex items-center justify-between">
                      <span>{item.name}</span>
                    </div>
                    {item.desc && (
                      <div className="text-[10px] text-slate-400 group-hover:text-slate-300 normal-case font-normal mt-0.5">
                        {item.desc}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 3. Projects */}
          <Link
            to="/projects"
            className={`px-3 py-2 rounded-lg hover:text-brand-gold hover:bg-white/[0.06] transition-colors ${
              location.pathname.startsWith("/projects") ? "text-brand-gold bg-white/10" : ""
            }`}
          >
            Projects
          </Link>

          {/* 4. Innovation */}
          <Link
            to="/innovation"
            className={`px-3 py-2 rounded-lg hover:text-brand-gold hover:bg-white/[0.06] transition-colors ${
              location.pathname.startsWith("/innovation") ? "text-brand-gold bg-white/10" : ""
            }`}
          >
            Innovation
          </Link>

          {/* 5. Partners */}
          <Link
            to="/partners"
            className={`px-3 py-2 rounded-lg hover:text-brand-gold hover:bg-white/[0.06] transition-colors ${
              location.pathname.startsWith("/partners") ? "text-brand-gold bg-white/10" : ""
            }`}
          >
            Partners
          </Link>

          {/* 6. Portals Dropdown (Dedicated & Disconnected from Core Conglomerate Nav) */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter("portals")}
            onMouseLeave={handleMouseLeave}
          >
            <button
              className="flex items-center gap-1 px-3 py-2 rounded-lg text-brand-gold hover:bg-brand-gold/15 transition-colors font-bold uppercase tracking-wider"
              aria-label="Public Portals"
            >
              <span>Portals</span>
              <ChevronDown size={13} className="text-brand-gold" />
            </button>

            {activeDropdown === "portals" && (
              <div className="absolute top-full right-0 mt-1.5 w-72 bg-[#041633] border border-brand-gold/30 rounded-xl shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-2xl">
                <div className="px-3 py-1.5 text-[10px] font-bold text-brand-gold uppercase tracking-widest border-b border-white/10 mb-1">
                  Public Enterprise Portals
                </div>
                {portalLinks.map((item, idx) => (
                  <Link
                    key={idx}
                    to={item.path}
                    className="block px-3 py-2 rounded-lg hover:bg-white/[0.08] transition-colors group"
                  >
                    <div className="text-white text-xs font-semibold group-hover:text-brand-gold transition-colors flex items-center justify-between">
                      <span>{item.name}</span>
                      <ArrowUpRight size={12} className="opacity-60 group-hover:opacity-100" />
                    </div>
                    {item.desc && (
                      <div className="text-[10px] text-slate-400 group-hover:text-slate-300 normal-case font-normal mt-0.5">
                        {item.desc}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button
            asChild
            className="bg-brand-gold hover:bg-brand-richgold text-[#041633] px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg shadow transition-all"
          >
            <Link to="/contact">Contact</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Clean Mobile Linear Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#030e22] border-t border-white/10 px-5 py-6 space-y-4 max-h-[85vh] overflow-y-auto">
          <div className="space-y-1 pb-4 border-b border-white/10 text-xs font-semibold uppercase tracking-wider text-white">
            <Link
              to="/about"
              className="block py-2 hover:text-brand-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              to="/businesses"
              className="block py-2 hover:text-brand-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Businesses
            </Link>
            <Link
              to="/projects"
              className="block py-2 hover:text-brand-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </Link>
            <Link
              to="/innovation"
              className="block py-2 hover:text-brand-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Innovation
            </Link>
            <Link
              to="/partners"
              className="block py-2 hover:text-brand-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              Partners
            </Link>
          </div>

          {/* Portals Group on Mobile */}
          <div className="space-y-2 pt-2">
            <div className="text-[10px] font-bold text-brand-gold uppercase tracking-widest">
              Dedicated Portals
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <Link
                to="/tenders"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white hover:border-brand-gold/50 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Tenders & NITs
              </Link>
              <Link
                to="/tenders?tab=register"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white hover:border-brand-gold/50 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Vendor Reg.
              </Link>
              <Link
                to="/careers"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white hover:border-brand-gold/50 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Careers
              </Link>
              <Link
                to="/media"
                className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-white hover:border-brand-gold/50 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Press & Media
              </Link>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10">
            <Button
              asChild
              className="w-full bg-brand-gold hover:bg-brand-richgold text-[#041633] text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg"
            >
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
                Contact Secretariat
              </Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
