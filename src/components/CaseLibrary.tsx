import React from 'react';
import { SAMPLE_CASES } from '../data/sampleCases';
import { DiagnosticReport } from '../types';
import { BookOpen, MapPin, Wrench, ArrowRight, ShieldAlert, CheckCircle2, Cpu } from 'lucide-react';

interface CaseLibraryProps {
  onSelectCase: (report: DiagnosticReport) => void;
}

export const CaseLibrary: React.FC<CaseLibraryProps> = ({ onSelectCase }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Library Title Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs px-2.5 py-0.5 rounded font-mono font-bold uppercase tracking-wider">
              Kenyan Industrial Benchmark Cases
            </span>
          </div>
          <h2 className="text-2xl font-bold text-white font-sans tracking-tight">
            Field Diagnostic Case Reference Library
          </h2>
          <p className="text-sm text-slate-400 font-mono mt-1">
            Pre-computed 6-Step MechSense diagnoses verified across East African factories & mills.
          </p>
        </div>
        <div className="bg-slate-950 border border-slate-800 px-5 py-3 rounded-xl font-mono text-xs text-amber-300 flex items-center gap-3">
          <BookOpen className="w-6 h-6 text-amber-500 shrink-0" />
          <div>
            <span className="block font-bold">4 REFERENCE CASES LOADED</span>
            <span className="text-[10px] text-slate-500">READY FOR INSTANT CONSULTATION</span>
          </div>
        </div>
      </div>

      {/* Grid of Cases */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SAMPLE_CASES.map((sc) => {
          const rep = sc.precomputedReport;
          const confScore = Math.round(rep.final_diagnosis.confidence * 100);

          return (
            <div
              key={sc.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col group"
            >
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={sc.imageUrl}
                  alt={sc.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <span className="bg-slate-950/90 border border-slate-700 px-2.5 py-1 rounded text-[11px] font-mono font-bold text-amber-300 flex items-center gap-1.5 shadow">
                    <Cpu className="w-3.5 h-3.5" />
                    <span>{sc.machineCategory}</span>
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="bg-slate-900/90 border border-slate-800 px-2.5 py-1 rounded text-xs font-mono text-slate-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="truncate">{sc.industryLocation}</span>
                  </span>
                  <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-2 py-0.5 rounded text-xs font-mono font-bold">
                    {confScore}% CONF
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between text-slate-200">
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-white font-sans group-hover:text-amber-400 transition-colors line-clamp-2">
                    {sc.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed line-clamp-3">
                    <strong className="text-slate-300">Symptoms:</strong> {sc.symptoms}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-3">
                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80">
                    <span className="text-[10px] font-mono text-slate-500 uppercase block">DIAGNOSED FAULT:</span>
                    <strong className="text-xs font-sans text-amber-300 font-bold line-clamp-1">
                      {rep.final_diagnosis.fault}
                    </strong>
                  </div>

                  <button
                    onClick={() => onSelectCase(rep)}
                    className="w-full bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 border border-slate-700 hover:border-amber-500 py-3 rounded-xl text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 group-hover:shadow-lg shadow-amber-500/10"
                  >
                    <span>Load Benchmark Diagnosis</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-slate-950 border border-slate-800 p-6 rounded-2xl flex items-center justify-between text-xs font-mono text-slate-500">
        <span>KENYAN INDUSTRIAL MACHINERY ARCHIVE</span>
        <span className="text-amber-400">MECHSENSE AGENT REASONING SYSTEM</span>
      </div>
    </div>
  );
};
