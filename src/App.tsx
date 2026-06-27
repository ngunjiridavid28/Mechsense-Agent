import React, { useState } from 'react';
import { ActiveTab, DiagnosticReport, DiagnosticRequestPayload } from './types';
import { AgentHeader } from './components/AgentHeader';
import { DiagnosticForm } from './components/DiagnosticForm';
import { ReasoningVisualizer } from './components/ReasoningVisualizer';
import { ReportView } from './components/ReportView';
import { ConsultChat } from './components/ConsultChat';
import { CaseLibrary } from './components/CaseLibrary';
import { SAMPLE_CASES } from './data/sampleCases';
import { Cpu, ShieldAlert } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('diagnose');
  const [activeReport, setActiveReport] = useState<DiagnosticReport | null>(SAMPLE_CASES[0].precomputedReport);
  const [isDiagnosing, setIsDiagnosing] = useState(false);

  const handleDiagnoseSubmit = async (payload: DiagnosticRequestPayload) => {
    setIsDiagnosing(true);
    // Switch view to reasoning visualizer modal / area
    try {
      const response = await fetch('/api/diagnose', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Diagnostic server error.');
      }

      // Enforce 1800ms minimum reasoning visualizer experience
      await new Promise((resolve) => setTimeout(resolve, 3500));

      setActiveReport(data.report);
      setActiveTab('report');
    } catch (err: any) {
      alert(`MechSense Diagnosis Error: ${err.message || 'Network error during analysis.'}`);
    } finally {
      setIsDiagnosing(false);
    }
  };

  const handleSelectSampleCase = (report: DiagnosticReport) => {
    setActiveReport(report);
    setActiveTab('report');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Autonomous Navigation Header */}
      <AgentHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveReport={!!activeReport}
      />

      {/* Main Workspace Stage */}
      <main className="flex-1 relative">
        {isDiagnosing ? (
          <div className="py-12 px-4">
            <ReasoningVisualizer />
          </div>
        ) : (
          <>
            {activeTab === 'diagnose' && (
              <DiagnosticForm
                onSubmit={handleDiagnoseSubmit}
                isLoading={isDiagnosing}
              />
            )}

            {activeTab === 'report' && activeReport && (
              <ReportView
                report={activeReport}
                onConsult={() => setActiveTab('consult')}
              />
            )}

            {activeTab === 'consult' && activeReport && (
              <ConsultChat report={activeReport} />
            )}

            {activeTab === 'cases' && (
              <CaseLibrary onSelectCase={handleSelectSampleCase} />
            )}
          </>
        )}
      </main>

      {/* Industrial Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 text-slate-500 py-6 px-4 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-500" />
            <span className="font-bold text-slate-400">MECHSENSE AGENT</span>
            <span>• Senior Industrial Mechanical Engineering Diagnostic System</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-amber-400/80 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Safety First: Always Enforce LOTO Protocols</span>
            </span>
            <span>Kenya / East Africa Industrial Edition</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
