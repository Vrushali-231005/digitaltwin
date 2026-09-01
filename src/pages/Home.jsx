import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SECTORS, SECTOR_CATEGORIES, CASE_STUDIES } from '../constants';
import { 
  Globe, 
  Network, 
  Plane, 
  Anchor, 
  ShoppingBag, 
  Heart, 
  Cpu, 
  Layers, 
  Flame, 
  Droplet, 
  Wind, 
  Zap, 
  LayoutGrid, 
  Building2, 
  Building,
  PlayCircle,
  ArrowRight,
  ChevronRight,
  Check,
  Settings,
  Users,
  Play,
  Square
} from 'lucide-react';

// Helper to return SVGs for Sector Cards
function SectorIcon({ name, className = "w-5 h-5 text-blue-500" }) {
  const iconMap = {
    Globe,
    Bridge: Network,
    Plane,
    Anchor,
    ShoppingBag,
    Heart,
    Cpu,
    Layers,
    Flame,
    Droplet,
    Wind,
    Zap
  };
  const Icon = iconMap[name] || Globe;
  return <Icon className={className} />;
}

// Helper to return Category tab Icons
function CategoryIcon({ type }) {
  const iconMap = {
    all: LayoutGrid,
    infrastructure: Building2,
    'smart-facilities': Building,
    utilities: Zap
  };
  const Icon = iconMap[type];
  if (!Icon) return null;
  return <Icon className="w-4 h-4 mr-2" />;
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Filter sectors
  const filteredSectors = activeCategory === 'all'
    ? SECTORS
    : SECTORS.filter(s => s.category === activeCategory);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen relative font-sans">

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] md:min-h-[720px] lg:min-h-[820px] xl:min-h-[880px] pt-28 pb-16 md:pt-36 md:pb-24 lg:py-0 flex items-center overflow-hidden bg-slate-50">
        {/* Full Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/home/hero.webp"
            alt="Digital Twin Platform"
            className="w-full h-full object-cover object-right select-none pointer-events-none"
          />
          {/* Mobile/Tablet Readability Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/85 to-white/40 md:via-white/70 lg:hidden pointer-events-none" />
        </div>

        {/* Hero Content */}
        <div className="w-full max-w-[92%] mx-auto px-6 lg:px-8 relative z-10 py-12 lg:py-24">
          <div className="max-w-xl lg:max-w-[540px] xl:max-w-[620px] space-y-6 text-left animate-fade-in-up">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-50/90 backdrop-blur-sm border border-blue-100 text-blue-600 text-xs font-medium uppercase tracking-wider shadow-sm">
              AI-Powered Digital Twin Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.15] text-slate-950">
              A Living Digital Twin for <span className="text-blue-600">Smarter Decisions.</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-md leading-relaxed font-normal w-[75%]">
              Digital Twin platform connects the physical and digital worlds to monitor, analyze, and optimize operations in real time—driving smarter decisions and better outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-600/20"
              >
                Request a demo
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </a>
              <a
                href="#phases"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl border border-slate-200 bg-white/90 backdrop-blur-sm hover:bg-white active:bg-slate-100 text-slate-800 font-semibold text-sm transition-all duration-200 shadow-sm"
              >
                See how it works
                <PlayCircle className="w-5 h-5 text-blue-600" strokeWidth={2.2} />
              </a>
            </div>
            <p className="text-xs text-slate-400 pt-2 font-medium">Trusted by industry leaders worldwide</p>
          </div>
        </div>
      </section>

      {/* 2. INDUSTRIES SECTION */}
      <section id="explore" className="relative py-24 border-t border-slate-100 bg-white" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 800px' }}>
        <div className="max-w-[92%] mx-auto px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
              Industries
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight">
              Transform Any Environment Into an Intelligent Ecosystem.
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Visualize, monitor, and optimize operations across the physical and digital worlds with immersive <span className="text-blue-600 font-semibold">3D digital</span> twins tailored to your industry.
            </p>
          </div>

          {/* Filtering Pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {SECTOR_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center px-5 py-3 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 border cursor-pointer ${activeCategory === cat.id
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/15'
                  : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-50'
                  }`}
              >
                <CategoryIcon type={cat.id} />
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sectors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredSectors.map((sector) => (
              <div
                key={sector.id}
                className="group relative h-[380px] rounded-2xl border border-slate-100 bg-slate-950 overflow-hidden hover:border-slate-300 transition-all duration-300 hover:scale-[1.01] hover:shadow-xl hover:shadow-slate-200/40 flex flex-col justify-end p-6"
              >
                <img
                  src={sector.image}
                  alt={sector.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-80 transition-opacity duration-300 select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-transparent" />
                <div className="relative z-10 space-y-4 text-left">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                    <SectorIcon name={sector.iconName} className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white tracking-tight">{sector.title}</h3>
                  <p className="text-slate-300 text-xs leading-relaxed line-clamp-3">
                    {sector.shortDesc}
                  </p>
                  <div className="pt-2 border-t border-slate-900">
                    <Link
                      to={`/sector/${sector.id}`}
                      className="inline-flex items-center gap-1.5 text-xs text-blue-400 group-hover:text-blue-300 font-semibold transition-colors"
                    >
                      Explore Twin
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-16 p-8 rounded-2xl border border-slate-200/60 bg-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                <LayoutGrid className="w-6 h-6" strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">One Platform. Limitless Possibilities.</h3>
                <p className="text-slate-550 text-xs sm:text-sm">Connect all your assets, systems, and operations in one intelligent digital twin platform.</p>
              </div>
            </div>
            <a
              href="#phases"
              className="px-6 py-3 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 font-bold text-sm transition-colors shadow-sm cursor-pointer"
            >
              See Platform Overview &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* 3. PHASE SECTION (Scrolling Stacking Transition) */}
      <section id="phases" className="relative" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 1200px' }}>
        {/* Phase 01 — The Scan */}
        <div
          className="md:sticky md:top-[64px] z-10 bg-[#EDF3FC] py-20 lg:py-28"
        >
          <div className="max-w-[92%] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-blue-600 font-bold text-sm tracking-wider block">Phase 01</span>
              <h3 className="text-3xl lg:text-4xl font-semibold text-slate-900 leading-tight">The Scan.</h3>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-md">
                We utilize military-grade LiDAR and high-resolution photogrammetry to capture every millimeter of your facility. Our scanning process is non-intrusive, creating a dense point-cloud that serves as the immutable foundation of your digital ecosystem.
              </p>
              <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-500 transition-colors">
                Technical Specs &rarr;
              </a>
            </div>
            <div className="lg:col-span-6 h-[320px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/Images/home/Phase1.webp"
                alt="Point Cloud Wireframe Corridor"
                loading="lazy"
                className="w-full h-full object-cover filter saturate-150 contrast-125"
              />
            </div>
          </div>
        </div>

        {/* Phase 02 — The Twin (merged color card) */}
        <div className="md:sticky md:top-[96px] z-20 bg-[#EDF3FC] py-16 lg:py-20">
          <div className="max-w-[92%] mx-auto px-6 lg:px-8">
            <div
              className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl text-white"
              style={{ backgroundColor: '#5f7595' }}
            >
              <div className="lg:col-span-6 h-[280px] lg:h-auto">
                <img
                  src="/Images/home/Phase2.webp"
                  alt="3D Building Model rendering"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-6 text-left">
                <span className="text-white/80 font-bold text-sm tracking-wider block">Phase 02</span>
                <h3 className="text-3xl lg:text-4xl font-semibold leading-tight">The Twin.</h3>
                <p className="text-slate-100 text-sm sm:text-base leading-relaxed max-w-sm">
                  Beyond a static model, the Twin is a living breathing organism. It integrates with your existing IoT sensors to display real-time data overlays—from temperature fluctuations to current occupancy—all within a seamless, interactive 3D web interface.
                </p>
                <a
                  href="#contact"
                  className="inline-block w-fit px-6 py-3 rounded-lg bg-white text-slate-800 hover:bg-slate-50 font-bold text-sm transition-all"
                >
                  Launch Interface
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Phase 03 — The Insights */}
        <div className="md:sticky md:top-[128px] z-30 bg-[#EDF3FC] py-20 lg:py-28">
          <div className="max-w-[92%] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <span className="text-blue-600 font-bold text-sm tracking-wider block">Phase 03</span>
              <h3 className="text-3xl lg:text-4xl font-semibold text-slate-900 leading-tight">The Insights.</h3>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-md">
                Translate spatial data into business growth. Our proprietary analytics engine identifies "cold zones" in your layout, predicts future energy consumption based on weather patterns, and optimizes tenant placement through simulated traffic routing.
              </p>
              <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-500 transition-colors">
                ROI Calculator &rarr;
              </a>
            </div>
            <div className="lg:col-span-6 h-[320px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl bg-[#0B0F1A]">
              <img
                src="/Images/home/Phase3.webp"
                alt="Mega Mall and Mixed-Use operations dashboard"
                loading="lazy"
                className="w-full h-full object-cover opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY INDUSTRY LEADERS SECTION (Dark Theme) */}
      <section id="roi" className="relative py-24 bg-[#0D0D0D] text-white overflow-hidden" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-[92%] mx-auto px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider">
              Why Digital Twin
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
              Why Industry Leaders Invest in <span className="text-[#8EB2FF]">Digital Twins</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Digital twins drive better outcomes for operations, people, and the planet through data-driven insights.
            </p>
          </div>

          {/* Two-Column ROI Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {/* Card 1: Efficiency */}
            <div className="rounded-2xl border border-slate-800 bg-[#101111]/55 p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/2 h-[200px] rounded-xl overflow-hidden border border-slate-800">
                <img
                  src="/Images/home/WhyImg1.webp"
                  alt="Operational Efficiency mesh model"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-4 text-left">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Settings className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Increase Operational Efficiency</h3>
                <ul className="space-y-2 text-slate-350 text-xs sm:text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500 shrink-0" strokeWidth={3} />
                    <span>Real-time visibility</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500 shrink-0" strokeWidth={3} />
                    <span>Predictive maintenance</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500 shrink-0" strokeWidth={3} />
                    <span>Faster decision making</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Customer Experience */}
            <div className="rounded-2xl border border-slate-800 bg-[#101111]/55 p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-center">
              <div className="w-full md:w-1/2 h-[200px] rounded-xl overflow-hidden border border-slate-800">
                <img
                  src="/Images/home/WhyImg2.webp"
                  alt="Shoppers optimized customer experience path"
                  loading="lazy"
                  className="w-full h-full object-cover opacity-80"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-4 text-left">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Optimize Customer Experience</h3>
                <ul className="space-y-2 text-slate-350 text-xs sm:text-sm">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500 shrink-0" strokeWidth={3} />
                    <span>Better store placement</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500 shrink-0" strokeWidth={3} />
                    <span>Queue optimization</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500 shrink-0" strokeWidth={3} />
                    <span>Improved engagement</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Four Metrics Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4">
            {[
              ["30%", "Faster Decisions"],
              ["25%", "Lower Op Costs"],
              ["40%", "Resource Util."],
              ["24/7", "Real-time Mon."],
            ].map(([stat, label]) => (
              <div key={label} className="rounded-xl border border-slate-800 py-8 px-4 text-center space-y-1">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-medium text-white tracking-tight">{stat}</div>
                <div className="text-[15px] uppercase text-[#9C9C9D] font-medium tracking-wider">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. NEW SECTION: SPECIAL REPORT // SIMULATION LAB 08 (Interactive Showcase) */}
      <section className="relative py-24 text-white overflow-hidden" style={{ backgroundColor: '#61779B', contentVisibility: 'auto', containIntrinsicSize: '0 800px' }}>
        <div className="max-w-[92%] mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="border-b border-white/20 pb-4 mb-10 text-left">
            <span className="text-[20px] font-medium uppercase tracking-[0.25em] text-white/90">
              Special Report // Simulation Lab 08
            </span>
          </div>

          {/* Interactive Simulation Frame */}
          <div className="relative rounded-3xl border border-white/10 overflow-hidden shadow-2xl aspect-[16/10] mb-12 bg-slate-950 group">
            <img
              src="/images/platform/5.webp"
              alt="Grand Avenue Mall 3D mesh model"
              loading="lazy"
              className={`w-full h-full object-cover select-none transition-all duration-700 ${isSimulating ? 'scale-105 brightness-[0.7] saturate-[0.8]' : 'scale-100 brightness-[0.9]'
                }`}
            />
            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

            {/* Scanlines / Laser Pings active state animation overlay */}
            {isSimulating && (
              <>
                {/* Horizontal scanline sweeping */}
                <div className="absolute inset-x-0 top-0 h-0.5 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,1)] opacity-70 animate-[bounce_4s_infinite_linear]" />
                {/* HUD data stream coordinates overlay */}
                <div className="absolute top-8 left-8 font-mono text-[9px] text-emerald-400 space-y-1 select-none text-left">
                  <div>LATENCY: 42ms</div>
                  <div>SENSORS: 482 CONNECTED</div>
                  <div>ZONES: 12 OK // 0 ANOMALIES</div>
                  <div className="animate-pulse text-blue-400">SYNCING LIVE TELEMETRY PATHS...</div>
                </div>
                {/* Animated points on building */}
                <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-blue-500 animate-ping" />
                <div className="absolute top-1/2 left-2/3 w-3 h-3 rounded-full bg-cyan-400 animate-ping delay-200" />
                <div className="absolute top-1/3 left-3/4 w-3 h-3 rounded-full bg-emerald-400 animate-ping delay-500" />
              </>
            )}

            {/* Center Initialize button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                onClick={() => setIsSimulating(!isSimulating)}
                className="w-20 h-20 rounded-full border border-white/30 bg-white/10 backdrop-blur-md flex items-center justify-center transition-all duration-300 hover:scale-110 hover:bg-white/20 hover:border-white focus:outline-none cursor-pointer"
              >
                {isSimulating ? (
                  <Square className="w-8 h-8 text-white" />
                ) : (
                  <Play className="w-8 h-8 text-white translate-x-0.5" />
                )}
              </button>
            </div>

            {/* Simulation Label at the bottom */}
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className="absolute bottom-10 inset-x-0 mx-auto w-fit text-[12px] font-bold tracking-[0.2em] text-white uppercase hover:tracking-[0.25em] transition-all cursor-pointer focus:outline-none z-10"
            >
              {isSimulating ? 'SIMULATION ACTIVE' : 'INITIALIZE SIMULATION'}
            </button>

            {/* Branding Overlay */}
            <div className="absolute bottom-6 left-6 font-bold tracking-tight text-white/50 text-xs">
              GRAND AVENUE MALL
            </div>
          </div>

          {/* Three Feature Columns below */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="space-y-3 pt-6 border-t border-white/20">
              <h4 className="text-sm font-medium tracking-wider uppercase text-white">Spatial Integrity</h4>
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed font-light">
                The accuracy of the mall's digital representation is verified against 120,000 ground-truth laser points per square meter.
              </p>
            </div>
            <div className="space-y-3 pt-6 border-t border-white/20">
              <h4 className="text-sm font-medium tracking-wider uppercase text-white">Revenue Modeling</h4>
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed font-light">
                Using simulation data to forecast how architectural changes (like a new atrium) impact long-term tenant sales velocity.
              </p>
            </div>
            <div className="space-y-3 pt-6 border-t border-white/20">
              <h4 className="text-sm font-medium tracking-wider uppercase text-white">Asset Lifespan</h4>
              <p className="text-white/80 text-xs sm:text-sm leading-relaxed font-light">
                Predictive maintenance scheduling integrated directly into the 3D model environment, reducing operational downtime by 14%.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* 6. UPDATED CASE STUDIES GRID SECTION */}
      <section id="case-studies" className="relative py-24 bg-[#0a0f1d] border-t border-slate-900 text-white" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 600px' }}>
        <div className="max-w-[92%] mx-auto px-6 lg:px-8">

          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="inline-block px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-semibold uppercase tracking-wider animate-pulse-slow">
              Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight text-white">
              How Organizations Are Transforming Operations with <span className="text-blue-500">Digital Twins</span>
            </h2>
            <p className="text-slate-450 text-sm sm:text-base leading-relaxed">
              See how organizations use digital twins to improve operations, planning, and customer experiences.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study) => (
              <div
                key={study.id}
                className="group relative h-[480px] rounded-3xl border border-slate-800 bg-[#0f172a]/40 overflow-hidden flex flex-col justify-end p-8 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1.5 shadow-xl shadow-black/10"
              >
                {/* Background Image */}
                <img
                  src={study.image}
                  alt={study.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-550 select-none"
                />
                {/* Vigilette Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />

                {/* Content Overlay */}
                <div className="relative z-10 space-y-4 text-left">
                  <h3 className="text-xl font-bold text-white tracking-tight">{study.title}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {study.shortDesc}
                  </p>

                  {/* Bullet Checklist */}
                  <ul className="space-y-2.5 pt-2 border-t border-slate-800 text-slate-300 text-xs sm:text-sm">
                    {study.checkmarks.map((point, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" strokeWidth={3} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      to={`/case-study/${study.id}`}
                      className="inline-flex items-center gap-1.5 text-xs text-blue-400 group-hover:text-blue-300 font-bold transition-colors"
                    >
                      View Case Study
                      <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" strokeWidth={2.5} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. NEWSLETTER / EMAIL BLUEPRINT SECTION */}
      <section id="contact" className="relative py-24 bg-white text-slate-950 overflow-hidden border-t border-slate-200" style={{ contentVisibility: 'auto', containIntrinsicSize: '0 400px' }}>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#fff_80%,transparent_100%)] pointer-events-none z-0" />
        <div className="max-w-[92%] mx-auto px-6 lg:px-8 text-center relative z-10 space-y-8">
          <span className="inline-block px-3 py-1 rounded bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider">
            Contact Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Get Started with Digital Twin
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Ready to automate your all manual operations with AI? Book a live demo call with our experts today.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto pt-2">
            <input
              type="email"
              placeholder="Enter your professional email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow px-5 py-4 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 text-slate-900 font-medium placeholder-slate-400 bg-white"
              required
            />
            <button
              type="submit"
              className="px-6 py-4 rounded-full bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold tracking-wide transition-all duration-200 shadow-lg shadow-blue-600/15 cursor-pointer"
            >
              Request Access
            </button>
          </form>

          {subscribed && (
            <p className="text-emerald-600 text-sm font-bold animate-pulse">
              ✓ Request received! Check your inbox shortly.
            </p>
          )}
          <p className="text-slate-400 text-xs">
            By clicking Sign Up you're confirming that you agree with our{" "}
            <a href="/#terms" className="underline hover:text-slate-600">Terms and Conditions.</a>
          </p>
        </div>
      </section>

    </div>
  );
}
