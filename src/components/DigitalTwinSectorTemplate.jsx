
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Play, Square } from "lucide-react";

const BRAND_BLUE = "#1656F5";
const BRAND_BLUE_HOVER = "#0F45D6";
const PANEL_BLUE = "#6D7EA6";
const INK = "#12141A";
const MUTED = "#6B7280";
const PAGE_BG = "#F6F9FD";

const BADGE_POSITION_CLASSES = {
  "top-left": "top-6 left-6",
  "top-center": "top-6 left-1/2 -translate-x-1/2",
  "top-right": "top-6 right-6",
  "mid-right": "top-1/2 right-6 -translate-y-1/2",
  "bottom-left": "bottom-6 left-6",
  "bottom-center": "bottom-6 left-1/2 -translate-x-1/2",
  "bottom-right": "bottom-6 right-6",
};

const PHASE_VARIANT_STYLES = {
  light: {
    background: "#FFFFFF",
    titleColor: INK,
    bodyColor: MUTED,
    labelColor: BRAND_BLUE,
    ctaColor: BRAND_BLUE,
  },
  panel: {
    background: PANEL_BLUE,
    titleColor: "#FFFFFF",
    bodyColor: "rgba(255,255,255,0.85)",
    labelColor: "rgba(255,255,255,0.8)",
    ctaColor: "#FFFFFF",
  },
  dark: {
    background: "#0B0F1A",
    titleColor: "#FFFFFF",
    bodyColor: "rgba(255,255,255,0.7)",
    labelColor: "rgba(255,255,255,0.6)",
    ctaColor: "#FFFFFF",
  },
};

