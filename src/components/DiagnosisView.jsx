import React, { useState } from 'react';
import { Volume2, ShieldCheck, AlertTriangle, ArrowLeft, Leaf, FlaskConical, Calendar } from 'lucide-react';
import { readAloud, stopSpeech } from '../services/speechHelper';

export default function DiagnosisView({ result, onReset }) {
  const [activeTab, setActiveTab] = useState('organic');
  const { data, confidencePercent } = result;

  const handleAudio = () => {
    const message = `Diagnosis: ${data.name}. Severity: ${data.severity}. Symptoms: ${data.symptoms}. Recommended organic remedy: ${data.organic.join('. ')}`;
    readAloud(message);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 max-w-md mx-auto w-full pb-20">
      <button
        onClick={() => {
          stopSpeech();
          onReset();
        }}
        className="flex items-center gap-1 text-xs text-slate-400 hover:text-white mb-3"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Scanner
      </button>

      {/* Hero Card */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4 shadow-xl mb-4">
        <div className="flex items-start justify-between">
          <div>
            <span className={`inline-block text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mb-1 ${
              data.severity === 'Critical' ? 'bg-red-900/60 text-red-300 border border-red-500/30' :
              data.severity === 'Moderate' ? 'bg-amber-900/60 text-amber-300 border border-amber-500/30' :
              'bg-emerald-900/60 text-emerald-300 border border-emerald-500/30'
            }`}>
              {data.severity} Risk
            </span>
            <h2 className="text-lg font-bold text-white leading-tight">{data.name}</h2>
            {data.pathogen && <p className="text-xs italic text-slate-400 mt-0.5">{data.pathogen}</p>}
          </div>

          <button
            onClick={handleAudio}
            className="p-2 bg-emerald-600/20 text-emerald-400 rounded-xl hover:bg-emerald-600/30 active:scale-90 transition"
            title="Read diagnosis aloud"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>

        {/* Confidence Gauge */}
        <div className="mt-4 pt-3 border-t border-slate-700/60 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
            <ShieldCheck className="w-4 h-4" />
            <span>AI Confidence</span>
          </div>
          <span className="text-sm font-bold text-white">{confidencePercent}%</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-3 gap-1 bg-slate-800 p-1 rounded-xl mb-4 border border-slate-700">
        <button
          onClick={() => setActiveTab('organic')}
          className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition ${
            activeTab === 'organic' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Leaf className="w-3.5 h-3.5" /> Organic
        </button>
        <button
          onClick={() => setActiveTab('chemical')}
          className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition ${
            activeTab === 'chemical' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <FlaskConical className="w-3.5 h-3.5" /> Chemical
        </button>
        <button
          onClick={() => setActiveTab('prevention')}
          className={`py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1 transition ${
            activeTab === 'prevention' ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar className="w-3.5 h-3.5" /> Prevention
        </button>
      </div>

      {/* Tab Content Panels */}
      <div className="bg-slate-800/60 border border-slate-700/60 rounded-xl p-4">
        {activeTab === 'organic' && (
          <div>
            <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-2">Organic & Biological Actions</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {data.organic.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'chemical' && (
          <div>
            <h3 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">Prescription Chemical Dosages</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {data.chemical.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'prevention' && (
          <div>
            <h3 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2">Cultural Prevention & Farm Practices</h3>
            <ul className="space-y-2 text-xs text-slate-300">
              {data.prevention.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-400 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}