
import React, { useState, useCallback } from 'react';
import { MandelbrotCanvas } from './components/MandelbrotCanvas';
import { InfoBox } from './components/InfoBox';
import { Controls } from './components/Controls';
import { Bounds, ViewportState } from './types';
import { INITIAL_BOUNDS, INITIAL_ITERATIONS } from './constants';

const App: React.FC = () => {
  const [history, setHistory] = useState<ViewportState[]>([
    { bounds: INITIAL_BOUNDS, iterations: INITIAL_ITERATIONS }
  ]);
  const [showInfo, setShowInfo] = useState(true);

  const currentView = history[history.length - 1];

  const handleZoomIn = useCallback((newBounds: Bounds) => {
    setHistory(prev => {
      // Logic to increase iterations slightly as we zoom deeper to preserve detail
      const currentZoom = 3 / (prev[prev.length - 1].bounds.maxR - prev[prev.length - 1].bounds.minR);
      const nextIterations = Math.min(
        Math.floor(INITIAL_ITERATIONS + Math.log10(currentZoom + 1) * 150),
        2000
      );
      
      return [...prev, { bounds: newBounds, iterations: nextIterations }];
    });
  }, []);

  const handleZoomOut = useCallback(() => {
    if (history.length > 1) {
      setHistory(prev => prev.slice(0, -1));
    }
  }, [history.length]);

  const handleReset = useCallback(() => {
    setHistory([{ bounds: INITIAL_BOUNDS, iterations: INITIAL_ITERATIONS }]);
  }, []);

  return (
    <div className="relative w-full h-screen bg-slate-950 flex flex-col md:flex-row overflow-hidden font-sans text-slate-100">
      {/* Sidebar / Info Overlay */}
      <div className={`
        ${showInfo ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'}
        transition-all duration-500 ease-in-out
        absolute md:relative z-20 w-full md:w-80 lg:w-96 h-full 
        bg-slate-900/95 border-r border-slate-800 p-6 flex flex-col shadow-2xl overflow-y-auto
      `}>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Mandelbrot Explorer
          </h1>
          <button 
            onClick={() => setShowInfo(false)}
            className="md:hidden p-2 hover:bg-slate-800 rounded-full transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m18 6-12 12"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>

        <InfoBox currentBounds={currentView.bounds} iterations={currentView.iterations} />
        
        <div className="mt-auto pt-6 border-t border-slate-800">
          <p className="text-xs text-slate-500 text-center italic">
            Developed with React & p5.js
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative flex flex-col overflow-hidden">
        {/* Top Floating Controls */}
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          {!showInfo && (
            <button
              onClick={() => setShowInfo(true)}
              className="bg-slate-900/80 hover:bg-slate-800 text-slate-100 px-4 py-2 rounded-lg border border-slate-700 shadow-lg flex items-center gap-2 transition-all active:scale-95"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8v4"/><path d="M12 16h.01"/><circle cx="12" cy="12" r="10"/></svg>
              Details
            </button>
          )}
          <Controls 
            canZoomOut={history.length > 1} 
            onZoomOut={handleZoomOut} 
            onReset={handleReset} 
          />
        </div>

        {/* Canvas Component */}
        <div className="flex-1 w-full relative">
          <MandelbrotCanvas 
            bounds={currentView.bounds} 
            iterations={currentView.iterations} 
            onZoomIn={handleZoomIn} 
          />
          
          {/* Status Overlay */}
          <div className="absolute bottom-4 right-4 bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded text-[10px] text-slate-400 border border-slate-800 pointer-events-none uppercase tracking-widest">
            Zoom Level: {Math.round(3 / (currentView.bounds.maxR - currentView.bounds.minR)).toLocaleString()}x
          </div>
        </div>
        
        {/* Interaction Hint */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 bg-black/40 backdrop-blur-sm text-xs px-4 py-2 rounded-full border border-white/10 text-white/70 pointer-events-none">
          Click and drag to draw a box to zoom in
        </div>
      </div>
    </div>
  );
};

export default App;
