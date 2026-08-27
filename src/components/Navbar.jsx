import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="max-w-[92%] mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-1">
          <span className="text-2xl font-semibold tracking-tight text-slate-900">
            Dizx<span className="font-extrabold">Twin</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          <a href="/#explore" className="text-slate-650 hover:text-slate-900 font-medium text-sm transition-colors">
            Industries
          </a>
          <a href="/#phases" className="text-slate-650 hover:text-slate-900 font-medium text-sm transition-colors">
            Platform overview
          </a>
          <Link to="/about" className="text-slate-650 hover:text-slate-900 font-medium text-sm transition-colors">
            About Us
          </Link>
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all duration-200 shadow-md shadow-blue-600/10 active:scale-[0.98]"
          >
            Request a demo
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            type="button"
            className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 hover:text-slate-900 focus:outline-none"
          >
            {!isOpen ? (
              <Menu className="block h-6 w-6" />
            ) : (
              <X className="block h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-6 py-4 space-y-3 shadow-md animate-fade-in-up">
          <a
            href="/#explore"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 hover:text-slate-900 font-medium text-sm"
          >
            Industries
          </a>
          <a
            href="/#phases"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 hover:text-slate-900 font-medium text-sm"
          >
            Platform overview
          </a>
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            className="block py-2 text-slate-700 hover:text-slate-900 font-medium text-sm text-left"
          >
            About Us
          </Link>
          <div className="pt-2">
            <a
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="block text-center py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm shadow-md"
            >
              Request a demo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
