import React, { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import ScrollToTop from "./components/ScrollToTop";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";
import { getActiveSubdomain } from "./lib/subdomainRouter";

// Lightweight loading fallback for lazy-loaded portals
const PageLoader = () => (
  <div className="min-h-screen bg-[#FCFDFE] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-slate-300 border-t-[#041633] rounded-full animate-spin" />
  </div>
);

// --- Core Fast Corporate Routes (Always Ready) ---
import Home from "./pages/Home";
import About from "./pages/About";
import Businesses from "./pages/Businesses";

// --- Heavy Dedicated Portals (Code-Split with React.lazy) ---
// These large files (~400KB JS) are NEVER downloaded until specifically requested or on their subdomain!
const Tenders = lazy(() => import("./pages/Tenders"));
const TenderDetail = lazy(() => import("./pages/TenderDetail"));
const Careers = lazy(() => import("./pages/Careers"));
const MediaCentre = lazy(() => import("./pages/MediaCentre"));
const ArticleDetail = lazy(() => import("./pages/ArticleDetail"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Innovation = lazy(() => import("./pages/Innovation"));
const Contact = lazy(() => import("./pages/Contact"));
const Partners = lazy(() => import("./pages/Partners"));
const Legal = lazy(() => import("./pages/Legal"));
const Investors = lazy(() => import("./pages/Investors"));
const HtmlSitemap = lazy(() => import("./pages/HtmlSitemap"));
const HerLegacy = lazy(() => import("./pages/HerLegacy"));
const NotFound = lazy(() => import("./pages/NotFound"));

// --- About Section (Lazy) ---
const GroupProfile = lazy(() => import("./pages/about/GroupProfile"));
const GroupStructure = lazy(() => import("./pages/about/GroupStructure"));
const CorporateGovernance = lazy(() => import("./pages/about/CorporateGovernance"));
const StrategicJourney = lazy(() => import("./pages/about/StrategicJourney"));
const Founder = lazy(() => import("./pages/about/Founder"));
const Chairman = lazy(() => import("./pages/about/Chairman"));
const CEO = lazy(() => import("./pages/about/CEO"));
const Leadership = lazy(() => import("./pages/about/Leadership"));

// --- Admin Section (Lazy) ---
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const NewsEditor = lazy(() => import("./pages/admin/NewsEditor"));
const MediaEditor = lazy(() => import("./pages/admin/MediaEditor"));
const CoverageEditor = lazy(() => import("./pages/admin/CoverageEditor"));
const CareerEditor = lazy(() => import("./pages/admin/CareerEditor"));
const TenderEditor = lazy(() => import("./pages/admin/TenderEditor"));
const ProjectManager = lazy(() => import("./pages/admin/ProjectManager"));
const VenturesManager = lazy(() => import("./pages/admin/VenturesManager"));
const FormsManager = lazy(() => import("./pages/admin/FormsManager"));
const ArticleEditor = lazy(() => import("./pages/admin/ArticleEditor"));

// --- Venture Pages (Lazy) ---
const MiningOverview = lazy(() => import("./pages/ventures/mining/MiningOverview"));
const MiningMissionValues = lazy(() => import("./pages/ventures/mining/MiningMissionValues"));
const MiningFounder = lazy(() => import("./pages/ventures/mining/MiningFounder"));
const MiningLeadership = lazy(() => import("./pages/ventures/mining/MiningLeadership"));
const MiningCEO = lazy(() => import("./pages/ventures/mining/MiningCEO"));

const InfraOverview = lazy(() => import("./pages/ventures/infrastructure/InfraOverview"));
const InfraMissionValues = lazy(() => import("./pages/ventures/infrastructure/InfraMissionValues"));
const InfraFounder = lazy(() => import("./pages/ventures/infrastructure/InfraFounder"));
const InfraLeadership = lazy(() => import("./pages/ventures/infrastructure/InfraLeadership"));
const InfraCEO = lazy(() => import("./pages/ventures/infrastructure/InfraCEO"));

const HealthcareOverview = lazy(() => import("./pages/ventures/healthcare/HealthcareOverview"));
const HealthcareMissionValues = lazy(() => import("./pages/ventures/healthcare/HealthcareMissionValues"));
const HealthcareFounder = lazy(() => import("./pages/ventures/healthcare/HealthcareFounder"));
const HealthcareLeadership = lazy(() => import("./pages/ventures/healthcare/HealthcareLeadership"));
const HealthcareCEO = lazy(() => import("./pages/ventures/healthcare/HealthcareCEO"));

const TechOverview = lazy(() => import("./pages/ventures/technology/TechOverview"));
const TechMissionValues = lazy(() => import("./pages/ventures/technology/TechMissionValues"));
const TechFounder = lazy(() => import("./pages/ventures/technology/TechFounder"));
const TechLeadership = lazy(() => import("./pages/ventures/technology/TechLeadership"));
const TechCEO = lazy(() => import("./pages/ventures/technology/TechCEO"));

const AgriOverview = lazy(() => import("./pages/ventures/agriculture/AgriOverview"));
const AgriMissionValues = lazy(() => import("./pages/ventures/agriculture/AgriMissionValues"));
const AgriFounder = lazy(() => import("./pages/ventures/agriculture/AgriFounder"));
const AgriLeadership = lazy(() => import("./pages/ventures/agriculture/AgriLeadership"));
const AgriCEO = lazy(() => import("./pages/ventures/agriculture/AgriCEO"));

const RealEstateOverview = lazy(() => import("./pages/ventures/realestate/RealEstateOverview"));
const RealEstateMissionValues = lazy(() => import("./pages/ventures/realestate/RealEstateMissionValues"));
const RealEstateFounder = lazy(() => import("./pages/ventures/realestate/RealEstateFounder"));
const RealEstateLeadership = lazy(() => import("./pages/ventures/realestate/RealEstateLeadership"));
const RealEstateCEO = lazy(() => import("./pages/ventures/realestate/RealEstateCEO"));

const InvestmentsOverview = lazy(() => import("./pages/ventures/investments/InvestmentsOverview"));
const InvestmentsMissionValues = lazy(() => import("./pages/ventures/investments/InvestmentsMissionValues"));
const InvestmentsFounder = lazy(() => import("./pages/ventures/investments/InvestmentsFounder"));
const InvestmentsLeadership = lazy(() => import("./pages/ventures/investments/InvestmentsLeadership"));
const InvestmentsCEO = lazy(() => import("./pages/ventures/investments/InvestmentsCEO"));

const SaeshaOverview = lazy(() => import("./pages/ventures/SaeshaOverview"));

const RashtrAI = lazy(() => import("./pages/rd/RashtrAI"));
const VedRi = lazy(() => import("./pages/rd/VedRi"));
const AgriGel = lazy(() => import("./pages/rd/AgriGel"));

const queryClient = new QueryClient();

const App = () => {
  const activeSubdomain = getActiveSubdomain();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AdminAuthProvider>
          <BrowserRouter>
            <ScrollToTop />
            <Toaster />
            <Sonner />
            <Layout>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* --- SUBDOMAIN PORTAL ROUTING: DEDICATED PORTALS ISOLATED FROM MAIN SITE --- */}
                  {activeSubdomain === "tenders" && (
                    <>
                      <Route path="/" element={<Tenders />} />
                      <Route path="/tenders" element={<Tenders />} />
                      <Route path="/tenders/:id" element={<TenderDetail />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </>
                  )}

                  {activeSubdomain === "careers" && (
                    <>
                      <Route path="/" element={<Careers />} />
                      <Route path="/careers" element={<Careers />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </>
                  )}

                  {activeSubdomain === "media" && (
                    <>
                      <Route path="/" element={<MediaCentre />} />
                      <Route path="/media" element={<MediaCentre />} />
                      <Route path="/media/:id" element={<ArticleDetail />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </>
                  )}

                  {/* --- MAIN CORPORATE CONGLOMERATE ROUTES (DEFAULT) --- */}
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/about/profile" element={<GroupProfile />} />
                  <Route path="/about/corporate-profile" element={<GroupProfile />} />
                  <Route path="/about/group-structure" element={<GroupStructure />} />
                  <Route path="/about/corporate-governance" element={<CorporateGovernance />} />
                  <Route path="/about/strategic-journey" element={<StrategicJourney />} />
                  <Route path="/about/founder" element={<Founder />} />
                  <Route path="/about/chairman" element={<Chairman />} />
                  <Route path="/about/ceo" element={<CEO />} />
                  <Route path="/about/leadership" element={<Leadership />} />

                  {/* Core Portals Accessible as Fallback or Main Links */}
                  <Route path="/businesses" element={<Businesses />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/projects/:id" element={<ProjectDetail />} />
                  <Route path="/innovation" element={<Innovation />} />
                  <Route path="/tenders" element={<Tenders />} />
                  <Route path="/tenders/:id" element={<TenderDetail />} />
                  <Route path="/media" element={<MediaCentre />} />
                  <Route path="/media/:id" element={<ArticleDetail />} />
                  <Route path="/careers" element={<Careers />} />
                  <Route path="/partners" element={<Partners />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/legal" element={<Legal />} />
                  <Route path="/legal/:tab" element={<Legal />} />
                  <Route path="/investors" element={<Investors />} />
                  <Route path="/sitemap" element={<HtmlSitemap />} />
                  <Route path="/her-legacy" element={<HerLegacy />} />

                  {/* Sovereign R&D Routes */}
                  <Route path="/innovation/rashtrai" element={<RashtrAI />} />
                  <Route path="/innovation/ved-ri" element={<VedRi />} />
                  <Route path="/innovation/agrigel" element={<AgriGel />} />
                  <Route path="/rd/rashtrai" element={<RashtrAI />} />
                  <Route path="/rd/ved-ri" element={<VedRi />} />
                  <Route path="/rd/agrigel" element={<AgriGel />} />

                  {/* Admin Protected Routes */}
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/admin" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />
                  <Route path="/admin/dashboard" element={<AdminProtectedRoute><AdminDashboard /></AdminProtectedRoute>} />
                  <Route path="/admin/forms" element={<AdminProtectedRoute><FormsManager /></AdminProtectedRoute>} />
                  <Route path="/admin/news" element={<AdminProtectedRoute><NewsEditor /></AdminProtectedRoute>} />
                  <Route path="/admin/media" element={<AdminProtectedRoute><MediaEditor /></AdminProtectedRoute>} />
                  <Route path="/admin/coverage" element={<AdminProtectedRoute><CoverageEditor /></AdminProtectedRoute>} />
                  <Route path="/admin/careers" element={<AdminProtectedRoute><CareerEditor /></AdminProtectedRoute>} />
                  <Route path="/admin/tenders" element={<AdminProtectedRoute><TenderEditor /></AdminProtectedRoute>} />
                  <Route path="/admin/projects" element={<AdminProtectedRoute><ProjectManager /></AdminProtectedRoute>} />
                  <Route path="/admin/ventures" element={<AdminProtectedRoute><VenturesManager /></AdminProtectedRoute>} />
                  <Route path="/admin/articles/:id" element={<AdminProtectedRoute><ArticleEditor /></AdminProtectedRoute>} />

                  {/* 1. Mining */}
                  <Route path="/ventures/mining" element={<MiningOverview />} />
                  <Route path="/ventures/mining/mission-values" element={<MiningMissionValues />} />
                  <Route path="/ventures/mining/founder" element={<MiningFounder />} />
                  <Route path="/ventures/mining/ceo" element={<MiningCEO />} />
                  <Route path="/ventures/mining/leadership" element={<MiningLeadership />} />
                  <Route path="/businesses/mining" element={<MiningOverview />} />

                  {/* 2. Infrastructure */}
                  <Route path="/ventures/infrastructure" element={<InfraOverview />} />
                  <Route path="/ventures/infrastructure/mission-values" element={<InfraMissionValues />} />
                  <Route path="/ventures/infrastructure/founder" element={<InfraFounder />} />
                  <Route path="/ventures/infrastructure/ceo" element={<InfraCEO />} />
                  <Route path="/ventures/infrastructure/leadership" element={<InfraLeadership />} />
                  <Route path="/businesses/infrastructure" element={<InfraOverview />} />

                  {/* 3. Healthcare */}
                  <Route path="/ventures/healthcare" element={<HealthcareOverview />} />
                  <Route path="/ventures/healthcare/mission-values" element={<HealthcareMissionValues />} />
                  <Route path="/ventures/healthcare/founder" element={<HealthcareFounder />} />
                  <Route path="/ventures/healthcare/ceo" element={<HealthcareCEO />} />
                  <Route path="/ventures/healthcare/leadership" element={<HealthcareLeadership />} />
                  <Route path="/businesses/healthcare" element={<HealthcareOverview />} />

                  {/* 4. Technology */}
                  <Route path="/ventures/technology" element={<TechOverview />} />
                  <Route path="/ventures/technology/mission-values" element={<TechMissionValues />} />
                  <Route path="/ventures/technology/founder" element={<TechFounder />} />
                  <Route path="/ventures/technology/ceo" element={<TechCEO />} />
                  <Route path="/ventures/technology/leadership" element={<TechLeadership />} />
                  <Route path="/businesses/technology" element={<TechOverview />} />

                  {/* 5. Agriculture */}
                  <Route path="/ventures/agriculture" element={<AgriOverview />} />
                  <Route path="/ventures/agriculture/mission-values" element={<AgriMissionValues />} />
                  <Route path="/ventures/agriculture/founder" element={<AgriFounder />} />
                  <Route path="/ventures/agriculture/ceo" element={<AgriCEO />} />
                  <Route path="/ventures/agriculture/leadership" element={<AgriLeadership />} />
                  <Route path="/businesses/agriculture" element={<AgriOverview />} />

                  {/* 6. Real Estate */}
                  <Route path="/ventures/real-estate" element={<RealEstateOverview />} />
                  <Route path="/ventures/real-estate/mission-values" element={<RealEstateMissionValues />} />
                  <Route path="/ventures/real-estate/founder" element={<RealEstateFounder />} />
                  <Route path="/ventures/real-estate/ceo" element={<RealEstateCEO />} />
                  <Route path="/ventures/real-estate/leadership" element={<RealEstateLeadership />} />
                  <Route path="/businesses/real-estate" element={<RealEstateOverview />} />

                  {/* 7. Investments */}
                  <Route path="/ventures/investments" element={<InvestmentsOverview />} />
                  <Route path="/ventures/investments/mission-values" element={<InvestmentsMissionValues />} />
                  <Route path="/ventures/investments/founder" element={<InvestmentsFounder />} />
                  <Route path="/ventures/investments/ceo" element={<InvestmentsCEO />} />
                  <Route path="/ventures/investments/leadership" element={<InvestmentsLeadership />} />
                  <Route path="/businesses/investments" element={<InvestmentsOverview />} />

                  {/* 8. Saesha Industrial Enterprises */}
                  <Route path="/ventures/saesha" element={<SaeshaOverview />} />
                  <Route path="/businesses/saesha" element={<SaeshaOverview />} />

                  {/* 404 Catch-All */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Layout>
          </BrowserRouter>
        </AdminAuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
