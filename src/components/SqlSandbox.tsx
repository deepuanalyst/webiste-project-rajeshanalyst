import React, { useState, useEffect } from 'react';
import { SQLQuery, EmployeeData } from '../types';
import { MOCK_EMPLOYEE_DB } from '../data/resumeData';
import { Database, Terminal, Play, CheckCircle, Code, Info, Sparkles } from 'lucide-react';

const SQL_PRESETS: SQLQuery[] = [
  {
    id: 'SELECT_WHERE',
    label: 'Filter High Performers',
    description: 'Selects employee profiles where their performance appraisal score is 90% or above, sorting in descending order.',
    sql: `SELECT id, name, department, performanceScore 
FROM Employees 
WHERE performanceScore >= 90
ORDER BY performanceScore DESC;`,
    category: 'Filtering'
  },
  {
    id: 'GROUP_BY_AVG',
    label: 'Departmental Multi-metrics',
    description: 'Groups active accounts by department, computing average net salaries, headcount, and filtering groups using HAVING.',
    sql: `SELECT department, 
       COUNT(*) AS total_staff, 
       ROUND(AVG(netSalary), 0) AS avg_payroll,
       MAX(performanceScore) AS top_score
FROM Employees 
GROUP BY department
HAVING AVG(netSalary) > 40000;`,
    category: 'Aggregation'
  },
  {
    id: 'COMPLEX_JOIN',
    label: 'Reconciliation Joins',
    description: 'Simulates a crucial database JOIN, reconciling demographics with custom payroll allowances to extract cash-outflows.',
    sql: `SELECT E.id, E.name, 
       E.baseSalary, 
       D.allowance,
       (E.baseSalary + D.allowance) AS gross_earnings
FROM Employees E
INNER JOIN PayrollAllowances D ON E.id = D.id
WHERE E.department = 'Operations';`,
    category: 'Joins'
  }
];

