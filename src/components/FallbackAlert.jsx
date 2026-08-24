import React from 'react';
import { AlertCircle, RotateCcw, HelpCircle } from 'lucide-react';

export default function FallbackAlert({ confidencePercent, onRetry }) {
  return (
    <div className="flex-1 p-6 max-w-md mx-auto w-full flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center justify-center text-amber-400 mb-4">
        <AlertCircle className="w-8 h-8" />
      </div>

      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400 bg-amber-950/60 px-2.5 py-1 rounded-full mb-2">
        Confidence Shield Triggered ({confidencePercent}%)
      </span>

      <h2 className="text-lg font-bold text-white mb-2">Diagnosis Inconclusive</h2>
      <p className="text-xs text-slate-400 leading-relaxed mb-6">
        Model accuracy fell below the safe 85% threshold. To prevent misapplication of chemicals, remedies have been withheld.
      </p>

      <div className="w-full bg-slate-800/70 border border-slate-700/60 rounded-xl p-4 text-left mb-6 text-xs text-slate-300 space-y-2">
        <p className="font-semibold text-white flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4 text-emerald-400" /> Recommendations:
        </p>
        <p>• Avoid strong glare and direct shadows.</p>
        <p>• Hold camera 10–15 cm directly above the affected leaf area.</p>
        <p>• If symptoms persist, isolate the sample for a human agronomist.</p>
      </div>

      <button
        onClick={onRetry}
        className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 active:scale-95 transition text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-lg"
      >
        <RotateCcw className="w-4 h-4" /> Retake Photo
      </button>
    </div>
  );
}