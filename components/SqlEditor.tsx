
import React from 'react';

interface SqlEditorProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  loading: boolean;
}

const SqlEditor: React.FC<SqlEditorProps> = ({ value, onChange, onAnalyze, loading }) => {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-amber-400"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
          <span className="ml-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Editor de Consulta SQL</span>
        </div>
        <button
          onClick={onAnalyze}
          disabled={loading || !value.trim()}
          className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
            loading || !value.trim() 
            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed' 
            : 'bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-100 dark:shadow-none'
          }`}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analisando...
            </>
          ) : 'Analisar Consulta'}
        </button>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        spellCheck={false}
        className="flex-1 p-6 font-mono text-sm leading-relaxed bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 outline-none resize-none placeholder:text-slate-300 dark:placeholder:text-slate-700"
        placeholder="-- Cole seu SQL aqui...&#10;SELECT * FROM usuarios JOIN pedidos ON usuarios.id = pedidos.usuario_id WHERE pedidos.criado_em > '2023-01-01';"
      />
    </div>
  );
};

export default SqlEditor;
