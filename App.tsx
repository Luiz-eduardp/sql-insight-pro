
import React, { useState, useEffect } from 'react';
import { analyzeSql } from './services/geminiService';
import { SqlAnalysisResult, AnalysisMode } from './types';
import SqlEditor from './components/SqlEditor';
import AnalysisDashboard from './components/AnalysisDashboard';
import ImprovementList from './components/ImprovementList';

const App: React.FC = () => {
  const [sql, setSql] = useState<string>('');
  const [mode, setMode] = useState<AnalysisMode>('best_practices');
  const [result, setResult] = useState<SqlAnalysisResult | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'improvements'>('dashboard');
  const [isDark, setIsDark] = useState<boolean>(false);

  const [apiKey, setApiKey] = useState<string>(localStorage.getItem('gemini_api_key') || '');
  const [showKeyModal, setShowKeyModal] = useState<boolean>(false);
  const [tempKey, setTempKey] = useState<string>('');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleSaveKey = (key: string) => {
    const trimmedKey = key.trim();
    setApiKey(trimmedKey);
    localStorage.setItem('gemini_api_key', trimmedKey);
    setShowKeyModal(false);
    setTempKey('');
  };

  const handleAnalyze = async () => {
    if (!sql.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await analyzeSql(sql, mode, apiKey);
      setResult(data);
      setActiveTab('dashboard');
    } catch (err: any) {
      console.error(err);
      setError('Erro ao analisar SQL. Verifique sua chave de API e a sintaxe da consulta.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => setIsDark(!isDark);

  const modes: { id: AnalysisMode; label: string; icon: React.ReactNode; description: string }[] = [
    {
      id: 'best_practices',
      label: 'Boas Práticas',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: 'Analise qualidade de código, legibilidade e anti-padrões.'
    },
    {
      id: 'index_optimization',
      label: 'Otimização de Índices',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      description: 'Identifique índices ausentes ou redundantes para performance.'
    },
    {
      id: 'workload_simulation',
      label: 'Simulação de Carga',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      description: 'Simule alta concorrência e consumo de recursos.'
    }
  ];

  if (!apiKey && !showKeyModal) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 font-sans">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-10 text-center shadow-2xl border border-slate-100 dark:border-slate-800">
          <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900/40 rounded-2xl flex items-center justify-center mx-auto mb-8">
            <svg className="w-10 h-10 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-slate-800 dark:text-white mb-4">Bem-vindo ao SQL Insight</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm">
            Para começar, cole sua chave de API do Google Gemini abaixo. Ela será salva apenas localmente no seu navegador.
          </p>
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Cole sua API Key aqui..."
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-sm transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleSaveKey((e.target as HTMLInputElement).value)}
              onChange={(e) => setTempKey(e.target.value)}
              value={tempKey}
            />
            <button
              onClick={() => handleSaveKey(tempKey)}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-200 dark:shadow-none active:scale-95"
            >
              Começar a Otimizar
            </button>
          </div>
          <p className="mt-6 text-[10px] text-slate-400 uppercase tracking-widest">
            Não tem uma chave? <a href="https://aistudio.google.com/app/apikey" target="_blank" className="text-indigo-500 underline font-bold">Obter no Google AI Studio</a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 scale-in-center">
            <h3 className="text-xl font-black mb-2">Configurar API Key</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Insira sua nova chave do Gemini para continuar as análises.</p>
            <input
              type="password"
              placeholder="Cole a nova chave..."
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:border-indigo-500 outline-none text-sm mb-6 transition-all"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
            />
            <div className="flex gap-3">
              <button
                onClick={() => setShowKeyModal(false)}
                className="flex-1 py-3 px-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleSaveKey(tempKey)}
                className="flex-1 py-3 px-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 dark:shadow-none"
              >
                Salvar Chave
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-200 dark:shadow-none">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            </div>
            <span className="text-lg font-black tracking-tighter">SQL<span className="text-indigo-600">INSIGHT</span>PRO</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500 dark:text-slate-400"
              title="Alternar Tema"
            >
              {isDark ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
              )}
            </button>
            <button
              onClick={() => {
                setTempKey(apiKey);
                setShowKeyModal(true);
              }}
              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center gap-2"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
              Alterar Chave
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          <div className="xl:col-span-5 space-y-6">
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">Análise</h2>
              <div className="grid grid-cols-1 gap-3">
                {modes.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setMode(m.id)}
                    className={`p-4 rounded-2xl border-2 flex items-start gap-4 transition-all ${mode === m.id
                        ? 'bg-indigo-50/50 border-indigo-500 dark:bg-indigo-900/20 dark:border-indigo-600'
                        : 'bg-white border-slate-100 dark:bg-slate-900 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700'
                      }`}
                  >
                    <div className={`p-2 rounded-xl ${mode === m.id ? 'bg-indigo-600 text-white' : 'bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500'}`}>
                      {m.icon}
                    </div>
                    <div className="text-left">
                      <h3 className={`text-sm font-bold ${mode === m.id ? 'text-indigo-900 dark:text-indigo-100' : 'text-slate-700 dark:text-slate-300'}`}>{m.label}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-snug">{m.description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[450px]">
              <SqlEditor value={sql} onChange={setSql} onAnalyze={handleAnalyze} loading={loading} />
            </div>

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800/30 rounded-2xl flex gap-3 text-red-700 dark:text-red-400 text-sm animate-pulse">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {error}
              </div>
            )}
          </div>

          <div className="xl:col-span-7">
            {!result && !loading && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 bg-white dark:bg-slate-900 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                <div className="w-20 h-20 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-black text-slate-800 dark:text-slate-200 mb-2">Editor Pronto</h3>
                <p className="text-slate-500 dark:text-slate-400 max-w-xs text-sm">Insira seu código SQL para gerar um relatório de performance detalhado com IA.</p>
              </div>
            )}

            {loading && (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center space-y-6">
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 border-4 border-indigo-100 dark:border-indigo-900/20 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <div className="text-center">
                  <p className="text-xl font-black text-slate-800 dark:text-slate-200">Analisando...</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest mt-2">Simulando carga e performance</p>
                </div>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex p-1.5 bg-slate-100 dark:bg-slate-800/50 rounded-2xl w-fit">
                  <button
                    onClick={() => setActiveTab('dashboard')}
                    className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${activeTab === 'dashboard'
                        ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-sm'
                        : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                      }`}
                  >
                    Painel
                  </button>
                  <button
                    onClick={() => setActiveTab('improvements')}
                    className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${activeTab === 'improvements'
                        ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-300 shadow-sm'
                        : 'text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300'
                      }`}
                  >
                    Melhorias ({result.improvements.length})
                  </button>
                </div>

                {activeTab === 'dashboard' ? (
                  <AnalysisDashboard result={result} isDark={isDark} />
                ) : (
                  <ImprovementList improvements={result.improvements} />
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
