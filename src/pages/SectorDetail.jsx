import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SECTORS } from '../constants';

export default function SectorDetail() {
  const { sectorId } = useParams();
  
  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [sectorId]);

  const sector = SECTORS.find(s => s.id === sectorId);

  if (!sector) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-slate-900 px-6">
        <h1 className="text-4xl font-extrabold mb-4">Sector Not Found</h1>
        <p className="text-slate-500 mb-8">The requested sector does not exist in our catalog.</p>
        <Link to="/" className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-colors">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-slate-900 min-h-screen relative pt-24 pb-20">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#fff_70%,transparent_100%)] pointer-events-none z-0" />

      <div className="max-w-[92%] mx-auto px-6 relative z-10 pt-10">
        
        {/* Navigation Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-900 text-sm font-semibold mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </Link>

        {/* Sector Header Image & Badge */}
        <div className="relative h-[250px] sm:h-[350px] rounded-3xl border border-slate-100 overflow-hidden mb-10 shadow-lg">
          <img
            src={sector.image}
            alt={sector.title}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
          
          <div className="absolute bottom-6 left-6 right-6 text-left">
            <span className="inline-block px-3 py-1 rounded bg-blue-600 text-white text-xs font-bold uppercase tracking-wider mb-3">
              {sector.category.replace('-', ' ')}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">{sector.title}</h1>
          </div>
        </div>

        {/* Sector Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start text-left">
          {/* Main Info */}
          <div className="md:col-span-2 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Overview</h2>
            <p className="text-slate-600 text-base leading-relaxed sm:text-lg">
              {sector.longDesc}
            </p>

            <div className="pt-6 border-t border-slate-100 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">How it works</h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                By constructing a virtual counterpart of physical assets, we overlay active sensor points onto a 3D structural mesh. Operators monitor cycles, trace heat dissipation, analyze structural strains, and run simulated optimization sandboxes before executing physical updates.
              </p>
            </div>
          </div>

          {/* Metrics Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-150 bg-slate-50 p-6 space-y-6">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-3">
                Expected Impact
              </h3>
              
              <div className="space-y-6">
                {sector.metrics.map((metric, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-3xl font-black text-blue-600 tracking-tight">
                      {metric.value}
                    </div>
                    <div className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Widget */}
            <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm">Need a customized mock?</h4>
              <p className="text-slate-550 text-xs leading-relaxed">
                Schedule a consultation to see a simulated 3D model designed for your specific operation.
              </p>
              <Link
                to={`/request-demo/${sector.id}`}
                className="block w-full text-center px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors shadow-sm"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