export default function SqlSandbox() {
  const [selectedID, setSelectedID] = useState<string>('SELECT_WHERE');
  const [queryOutput, setQueryOutput] = useState<any[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [minScoreFilter, setMinScoreFilter] = useState<number>(90);
  const [showSqlCopied, setShowSqlCopied] = useState<boolean>(false);

  const activeQuery = SQL_PRESETS.find(q => q.id === selectedID)!;

  // Simulate SQL parsing & executing
  const executeSQLSimulation = () => {
    setIsRunning(true);
    setTimeout(() => {
      let result: any[] = [];
      if (selectedID === 'SELECT_WHERE') {
        result = MOCK_EMPLOYEE_DB
          .filter(e => e.performanceScore >= minScoreFilter)
          .sort((a, b) => b.performanceScore - a.performanceScore)
          .map(e => ({
            id: e.id,
            name: e.name,
            department: e.department,
            performanceScore: `${e.performanceScore}%`
          }));
      } else if (selectedID === 'GROUP_BY_AVG') {
        const groups: { [key: string]: EmployeeData[] } = {};
        MOCK_EMPLOYEE_DB.forEach(e => {
          if (!groups[e.department]) groups[e.department] = [];
          groups[e.department].push(e);
        });

        result = Object.keys(groups).map(dept => {
          const emps = groups[dept];
          const avgSalary = Math.round(emps.reduce((sum, current) => sum + current.netSalary, 0) / emps.length);
          const maxScore = Math.max(...emps.map(e => e.performanceScore));
          return {
            department: dept,
            total_staff: emps.length,
            avg_payroll: `₹ ${avgSalary.toLocaleString('en-IN')}`,
            top_score: `${maxScore}%`
          };
        }).filter(item => {
          const numValue = parseInt(item.avg_payroll.replace(/[^\d]/g, ''), 10);
          return numValue > 40000;
        });
      } else {
        // COMPLEX_JOIN simulation
        result = MOCK_EMPLOYEE_DB
          .filter(e => e.department === 'Operations')
          .map(e => ({
            id: e.id,
            name: e.name,
            baseSalary: `₹ ${e.baseSalary.toLocaleString('en-IN')}`,
            allowance: `₹ ${e.allowance.toLocaleString('en-IN')}`,
            gross_earnings: `₹ ${(e.baseSalary + e.allowance).toLocaleString('en-IN')}`
          }));
      }
      setQueryOutput(result);
      setIsRunning(false);
    }, 450);
  };

  // Run automatically on query switch or slide
  useEffect(() => {
    executeSQLSimulation();
  }, [selectedID, minScoreFilter]);

  const copySqlToClipboard = () => {
    navigator.clipboard.writeText(activeQuery.sql);
    setShowSqlCopied(true);
    setTimeout(() => setShowSqlCopied(false), 2000);
  };

  // SQL Keyword formatting helper
  const highlightSql = (code: string) => {
    const keywords = [
      'SELECT', 'WHERE', 'ORDER BY', 'DESC', 'FROM', 'GROUP BY', 'HAVING', 
      'INNER JOIN', 'ON', 'ROUND', 'AVG', 'COUNT', 'AS', 'MAX', 'AND', '>=', '>'
    ];
    let formatted = code;
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'g');
      formatted = formatted.replace(regex, `<span class="text-amber-400 font-bold">${keyword}</span>`);
    });
    // Color strings
    formatted = formatted.replace(/'([^']*)'/g, `<span class="text-emerald-400">'$1'</span>`);
    return formatted;
  };

  return (
    <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-none border-2 border-slate-950 dark:border-slate-800 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-none overflow-hidden transition-colors duration-200" id="sql-sandbox">
      {/* SQL Header Bar */}
      <div className="bg-slate-900 dark:bg-slate-950 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-white border-b-2 border-slate-950 dark:border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="bg-slate-800 p-2 text-amber-400 border border-slate-700 shadow-md rounded-none shrink-0 border-slate-950">
            <Database className="h-6 w-6 text-[#7B2FF7]" />
          </div>
          <div>
            <h3 className="font-mono font-black text-sm uppercase tracking-wider text-amber-400">SQL Relational Console</h3>
            <p className="text-xs text-slate-400 font-mono">Query optimization & advanced data filtering algorithms</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-[10px] font-mono bg-slate-950 px-3 py-1.5 rounded-none border border-slate-800 text-slate-300 font-bold uppercase self-start sm:self-auto">
          <Terminal className="h-4 w-4 text-emerald-400" />
          <span>SQL-v2026.0</span>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* SQL Presets selector & Parameters (5 Columns) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold border-b border-slate-300 dark:border-slate-800 pb-1 block">Query Library</label>
            <div className="space-y-3">
              {SQL_PRESETS.map((q) => (
                <button
                  key={q.id}
                  onClick={() => setSelectedID(q.id)}
                  className={`w-full text-left p-3.5 border-2 rounded-none transition-all duration-150 hover:cursor-pointer flex flex-col ${
                    selectedID === q.id
                      ? 'border-slate-950 dark:border-slate-700 bg-blue-50 dark:bg-blue-955/20 shadow-[3px_3px_0px_0px_#000] dark:shadow-none translate-x-[-1px] translate-y-[-1px]'
                      : 'border-slate-300 dark:border-slate-800 hover:border-slate-950 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-850/50 text-slate-705 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between w-full border-b border-transparent pb-1">
                    <span className="text-xs font-mono font-black uppercase text-slate-950 dark:text-white">{q.label}</span>
                    <span className="text-[9px] uppercase tracking-wider font-mono px-2 py-0.5 border border-slate-950 dark:border-slate-800 bg-slate-100 dark:bg-slate-800 text-slate-950 dark:text-slate-200 font-bold">
                      {q.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 font-sans leading-relaxed">{q.description}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive SQL Parameters */}
          {selectedID === 'SELECT_WHERE' && (
            <div className="bg-slate-100 dark:bg-slate-955 border-2 border-slate-950 dark:border-slate-800 rounded-none p-4 space-y-3 shadow-[3px_3px_0px_0px_#000000] dark:shadow-none">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="font-black text-slate-950 dark:text-white uppercase">Parameter Binder</span>
                <span className="font-mono text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 px-2 py-0.5 border border-slate-950 dark:border-slate-800 font-bold">
                  WHERE Score &gt;= {minScoreFilter}%
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-sans">Drag slider to test live query memory record changes.</p>
              <input
                type="range"
                min="80"
                max="95"
                value={minScoreFilter}
                onChange={(e) => setMinScoreFilter(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-slate-300 dark:bg-slate-805 rounded-none appearance-none cursor-pointer accent-blue-600 border border-slate-400 dark:border-slate-700 mt-2 hover:cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 font-mono font-bold">
                <span>80%</span>
                <span>85%</span>
                <span>90%</span>
                <span>95%</span>
              </div>
            </div>
          )}

          {/* Metadata Insight */}
          <div className="bg-slate-50 dark:bg-slate-950 border border-slate-350 dark:border-slate-800 rounded-none p-4 flex gap-3 shadow-[2px_2px_0px_0px_#000000] dark:shadow-none">
            <Info className="h-5 w-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
            <div className="text-xs">
              <h4 className="font-mono font-black text-slate-950 dark:text-white uppercase">Operational Optimization</h4>
              <p className="text-slate-505 dark:text-slate-300 leading-relaxed mt-1 font-sans">
                Rajesh applies relational joins and structured constraints to optimize enterprise systems, reducing calculation errors while automating key direct pipelines securely.
              </p>
            </div>
          </div>
        </div>

        {/* IDE & Execution output (7 Columns) */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          {/* SQL Terminal IDE */}
          <div className="bg-slate-950 rounded-none border-2 border-slate-950 overflow-hidden shadow-[4px_4px_0px_0px_#000000] dark:shadow-none flex flex-col flex-grow min-h-[190px]">
            {/* Terminal Tab Bar */}
            <div className="bg-slate-900 px-4 py-2 text-white flex items-center justify-between border-b-2 border-slate-950 text-xs text-slate-400 font-mono select-none">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1.5">
                  <span className="w-3 h-3 bg-red-500 inline-block"></span>
                  <span className="w-3 h-3 bg-yellow-500 inline-block"></span>
                  <span className="w-3 h-3 bg-green-500 inline-block"></span>
                </div>
                <span className="text-slate-600">|</span>
                <span className="flex items-center gap-1.5 text-slate-200">
                  <Code className="h-3.5 w-3.5 text-amber-400" />
                  console_runner.sql
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={copySqlToClipboard}
                  className="px-2 py-0.5 hover:bg-slate-800 hover:text-white transition-colors duration-150 bg-slate-955 border border-slate-800 text-[10px] font-bold select-none cursor-pointer text-slate-305"
                >
                  {showSqlCopied ? 'Copied!' : 'Copy SQL'}
                </button>
              </div>
            </div>

            {/* Code Field */}
            <div className="p-4 flex-grow font-mono text-xs leading-relaxed text-slate-300 overflow-x-auto whitespace-pre">
              <pre dangerouslySetInnerHTML={{ __html: highlightSql(
                activeQuery.id === 'SELECT_WHERE' 
                  ? `SELECT id, name, department, performanceScore \nFROM Employees \nWHERE performanceScore >= ${minScoreFilter}\nORDER BY performanceScore DESC;`
                  : activeQuery.sql
              ) }} />
            </div>

            {/* Status Footer */}
            <div className="bg-slate-900 p-2.5 px-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t-2 border-slate-950 text-[10px] font-mono text-slate-400 font-bold uppercase">
              <span className="flex items-center gap-1 text-slate-303">
                <CheckCircle className="h-3.5 w-3.5 text-blue-500" /> Prepared Statement Compiled
              </span>
              <button
                onClick={executeSQLSimulation}
                disabled={isRunning}
                className="bg-blue-600 hover:bg-blue-700 hover:cursor-pointer text-white font-mono font-black text-[10px] px-3.5 py-1.5 rounded-none border border-blue-700 shadow-[1px_1px_0px_0px_#000] active:translate-y-[1px] active:shadow-none transition-all flex items-center gap-1 self-end"
              >
                <Play className="h-2.5 w-2.5 fill-current" /> {isRunning ? 'Executing...' : 'Run Query'}
              </button>
            </div>
          </div>

          {/* Database Output Result Table */}
          <div className="border-2 border-slate-950 dark:border-slate-850 rounded-none overflow-hidden bg-slate-100/50 dark:bg-slate-955 flex flex-col max-h-[220px] shadow-[4px_4px_0px_0px_#000000] dark:shadow-none">
            <div className="bg-slate-205 dark:bg-slate-800 border-b-2 border-slate-950 dark:border-slate-800 px-4 py-2 flex items-center justify-between text-[10px] text-slate-950 dark:text-slate-200 font-mono font-extrabold uppercase select-none">
              <span>Query Output Result Status</span>
              <span>{queryOutput.length} record(s) fetched</span>
            </div>

            {isRunning ? (
              <div className="p-12 text-center flex flex-col items-center justify-center space-y-2 bg-white dark:bg-slate-900">
                <Sparkles className="h-6 w-6 text-blue-600 dark:text-blue-400 animate-spin" />
                <span className="text-slate-500 dark:text-slate-400 font-mono text-xs font-bold uppercase">Fetching records from memory block...</span>
              </div>
            ) : (
              <div className="overflow-auto flex-grow bg-white dark:bg-slate-900">
                {queryOutput.length === 0 ? (
                  <p className="p-8 text-center text-xs text-slate-500 dark:text-slate-400 font-mono">No matching records found. Try sliding base thresholds.</p>
                ) : (
                  <table className="w-full text-left text-xs font-mono bg-white dark:bg-slate-900 border-collapse">
                    <thead className="sticky top-0 bg-slate-100 dark:bg-slate-950 border-b border-slate-300 dark:border-slate-800 text-[10px] text-slate-950 dark:text-white uppercase font-black select-none">
                      <tr>
                        {Object.keys(queryOutput[0]).map((key, i) => (
                          <th key={key} className="p-2.5 border-r border-slate-300 dark:border-slate-800">{key}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-205 dark:divide-slate-800 text-slate-900 dark:text-slate-100 text-[11px]">
                      {queryOutput.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-850">
                          {Object.values(row).map((val: any, j) => (
                            <td key={j} className="p-2.5 border-r border-slate-200 dark:border-slate-800 font-bold">
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
