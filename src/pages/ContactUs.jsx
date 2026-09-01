import React from "react";
import CalloutIcon from "../components/CalloutIcon";

const BRAND_BLUE = "#1656F5";
const INK = "#12141A";
const MUTED = "#6B7280";

export default function ContactUs() {
  return (
    <div className="font-sans bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden min-h-[360px] flex items-center">
        <img
          src="/images/contact_us/1.webp"
          alt="Isometric render of a city block at dusk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ backgroundColor: "rgba(8, 14, 40, 0.65)" }} />
        <div className="relative max-w-6xl mx-auto px-6 py-24 text-white text-left z-10 w-full">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 text-white/70">Contact Us</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 max-w-lg">Let's build the future together.</h1>
          <p className="text-white/85 text-base leading-relaxed max-w-lg">
            Have questions about Digital Twin solutions? We're here to help you every step of the way.
          </p>
        </div>
      </section>

      {/* Get in touch */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-14 text-left">
        <div>
          <p className="text-xs font-semibold tracking-[0.15em] uppercase mb-3" style={{ color: BRAND_BLUE }}>— Get in Touch</p>
          <h2 className="text-3xl font-bold mb-4" style={{ color: INK }}>We are always ready to help you and answer your questions</h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: MUTED }}>
            Reach out to our team and let's explore how Digital Twin Technologies can power your success.
          </p>

          <div className="grid grid-cols-2 gap-6 mb-10">
            {[
              { icon: "phone", label: "Call Us", lines: ["+1 (415) 555-0198", "+971 4 123 4567"] },
              { icon: "map-pin", label: "Our Location", lines: ["DIFC, Innovation Hub", "Dubai, UAE"] },
              { icon: "mail", label: "Email Us", lines: ["hello@digitaltwin.com"] },
              { icon: "share-2", label: "Connect", social: true },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: "#EEF2FF" }}>
                  <CalloutIcon name={item.icon} className="w-4 h-4" style={{ color: BRAND_BLUE }} />
                </div>
                <div>
                  <p className="text-sm font-bold mb-1" style={{ color: INK }}>{item.label}</p>
                  {item.social ? (
                    <div className="flex gap-3 text-sm" style={{ color: MUTED }}>
                      <a href="#" className="hover:underline">LinkedIn</a>
                      <a href="#" className="hover:underline">Instagram</a>
                    </div>
                  ) : (
                    item.lines.map((l) => <p key={l} className="text-sm" style={{ color: MUTED }}>{l}</p>)
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="relative rounded-2xl overflow-hidden h-48">
            <img
              src="/images/contact_us/2.webp"
              alt="Customer support representative smiling at desk"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <p className="absolute bottom-4 left-5 text-white text-lg font-bold">24 x 7 Customer Support</p>
          </div>
        </div>

        {/* Form */}
        <div className="rounded-3xl p-8 md:p-10" style={{ background: "linear-gradient(135deg, #EEF3FF 0%, #F8FAFC 100%)" }}>
          <h3 className="text-xl font-bold mb-2" style={{ color: INK }}>Send us a message</h3>
          <p className="text-sm mb-6" style={{ color: MUTED }}>Fill out the form below and our team will get back to you as soon as possible.</p>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {[
              { label: "Full Name", placeholder: "Enter your name", type: "text" },
              { label: "Work Email", placeholder: "Enter your email", type: "email" },
              { label: "Company", placeholder: "Enter your company", type: "text" },
            ].map((f) => (
              <div key={f.label}>
                <label className="text-sm font-semibold block mb-2" style={{ color: INK }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2" style={{ "--tw-ring-color": BRAND_BLUE }} />
              </div>
            ))}
            <div>
              <label className="text-sm font-semibold block mb-2" style={{ color: INK }}>Subject</label>
              <select className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm bg-white text-slate-700">
                <option>How can we help you?</option>
                <option>Request a Demo</option>
                <option>Partnership Inquiry</option>
                <option>General Questions</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-semibold block mb-2" style={{ color: INK }}>Message</label>
              <textarea rows={4} placeholder="Type your message here..." className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm bg-white resize-none" />
            </div>
            <button type="submit" className="text-white text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ backgroundColor: BRAND_BLUE }}>
              Send Message &rarr;
            </button>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="max-w-6xl mx-auto px-6 pb-20 text-left">
        <div className="relative rounded-2xl overflow-hidden h-[420px]">
          <img src="/images/contact_us/3.webp" alt="Map showing Dubai DIFC area" className="w-full h-full object-cover" />
          <div className="absolute top-6 left-6 bg-white rounded-xl shadow-lg p-5 max-w-xs z-10">
            <p className="text-sm font-bold mb-2" style={{ color: INK }}>Digital Twin Technologies</p>
            <p className="text-sm leading-relaxed mb-3" style={{ color: MUTED }}>
              DIFC, Innovation Hub, Level 3, Office 302, Dubai, United Arab Emirates
            </p>
            <a href="#" className="text-xs font-semibold tracking-wide uppercase hover:underline" style={{ color: BRAND_BLUE }}>
              View on Google Maps &#8599;
            </a>
          </div>
        </div>
      </section>

      {/* Distinct CTA — not the shared CTASection */}
      <section className="max-w-6xl mx-auto px-6 pb-24 text-left">
        <div className="rounded-3xl overflow-hidden grid md:grid-cols-2 items-center" style={{ background: "linear-gradient(120deg, #0A1440 0%, #0EA5B0 140%)" }}>
          <div className="p-10 md:p-14 z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Get Started with <span style={{ color: "#5EEAD4" }}>Digital Twin</span>
            </h2>
            <button type="button" className="bg-white text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ color: INK }}>
              Explore Solutions &rarr;
            </button>
          </div>
          <img
            src="/images/contact_us/4.webp"
            alt="3D render of a commercial building complex"
            className="w-full h-[280px] md:h-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
