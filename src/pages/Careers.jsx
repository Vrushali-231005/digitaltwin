import React from "react";
import { ArrowRight } from "lucide-react";
import CalloutIcon from "../components/CalloutIcon";

const BRAND_BLUE = "#1656F5";
const INK = "#12141A";
const MUTED = "#6B7280";

const CAREER_STATS = [
  { icon: "users", value: "50+", label: "Team Members" },
  { icon: "globe", value: "12+", label: "Nationalities" },
  { icon: "briefcase", value: "10+", label: "Departments" },
  { icon: "star", value: "One Mission", label: "Build. Simulate. Impact." },
];

const WHY_CARDS = [
  { title: "Meaningful Impact", body: "Work on cutting-edge solutions that drive real-world change across industries.", image: "/images/careers/2.webp" },
  { title: "Growth & Learning", body: "Continuous learning, mentorship and skill development is part of our DNA.", image: "/images/careers/3.webp" },
  { title: "Collaborative Culture", body: "Open, inclusive and collaborative environment where every idea finds a voice.", image: "/images/careers/4.webp" },
  { title: "Well-being First", body: "We care about your well-being and maintain a healthy work-life balance.", image: "/images/careers/5.webp" },
];

const OPEN_ROLES = [
  { title: "Senior Software Engineer", dept: "Engineering", accent: "#1656F5", icon: "code", location: "Dubai, UAE", type: "Full-time",
    body: "Build scalable systems and platforms that power our digital twin solutions using cutting-edge technology." },
  { title: "3D Visualization Engineer", dept: "Product", accent: "#0EA5B0", icon: "box", location: "Dubai, UAE", type: "Full-time",
    body: "Create immersive 3D experiences and digital representations of complex physical assets." },
  { title: "Data Scientist", dept: "Data", accent: "#F97316", icon: "bar-chart", location: "Dubai, UAE", type: "Full-time",
    body: "Analyze data and build models that drive insights and predictive decisions for industrial clients." },
  { title: "UX/UI Designer", dept: "Design", accent: "#A855F7", icon: "palette", location: "Dubai, UAE", type: "Full-time",
    body: "Design intuitive and impactful experiences for our platform, bridging the gap between complexity and usability." },
];

