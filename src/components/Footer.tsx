import React from 'react';
import { PageId } from '../types';
import { MapPin, Mail, Sparkles, ChevronRight, Linkedin } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-white border-t-4 border-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-mono">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Profile Card / Brand */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="bg-blue-600 text-white border border-white px-2.5 py-0.5 shadow-[1.5px_1.5px_0px_0px_white] text-xs font-black">
              MIS
            </span>
            <span className="text-sm font-black tracking-wider uppercase">RAJESH SHARMA</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Specialized Data Analyst and Data Entry Specialist. Building high-utility Power BI indicators, structured relational memory blocks, and streamlined corporate MIS registers.
          </p>
          <div className="flex items-center space-x-2 text-[10px] text-emerald-400 font-bold bg-slate-900 border border-slate-800 p-2.5 w-max">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span>LAST LOG SYNC: 2026-06-22 06:10 UTC</span>
          </div>
        </div>

        {/* Directory Navigator / Links */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-[#FFDE4D] font-black border-b border-slate-800 pb-1">
            Index Registry
          </h4>
          <ul className="text-xs space-y-2.5">
            {[
              { id: 'home' as PageId, label: 'Control Terminal' },
              { id: 'about' as PageId, label: 'Technical Profile' },
              { id: 'blog' as PageId, label: 'Guides & SQL Blogs' },
              { id: 'contact' as PageId, label: 'Message Dispatcher' },
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => {
                    setCurrentPage(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="flex items-center space-x-1 text-slate-400 hover:text-[#FFDE4D] transition-colors hover:cursor-pointer uppercase font-bold text-[11px]"
                >
                  <ChevronRight className="h-3 w-3 shrink-0" />
                  <span>{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Location & Coordinates */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-blue-400 font-black border-b border-slate-800 pb-1">
            Contact Coordinates
          </h4>
          <p className="text-xs text-slate-400 flex items-center gap-2 font-sans">
            <MapPin className="h-4 w-4 shrink-0 text-slate-500" />
            <span>Delhi, India</span>
          </p>
          <p className="text-xs text-slate-400 flex items-center gap-2 font-sans">
            <Mail className="h-4 w-4 shrink-0 text-slate-500" />
            <span>r.u.rajsharmaa@gmail.com</span>
          </p>
          <div className="flex space-x-2 pt-1">
            <a
              href="https://www.linkedin.com/in/datamisanalyst/"
              target="_blank"
              rel="noreferrer"
              className="p-1.5 border border-slate-800 bg-slate-900 hover:bg-slate-800 text-white rounded-none shadow-[1px_1px_0px_0px_white] transition-transform active:translate-y-[1px]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
        <p>© {year} RajeshAnalyst.com • ALL RIGHTS RESERVED.</p>
        <p className="text-slate-600 bg-slate-900 px-2 py-1 font-bold">SHA-256 REGISTERED SYSTEM INDEX</p>
      </div>
    </footer>
  );
}
