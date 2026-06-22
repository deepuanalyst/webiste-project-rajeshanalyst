import React from 'react';
import { PageId } from '../types';
import { BLOGS } from '../data/portfolioData';
import ExcelSandbox from './ExcelSandbox';
import SqlSandbox from './SqlSandbox';
import DashboardMIS from './DashboardMIS';
import { 
  ArrowRight, 
  Terminal, 
  Database, 
  FileSpreadsheet, 
  Award, 
  Layers, 
  Target, 
  TrendingUp, 
  Clock, 
  ChevronRight, 
  Code
} from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: PageId) => void;
  onSelectBlog: (blogId: string) => void;
}

export default function Home({ setCurrentPage, onSelectBlog }: HomeProps) {
  // Only extract featured or top 3 values for the Home page previews
  const featuredPost = BLOGS.find(b => b.isFeatured) || BLOGS[0];
  const otherPosts = BLOGS.filter(b => b.id !== featuredPost?.id).slice(0, 2);

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. HERO RECONCILIATION BANNER */}
      <section className="bg-slate-900 text-white py-12 md:py-20 border-b-4 border-slate-950 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none">
        <div className="absolute inset-0 opacity-[0.03] font-mono text-[9px] pointer-events-none select-none overflow-hidden leading-tight leading-[11px] hidden lg:block">
          {Array.from({ length: 40 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap">
              SELECT_ALL FROM telemetry_logs WHERE accuracy_percentage = 100 GROUP BY performance_score HAVING score &gt;= 95; INDEX=ACTIVE; INDEX_MULTIPLIER_BETA; SUMX(ALLOWANCE + BASE_SALARY);
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest bg-blue-600 text-white font-bold p-1.5 uppercase border border-white shadow-[1px_1px_0px_0px_rgba(255,255,255,1)]">
                🚀 Senior MIS Specialist
              </span>
              <span className="text-[10px] font-mono tracking-widest bg-emerald-900 border border-emerald-500 text-[#5dfd97] font-bold p-1.5 uppercase">
                ✓ 99.8% Audit Accuracy Verified
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none uppercase font-mono">
              RAJESH SHARMA <br />
              <span className="text-blue-400">Data Specialist</span>
            </h1>

            <p className="max-w-2xl text-slate-300 font-sans text-sm sm:text-base leading-relaxed">
              Transforming raw, unstructured business telemetry archives into high-speed management indicators. Experienced in automating Direct Payroll Operations, designing flawless Microsoft Excel formulas, and writing highly optimized PostgreSQL statements matching complex enterprise bounds.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setCurrentPage('blog')}
                className="bg-gradient-to-r from-[#7B2FF7] to-[#F107A3] text-white border-2 border-slate-950 px-6 py-2.5 shadow-[4px_4px_0px_0px_#FFDE4D] hover:cursor-pointer hover:translate-y-[-1px] transition-all font-mono font-black text-xs uppercase"
              >
                Read Expert Guides & Blogs →
              </button>
              <button
                onClick={() => setCurrentPage('contact')}
                className="bg-slate-800 hover:bg-slate-705 bg-slate-800 hover:bg-slate-700 text-white border-2 border-slate-950 px-6 py-2.5 shadow-[4px_4px_0px_0px_#000] hover:cursor-pointer hover:translate-y-[-1px] transition-all font-mono font-bold text-xs uppercase"
              >
                Inquire Rates & Direct Sync
              </button>
            </div>
          </div>

          {/* Quick Metrics Panel */}
          <div className="lg:col-span-4 bg-slate-950 border-2 border-slate-700 p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] self-center text-white space-y-4">
            <h3 className="font-mono text-xs uppercase font-black text-[#FFDE4D] tracking-wider border-b border-slate-850 pb-2 flex items-center justify-between">
              <span>Telemetry Snapshot</span>
              <span className="text-emerald-400">● ONLINE</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 p-3 border border-slate-800">
                <span className="text-[9px] text-slate-400 font-mono block uppercase">Data Audit Index</span>
                <span className="text-lg font-mono font-extrabold text-blue-400">99.8%</span>
              </div>
              <div className="bg-slate-900 p-3 border border-slate-800">
                <span className="text-[9px] text-slate-400 font-mono block uppercase">Spreadsheet Hours</span>
                <span className="text-lg font-mono font-extrabold text-[#FFDE4D]">12,000+</span>
              </div>
              <div className="bg-slate-900 p-3 border border-slate-800">
                <span className="text-[9px] text-slate-400 font-mono block uppercase">SQL Query Speeds</span>
                <span className="text-lg font-mono font-extrabold text-white">optimized</span>
              </div>
              <div className="bg-slate-900 p-3 border border-slate-800">
                <span className="text-[9px] text-slate-400 font-mono block uppercase">Typing Speed</span>
                <span className="text-lg font-mono font-extrabold text-emerald-400">50 WPM</span>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-500 text-center uppercase font-bold pt-1.5">
              Verified by Delhi Dev Authority (DDA)
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE PRODUCTION INTERACTIVE WORKSPACE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-mono font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/20 border border-slate-300 dark:border-slate-800 px-3 py-1">
            Active Analytics Laboratories
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-950 dark:text-white font-mono tracking-tight">
            Perform Live Operational Diagnostics
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
            Drag values inside the Excel parameter simulator, compile queries inside our SQL compiler, and inspect the real-time filtered corporate MIS registers.
          </p>
        </div>

        {/* Dashboards and Sandboxes */}
        <div className="space-y-12">
          
          {/* A. MIS EXECUTIVE REPORTING MODULE */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-blue-600 text-white p-1 border-2 border-slate-950 dark:border-slate-800">
                <Layers className="h-4 w-4" />
              </div>
              <span className="font-mono text-xs uppercase font-black text-slate-950 dark:text-white tracking-wider">
                Module Alpha: Operational MIS Dashboard
              </span>
            </div>
            <DashboardMIS />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {/* B. SQL RELATIONAL SIMULATOR */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-black text-white p-1 border border-slate-950 dark:border-slate-800">
                  <Database className="h-4 w-4 text-amber-400" />
                </div>
                <span className="font-mono text-xs uppercase font-black text-slate-955 dark:text-white tracking-wider">
                  Module Beta: SQL Query Console
                </span>
              </div>
              <SqlSandbox />
            </div>

            {/* C. EXCEL FORMULA EVALUATION RIG */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="bg-emerald-600 text-white p-1 border-2 border-slate-950 dark:border-slate-800">
                  <FileSpreadsheet className="h-4 w-4" />
                </div>
                <span className="font-mono text-xs uppercase font-black text-slate-950 dark:text-white tracking-wider">
                  Module Gamma: Excel Compiler Engine
                </span>
              </div>
              <ExcelSandbox />
            </div>
          </div>

        </div>
      </section>

      {/* 3. FEATURED WORK & BLOG HIGHLIGHTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t-2 border-slate-200 dark:border-slate-800 pt-12 space-y-6">
        
        <div className="flex items-center justify-between border-b-2 border-slate-950 dark:border-slate-800 pb-2">
          <h3 className="font-mono font-black text-sm uppercase text-slate-950 dark:text-white tracking-wider flex items-center gap-1.5">
            <Code className="h-4 w-4 text-[#7B2FF7] shrink-0" />
            Guides & SQL Blogs
          </h3>
          <button
            onClick={() => setCurrentPage('blog')}
            className="text-xs font-mono font-bold uppercase text-blue-600 dark:text-blue-400 hover:underline hover:cursor-pointer font-black"
          >
            Browse All ({BLOGS.length}) →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Featured Post Box (8 columns) */}
          {featuredPost && (
            <button
              onClick={() => onSelectBlog(featuredPost.id)}
              className="lg:col-span-8 w-full text-left bg-orange-50/50 dark:bg-orange-950/10 p-6 border-2 border-slate-950 dark:border-slate-800 shadow-[4px_4px_0px_0px_#000] dark:shadow-none hover:bg-orange-100/30 transition-colors flex flex-col space-y-4 hover:cursor-pointer"
            >
              <div className="flex justify-between items-center text-[10px] font-mono w-full">
                <span className="bg-gradient-to-r from-[#7B2FF7] to-[#F107A3] text-white font-bold uppercase px-2 py-0.5 text-[9px] tracking-wider">
                  {featuredPost.category}
                </span>
                <span className="text-slate-500 font-bold">{featuredPost.readTime}</span>
              </div>
              <h4 className="font-mono font-black text-sm md:text-base uppercase text-slate-950 dark:text-white leading-snug">
                {featuredPost.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-450 font-sans leading-relaxed line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <span className="text-[10px] font-mono text-blue-600 dark:text-blue-400 font-black uppercase tracking-wider self-start flex items-center gap-0.5 mt-1">
                Read Structured Playbook <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}

          {/* Other Blogs List (4 columns) */}
          <div className="lg:col-span-4 space-y-4 divide-y divide-slate-200 dark:divide-slate-800">
            {otherPosts.map((op, idx) => (
              <button
                key={op.id}
                onClick={() => onSelectBlog(op.id)}
                className={`w-full text-left group hover:cursor-pointer block space-y-2 ${idx > 0 ? 'pt-4' : ''}`}
              >
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-black">
                  {op.category} • {op.publishedDate}
                </p>
                <h5 className="font-mono font-black text-xs text-slate-950 dark:text-white uppercase group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {op.title}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 font-sans leading-relaxed">{op.excerpt}</p>
              </button>
            ))}
          </div>
        </div>

      </section>

      {/* 4. RECOGNITION CALL TO ACTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FFDE4D] text-slate-950 p-8 border-4 border-slate-950 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none space-y-4">
          <div className="flex items-center space-x-2">
            <Award className="h-6 w-6 text-slate-950 shrink-0" />
            <span className="font-mono font-black text-xs uppercase tracking-wider bg-slate-950 text-[#FFDE4D] px-2.5 py-1">
              Certificate of Operational Recognition
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black uppercase font-mono leading-none">
            Need Absolute Data Accuracy & Reconciliation in Your Channels?
          </h3>
          <p className="text-xs sm:text-sm font-sans leading-relaxed text-slate-900 font-medium max-w-4xl">
            In my earlier roles, I audited multi-regional payroll sheets across secretariats, successfully lifting data processing accuracy ratings from 89% to a flawless 99.8%. I automate reporting loops that save corporate teams up to 10-15 operational billing hours per week.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setCurrentPage('contact')}
              className="bg-gradient-to-r from-[#7B2FF7] to-[#F107A3] text-white font-mono font-black text-xs uppercase px-6 py-3 border-2 border-slate-950 transition-all hover:cursor-pointer shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] hover:opacity-90"
            >
              Initiate Direct Sync Now
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
