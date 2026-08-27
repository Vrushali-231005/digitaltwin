import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CASE_STUDIES } from '../constants';

export default function CaseStudyDetail() {
  const { caseStudyId } = useParams();

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [caseStudyId]);

  const study = CASE_STUDIES.find(s => s.id === caseStudyId);

  if (!study) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-900 px-6">
        <h1 className="text-4xl font-extrabold mb-4">Case Study Not Found</h1>
        <p className="text-slate-500 mb-8">The requested case study could not be located.</p>
        <Link to="/" className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-slate-900 min-h-screen relative pt-24 pb-20">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#fff_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-[92%] mx-auto px-6 relative z-10 pt-10">
        
        {/* Navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 text-sm font-semibold mb-8 transition-colors group"
        >
          <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Dashboard
        </Link>

        {/* Banner */}
        <div className="relative h-[280px] sm:h-[380px] rounded-3xl border border-slate-100 overflow-hidden mb-12 shadow-lg">
          <img
            src={study.image}
            alt={study.title}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.75]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
          
          <div className="absolute bottom-8 left-8 right-8 text-left">
            <span className="inline-block px-3 py-1 rounded bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest mb-3">
              Case Study
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-2">{study.title}</h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-xl font-medium">{study.shortDesc}</p>
          </div>
        </div>

        {/* Stats Summary Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-6 rounded-2xl border border-slate-150 bg-slate-50 mb-12 text-center">
          {study.stats.map((st, idx) => (
            <div key={idx} className="space-y-1 py-2 sm:py-0 sm:border-r border-slate-200 last:border-0">
              <div className="text-3xl font-black text-blue-600 tracking-tight">{st.value}</div>
              <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wide">{st.label}</div>
            </div>
          ))}
        </div>

        {/* Project Narrative */}
        <div className="space-y-10 text-left">
          
          {/* Challenge */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-1.5 h-6 rounded bg-orange-500" />
              The Challenge
            </h2>
            <p className="text-slate-650 text-base leading-relaxed sm:text-lg">
              {study.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-1.5 h-6 rounded bg-blue-600" />
              Our Solution
            </h2>
            <p className="text-slate-650 text-base leading-relaxed sm:text-lg">
              {study.solution}
            </p>
          </div>

          {/* Results */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2.5">
              <span className="w-1.5 h-6 rounded bg-emerald-500" />
              Operational Results
            </h2>
            <p className="text-slate-650 text-base leading-relaxed sm:text-lg">
              {study.results}
            </p>
          </div>

        </div>

        {/* Footer Contact */}
        <div className="mt-16 p-8 rounded-3xl border border-slate-150 bg-slate-50 text-center space-y-6">
          <h3 className="text-lg font-bold text-slate-900">Deploy a similar framework for your assets</h3>
          <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
            Get in touch with an engineering consultant to review your telemetry requirements and construct a roadmap.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/"
              className="px-6 py-3 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
            >
              Back to Home
            </Link>
            <a
              href="/#contact"
              className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-colors shadow-md shadow-blue-600/10"
            >
              Contact Engineering
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
