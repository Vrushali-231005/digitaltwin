import React, { useState } from "react";
import CalloutIcon from "../components/CalloutIcon";

const BRAND_BLUE = "#1656F5";
const INK = "#12141A";
const MUTED = "#6B7280";

export default function AboutUs() {
  return (
    <div className="font-sans bg-white">
      {/* Hero — full-bleed, reuses the callout-chip pattern from Platform Overview */}
      <section className="relative">
        <img
          src="/images/about_us/1.webp"
          alt="Person using a tablet beside a robotic figure outdoors"
          className="w-full h-[420px] object-cover"
        />
        {[
          { position: "top-8 left-8", icon: "trend", label: "Real-time Monitoring" },
          { position: "top-8 right-8", icon: "cpu", label: "AI & Analytics Engine" },
          { position: "bottom-24 left-8", icon: "layers", label: "Unified Data Layer" },
          { position: "bottom-8 right-8", icon: "gear", label: "Smart Automations" },
        ].map((chip) => (
          <div key={chip.label} className={`absolute ${chip.position} bg-white/90 backdrop-blur-sm rounded-xl shadow-lg px-4 py-2.5 flex items-center gap-2 text-xs font-semibold`} style={{ color: INK }}>
            <CalloutIcon name={chip.icon} className="w-4 h-4" style={{ color: BRAND_BLUE }} />
            {chip.label}
          </div>
        ))}
      </section>

      {/* Who we are */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center text-left">
        <img src="/images/about_us/2.webp" alt="City skyline at night" className="rounded-2xl w-full h-[280px] object-cover" />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-5" style={{ color: INK }}>Who we are</h2>
          <div className="space-y-4">
            <p className="text-base leading-relaxed" style={{ color: MUTED }}>
              {/* PLACEHOLDER — source design copy describes "Dezzex Technologies," a motor-insurance AI company. Replace with real Digital Twin company copy before shipping. */}
              [Company description placeholder — confirm real About Us copy before launch]
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose... feature grid */}
      <section className="max-w-6xl mx-auto px-6 pb-20 text-left">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12" style={{ color: INK }}>Why Choose Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: "brain", title: "AI & ML Expertise", body: "Deep experience in Machine Learning, Deep Learning and Neural Networks to build intelligent AI engines." },
            { icon: "server", title: "Enterprise Scale", body: "Wide experience working with large datasets and building scalable AI-powered solutions." },
            { icon: "lightbulb", title: "Problem Solvers", body: "We focus on solving industry problems by implementing AI into core processes and solutions." },
            { icon: "globe", title: "Global Teams", body: "Dedicated engineering teams committed to innovation and excellence." },
            { icon: "shield-check", title: "Industry Focused", body: "Solutions designed for the industries and use cases we serve." },
            { icon: "trending-up", title: "Customer Impact", body: "Enhancing customer experience while optimizing operations and reducing costs." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl border border-gray-100 p-6 text-center">
              <div className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: "#ECFEFF" }}>
                <CalloutIcon name={f.icon} className="w-5 h-5" style={{ color: "#0EA5B0" }} />
              </div>
              <h3 className="text-base font-bold mb-2" style={{ color: INK }}>{f.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: MUTED }}>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="max-w-4xl mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-5" style={{ color: INK }}>The Team Behind Us</h2>
        <p className="text-base leading-relaxed mb-14 max-w-2xl mx-auto" style={{ color: MUTED }}>
          {/* Same placeholder note applies here */}
          [Team description placeholder — confirm real copy before launch]
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {[
            { name: "[Name]", title: "[Title]" },
            { name: "[Name]", title: "[Title]" },
            { name: "[Name]", title: "[Title]" },
          ].map((member, i) => (
            <div key={i}>
              <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gray-100" />
              <h3 className="text-base font-bold mb-1" style={{ color: INK }}>{member.name}</h3>
              <p className="text-sm mb-2" style={{ color: MUTED }}>{member.title}</p>
              <div className="flex justify-center gap-3 text-xs" style={{ color: BRAND_BLUE }}>
                <a href="#" className="hover:underline">Twitter</a>
                <a href="#" className="hover:underline">LinkedIn</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shared CTA — identical to every other page */}
      <CTASection />
    </div>
  );
}

function CTASection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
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
