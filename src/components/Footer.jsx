import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-900 text-slate-400 overflow-hidden">
      {/* Background Image with Black Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/Images/home/Footer_bg.webp"
          alt="Footer Background"
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />
      </div>

      <div className="max-w-[92%] mx-auto px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-1 group">
              <span className="text-xl font-bold tracking-tight text-white group-hover:text-blue-400 transition-colors">
                Dizx<span className="text-blue-500">Twin</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-sm text-slate-400">
              Building next-generation simulation platforms to model, simulate, and optimize complex industrial, urban, and commercial ecosystems.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 hover:bg-blue-600 hover:text-white rounded-lg transition-all duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 hover:bg-blue-500 hover:text-white rounded-lg transition-all duration-200">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Solutions */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Solutions</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/sector/gis-geospatial" className="hover:text-white transition-colors">Geospatial GIS</Link></li>
              <li><Link to="/sector/bridges-structures" className="hover:text-white transition-colors">Bridges & Structures</Link></li>
              <li><Link to="/sector/warehouse" className="hover:text-white transition-colors">Warehouse Management</Link></li>
              <li><Link to="/sector/electric-grid" className="hover:text-white transition-colors">Electric Grid</Link></li>
            </ul>
          </div>

          {/* Column 2: Platform */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Platform</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="/#phases" className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="/#explore" className="hover:text-white transition-colors">Industries</a></li>
              <li><a href="/#roi" className="hover:text-white transition-colors">ROI Calculator</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">Company</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} DizxTwin Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
