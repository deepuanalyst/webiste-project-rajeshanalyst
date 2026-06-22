import React from 'react';
import { Briefcase, Award, MapPin, Mail, Phone, Calendar, ShieldCheck, FileText, CheckCircle2, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 pb-20 select-none">
      
      {/* 1. PERSONAL HEADER/CARD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Card: Quick Bio & Contact Infobox */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 border-4 border-[#E5E7EB] dark:border-slate-800 p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] dark:shadow-none space-y-5 text-[#1F2937] dark:text-white">
          <div className="bg-gradient-to-r from-[#7B2FF7] to-[#F107A3] text-white p-5 font-mono">
            <span className="text-[9px] uppercase font-bold tracking-widest block bg-slate-950/40 text-center mb-2 px-1.5 py-0.5">
              Verified Technical Dossier
            </span>
            <div className="text-center">
              <h2 className="text-xl font-black tracking-wider uppercase">RAJESH SHARMA</h2>
              <p className="text-xs font-bold opacity-90 mt-1">Delhi, India</p>
            </div>
          </div>

          <div className="font-mono text-xs space-y-3.5 pt-2">
            <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
              <MapPin className="h-4 w-4 text-[#7B2FF7] shrink-0" />
              <span>Delhi, India</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
              <Phone className="h-4 w-4 text-[#7B2FF7] shrink-0" />
              <span>+91 7503207609</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
              <Mail className="h-4 w-4 text-[#7B2FF7] shrink-0" />
              <span className="break-all text-blue-600 dark:text-blue-400 font-bold">r.u.rajsharmaa@gmail.com</span>
            </div>
            <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
              <FileText className="h-4 w-4 text-[#7B2FF7] shrink-0" />
              <a 
                href="https://www.linkedin.com/in/datamisanalyst/"
                target="_blank"
                rel="noreferrer"
                className="hover:underline text-blue-650 dark:text-blue-400 font-black cursor-pointer"
              >
                LinkedIn Profile ↗
              </a>
            </div>
          </div>

          {/* Quick Stats Block */}
          <div className="border-t border-[#E5E7EB] dark:border-slate-800 pt-4 space-y-2">
            <h4 className="font-mono text-[11px] uppercase tracking-wider font-extrabold text-[#1F2937] dark:text-white">Professional Span</h4>
            <div className="grid grid-cols-2 gap-2 text-center text-xs font-mono font-bold">
              <div className="bg-[#F9FAFB] dark:bg-slate-800 p-2.5 border border-[#E5E7EB] dark:border-slate-700 w-full">
                <span className="text-[9px] text-slate-400 block uppercase">Experience</span>
                <span className="text-[#7B2FF7] text-sm font-black">11+ Years</span>
              </div>
              <div className="bg-[#F9FAFB] dark:bg-slate-800 p-2.5 border border-[#E5E7EB] dark:border-slate-700 w-full">
                <span className="text-[9px] text-slate-400 block uppercase">Accuracy</span>
                <span className="text-emerald-600 text-sm font-black">&gt;90% SLA</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: PROFILESUMMARY */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-mono font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/40 border border-slate-200 dark:border-slate-800 px-3 py-1">
              Dossier Synopsis
            </span>
            <h3 className="text-2xl sm:text-3xl font-black uppercase font-mono text-slate-950 dark:text-white tracking-tight">
              Executive Profile
            </h3>
          </div>
          
          <p className="text-slate-700 dark:text-slate-350 text-sm sm:text-base leading-relaxed font-sans">
            MIS Analyst with **11+ years of experience** in MIS Reporting, Data Management, Salary Processing, Advanced Excel, and SQL. Experienced in preparing management reports, data validation, report automation, and business analysis. Strong ability to manage large datasets, improve reporting accuracy, and support data-driven decision-making.
          </p>

          {/* Key Roles tags */}
          <div className="flex flex-wrap gap-2 pt-2">
            {['MIS Analyst', 'MIS Executive', 'Advanced Excel', 'SQL', 'MIS Reporting', 'Management Reporting', 'Data Analysis'].map((role) => (
              <span
                key={role}
                className="text-[10px] font-mono font-black uppercase bg-[#F3F4F6] dark:bg-slate-800 text-[#1F2937] dark:text-[#FFDE4D] px-2.5 py-1.5 border border-[#E5E7EB] dark:border-slate-705"
              >
                {role}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. TECHNICAL SKILLS GRID */}
      <div className="space-y-6">
        <h3 className="font-mono font-black text-base uppercase text-[#1F2937] dark:text-white tracking-wider border-b-2 border-[#E5E7EB] dark:border-slate-800 pb-2">
          Technical Toolkit Registers
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
          {/* Excel Skill Card */}
          <div className="bg-[#F9FAFB] dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-700 p-5 space-y-4 shadow-none">
            <h4 className="font-black text-xs uppercase bg-emerald-600 text-white p-1.5 border border-[#E5E7EB] text-center">
              Advanced Excel
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['XLOOKUP', 'VLOOKUP', 'HLOOKUP', 'INDEX-MATCH', 'Pivot Tables', 'Conditional Formatting', 'Data Validation', 'COUNTIF', 'SUMIF', 'Charts', 'Data Cleaning', 'MIS Reporting'].map((skill) => (
                <span key={skill} className="text-[10px] font-bold text-[#1F2937] dark:text-white bg-[#F3F4F6] dark:bg-[#2D3748] border border-[#E5E7EB] dark:border-[#4B5563] px-2 py-0.5">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* SQL Skill Card */}
          <div className="bg-[#F9FAFB] dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-700 p-5 space-y-4 shadow-none font-mono">
            <h4 className="font-black text-xs uppercase bg-blue-600 text-white p-1.5 border border-[#E5E7EB] text-center">
              SQL Engine
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['SELECT', 'WHERE', 'ORDER BY', 'JOINS', 'GROUP BY', 'HAVING', 'Subqueries', 'Aggregate Functions', 'Data Filtering', 'Report Queries'].map((skill) => (
                <span key={skill} className="text-[10px] font-bold text-[#1F2937] dark:text-white bg-[#F3F4F6] dark:bg-[#2D3748] border border-[#E5E7EB] dark:border-[#4B5563] px-2 py-0.5">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Other Capabilities */}
          <div className="bg-[#F9FAFB] dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-700 p-5 space-y-4 shadow-none">
            <h4 className="font-black text-xs uppercase bg-purple-600 text-white p-1.5 border border-[#E5E7EB] text-center">
              Supplementary Skillset
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {['MIS Reporting', 'Management Reporting', 'Data Analysis', 'Salary Processing', 'Data Validation', 'Report Automation', 'Team Coordination'].map((skill) => (
                <span key={skill} className="text-[10px] font-bold text-[#1F2937] dark:text-white bg-[#F3F4F6] dark:bg-[#2D3748] border border-[#E5E7EB] dark:border-[#4B5563] px-2 py-0.5">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3. EXPERIENCE TIMELINE */}
      <div className="space-y-6">
        <h3 className="font-mono font-black text-base uppercase text-[#1F2937] dark:text-white tracking-wider border-b-2 border-[#E5E7EB] dark:border-slate-800 pb-2 flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-[#7B2FF7] shrink-0" />
          Professional Experience
        </h3>

        <div className="bg-white dark:bg-slate-900 border-4 border-[#E5E7EB] dark:border-slate-800 p-6 sm:p-8 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-none space-y-4 text-[#1F2937] dark:text-white">
          <div className="flex flex-col md:flex-row md:justify-between md:items-start border-b-2 border-[#E5E7EB] dark:border-slate-800 pb-4 gap-2">
            <div>
              <h4 className="font-mono font-black text-base text-[#7B2FF7] uppercase">
                Absolute Security and Allied Services Pvt. Ltd.
              </h4>
              <p className="text-sm font-sans font-extrabold text-slate-900 dark:text-white mt-1">
                MIS Analyst
              </p>
            </div>
            <div className="font-mono text-xs font-bold text-slate-500 bg-slate-150 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 px-3 py-1.5 md:self-auto self-start">
              Jan 2016 – Jul 2025
            </div>
          </div>

          <ul className="text-xs sm:text-sm text-slate-750 dark:text-slate-350 list-none space-y-3 font-sans pt-2">
            {[
              'Prepared daily, weekly, and monthly MIS reports for management review.',
              'Generated salary reports using Advanced Excel formulas and automation.',
              'Maintained and validated large datasets to ensure data accuracy.',
              'Performed data cleaning, reconciliation, and report generation activities.',
              'Coordinated with HR, Operations, and Accounts teams for reporting requirements.',
              'Managed communication bill reports and operational MIS.',
              'Improved reporting efficiency through Excel automation and process optimization.',
              'Presented analytical reports and business insights to management.'
            ].map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-600 shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4. EDUCATION & CERTIFICATIONS & ACHIEVEMENTS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
         {/* Education */}
        <div className="bg-white dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-800 p-6 shadow-none space-y-4 text-[#1F2937] dark:text-white">
          <h4 className="font-mono font-black text-xs uppercase text-[#1F2937] dark:text-white border-b-2 border-[#E5E7EB] dark:border-slate-800 pb-2 flex items-center gap-1.5">
            <GraduationCap className="h-4.5 w-4.5 text-[#7B2FF7]" />
            Education
          </h4>
          <div className="space-y-1">
            <h5 className="font-sans font-black text-xs text-[#1F2937] dark:text-slate-200">Himalayan Garhwal University</h5>
            <p className="font-mono text-[11px] text-slate-500">Bachelor of Arts</p>
          </div>
        </div>

         {/* Certifications */}
        <div className="bg-white dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-800 p-6 shadow-none space-y-4 font-mono text-[#1F2937] dark:text-white">
          <h4 className="font-black text-xs uppercase text-[#1F2937] dark:text-white border-b-2 border-[#E5E7EB] dark:border-slate-800 pb-2 flex items-center gap-1.5 font-mono">
            <Award className="h-4.5 w-4.5 text-[#7b2ff7]" />
            Certifications
          </h4>
          <ul className="text-xs space-y-2.5 font-bold">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#F107A3] inline-block" />
              <span>Advanced Excel (2024)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#F107A3] inline-block" />
              <span>SQL (2024)</span>
            </li>
          </ul>
        </div>

         {/* Achievements */}
        <div className="bg-white dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-800 p-6 shadow-none space-y-4 text-[#1F2937] dark:text-white">
          <h4 className="font-mono font-black text-xs uppercase text-[#1F2937] dark:text-white border-b-2 border-[#E5E7EB] dark:border-[#4B5563] pb-2 flex items-center gap-1.5">
            <ShieldCheck className="h-4.5 w-4.5 text-[#7B2FF7]" />
            Key Achievement
          </h4>
          <div className="p-3 bg-[#FFDE4D]/10 border border-[#FFDE4D] text-[#1F2937] dark:text-slate-300 text-xs font-sans leading-relaxed">
            **Certificate of Recognition** for achieving above **90% operational performance** during Jan–Mar 2025.
          </div>
        </div>

      </div>

    </div>
  );
}