export default function Careers() {
  return (
    <div className="font-sans bg-white">
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid md:grid-cols-2 gap-12 items-center text-left">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] uppercase mb-4" style={{ color: BRAND_BLUE }}>Careers</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: INK }}>Build the future with us</h1>
          <p className="text-base leading-relaxed mb-8 max-w-md" style={{ color: MUTED }}>
            We're building the future of physical environments with digital intelligence. Join a team of innovators solving real-world problems with impact.
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="text-white text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ backgroundColor: BRAND_BLUE }}>
              View Open Positions &rarr;
            </button>
            <button type="button" className="border text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}>
              Life at Digital Twin &rarr;
            </button>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden">
          <img src="/images/careers/1.webp" alt="Isometric glowing render of a building with people figures" className="w-full h-[320px] object-cover" />
        </div>
      </section>

      {/* Stats bar */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="rounded-2xl grid grid-cols-2 md:grid-cols-4 gap-8 p-8" style={{ backgroundColor: "#F8FAFC" }}>
          {CAREER_STATS.map((s) => (
            <div key={s.label} className="text-center">
              <CalloutIcon name={s.icon} className="w-6 h-6 mx-auto mb-3" style={{ color: BRAND_BLUE }} />
              <div className="text-2xl font-bold mb-1" style={{ color: INK }}>{s.value}</div>
              <div className="text-xs uppercase tracking-wide" style={{ color: MUTED }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Why work with us */}
      <section className="max-w-6xl mx-auto px-6 pb-20 grid lg:grid-cols-2 gap-12 text-left">
        <div>
          <h2 className="text-3xl font-bold mb-4" style={{ color: INK }}>Why work with us?</h2>
          <p className="text-base leading-relaxed mb-6 max-w-sm" style={{ color: MUTED }}>
            We believe in challenging the status quo, embracing creativity and fostering growth. At Digital Twin, you'll work on meaningful projects that shape a smarter, more sustainable world.
          </p>
          <a href="#" className="text-sm font-semibold hover:underline" style={{ color: BRAND_BLUE }}>Life at Digital Twin &rarr;</a>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {WHY_CARDS.map((c) => (
            <div key={c.title} className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm text-left">
              <img src={c.image} alt={c.title} className="w-full h-32 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-bold mb-1" style={{ color: INK }}>{c.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: MUTED }}>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Open positions */}
      <section className="w-full px-6 py-16" style={{ backgroundColor: "#F8FAFC" }}>
        <div className="max-w-6xl mx-auto">
          <div className="pb-4 flex flex-wrap items-center justify-between gap-4 text-left">
            <div>
              <h2 className="text-3xl font-bold mb-2" style={{ color: INK }}>Open Positions</h2>
              <p className="text-base" style={{ color: MUTED }}>Explore exciting career opportunities and be a part of our mission.</p>
            </div>
            <select className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm bg-white text-slate-700">
              <option>All Departments</option>
              <option>Engineering</option>
              <option>Product</option>
              <option>Data</option>
              <option>Design</option>
            </select>
          </div>

          <div className="space-y-4 py-6 text-left">
            {OPEN_ROLES.map((role) => (
              <div key={role.title} className="bg-white rounded-xl shadow-sm flex items-center gap-4 p-5" style={{ borderLeft: `4px solid ${role.accent}` }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: `${role.accent}1A` }}>
                  <CalloutIcon name={role.icon} className="w-5 h-5" style={{ color: role.accent }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold" style={{ color: INK }}>{role.title}</h3>
                  <p className="text-xs uppercase tracking-wide mb-1" style={{ color: MUTED }}>{role.dept}</p>
                </div>
                <div className="hidden md:block text-xs shrink-0 text-left" style={{ color: MUTED }}>
                  <p>{role.location}</p>
                  <p>{role.type}</p>
                </div>
                <p className="hidden lg:block text-sm max-w-xs" style={{ color: MUTED }}>{role.body}</p>
                <a href="#" aria-label={`View ${role.title}`} className="shrink-0 ml-auto" style={{ color: BRAND_BLUE }}>
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <button type="button" className="border text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ borderColor: BRAND_BLUE, color: BRAND_BLUE }}>
              View All Openings
            </button>
          </div>
        </div>
      </section>

      {/* Repeat CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center text-left">
        <div>
          <h2 className="text-3xl font-bold mb-4" style={{ color: INK }}>Build the future with us</h2>
          <p className="text-base leading-relaxed mb-6 max-w-sm" style={{ color: MUTED }}>
            If you're passionate about technology, innovation and solving complex challenges, we'd love to hear from you. Our door is always open for exceptional talent.
          </p>
          <button type="button" className="text-white text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer animate-pulse" style={{ backgroundColor: BRAND_BLUE }}>
            Send Your CV
          </button>
        </div>
        <div className="rounded-2xl overflow-hidden">
          <img src="/images/careers/6.webp" alt="Overhead view of a round-table meeting room" className="w-full h-[280px] object-cover" />
        </div>
      </section>

      {/* Dark banner */}
      <section className="max-w-6xl mx-auto px-6 pb-24 text-left">
        <div className="relative rounded-3xl overflow-hidden p-10 md:p-16" style={{ backgroundColor: "#0A0E1A" }}>
          <img src="/images/careers/Submit_CV_Background.webp" className="absolute inset-0 w-full h-full object-cover opacity-15" alt="CV Background" />
          <div className="relative max-w-lg z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Don't see the right role?</h2>
            <p className="text-white/70 text-base leading-relaxed mb-8">
              We're always looking for talented people. Send us your CV and we'll reach out when the right opportunity comes up. Even if your role isn't listed, we might just create one for you.
            </p>
            <button type="button" className="text-white text-sm font-semibold px-6 py-3 rounded-lg cursor-pointer" style={{ backgroundColor: BRAND_BLUE }}>
              Send Your CV &rarr;
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
