import React, { useEffect, useState } from 'react';
import { Eye, Cpu, HelpCircle, CheckCircle2, ShieldAlert, Wrench, Loader2 } from 'lucide-react';

interface ReasoningVisualizerProps {
  onComplete?: () => void;
}

const REASONING_STEPS = [
  {
    step: 1,
    id: 'OBSERVE',
    title: 'STEP 1: OBSERVATION & FACT EXTRACTION',
    description: 'Analyzing visual machine surfaces, wear marks, rust, rust flakes, and audio symptom descriptors. Zero guessing.',
    icon: Eye,
    time: 1500
  },
  {
    step: 2,
    id: 'SYSTEM_ID',
    title: 'STEP 2: SYSTEM IDENTIFICATION',
    description: 'Classifying machine type (e.g., Hammer Mill, Centrifugal Pump, Generator) and primary mechanical drive train.',
    icon: Cpu,
    time: 1800
  },
  {
    step: 3,
    id: 'HYPOTHESIS',
    title: 'STEP 3: FAULT HYPOTHESIS GENERATION',
    description: 'Evaluating physics models and kinematic stress points to rank possible failure causes by probability.',
    icon: HelpCircle,
    time: 2000
  },
  {
    step: 4,
    id: 'DIAGNOSIS',
    title: 'STEP 4: MOST LIKELY DIAGNOSIS & CONFIDENCE SCORING',
    description: 'Selecting primary failure mode and calculating engineering confidence score (0.0 to 1.0).',
    icon: CheckCircle2,
    time: 1600
  },
  {
    step: 5,
    id: 'VALIDATION',
    title: 'STEP 5: SAFETY & UNCERTAINTY VALIDATION',
    description: 'Verifying if physical inspection is required. Enforcing conservative safety judgment.',
    icon: ShieldAlert,
    time: 1400
  },
  {
    step: 6,
    id: 'ACTION_PLAN',
    title: 'STEP 6: PRACTICAL REPAIR & LOTO GUIDANCE',
    description: 'Formulating step-by-step workshop repair workflow and mandatory electrical/thermal hazard warnings.',
    icon: Wrench,
    time: 1200
  }
];

export const ReasoningVisualizer: React.FC<ReasoningVisualizerProps> = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < REASONING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1800);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-4xl mx-auto my-12 p-6 md:p-8 bg-slate-950 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden">
      {/* Background glowing grid accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>

      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-800">
        <div className="relative">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-bold tracking-tight text-white font-mono flex items-center gap-2">
            <span>AUTONOMOUS REASONING LOOP IN PROGRESS...</span>
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Executing strict 6-Step engineering diagnostic pipeline
          </p>
        </div>
      </div>

      {/* Stepper Display */}
      <div className="space-y-4">
        {REASONING_STEPS.map((s, idx) => {
          const isCompleted = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          const isPending = idx > currentStepIndex;
          const IconComponent = s.icon;

          return (
            <div
              key={s.id}
              className={`p-4 rounded-xl border transition-all duration-500 flex items-start gap-4 ${
                isCurrent
                  ? 'bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10 translate-x-1'
                  : isCompleted
                  ? 'bg-slate-900/60 border-emerald-500/30 opacity-80'
                  : 'bg-slate-900/20 border-slate-800/50 opacity-40'
              }`}
            >
              <div
                className={`p-2.5 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                  isCurrent
                    ? 'bg-amber-500 text-slate-950 shadow-md animate-pulse'
                    : isCompleted
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'bg-slate-800 text-slate-500'
                }`}
              >
                <IconComponent className="w-5 h-5 stroke-[2.2]" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    className={`text-xs md:text-sm font-bold tracking-wide font-mono ${
                      isCurrent ? 'text-amber-300' : isCompleted ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    {s.title}
                  </h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded uppercase">
                    {isCurrent ? (
                      <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded animate-pulse">
                        ● Processing
                      </span>
                    ) : isCompleted ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        ✓ Verified
                      </span>
                    ) : (
                      <span className="text-slate-600">Waiting</span>
                    )}
                  </span>
                </div>
                <p className="text-xs text-slate-300 mt-1 font-sans leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500">
        <span>ENFORCING CONSERVATIVE SAFETY BOUNDS</span>
        <span className="text-amber-400/80">MECHSENSE ENGINE ACTIVE</span>
      </div>
    </div>
  );
};
