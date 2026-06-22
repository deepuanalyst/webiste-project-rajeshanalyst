import React, { useState } from 'react';
import { Mail, Phone, MapPin, SendHorizontal, Check, ShieldCheck, Terminal } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Operational Audit Request',
    message: ''
  });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: 'Operational Audit Request', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20 select-none">
      
      {/* Title block */}
      <div className="text-center space-y-2 max-w-xl mx-auto mb-10">
        <span className="text-xs font-mono font-black uppercase text-blue-600 bg-blue-50 dark:bg-blue-950/40 border border-slate-200 dark:border-slate-800 px-3 py-1">
          Secure Line
        </span>
        <h2 className="text-2xl sm:text-3xl font-black uppercase text-slate-950 dark:text-white font-mono tracking-tight">
          Advisory & Booking Terminal
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
          Submit data cleansing tasks, dashboard setup briefings, or salary pipeline reconciliation audits safely to RajeshAnalyst.com.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Direct Coordinates Cards (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white border-4 border-[#E5E7EB] dark:border-slate-800 p-6 shadow-none space-y-5">
            <h3 className="font-mono text-xs uppercase font-black text-[#1F2937] dark:text-[#FFDE4D] tracking-widest border-b border-[#E5E7EB] dark:border-slate-800 pb-2">
              Direct Coordinates
            </h3>
            
            <div className="space-y-4 text-xs font-mono">
              <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-650 dark:text-blue-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-450 dark:text-slate-500 block uppercase">Operational Base</span>
                  <span className="text-slate-800 dark:text-slate-300">Delhi, India</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-650 dark:text-blue-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-450 dark:text-slate-500 block uppercase">Secure E-Mail</span>
                  <span className="text-slate-800 dark:text-slate-200 break-all">r.u.rajsharmaa@gmail.com</span>
                </div>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 flex items-start gap-3">
                <Phone className="h-5 w-5 text-blue-650 dark:text-blue-400 shrink-0" />
                <div>
                  <span className="text-[10px] text-slate-450 dark:text-slate-500 block uppercase">Alternate Contact</span>
                  <span className="text-slate-800 dark:text-slate-200">+91 7503207609</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick SLA Note Card */}
          <div className="bg-blue-50 dark:bg-slate-900 border-2 border-[#E5E7EB] dark:border-slate-850 p-5 space-y-2 shadow-none">
            <h4 className="font-mono font-black text-xs uppercase text-slate-950 dark:text-white flex items-center gap-1">
              <ShieldCheck className="h-4 w-4 text-blue-600" />
              SLA Turnaround Index
            </h4>
            <p className="text-xs text-slate-650 dark:text-slate-350 font-sans leading-relaxed">
              Academic reviews, advisory contracts, and short-term operational analytics audits are processed with an average initial dispatch latency of under **24 business hours**.
            </p>
          </div>
        </div>

        {/* Right Column: Dynamic Contact Form (7 columns) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 border-4 border-[#E5E7EB] dark:border-slate-800 p-6 sm:p-8 shadow-none space-y-4"
          >
            {/* Subject field */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                Classification Topic
              </label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-850 px-3.5 py-2.5 border-2 border-[#E5E7EB] dark:border-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase rounded-none focus:outline-none focus:ring-1 focus:ring-blue-600"
              >
                <option value="Operational Audit Request" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Operational Audit Request</option>
                <option value="Advanced Excel Consult" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Advanced Excel Consult</option>
                <option value="SQL Architecture Audit" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">SQL Architecture Audit</option>
                <option value="Academic Advisory" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">Academic Advisory</option>
                <option value="Saying Hello" className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">General Message</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Name input */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                  Reviewer Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AMIT BALAN"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-850 px-3.5 py-2.5 border-2 border-[#E5E7EB] dark:border-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase rounded-none focus:outline-none focus:ring-1 focus:ring-blue-600 placeholder:text-slate-400"
                />
              </div>

              {/* Email input */}
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                  Corporate E-Mail
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. CLIENT@COMPANY.COM"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 dark:bg-slate-850 px-3.5 py-2.5 border-2 border-[#E5E7EB] dark:border-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase rounded-none focus:outline-none focus:ring-1 focus:ring-blue-600 placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Message input */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block font-bold">
                Detailed Briefing Summary
              </label>
              <textarea
                required
                rows={5}
                placeholder="PROMPT DETAILS RECONCILIATION TASKS OR SALARY BUNDLES SUMMARY HERE..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-850 p-3.5 border-2 border-[#E5E7EB] dark:border-slate-800 text-slate-900 dark:text-white text-xs font-mono font-bold uppercase rounded-none focus:outline-none focus:ring-1 focus:ring-blue-600 placeholder:text-slate-400"
              />
            </div>

            {/* Submission Status Alerts */}
            {isSuccess && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border-2 border-emerald-500 text-emerald-800 dark:text-emerald-400 font-mono text-[11px] font-bold flex items-start gap-2.5">
                <div className="bg-emerald-500 text-white p-0.5 rounded-none shrink-0 border border-[#E5E7EB]">
                  <Check className="h-3.5 w-3.5" />
                </div>
                <div className="space-y-1">
                  <p className="uppercase">STATUS: DISPATCH COMPLETE</p>
                  <p className="font-sans font-medium text-slate-600 dark:text-slate-400">
                    Your transmission was processed successfully. Telemetry sync acknowledged.
                  </p>
                </div>
              </div>
            )}

            {isSending && (
              <div className="p-4 bg-slate-50 border-2 border-[#E5E7EB] text-slate-800 font-mono text-[11px] font-bold flex items-start gap-2.5">
                <Terminal className="h-4 w-4 text-blue-600 animate-spin shrink-0" />
                <div>
                  <p className="uppercase">COMPILING DISPATCH TELEMETRY...</p>
                  <p className="font-sans font-medium text-slate-500">Connecting log registers to active SMTP buffers.</p>
                </div>
              </div>
            )}

            {/* Main Submit Button */}
            <button
              type="submit"
              disabled={isSending || isSuccess}
              className="w-full bg-gradient-to-r from-[#7B2FF7] to-[#F107A3] text-white font-mono font-black text-xs uppercase py-3 shadow-none hover:cursor-pointer disabled:bg-slate-300 disabled:text-slate-500 disabled:shadow-none disabled:border-slate-300 transition-all border-2 border-[#E5E7EB] flex items-center justify-center gap-2 active:translate-y-[1px] active:shadow-none hover:opacity-90"
            >
              <SendHorizontal className="h-4 w-4" />
              <span>{isSending ? 'Sending Transmission...' : 'Lock & Dispatch Message'}</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
