import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import CalloutIcon from "../components/CalloutIcon";
import { SECTOR_CONTENT } from "../constants/sectorContent";

const BRAND_BLUE = "#1656F5";
const BRAND_BLUE_HOVER = "#0F45D6";
const INK = "#12141A";
const MUTED = "#6B7280";

export default function RequestDemoPage({
  sectorName: propSectorName,
  description: propDescription,
  thumbnailImage: propThumbnailImage,
  thumbnailImageAlt: propThumbnailImageAlt,
  heroImage: propHeroImage,
  heroImageAlt: propHeroImageAlt,
  onBack: propOnBack,
}) {
  const { sectorId } = useParams();
  const navigate = useNavigate();

  // Look up sector content if not provided via props
  const matchedSector =
    (sectorId && SECTOR_CONTENT[sectorId]) ||
    SECTOR_CONTENT["ports-maritime"];

  const sectorName = propSectorName || matchedSector?.name || "Digital Twin";
  const description = propDescription || matchedSector?.description || "";
  const thumbnailImage =
    propThumbnailImage ||
    matchedSector?.thumbnailImage ||
    "/images/port_digitaltwin/2.webp";
  const thumbnailImageAlt =
    propThumbnailImageAlt ||
    matchedSector?.thumbnailImageAlt ||
    `${sectorName} digital twin thumbnail`;
  const heroImage =
    propHeroImage ||
    matchedSector?.heroImage ||
    "/images/port_digitaltwin/1.webp";
  const heroImageAlt =
    propHeroImageAlt ||
    matchedSector?.heroImageAlt ||
    `${sectorName} hero overview`;

  const handleBack = () => {
    if (propOnBack) {
      propOnBack();
    } else {
      navigate(-1);
    }
  };

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [isHumanVerified, setIsHumanVerified] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const leftPanelRef = React.useRef(null);

  React.useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (leftPanelRef.current) {
      leftPanelRef.current.scrollTop = 0;
    }
  }, [sectorId, propSectorName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isHumanVerified) {
      alert("Please verify that you are not a robot.");
      return;
    }
    setIsSubmitting(true);
    // Simulate demo request processing
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  return (
    <div className="min-h-screen md:h-screen grid grid-cols-1 md:grid-cols-[42%_58%] bg-white font-sans overflow-x-hidden">
      {/* Left panel — form */}
      <div
        ref={leftPanelRef}
        className="overflow-y-auto px-6 sm:px-8 md:px-12 py-10 flex flex-col justify-start"
      >
        <div>
          {/* Back Control */}
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-3 mb-10 group cursor-pointer border-none bg-transparent p-0 text-left focus:outline-none"
          >
            <span
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:-translate-x-0.5 shadow-sm"
              style={{ backgroundColor: BRAND_BLUE }}
            >
              <svg
                className="w-4 h-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
            </span>
            <span className="text-lg font-semibold" style={{ color: INK }}>
              Back
            </span>
          </button>

          {/* Heading and Intro Description (Spot 1 of 3) */}
          <h1 className="text-3xl font-bold mb-4" style={{ color: INK }}>
            Explore the Digital Twin
          </h1>
          <p className="text-base leading-relaxed mb-8" style={{ color: MUTED }}>
            {description}
          </p>

          {/* Selected Twin Card */}
          <p
            className="text-xs font-semibold tracking-[0.15em] uppercase mb-3"
            style={{ color: INK }}
          >
            Selected Twin
          </p>
          <div
            className="rounded-xl border-2 p-4 mb-8 flex gap-4 bg-slate-50/50 items-start"
            style={{ borderColor: BRAND_BLUE }}
          >
            <img
              src={thumbnailImage}
              alt={thumbnailImageAlt}
              className="w-24 h-20 rounded-lg object-cover shrink-0 bg-slate-200"
            />
            <div>
              <h3 className="text-base font-bold mb-1" style={{ color: INK }}>
                {sectorName} Digital Twin
              </h3>
              {/* Dynamic sector description (Spot 2 of 3) — bug fixed, no hardcoded retail copy */}
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>
                {description}
              </p>
            </div>
          </div>

          {/* Lead Capture Form */}
          {isSubmitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-3 mb-8 animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CalloutIcon name="check" className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-emerald-900">Demo Access Granted</h3>
              <p className="text-sm text-emerald-700 leading-relaxed">
                Thank you, <span className="font-semibold">{fullName || "Visitor"}</span>! A direct access link to the{" "}
                <span className="font-semibold">{sectorName}</span> interactive digital twin model has been sent to{" "}
                <span className="font-semibold">{email}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFullName("");
                  setEmail("");
                  setIsHumanVerified(false);
                }}
                className="mt-3 text-xs font-semibold text-emerald-800 underline hover:text-emerald-900 cursor-pointer"
              >
                Request demo for another team member
              </button>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Full Name */}
              <div>
                <label
                  htmlFor="full-name-input"
                  className="text-xs font-semibold tracking-[0.1em] uppercase block mb-2"
                  style={{ color: INK }}
                >
                  Full Name
                </label>
                <div className="relative">
                  <CalloutIcon
                    name="user"
                    className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: MUTED }}
                  />
                  <input
                    id="full-name-input"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-gray-250 pl-11 pr-4 py-3 text-sm text-slate-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Email ID (Mail icon used instead of duplicated user icon) */}
              <div>
                <label
                  htmlFor="email-input"
                  className="text-xs font-semibold tracking-[0.1em] uppercase block mb-2"
                  style={{ color: INK }}
                >
                  Email ID{" "}
                  <span className="normal-case font-normal" style={{ color: MUTED }}>
                    (Company mail only)
                  </span>
                  <span className="text-red-500 ml-0.5">*</span>
                </label>
                <div className="relative">
                  <CalloutIcon
                    name="mail"
                    className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: MUTED }}
                  />
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your company mail"
                    className="w-full rounded-lg border border-gray-250 pl-11 pr-4 py-3 text-sm text-slate-900 bg-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Verify You're Human / reCAPTCHA */}
              <div>
                <label
                  className="text-xs font-semibold tracking-[0.1em] uppercase block mb-3"
                  style={{ color: INK }}
                >
                  Verify You're Human
                </label>
                <div className="border border-gray-200 rounded-lg px-5 py-4 flex items-center justify-between bg-slate-50/70 select-none">
                  <label className="flex items-center gap-3 text-sm cursor-pointer" style={{ color: INK }}>
                    <input
                      type="checkbox"
                      checked={isHumanVerified}
                      onChange={(e) => setIsHumanVerified(e.target.checked)}
                      className="w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600"
                    />
                    <span className="font-medium">I'm not a robot</span>
                  </label>
                  <div className="text-[10px] text-gray-400 text-center leading-tight flex flex-col items-center">
                    <div className="w-7 h-7 rounded bg-blue-50 text-blue-600 flex items-center justify-center mb-1">
                      <CalloutIcon name="shield-check" className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="font-semibold text-gray-500">reCAPTCHA</span>
                    <div className="flex gap-1 justify-center text-gray-400 mt-0.5">
                      <a href="#privacy" className="hover:underline">
                        Privacy
                      </a>
                      ·
                      <a href="#terms" className="hover:underline">
                        Terms
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* What You'll Get Access To Panel */}
              <div className="rounded-xl p-6 border border-slate-150" style={{ backgroundColor: "#F8FAFC" }}>
                <p
                  className="text-xs font-semibold tracking-[0.15em] uppercase text-center mb-5"
                  style={{ color: INK }}
                >
                  What You'll Get Access To
                </p>
                <div className="grid grid-cols-5 gap-2 sm:gap-3 text-center">
                  {[
                    { icon: "box", label: "Interactive 3D Model" },
                    { icon: "bar-chart", label: "Asset Monitoring" },
                    { icon: "zap", label: "AI Simulations" },
                    { icon: "layers", label: "Live Data Layers" },
                    { icon: "compass", label: "Digital Twin Navigation" },
                  ].map((item) => (
                    <div key={item.label} className="flex flex-col items-center">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center mb-2 shadow-xs">
                        <CalloutIcon
                          name={item.icon}
                          className="w-4 h-4 sm:w-5 sm:h-5"
                          style={{ color: BRAND_BLUE }}
                        />
                      </div>
                      <p className="text-[11px] leading-tight font-medium" style={{ color: MUTED }}>
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full text-white text-base font-semibold py-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:brightness-110 active:scale-[0.99] shadow-md shadow-blue-600/15"
                style={{ backgroundColor: BRAND_BLUE }}
                onMouseOver={(e) => (e.currentTarget.style.backgroundColor = BRAND_BLUE_HOVER)}
                onMouseOut={(e) => (e.currentTarget.style.backgroundColor = BRAND_BLUE)}
              >
                {isSubmitting ? "Generating Demo Access..." : "Request Demo"}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </button>
            </form>
          )}

          <p className="text-center text-sm mt-6" style={{ color: MUTED }}>
            Access a guided Digital Twin demo instantly.
          </p>
        </div>
      </div>

      {/* Right panel — full-bleed image with heading */}
      <div className="relative hidden md:block overflow-hidden bg-slate-950">
        <img
          src={heroImage}
          alt={heroImageAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/35" />
        <div className="relative px-12 lg:px-16 pt-20 max-w-2xl text-left">
          <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-[1.15] mb-6 tracking-tight">
            Explore the {sectorName} Digital Twin
          </h2>
          {/* Dynamic sector description (Spot 3 of 3) — identical string across all 3 locations */}
          <p className="text-white/90 text-base sm:text-lg leading-relaxed font-normal">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