export default function DigitalTwinSectorTemplate({
  sectorId,
  eyebrow,
  headlineLines,
  subtext,
  heroImage,
  heroImageAlt,
  heroBadges = [],
  phases = [],
  simulationLabImage,
  simulationLabImageAlt,
  simulationLabLocation,
  simulationComponent,
  onExploreModel,
}) {
  const navigate = useNavigate();

  const handleExploreModel = () => {
    if (onExploreModel) {
      onExploreModel();
    } else if (sectorId) {
      navigate(`/request-demo/${sectorId}`);
    } else {
      navigate("/request-demo");
    }
  };

  return (
    <div className="font-sans" style={{ backgroundColor: PAGE_BG, color: INK }}>
      <HeroSection
        sectorId={sectorId}
        eyebrow={eyebrow}
        headlineLines={headlineLines}
        subtext={subtext}
        heroImage={heroImage}
        heroImageAlt={heroImageAlt}
        heroBadges={heroBadges}
        onExploreModel={handleExploreModel}
      />
      <PhaseStackSection phases={phases} />
      <SimulationLabSection
        image={simulationLabImage}
        imageAlt={simulationLabImageAlt}
        simulationLabLocation={simulationLabLocation}
        simulationComponent={simulationComponent}
      />
      <CTASection sectorId={sectorId} onExploreModel={handleExploreModel} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                 */
/* ------------------------------------------------------------------ */
function HeroSection({
  eyebrow,
  headlineLines,
  subtext,
  heroImage,
  heroImageAlt,
  heroBadges,
  onExploreModel,
}) {
  return (
    <section className="max-w-[92%] mx-auto px-6 pt-32 pb-16 text-center">
      <p
        className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
        style={{ color: BRAND_BLUE }}
      >
        {eyebrow}
      </p>

      <h1
        className="text-[38px] sm:text-5xl md:text-[56px] font-bold leading-[1.1] tracking-tight mb-6 text-slate-900"
      >
        {headlineLines.map((line, idx) => (
          <React.Fragment key={idx}>
            {line}
            {idx < headlineLines.length - 1 && <br className="hidden sm:block" />}
          </React.Fragment>
        ))}
      </h1>

      <p
        className="text-base md:text-lg max-w-xl mx-auto mb-8"
        style={{ color: MUTED }}
      >
        {subtext}
      </p>

      <button
        type="button"
        onClick={onExploreModel}
        className="text-white text-sm font-semibold px-6 py-3 rounded-lg mb-14 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer shadow-md shadow-blue-600/15"
        style={{ backgroundColor: BRAND_BLUE }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = BRAND_BLUE_HOVER)}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = BRAND_BLUE)}
      >
        Explore the Model
      </button>

      <div className="relative rounded-2xl overflow-hidden shadow-xl">
        <img
          src={heroImage}
          alt={heroImageAlt}
          className="w-full h-[380px] sm:h-[440px] md:h-[520px] object-cover"
        />
        {heroBadges.map((badge, index) => (
          <div
            key={index}
            className={`absolute bg-black/60 backdrop-blur-sm text-white text-xs rounded-lg px-4 py-2.5 flex items-center gap-2.5 ${BADGE_POSITION_CLASSES[badge.position] || "top-6 right-6"}`}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
            <span className="text-left leading-tight">
              <span className="block font-semibold">{badge.label}</span>
              <span className="text-white/70">{badge.value}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Phase Stack — sticky/stacking scroll transition                     */
/* ------------------------------------------------------------------ */
function PhaseStackSection({ phases }) {
  // Normalize variations based on fixed layout mapping
  const normalizedPhases = phases.map((phase, idx) => {
    let variant = "light";
    let imagePosition = "right";

    if (idx === 1) {
      variant = "panel";
      imagePosition = "left";
    } else if (idx === 2) {
      variant = "dark";
      imagePosition = "right";
    }

    return {
      ...phase,
      variant,
      imagePosition,
    };
  });

  return (
    <div className="relative">
      {normalizedPhases.map((phase, index) => (
        <div
          key={phase.number}
          className="md:sticky"
          style={{
            top: `${64 + index * 28}px`, // increasing offset = "peek" of card behind
            zIndex: index + 1,
          }}
        >
          <PhaseCard phase={phase} />
        </div>
      ))}
      {/* spacer so the last sticky card has room to fully settle before Simulation Lab */}
      <div className="hidden md:block h-24" />
    </div>
  );
}

function PhaseCard({ phase }) {
  const styles = PHASE_VARIANT_STYLES[phase.variant];
  const imageFirst = phase.imagePosition === "left";

  return (
    <div className="max-w-[92%] mx-auto px-6 pb-6 md:pb-10">
      <div
        className="rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2 min-h-[520px] md:min-h-[600px]"
        style={{ backgroundColor: styles.background }}
      >
        <div
          className={`order-2 ${imageFirst ? "md:order-1" : "md:order-2"}`}
        >
          <img
            src={phase.image}
            alt={phase.imageAlt}
            className="w-full h-[280px] md:h-full object-cover"
          />
        </div>

        <div
          className={`order-1 ${imageFirst ? "md:order-2" : "md:order-1"
            } p-8 sm:p-10 md:p-14 flex flex-col justify-center text-left`}
        >
          <p
            className="text-xs font-semibold tracking-[0.15em] uppercase mb-3"
            style={{ color: styles.labelColor }}
          >
            {phase.label}
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: styles.titleColor }}
          >
            {phase.title}
          </h2>
          <p
            className="text-base leading-relaxed mb-6 max-w-sm"
            style={{ color: styles.bodyColor }}
          >
            {phase.body}
          </p>

          {phase.variant === "panel" ? (
            <button
              type="button"
              className="bg-white text-sm font-semibold px-5 py-2.5 rounded-lg w-fit hover:bg-white/90 transition-colors cursor-pointer"
              style={{ color: INK }}
            >
              {phase.ctaLabel}
            </button>
          ) : (
            <a
              href="#"
              className="text-sm font-semibold hover:underline w-fit"
              style={{ color: styles.ctaColor }}
            >
              {phase.ctaLabel} &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Special Report — Simulation Lab                                     */
/* ------------------------------------------------------------------ */
function SimulationLabSection({ image, imageAlt, simulationLabLocation, simulationComponent }) {
  const [isSimulating, setIsSimulating] = useState(false);

  const stats = [
    {
      title: "Spatial Integrity",
      body: "The accuracy of the mall's digital representation is verified against 120,000 ground-truth laser points per square meter.",
    },
    {
      title: "Revenue Modeling",
      body: "Using simulation data to forecast how architectural changes (like a new atrium) impact long-term tenant sales velocity.",
    },
    {
      title: "Asset Lifespan",
      body: "Predictive maintenance scheduling integrated directly into the 3D model environment, reducing operational downtime by 14%.",
    },
  ];

  return (
    <section className="py-20 text-left" style={{ backgroundColor: PANEL_BLUE }}>
      <div className="max-w-[92%] mx-auto px-6">
        <div className="flex items-center justify-between border-b border-white/20 pb-6 mb-10">
          <p className="text-white/70 text-xs font-semibold tracking-[0.25em] uppercase">
            Special Report // Simulation Lab 08
          </p>
          {simulationLabLocation && (
            <p className="text-white/50 text-xs font-semibold tracking-[0.15em] uppercase">
              Location: {simulationLabLocation}
            </p>
          )}
        </div>

        {simulationComponent ? (
          <div className="mb-14">{simulationComponent}</div>
        ) : (
          <div className="relative rounded-2xl overflow-hidden mb-14 shadow-lg aspect-[16/10] bg-slate-950 group">
            <img
              src={image}
              alt={imageAlt}
              className={`w-full h-full object-cover transition-all duration-700 ${isSimulating ? 'scale-105 brightness-[0.7] saturate-[0.8]' : 'scale-100 brightness-[0.9]'
                }`}
            />
            <button
              type="button"
              onClick={() => setIsSimulating(!isSimulating)}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 group cursor-pointer z-10"
            >
              <span className="w-16 h-16 rounded-full border border-white/60 flex items-center justify-center backdrop-blur-sm group-hover:bg-white/10 transition-colors">
                {isSimulating ? (
                  <Square className="w-[18px] h-[18px] text-white fill-white" />
                ) : (
                  <Play className="w-[18px] h-[18px] text-white fill-white translate-x-0.5" />
                )}
              </span>
            </button>

            {/* Sweep & coordinate overlays */}
            {isSimulating && (
              <>
                <div className="absolute inset-x-0 top-0 h-0.5 bg-blue-400 shadow-[0_0_15px_rgba(96,165,250,1)] opacity-70 animate-[bounce_4s_infinite_linear]" />
                <div className="absolute top-8 left-8 font-mono text-[9px] text-emerald-400 space-y-1 select-none text-left">
                  <div>LATENCY: 42ms</div>
                  <div>SENSORS: 482 CONNECTED</div>
                  <div>ZONES: 12 OK // 0 ANOMALIES</div>
                  <div className="animate-pulse text-blue-400">SYNCING LIVE TELEMETRY PATHS...</div>
                </div>
                <div className="absolute top-1/4 left-1/3 w-3 h-3 rounded-full bg-blue-500 animate-ping" />
                <div className="absolute top-1/2 left-2/3 w-3 h-3 rounded-full bg-cyan-400 animate-ping delay-200" />
                <div className="absolute top-1/3 left-3/4 w-3 h-3 rounded-full bg-emerald-400 animate-ping delay-500" />
              </>
            )}

            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className="absolute bottom-10 inset-x-0 mx-auto w-fit text-[12px] font-bold tracking-[0.2em] text-white uppercase hover:tracking-[0.25em] transition-all cursor-pointer focus:outline-none z-20"
            >
              {isSimulating ? "Simulation Active" : "Initialize Simulation"}
            </button>
          </div>
        )}

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10">
          {stats.map((stat) => (
            <div key={stat.title} className="border-t border-white/25 pt-5">
              <p className="text-white text-xs font-semibold tracking-[0.1em] uppercase mb-3">
                {stat.title}
              </p>
              <p className="text-white/75 text-sm leading-relaxed">{stat.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA — Get Started                                                    */
/* ------------------------------------------------------------------ */
function CTASection({ _sectorId, _onExploreModel }) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      console.log("Request access for:", email);
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section className="max-w-[92%] mx-auto px-6 py-24 text-center">
      <p
        className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
        style={{ color: MUTED }}
      >
        Contact Us
      </p>
      <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: INK }}>
        Get Started with Digital Twin
      </h2>
      <p className="text-base mb-8" style={{ color: MUTED }}>
        Ready to automate your all manual operations with AI? Book a live
        demo call with our experts today.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your professional email"
          className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 bg-white"
          style={{ color: INK }}
        />
        <button
          type="submit"
          className="text-white text-sm font-semibold px-6 py-3 rounded-lg whitespace-nowrap transition-colors cursor-pointer"
          style={{ backgroundColor: BRAND_BLUE }}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = BRAND_BLUE_HOVER)}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = BRAND_BLUE)}
        >
          Request Access
        </button>
      </form>

      {subscribed && (
        <p className="text-emerald-600 text-sm font-bold animate-pulse mb-4">
          ✓ Request received! Check your inbox shortly.
        </p>
      )}

      <p className="text-xs text-gray-400">
        By clicking Sign Up you're confirming that you agree with our{" "}
        <a href="#" className="underline">
          Terms and Conditions.
        </a>
      </p>
    </section>
  );
}