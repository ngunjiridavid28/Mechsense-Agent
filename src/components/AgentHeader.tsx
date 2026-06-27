import React from 'react';
import { ActiveTab } from '../types';
import { ShieldAlert, Activity, FileSpreadsheet, BookOpen, MessageSquareCode, Cpu } from 'lucide-react';

interface AgentHeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  hasActiveReport: boolean;
}

export const AgentHeader: React.FC<AgentHeaderProps> = ({
  activeTab,
  setActiveTab,
  hasActiveReport
}) => {
  return (
    <header className="bg-slate-950 border-b border-slate-800 text-slate-100 sticky top-0 z-50 shadow-xl">
      {/* Top Status Bar */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-1.5 text-xs font-mono flex flex-wrap items-center justify-between gap-2 text-amber-300">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
          </span>
          <span className="font-semibold tracking-wider">AUTONOMOUS DIAGNOSTIC CORE ONLINE</span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400">MODEL: GEMINI-2.5-REASONING</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="bg-slate-900 border border-slate-700 px-2 py-0.5 rounded text-[11px] font-sans flex items-center gap-1.5 text-slate-300">
            <span>🇰🇪</span>
            <span className="font-medium">KENYA / EAST AFRICA INDUSTRIAL CONTEXT</span>
          </span>
          <span className="text-emerald-400 font-medium">LOTO PROTOCOLS ENFORCED</span>
        </div>
      </div>

      {/* Main Branding & Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-amber-500 to-orange-600 p-2.5 rounded-xl shadow-lg shadow-amber-500/20 text-slate-950 flex items-center justify-center">
            <Cpu className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-2xl font-bold tracking-tight text-white font-sans">
                MechSense Agent
              </h1>
              <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] px-2 py-0.5 rounded uppercase tracking-widest font-mono">
                AI ENG v1.0
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono mt-0.5">
              Senior Mechanical Engineering Decision System • Industrial Machinery Diagnostics
            </p>
          </div>
        </div>

        {/* Tab Navigation Controls */}
        <nav className="flex items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800 overflow-x-auto">
          <button
            onClick={() => setActiveTab('diagnose')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'diagnose'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>1. New Diagnosis</span>
          </button>

          <button
            onClick={() => setActiveTab('report')}
            disabled={!hasActiveReport}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all relative ${
              !hasActiveReport
                ? 'opacity-40 cursor-not-allowed text-slate-600'
                : activeTab === 'report'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>2. Diagnostic Report</span>
            {hasActiveReport && activeTab !== 'report' && (
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('consult')}
            disabled={!hasActiveReport}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              !hasActiveReport
                ? 'opacity-40 cursor-not-allowed text-slate-600'
                : activeTab === 'consult'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <MessageSquareCode className="w-4 h-4" />
            <span>3. Engineer Chat</span>
          </button>

          <div className="h-4 w-px bg-slate-800 mx-1 hidden sm:block"></div>

          <button
            onClick={() => setActiveTab('cases')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all ${
              activeTab === 'cases'
                ? 'bg-slate-800 text-amber-400 border border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Case Library (4)</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
