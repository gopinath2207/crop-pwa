import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import CameraScanner from './components/CameraScanner';
import DiagnosisView from './components/DiagnosisView';
import FallbackAlert from './components/FallbackAlert';
import { initAI, runInference } from './services/modelRunner';

export default function App() {
  const [aiLoaded, setAiLoaded] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [diagnosis, setDiagnosis] = useState(null);

  useEffect(() => {
    initAI().then(() => setAiLoaded(true));
  }, []);

  const handleCapture = async (canvas) => {
    setIsProcessing(true);
    try {
      const result = await runInference(canvas);
      setDiagnosis(result);
    } catch (err) {
      console.error('Inference error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const resetScanner = () => {
    setDiagnosis(null);
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-slate-900 overflow-hidden font-sans">
      <Header aiLoaded={aiLoaded} />

      <main className="flex-1 flex flex-col overflow-hidden relative">
        {!diagnosis && (
          <CameraScanner onCapture={handleCapture} isProcessing={isProcessing} />
        )}

        {diagnosis && diagnosis.isConfident && (
          <DiagnosisView result={diagnosis} onReset={resetScanner} />
        )}

        {diagnosis && !diagnosis.isConfident && (
          <FallbackAlert
            confidencePercent={diagnosis.confidencePercent}
            onRetry={resetScanner}
          />
        )}
      </main>
    </div>
  );
}