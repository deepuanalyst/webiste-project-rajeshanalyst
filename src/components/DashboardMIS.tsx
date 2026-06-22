import React, { useState } from 'react';
import { MOCK_EMPLOYEE_DB } from '../data/resumeData';
import { BarChart3, TrendingUp, Users, Award, ShieldAlert, Sparkles, Filter } from 'lucide-react';

export default function DashboardMIS() {
  const [selectedDeptFilter, setSelectedDeptFilter] = useState<string>('ALL');

  // Filter employees
  const filteredEmployees = selectedDeptFilter === 'ALL'
    ? MOCK_EMPLOYEE_DB
    : MOCK_EMPLOYEE_DB.filter(e => e.department === selectedDeptFilter);

  // Compute metrics
  const totalEmployees = filteredEmployees.length;
  const totalNetPayroll = filteredEmployees.reduce((sum, e) => sum + e.netSalary, 0);
  const averagePerformance = filteredEmployees.length > 0
    ? (filteredEmployees.reduce((sum, e) => sum + e.performanceScore, 0) / filteredEmployees.length).toFixed(1)
    : '0';
  
  const averageAttendance = filteredEmployees.length > 0
    ? (filteredEmployees.reduce((sum, e) => sum + e.attendanceRate, 0) / filteredEmployees.length).toFixed(1)
    : '0';

  // Find top performer
  const topPerformer = filteredEmployees.length > 0
    ? [...filteredEmployees].sort((a, b) => b.performanceScore - a.performanceScore)[0]
    : null;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-none p-6 border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none transition-colors duration-200" id="mis-executive-dashboard">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-6 pb-4 border-b-2 border-[#E5E7EB] dark:border-slate-800">
        <div>
          <h3 className="text-sm font-mono font-black uppercase text-slate-950 dark:text-white tracking-wider flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0" />
            Operational MIS Report
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-1">Live aggregated statistics representing absolute accuracy & team reconciliation</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 self-start lg:self-auto">
          <div className="flex items-center space-x-1">
            <Filter className="h-3.5 w-3.5 text-slate-505 dark:text-slate-400 shrink-0" />
            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono font-bold uppercase">Filter:</span>
          </div>
          <div className="flex flex-wrap bg-slate-100 dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 p-1 rounded-none text-xs font-mono font-bold">
            {['ALL', 'Operations', 'HR', 'Accounts', 'IT'].map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDeptFilter(dept)}
                className={`px-2.5 py-1 rounded-none hover:cursor-pointer transition-all duration-100 ${
                  selectedDeptFilter === dept
                    ? 'bg-blue-600 text-white border border-blue-750'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {/* Total Payroll */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400 font-black">Total Payroll Expense</span>
            <div className="text-base font-mono font-black text-slate-950 dark:text-white">
              ₹ {totalNetPayroll.toLocaleString('en-IN')}
            </div>
            <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-bold uppercase">✨ Audited Salary</p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/40 border border-[#E5E7EB] dark:border-slate-800 text-blue-605 dark:text-blue-400 p-2 rounded-none shrink-0">
            <TrendingUp className="h-4 w-4" />
          </div>
        </div>

        {/* Headcount */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400 font-black">Active Headcount</span>
            <div className="text-base font-mono font-black text-slate-950 dark:text-white">
              {totalEmployees} Employees
            </div>
            <p className="text-[9px] text-slate-555 dark:text-slate-400 font-mono font-bold uppercase">Checked Database</p>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-slate-955 dark:text-slate-200 p-2 rounded-none shrink-0">
            <Users className="h-4 w-4" />
          </div>
        </div>

        {/* Aggregated Performance */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 dark:text-slate-400 font-black">Avg Performance</span>
            <div className="text-base font-mono font-black text-slate-950 dark:text-white">
              {averagePerformance}%
            </div>
            <p className="text-[9px] text-blue-600 dark:text-blue-400 font-mono font-black uppercase font-bold">Goal: &gt;85%</p>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/40 border border-[#E5E7EB] dark:border-slate-800 text-blue-605 dark:text-blue-400 p-2 rounded-none shrink-0">
            <Award className="h-4 w-4" />
          </div>
        </div>

        {/* Attendance Index */}
        <div className="bg-white dark:bg-slate-950 p-4 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-555 dark:text-slate-400 font-black">Attendance Index</span>
            <div className="text-base font-mono font-black text-slate-950 dark:text-white">
              {averageAttendance}%
            </div>
            <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-bold uppercase">✓ Optimal State</p>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800 border border-[#E5E7EB] dark:border-slate-700 text-slate-950 dark:text-slate-200 p-2 rounded-none shrink-0">
            <ShieldAlert className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Visual Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department-wise spending ratios & details */}
        <div className="bg-white dark:bg-slate-955 p-5 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-mono font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-4 border-b border-[#E5E7EB] dark:border-slate-800 pb-1">
              Department Performance Breakdown
            </h4>
            <div className="space-y-3.5">
              {['Operations', 'HR', 'Accounts', 'IT'].map((dept) => {
                const list = MOCK_EMPLOYEE_DB.filter(e => e.department === dept);
                const scoreAvg = list.length > 0 
                  ? Math.round(list.reduce((sum, e) => sum + e.performanceScore, 0) / list.length) 
                  : 0;
                
                return (
                  <div key={dept} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-mono font-black uppercase text-slate-955 dark:text-slate-200">{dept} Team</span>
                      <span className="font-mono text-blue-600 dark:text-blue-400 font-bold">{scoreAvg}% Avg Score</span>
                    </div>
                    {/* SVG progress bar */}
                    <div className="w-full bg-slate-100 dark:bg-slate-900 border border-[#E5E7EB] dark:border-slate-800 rounded-none h-3.5 overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          dept === 'Operations' ? 'bg-blue-600' :
                          dept === 'HR' ? 'bg-slate-900 dark:bg-slate-705' :
                          dept === 'Accounts' ? 'bg-[#7B2FF7]' :
                          'bg-slate-500'
                        }`}
                        style={{ width: `${scoreAvg}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-blue-50 dark:bg-blue-955/25 border-2 border-[#E5E7EB] dark:border-slate-800 rounded-none p-3.5 text-xs text-blue-900 dark:text-blue-200 mt-5 flex items-center space-x-2">
            <Sparkles className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
            <p className="font-sans leading-relaxed text-slate-900 dark:text-slate-200 font-medium font-bold">
              Operations team achieves continuous above 90% performance levels during seasonal processing blocks.
            </p>
          </div>
        </div>

        {/* Staff details list inside filtered department */}
        <div className="bg-white dark:bg-slate-955 p-5 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-3 pb-1 border-b border-[#E5E7EB] dark:border-slate-800">
              <h4 className="text-xs font-mono font-black uppercase tracking-widest text-slate-555 dark:text-slate-400">
                Staff Register ({filteredEmployees.length})
              </h4>
              <span className="text-[10px] font-mono bg-[#F9FAFB] dark:bg-slate-800 px-2.5 py-0.5 border border-[#E5E7EB] dark:border-slate-755 text-[#1F2937] dark:text-slate-200 font-bold uppercase">
                {selectedDeptFilter} Mode
              </span>
            </div>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 overflow-y-auto max-h-[165px] pr-1.5 space-y-2">
              {filteredEmployees.map((emp) => (
                <div key={emp.id} className="pt-2 pb-1.5 flex items-center justify-between text-xs">
                  <div className="space-y-0.5">
                    <p className="font-bold text-slate-950 dark:text-white font-sans uppercase">{emp.name}</p>
                    <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400">{emp.id} • {emp.department}</p>
                  </div>
                  <div className="text-right space-y-0.5">
                    <p className="font-mono text-slate-900 dark:text-slate-100 font-extrabold font-bold">₹ {emp.netSalary.toLocaleString('en-IN')}</p>
                    <p className="text-[10px] text-blue-600 dark:text-blue-400 font-extrabold font-mono uppercase font-bold">Perf: {emp.performanceScore}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {topPerformer && (
            <div className="border-t-2 border-[#E5E7EB] dark:border-slate-800 pt-3 flex justify-between items-center text-xs font-mono">
              <span className="text-slate-555 dark:text-slate-400 font-bold uppercase">🏆 Top Performer:</span>
              <span className="font-black text-slate-950 dark:text-white bg-blue-50 dark:bg-blue-955/25 border border-[#E5E7EB] dark:border-slate-805 px-3 py-1 font-bold">
                {topPerformer.name} ({topPerformer.performanceScore}%)
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
