
import React from 'react';
import { SqlAnalysisResult } from '../types';

interface ImprovementListProps {
  improvements: SqlAnalysisResult['improvements'];
}

const ImprovementList: React.FC<ImprovementListProps> = ({ improvements }) => {
  if (!improvements || improvements.length === 0) {
    return (
      <div className="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-center">
        <p className="text-emerald-800 dark:text-emerald-400 font-medium">Nenhuma melhoria crítica encontrada. Seu SQL está altamente otimizado!</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <h2 className="text-xl font-bold text-slate-800 dark:text-white">Melhorias Recomendadas</h2>
      {improvements.map((item, idx) => (
        <div key={idx} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded text-xs font-bold uppercase tracking-wider">{item.category}</span>
            <span className="text-xs text-slate-400 dark:text-slate-500 italic">Refatoração recomendada</span>
          </div>
          <div className="p-6">
            <p className="text-slate-700 dark:text-slate-300 mb-4">{item.description}</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-tight">Snippet Original</span>
                <div className="p-4 bg-slate-900 text-slate-300 font-mono text-sm rounded-lg overflow-x-auto whitespace-pre border-l-4 border-red-400 dark:border-red-500">
                  {item.originalSnippet}
                </div>
              </div>
              <div className="space-y-2">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-tight flex items-center gap-1">
                  Otimização Sugerida
                </span>
                <div className="p-4 bg-slate-900 text-emerald-300 font-mono text-sm rounded-lg overflow-x-auto whitespace-pre border-l-4 border-emerald-400 dark:border-emerald-500">
                  {item.suggestedSnippet}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-lg border border-amber-100 dark:border-amber-900/20">
              <div className="text-amber-500 dark:text-amber-400 mt-0.5">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <span className="text-sm font-bold text-amber-900 dark:text-amber-200 block">Benefício Esperado:</span>
                <p className="text-sm text-amber-800 dark:text-amber-400/90">{item.benefit}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ImprovementList;
