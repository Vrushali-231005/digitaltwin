import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const sectionData = {
  services: {
    title: 'Our Services',
    subtitle: 'Enterprise-grade Digital Twin implementations',
    content: 'We provide end-to-end digital twin building blocks: IoT sensor data pipelines, physics-based simulations, 3D spatial environments, predictive maintenance engines, and operational dashboards. Our services ensure that your physical systems can be queried, simulated, and optimized in real-time.',
    color: 'from-blue-500 to-indigo-600',
  },
  technology: {
    title: 'Technology Stack',
    subtitle: 'Cutting edge visual and analytical tools',
    content: 'Our twins leverage WebGL/Three.js for high-fidelity 3D browser visualization, WebSockets and MQTT for real-time high-frequency data ingestion, and Machine Learning models (LSTM, Autoencoders) running on cloud runtimes for predicting asset fatigue and failure modes.',
    color: 'from-purple-500 to-pink-600',
  },
  showcase: {
    title: 'Project Showcase',
    subtitle: 'Proven impact across industries',
    content: 'From mapping complete thermodynamic properties of active data centers, to simulating traffic and public utilities for major metropolitan smart districts, our case studies showcase how deploying a digital twin reduces carbon footprint, enhances safety, and saves operational costs.',
    color: 'from-emerald-500 to-teal-600',
  },
};

export default function SectionDetail() {
  const { sectionId } = useParams();
  const data = sectionData[sectionId] || {
    title: 'Section Not Found',
    subtitle: 'The requested page does not exist.',
    content: 'Please return to the homepage to explore available sections.',
    color: 'from-red-500 to-rose-600',
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-indigo-500 selection:text-white">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6 pt-32 pb-20">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className={`h-2 w-24 bg-gradient-to-r ${data.color} rounded-full mb-6`} />

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
          {data.title}
        </h1>
        <p className="text-xl text-slate-400 mb-8">
          {data.subtitle}
        </p>

        <div className="prose prose-invert max-w-none">
          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            {data.content}
          </p>
        </div>

        <div className="mt-12 p-8 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm">
          <h3 className="text-lg font-semibold mb-2">Ready to learn more?</h3>
          <p className="text-slate-400 text-sm mb-6">
            Get in touch to learn how this module can be tailored to match your specific asset workflow.
          </p>
          <button className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 font-semibold transition-colors">
            Request Demo
          </button>
        </div>
      </div>
    </div>
  );
}
