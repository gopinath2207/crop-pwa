import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, ShieldCheck } from 'lucide-react';

export default function Header({ aiLoaded }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="px-4 py-3 bg-slate-800/80 backdrop-blur border-b border-slate-700 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white shadow-lg">
          CG
        </div>
        <div>
          <h1 className="text-sm font-bold tracking-wide text-emerald-400 leading-tight">CROPGUARD</h1>
          <p className="text-[10px] text-slate-400">Zero-Cloud Edge AI</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded-full font-medium ${
          isOnline ? 'bg-slate-700 text-slate-300' : 'bg-emerald-900/60 text-emerald-300 border border-emerald-500/30'
        }`}>
          {isOnline ? <Wifi className="w-3 h-3 text-slate-400" /> : <WifiOff className="w-3 h-3 text-emerald-400" />}
          <span>{isOnline ? 'Connected' : 'Airplane Mode'}</span>
        </div>

        <div className="flex items-center gap-1 text-[11px] px-2 py-1 bg-slate-700/60 rounded-full text-slate-300">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span>{aiLoaded ? 'Model Ready' : 'Loading...'}</span>
        </div>
      </div>
    </header>
  );
}