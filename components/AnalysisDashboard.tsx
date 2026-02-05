
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { SqlAnalysisResult } from '../types';

interface AnalysisDashboardProps {
  result: SqlAnalysisResult;
  isDark: boolean;
}

const AnalysisDashboard: React.FC<AnalysisDashboardProps> = ({ result, isDark }) => {
  const radarData = [
    { name: 'Impacto IO', value: result.metrics.ioUsage },
    { name: 'Carga CPU', value: result.metrics.cpuLoad },
    { name: 'Memória', value: result.metrics.memoryFootprint },
    { name: 'Complexidade', value: result.complexityScore * 10 },
    { name: 'Custo Est.', value: result.estimatedResourceCost },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600 bg-emerald-50 border-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/20 dark:border-emerald-800/30';
    if (score >= 60) return 'text-amber-600 bg-amber-50 border-amber-100 dark:text-amber-400 dark:bg-amber-900/20 dark:border-amber-800/30';
    return 'text-red-600 bg-red-50 border-red-100 dark:text-red-400 dark:bg-red-900/20 dark:border-red-800/30';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pass':
        return (
          <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'warning':
        return (
          <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      case 'fail':
        return (
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className={`p-4 rounded-xl border flex flex-col items-center justify-center ${getScoreColor(result.score)}`}>
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-70 mb-1">Score de Saúde</span>
          <span className="text-3xl font-black">{result.score}%</span>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">Latência Est.</span>
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{result.estimatedExecutionTime}ms</span>
          <div className="mt-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1">
            <div className="bg-indigo-500 h-1 rounded-full" style={{ width: `${Math.min(result.estimatedExecutionTime / 5, 100)}%` }}></div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">Peso de Recurso</span>
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{result.estimatedResourceCost}</span>
          <div className="mt-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1">
            <div className="bg-amber-500 h-1 rounded-full" style={{ width: `${result.estimatedResourceCost}%` }}></div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block mb-1">Profundidade Lógica</span>
          <span className="text-2xl font-bold text-slate-800 dark:text-slate-100">{result.complexityScore}/10</span>
          <div className="mt-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1">
            <div className="bg-red-500 h-1 rounded-full" style={{ width: `${result.complexityScore * 10}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest mb-6">Impressão Digital da Simulação</h3>
          <div className="h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={radarData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#1e293b" : "#f1f5f9"} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 600, fill: isDark ? '#475569' : '#64748b' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: isDark ? '#475569' : '#94a3b8' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    fontSize: '12px',
                    backgroundColor: isDark ? '#0f172a' : '#ffffff',
                    color: isDark ? '#cbd5e1' : '#1e293b'
                  }}
                  itemStyle={{ color: isDark ? '#818cf8' : '#6366f1' }}
                  cursor={{ fill: isDark ? '#1e293b' : '#f8fafc' }}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40}>
                  {radarData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#6366f1' : '#a5b4fc'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-widest mb-6">Checklist de Conformidade</h3>
          <div className="space-y-4 max-h-[260px] overflow-y-auto pr-2 custom-scrollbar">
            {result.bestPractices.map((check, idx) => (
              <div key={idx} className="flex items-start gap-4 p-3 rounded-xl border border-slate-50 dark:border-slate-800/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                <span className="mt-0.5">{getStatusIcon(check.status)}</span>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">{check.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-tight">{check.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 dark:bg-slate-900 p-6 rounded-2xl shadow-xl shadow-slate-200 dark:shadow-none border dark:border-slate-800">
        <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Insights Lógicos Profundos
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
          {result.insights.map((insight, idx) => (
            <div key={idx} className="flex items-start gap-3 group">
              <span className="text-indigo-500 font-bold">0{idx + 1}</span>
              <p className="text-sm text-slate-300 group-hover:text-white transition-colors leading-relaxed">
                {insight}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
