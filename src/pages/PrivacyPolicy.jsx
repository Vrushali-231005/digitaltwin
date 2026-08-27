import React from "react";
import CalloutIcon from "../components/CalloutIcon";

const BRAND_BLUE = "#1656F5";
const INK = "#12141A";
const MUTED = "#6B7280";

const SECTIONS = [
  { num: "1", title: "Information We Collect", icon: "database",
    body: "We collect information you provide directly to us, information automatically collected through our platform, and information from third-party sources. This may include personal information such as your name, email address, company details, and usage data." },
  { num: "2", title: "How We Use Information", icon: "settings",
    body: "We use your information to provide, maintain, and improve our services, communicate with you, ensure security, comply with legal obligations, and for other legitimate business purposes." },
  { num: "3", title: "Information Sharing", icon: "share",
    body: "We do not sell your personal information. We may share your information with trusted service providers who assist us in operating our platform, with legal authorities if required by law, or in connection with a business transfer." },
  { num: "4", title: "Data Security", icon: "shield",
    body: "We implement industry-standard technical and organizational measures to protect your data against unauthorized access, alteration, disclosure, or destruction. However, no system is completely secure." },
  { num: "5", title: "Data Retention", icon: "clock",
    body: "We retain your information only for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required or permitted by law." },
  { num: "6", title: "Your Rights", icon: "users",
    body: "You have the right to access, update, correct, or delete your personal information, and to object to or restrict certain processing activities. You may also request a copy of the data we hold about you." },
  { num: "7", title: "Cookies & Tracking Technologies", icon: "cookie",
    body: "We use cookies and similar technologies to enhance your experience, analyze usage, personalize content, and support our marketing efforts. You can manage your cookie preferences through your browser settings." },
  { num: "8", title: "International Transfers", icon: "globe",
    body: "Your information may be transferred to and processed in countries outside your own. We ensure appropriate safeguards are in place to protect your data in accordance with applicable laws." },
  { num: "11", title: "Contact Us", icon: "mail",
    body: "If you have any questions about this Privacy Policy or our data practices, please contact us at privacy@digitaltwin.com. We are here to help." },
];

export default function PrivacyPolicy() {
  return (
    <div className="font-sans bg-white">
      {/* Hero band — full width, no side margins, no rounding */}
      <section className="relative overflow-hidden" style={{ backgroundColor: "#0A1440" }}>
        <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white text-left">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-white/70">Legal</p>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-white/80 text-base leading-relaxed mb-6 max-w-md">
              At Digital Twin Technologies, we respect your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, share, and safeguard your information.
            </p>
            <p className="text-white/60 text-sm flex items-center gap-2">
              <CalloutIcon name="calendar" className="w-4 h-4" /> Last updated: 20 May 2024
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://picsum.photos/seed/privacy-hero/900/650"
              alt="Isometric illustration of a digital security shield with data icons"
              className="w-full h-[320px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-left">
        <p className="text-center text-base leading-relaxed mb-14" style={{ color: MUTED }}>
          This Privacy Policy applies to all information collected through our website, platform, applications, and services. By using our services, you agree to the practices described in this policy.
        </p>

        {SECTIONS.map((s) => (
          <div key={s.num} className="border-t border-gray-200 py-10 flex gap-6">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "#EEF2FF" }}>
              <CalloutIcon name={s.icon} className="w-5 h-5" style={{ color: BRAND_BLUE }} />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-3" style={{ color: INK }}>{s.num}. {s.title}</h2>
              <p className="text-base leading-relaxed" style={{ color: MUTED }}>{s.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Contact callout card */}
      <section className="max-w-6xl mx-auto px-6 pb-24 text-left">
        <div className="rounded-3xl grid md:grid-cols-2 overflow-hidden" style={{ backgroundColor: "#F8FAFC" }}>
          <div className="p-10 md:p-14 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase mb-3" style={{ color: BRAND_BLUE }}>Questions About Privacy?</p>
            <h3 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: INK }}>We're here to help</h3>
            <p className="text-base leading-relaxed mb-6 max-w-sm" style={{ color: MUTED }}>
              If you have any questions or concerns about this Privacy Policy or how we handle your data, feel free to reach out to our team.
            </p>
            <button type="button" className="text-white text-sm font-semibold px-6 py-3 rounded-lg w-fit cursor-pointer" style={{ backgroundColor: BRAND_BLUE }}>
              Contact Us &rarr;
            </button>
          </div>
          <img
            src="https://picsum.photos/seed/privacy-callout/900/650"
            alt="Team collaborating around a holographic data security interface"
            className="w-full h-[280px] md:h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
