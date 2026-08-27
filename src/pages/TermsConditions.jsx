import React from "react";
import { Link } from "react-router-dom";
import CalloutIcon from "../components/CalloutIcon";

const BRAND_BLUE = "#1656F5";
const INK = "#12141A";
const MUTED = "#6B7280";

const TERMS_SECTIONS = [
  {
    num: "01", title: "Introduction",
    paragraphs: [
      `These Terms and Conditions govern your access to and use of Digital Twin platform, website, applications, and related services (collectively, the "Services") provided by Digital Twin Technologies ("we", "us", or "our").`,
      "By accessing or using our Services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree, you must immediately cease all use of our platform and services.",
    ],
  },
  {
    num: "02", title: "Definitions",
    paragraphs: [
      `"Digital Twin" means a virtual representation of real-world entities and processes, created using our proprietary software and hardware integration systems.`,
      `"User", "you" and "your" refers to individuals or entities accessing or using our Services for commercial or internal business purposes.`,
    ],
  },
  {
    num: "03", title: "Acceptance of Terms",
    paragraphs: [
      `By accessing or using our Services, you agree to be bound by these Terms and Conditions and our Privacy Policy. We reserve the right to update these terms at any time. Your continued use of the platform following the posting of changes constitutes your acceptance of such changes.`,
    ],
  },
  {
    num: "04", title: "Description of Services",
    paragraphs: [
      "We provide a digital twin platform that enables visualization, simulation, monitoring, and analysis of real-world assets and environments. This includes but is not limited to:",
    ],
    bullets: [
      "Real-time data synchronization from IoT devices.",
      "3D spatial visualization and mapping.",
      "Predictive analytics and performance monitoring.",
      "Cloud-based collaboration tools for engineering and logistics teams.",
    ],
  },
  {
    num: "05", title: "User Obligations",
    paragraphs: ["You agree to use our Services only for lawful purposes and in accordance with these Terms. You shall not:"],
    bullets: [
      "Misuse, disrupt, or attempt to gain unauthorized access to our infrastructure.",
      "Reverse engineer any aspect of the Digital Twin platform software.",
      "Upload or transmit any content that violates intellectual property rights.",
    ],
  },
  {
    num: "06", title: "Intellectual Property",
    paragraphs: [
      "All content, trademarks, logos, and software on our platform are the property of Digital Twin Technologies or its licensors and are protected by applicable intellectual property laws. Nothing in these Terms grants you a license to use our brand identity without prior written consent.",
    ],
  },
];

export default function TermsConditions() {
  return (
    <div className="font-sans bg-white">
      {/* Hero — background image, dark overlay */}
      <section className="relative overflow-hidden min-h-[360px] flex items-center">
        <img
          src="https://picsum.photos/seed/terms-hero/1600/700"
          alt="Isometric render of a logistics facility with delivery trucks"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(10, 20, 64, 0.72)" }} />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-white text-left z-10 w-full">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-lg">Terms and Conditions</h1>
          <p className="text-white/85 text-base leading-relaxed mb-8 max-w-lg">
            Please read these terms and conditions carefully before accessing or using the Digital Twin platform and associated services.
          </p>
          <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
            <CalloutIcon name="calendar" className="w-4 h-4" />
            Last updated: <span className="font-semibold">20 May 2024</span>
          </div>
        </div>
      </section>

      {/* Numbered sections */}
      <section className="max-w-4xl mx-auto px-6 py-20 space-y-14 text-left">
        {TERMS_SECTIONS.map((s) => (
          <div key={s.num}>
            <div className="flex items-baseline gap-3 border-b border-gray-200 pb-4 mb-5">
              <span className="text-sm font-bold" style={{ color: BRAND_BLUE }}>{s.num}.</span>
              <h2 className="text-2xl font-bold" style={{ color: INK }}>{s.title}</h2>
            </div>
            <div className="space-y-4">
              {s.paragraphs.map((p, i) => {
                if (s.num === "03" && p.includes("Privacy Policy")) {
                  const parts = p.split("Privacy Policy");
                  return (
                    <p key={i} className="text-base leading-relaxed" style={{ color: MUTED }}>
                      {parts[0]}
                      <Link to="/privacy" className="font-bold underline hover:text-blue-600">
                        Privacy Policy
                      </Link>
                      {parts[1]}
                    </p>
                  );
                }
                return (
                  <p key={i} className="text-base leading-relaxed" style={{ color: MUTED }}>{p}</p>
                );
              })}
            </div>
            {s.bullets && (
              <ul className="mt-4 space-y-2 pl-5 list-disc">
                {s.bullets.map((b) => (
                  <li key={b} className="text-base leading-relaxed" style={{ color: MUTED }}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </section>

      {/* Gradient CTA banner */}
      <section className="max-w-6xl mx-auto px-6 pb-24 text-left">
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-16" style={{ background: "linear-gradient(120deg, #0A1440 0%, #1656F5 100%)" }}>
          <img
            src="https://picsum.photos/seed/terms-cta/900/650"
            alt="Isometric render of a logistics facility"
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="relative max-w-md text-white z-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Need help understanding our terms?</h2>
            <p className="text-white/85 text-base leading-relaxed mb-8">
              Our legal and compliance team is here to answer any specific questions you might have about how Digital Twin protects your data and business interests.
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="bg-white text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ color: INK }}>
                Contact Legal Team
              </button>
              <button type="button" className="border border-white/40 text-white text-sm font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
                Visit Support Center
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
