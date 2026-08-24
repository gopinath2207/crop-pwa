import React, { useRef, useEffect, useState } from 'react';
import { Camera, Image as ImageIcon, RefreshCw } from 'lucide-react';

export default function CameraScanner({ onCapture, isProcessing }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hasCamera, setHasCamera] = useState(true);

  useEffect(() => {
    let stream = null;
    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1080 }, height: { ideal: 1080 } },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error('Camera access denied or unavailable:', err);
        setHasCamera(false);
      }
    }
    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const handleCapture = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 640;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    onCapture(canvas);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      onCapture(canvas);
    };
    img.src = URL.createObjectURL(file);
  };

  return (
    <div className="relative flex-1 flex flex-col justify-between p-4 max-w-md mx-auto w-full">
      {/* Hidden processing canvas */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Video Viewport */}
      <div className="relative w-full aspect-square bg-black rounded-2xl overflow-hidden border border-slate-700 shadow-2xl flex items-center justify-center">
        {hasCamera ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-center p-6 text-slate-400">
            <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p className="text-sm">Camera unavailable or disabled. Use image upload below.</p>
          </div>
        )}

        {/* Viewfinder Target */}
        <div className="absolute inset-8 border-2 border-dashed border-emerald-400/70 rounded-xl pointer-events-none flex flex-col justify-between p-2">
          <div className="flex justify-between">
            <span className="w-4 h-4 border-t-2 border-l-2 border-emerald-400" />
            <span className="w-4 h-4 border-t-2 border-r-2 border-emerald-400" />
          </div>
          <div className="text-center">
            <span className="bg-slate-900/80 backdrop-blur px-3 py-1 rounded-full text-[11px] text-emerald-300 font-medium">
              Frame single diseased leaf
            </span>
          </div>
          <div className="flex justify-between">
            <span className="w-4 h-4 border-b-2 border-l-2 border-emerald-400" />
            <span className="w-4 h-4 border-b-2 border-r-2 border-emerald-400" />
          </div>
        </div>

        {isProcessing && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
            <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
            <span className="text-xs font-semibold text-emerald-300 tracking-wider">
              RUNNING EDGE INFERENCE...
            </span>
          </div>
        )}
      </div>

      {/* Action Controls */}
      <div className="mt-6 flex items-center justify-around">
        <label className="flex flex-col items-center gap-1 cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 hover:bg-slate-700 transition">
            <ImageIcon className="w-5 h-5" />
          </div>
          <span className="text-[10px] text-slate-400 font-medium">Gallery</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileUpload}
            disabled={isProcessing}
          />
        </label>

        {/* Shutter Button */}
        <button
          onClick={handleCapture}
          disabled={isProcessing}
          className="w-20 h-20 rounded-full bg-emerald-500 p-1 shadow-lg shadow-emerald-500/20 active:scale-95 transition-transform flex items-center justify-center border-4 border-slate-900"
        >
          <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center">
            <Camera className="w-7 h-7 text-emerald-600" />
          </div>
        </button>

        <div className="w-12 opacity-0" />
      </div>
    </div>
  );
}