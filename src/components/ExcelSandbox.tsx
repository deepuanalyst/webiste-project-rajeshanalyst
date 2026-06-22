import React, { useState } from 'react';
import { MOCK_EMPLOYEE_DB } from '../data/resumeData';
import { FileSpreadsheet, Play, HelpCircle, RefreshCw, Layers } from 'lucide-react';

type FormulaType = 'XLOOKUP' | 'SUMIF' | 'COUNTIF' | 'INDEXMATCH';

interface FormulaPreset {
  id: FormulaType;
  label: string;
  expression: string;
  description: string;
  resultValue: string;
}

export default function ExcelSandbox() {
  const [selectedFormula, setSelectedFormula] = useState<FormulaType>('XLOOKUP');
  const [highlightedRowIdx, setHighlightedRowIdx] = useState<number | null>(null);
  const [activeCell, setActiveCell] = useState<{ r: number; c: string; val: string | number } | null>({ r: 2, c: 'B', val: 'Priya Sharma' });

  const presets: FormulaPreset[] = [
    {
      id: 'XLOOKUP',
      label: 'XLOOKUP (Modern Match)',
      expression: '=XLOOKUP("Priya Sharma", B2:B9, G2:G9)',
      description: 'Finds Priya Sharma in the Name column (B) and fetches her Net Salary from column (G). Rajesh utilizes this secure lookup to prevent errors from traditional VLOOKUP column index shifts.',
      resultValue: '₹ 44,500'
    },
    {
      id: 'SUMIF',
      label: 'SUMIF (Dept Payroll)',
      expression: '=SUMIF(C2:C9, "Operations", G2:G9)',
      description: 'Sums the Net Salary (G) values where Department is "Operations". Helps Rajesh instantly aggregate business payroll costs for department heads.',
      resultValue: '₹ 1,44,400'
    },
    {
      id: 'COUNTIF',
      label: 'COUNTIF (High Performers)',
      expression: '=COUNTIF(H2:H9, ">=90")',
      description: 'Counts the number of entries in the Performance Column (H) that are greater than or equal to 90. Rajesh uses this for performance appraisal reporting.',
      resultValue: '4 Employees'
    },
    {
      id: 'INDEXMATCH',
      label: 'INDEX & MATCH (Deep Lookup)',
      expression: '=INDEX(G2:G9, MATCH("EMP104", A2:A9, 0))',
      description: 'Locates "EMP104" in column (A) using MATCH, and passes that row index as a reference to the INDEX function inside the Net Salary column (G). Standard for complex multi-criteria audits.',
      resultValue: '₹ 60,500'
    }
  ];

  const activePreset = presets.find(p => p.id === selectedFormula)!;

  // Helpers to check if cell is highlighted based on selected formula
  const getCellHighlightClass = (colName: string, rowIndex: number, cellVal: any) => {
    switch (selectedFormula) {
      case 'XLOOKUP':
        if (cellVal === 'Priya Sharma') return 'bg-emerald-100 dark:bg-emerald-950/40 border-emerald-500 font-semibold text-emerald-800 dark:text-emerald-300 animate-pulse';
        if (colName === 'B') return 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/55 text-emerald-900 dark:text-emerald-200';
        if (colName === 'G' && rowIndex === 1) return 'bg-amber-100 dark:bg-amber-955/30 border-amber-500 font-bold text-amber-800 dark:text-amber-300 scale-[1.01] transition-transform';
        break;
      case 'SUMIF':
        const isOperations = MOCK_EMPLOYEE_DB[rowIndex].department === 'Operations';
        if (isOperations) {
          if (colName === 'C') return 'bg-emerald-100 dark:bg-emerald-955/20 border-emerald-400 dark:border-emerald-900 text-emerald-900 dark:text-emerald-300';
          if (colName === 'G') return 'bg-amber-100 dark:bg-amber-955/30 border-amber-400 text-amber-900 dark:text-amber-300 animate-pulse';
        }
        break;
      case 'COUNTIF':
        const isHighPerformance = MOCK_EMPLOYEE_DB[rowIndex].performanceScore >= 90;
        if (isHighPerformance) {
          if (colName === 'H') return 'bg-emerald-100 dark:bg-emerald-955/30 border-emerald-500 text-emerald-900 dark:text-emerald-300 animate-pulse';
        }
        break;
      case 'INDEXMATCH':
        const isEmp104 = MOCK_EMPLOYEE_DB[rowIndex].id === 'EMP104';
        if (isEmp104) {
          if (colName === 'A') return 'bg-blue-100 dark:bg-blue-955/20 border-blue-500 text-blue-900 dark:text-blue-300';
          if (colName === 'G') return 'bg-amber-100 dark:bg-amber-955/30 border-amber-500 text-amber-900 dark:text-amber-300 scale-[1.01] animate-pulse';
        }
        break;
    }

    if (highlightedRowIdx === rowIndex) return 'bg-slate-50/50 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700';
    return 'border-gray-200 dark:border-slate-800';
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-none border-2 border-[#E5E7EB] dark:border-slate-800 shadow-none overflow-hidden transition-colors duration-200" id="excel-sandbox">
      {/* Excel Header Accent */}
      <div className="bg-slate-900 dark:bg-slate-950 border-b-2 border-[#E5E7EB] dark:border-slate-800 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-white">
        <div className="flex items-center space-x-3">
          <div className="bg-white dark:bg-slate-800 p-2 text-slate-955 or dark:text-white border border-[#E5E7EB] dark:border-slate-700 shrink-0">
            <FileSpreadsheet className="h-6 w-6 text-[#7B2FF7]" />
          </div>
          <div>
            <h3 className="font-mono font-black text-sm uppercase tracking-wider text-white">Advanced Excel Sandbox</h3>
            <p className="text-xs text-slate-400 font-mono">Rajesh Sharma&apos;s Interactive Formula Playground</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-[10px] font-mono bg-slate-950 px-3 py-1.5 rounded-none border border-slate-800 self-start sm:self-auto font-bold uppercase tracking-wider">
          <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse"></span>
          <span>Excel Engine Active</span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Panel (4 Columns) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold border-b border-[#E5E7EB] dark:border-slate-800 pb-1 block">Select Formula Scenario</label>
            <div className="grid grid-cols-1 gap-2.5">
              {presets.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    setSelectedFormula(p.id);
                    // Match some row depending on scenario
                    if (p.id === 'XLOOKUP') setHighlightedRowIdx(1);
                    else if (p.id === 'INDEXMATCH') setHighlightedRowIdx(3);
                    else setHighlightedRowIdx(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-none border-2 transition-all duration-150 flex flex-col hover:cursor-pointer ${
                    selectedFormula === p.id
                      ? 'border-[#E5E7EB] dark:border-slate-700 bg-blue-50 dark:bg-blue-950/20 shadow-none translate-x-[-1px] translate-y-[-1px]'
                      : 'border-[#E5E7EB] dark:border-slate-800 hover:border-[#E5E7EB] dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-850/50 text-slate-705 dark:text-slate-300'
                  }`}
                >
                  <span className={`text-xs font-mono uppercase font-black ${selectedFormula === p.id ? 'text-slate-950 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                    {p.label}
                  </span>
                  <code className="text-xs font-mono mt-1 text-[#7B2FF7] dark:text-blue-400 font-bold truncate block">
                    {p.expression}
                  </code>
                </button>
              ))}
            </div>
          </div>

          {/* Explanation Card */}
          <div className="bg-slate-50 dark:bg-slate-950 border-2 border-[#E5E7EB] dark:border-slate-800 rounded-none p-4 space-y-4 shadow-none">
            <div className="flex items-start space-x-2.5">
              <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-1 shrink-0" />
              <div>
                <h4 className="text-xs font-mono font-black uppercase text-slate-955 dark:text-white tracking-wider">Formula Mechanics</h4>
                <p className="text-xs text-slate-650 dark:text-slate-300 font-sans mt-1.5 leading-relaxed font-medium">
                  {activePreset.description}
                </p>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] dark:border-slate-805 pt-3 flex items-center justify-between font-mono">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-300">Evaluated Result:</span>
              <span className="text-xs font-black text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-955/35 border-2 border-[#E5E7EB] dark:border-slate-885 px-3 py-1 shadow-none font-bold">
                {activePreset.resultValue}
              </span>
            </div>
          </div>

          {/* Active cell detail */}
          {activeCell && (
            <div className="bg-white dark:bg-slate-950 border-2 border-[#E5E7EB] dark:border-slate-800 p-3.5 flex justify-between items-center text-xs font-mono shadow-none">
              <div className="flex items-center space-x-2">
                <span className="bg-[#F3F4F6] dark:bg-slate-805 text-[#1F2937] dark:text-white font-bold px-2 py-0.5 border border-[#E5E7EB] dark:border-slate-700">Cell {activeCell.c}{activeCell.r}</span>
                <span className="text-slate-500 dark:text-slate-400 font-bold uppercase">Value:</span>
              </div>
              <span className="font-bold text-slate-950 dark:text-slate-205">{activeCell.val}</span>
            </div>
          )}
        </div>

        {/* Spreadsheet Simulator (8 Columns) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Formula Bar */}
          <div className="flex items-center border-2 border-[#E5E7EB] dark:border-slate-800 rounded-none overflow-hidden bg-slate-50 dark:bg-slate-950 text-xs font-mono shadow-none">
            <div className="bg-slate-200 dark:bg-slate-805 border-r-2 border-[#E5E7EB] dark:border-slate-800 px-3 py-2 text-slate-900 dark:text-slate-305 select-none font-bold">
              fx
            </div>
            <div className="px-3 py-2 text-slate-950 dark:text-white font-bold bg-white dark:bg-slate-900 w-full select-all overflow-x-auto whitespace-nowrap">
              {activePreset.expression}
            </div>
          </div>

          {/* Excel Grid */}
          <div className="border-2 border-[#E5E7EB] dark:border-slate-800 overflow-x-auto rounded-none shadow-none">
            <table className="w-full text-left text-xs font-sans border-collapse bg-white dark:bg-slate-900 leading-normal min-w-[650px]">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-955 border-b-2 border-[#E5E7EB] dark:border-slate-800 text-slate-600 dark:text-slate-400 text-center font-mono select-none">
                  <th className="w-10 border-r-2 border-[#E5E7EB] dark:border-slate-800 p-1.5 bg-slate-200 dark:bg-slate-850"></th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">A</th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">B</th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">C</th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">D</th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">E</th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">F</th>
                  <th className="border-r border-slate-300 dark:border-slate-805 p-1.5 font-bold">G</th>
                  <th className="p-1.5 font-bold">H</th>
                </tr>
                <tr className="bg-slate-50 dark:bg-slate-920 border-b-2 border-[#E5E7EB] dark:border-slate-800 font-mono text-center text-slate-910 dark:text-slate-105 uppercase text-[10px] select-none">
                  <th className="w-10 border-r-2 border-[#E5E7EB] dark:border-slate-800 p-1.5 bg-slate-250 dark:bg-slate-800 font-bold">1</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">EmpID</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">FullName</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">Dept</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">BasePay</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">Allow.</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">Deduct.</th>
                  <th className="border-r border-slate-300 dark:border-slate-850 p-1.5 font-black">NetSalary</th>
                  <th className="p-1.5 font-black">Perf.Score</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_EMPLOYEE_DB.map((emp, idx) => {
                  const rowNum = idx + 2;
                  return (
                    <tr 
                      key={emp.id}
                      onClick={() => setHighlightedRowIdx(idx)}
                      className={`group border-b border-slate-200 dark:border-slate-805 cursor-pointer transition-colors duration-150 ${
                        highlightedRowIdx === idx ? 'bg-blue-50/40 dark:bg-blue-955/15' : 'hover:bg-slate-55 hover:bg-slate-50 dark:hover:bg-slate-850/40'
                      }`}
                    >
                      {/* Row Label */}
                      <td className="bg-slate-200 dark:bg-slate-855 text-center font-mono text-slate-700 dark:text-slate-300 text-[10px] py-2 border-r-2 border-[#E5E7EB] dark:border-slate-800 font-bold select-none">
                        {rowNum}
                      </td>

                      {/* Code Cells with Click handlers */}
                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'A', val: emp.id }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 text-center font-mono text-slate-705 dark:text-slate-300 transition-all duration-205 ${getCellHighlightClass('A', idx, emp.id)}`}
                      >
                        {emp.id}
                      </td>
                      
                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'B', val: emp.name }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 font-bold text-slate-900 dark:text-slate-100 transition-all duration-205 ${getCellHighlightClass('B', idx, emp.name)}`}
                      >
                        {emp.name}
                      </td>

                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'C', val: emp.department }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 text-center transition-all duration-205 ${getCellHighlightClass('C', idx, emp.department)}`}
                      >
                        <span className="px-2 py-0.5 border border-[#E5E7EB] dark:border-slate-700 text-[10px] font-mono font-bold uppercase rounded-none bg-[#F3F4F6] dark:bg-slate-800 text-[#1F2937] dark:text-slate-100">
                          {emp.department}
                        </span>
                      </td>

                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'D', val: emp.baseSalary }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 text-right font-mono text-slate-700 dark:text-slate-300 transition-all duration-205 ${getCellHighlightClass('D', idx, emp.baseSalary)}`}
                      >
                        {emp.baseSalary.toLocaleString('en-IN')}
                      </td>

                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'E', val: emp.allowance }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 text-right font-mono text-slate-700 dark:text-slate-300 transition-all duration-205 ${getCellHighlightClass('E', idx, emp.allowance)}`}
                      >
                        {emp.allowance.toLocaleString('en-IN')}
                      </td>

                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'F', val: emp.deductions }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 text-right font-mono text-red-600 dark:text-red-400 font-semibold transition-all duration-205 ${getCellHighlightClass('F', idx, emp.deductions)}`}
                      >
                        -{emp.deductions.toLocaleString('en-IN')}
                      </td>

                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'G', val: emp.netSalary }); }}
                        className={`p-2 border-r border-slate-300 dark:border-slate-805 text-right font-mono font-extrabold text-slate-950 dark:text-white transition-all duration-205 ${getCellHighlightClass('G', idx, emp.netSalary)}`}
                      >
                        {emp.netSalary.toLocaleString('en-IN')}
                      </td>

                      <td 
                        onClick={(e) => { e.stopPropagation(); setActiveCell({ r: rowNum, c: 'H', val: emp.performanceScore }); }}
                        className={`p-2 text-center font-mono transition-all duration-205 ${getCellHighlightClass('H', idx, emp.performanceScore)}`}
                      >
                        <div className="flex items-center justify-center space-x-1.5">
                          <span className={`font-mono font-bold ${emp.performanceScore >= 90 ? 'text-emerald-700 dark:text-emerald-400 font-bold' : 'text-slate-600 dark:text-slate-400'}`}>
                            {emp.performanceScore}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Interactive instruction tip */}
          <div className="flex items-center space-x-2 text-[11px] font-mono font-bold text-slate-500 dark:text-slate-400 pt-1">
            <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400 shrink-0" />
            <p>Click generic cells in the grid to audit coordinates, or toggle preset buttons to visualize conditional database aggregates.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
