
import React from 'react';

interface ControlsProps {
  canZoomOut: boolean;
  onZoomOut: () => void;
  onReset: () => void;
}

export const Controls: React.FC<ControlsProps> = ({ canZoomOut, onZoomOut, onReset }) => {
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={onZoomOut}
        disabled={!canZoomOut}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-lg border shadow-lg transition-all active:scale-95
          ${canZoomOut 
            ? 'bg-slate-900/80 hover:bg-slate-800 text-slate-100 border-slate-700' 
            : 'bg-slate-900/40 text-slate-600 border-slate-800 cursor-not-allowed opacity-50'}
        `}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
        <span className="hidden sm:inline">Zoom Out</span>
      </button>

      <button
        onClick={onReset}
        className="bg-slate-900/80 hover:bg-slate-800 text-slate-100 px-4 py-2 rounded-lg border border-slate-700 shadow-lg flex items-center gap-2 transition-all active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
        <span className="hidden sm:inline">Reset</span>
      </button>
    </div>
  );
};
