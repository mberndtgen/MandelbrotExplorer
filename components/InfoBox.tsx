
import React from 'react';
import { Bounds } from '../types';

interface InfoBoxProps {
  currentBounds: Bounds;
  iterations: number;
}

export const InfoBox: React.FC<InfoBoxProps> = ({ currentBounds, iterations }) => {
  return (
    <div className="space-y-6 text-slate-300">
      <section>
        <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-2">The Mathematics</h3>
        <p className="text-sm leading-relaxed mb-4">
          The Mandelbrot set is defined by the formula:
        </p>
        <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 font-mono text-center text-blue-300">
          z<sub>n+1</sub> = z<sub>n</sub>² + c
        </div>
        <p className="text-xs leading-relaxed mt-4 text-slate-400">
          Where <span className="text-slate-200 font-bold">c</span> is a complex number. 
          The set consists of values of c for which the sequence starting at z=0 does not diverge to infinity.
        </p>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-3">Live Coordinates</h3>
        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-slate-500 block mb-1">REAL MIN</span>
            <span className="text-blue-400 truncate block">{currentBounds.minR.toPrecision(10)}</span>
          </div>
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-slate-500 block mb-1">REAL MAX</span>
            <span className="text-blue-400 truncate block">{currentBounds.maxR.toPrecision(10)}</span>
          </div>
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-slate-500 block mb-1">IMAG MIN</span>
            <span className="text-purple-400 truncate block">{currentBounds.minI.toPrecision(10)}</span>
          </div>
          <div className="bg-slate-950 p-2 rounded border border-slate-800">
            <span className="text-slate-500 block mb-1">IMAG MAX</span>
            <span className="text-purple-400 truncate block">{currentBounds.maxI.toPrecision(10)}</span>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider mb-2">Simulation Detail</h3>
        <div className="flex items-center justify-between bg-slate-800/30 px-4 py-3 rounded-lg border border-slate-700">
          <span className="text-sm">Escape Iterations</span>
          <span className="text-lg font-bold text-blue-400">{iterations}</span>
        </div>
        <p className="text-[10px] text-slate-500 mt-2 italic">
          More iterations allow for higher detail as you zoom closer to the boundary of the set.
        </p>
      </section>

      <section className="bg-blue-900/10 border border-blue-800/30 p-4 rounded-xl">
        <h4 className="text-xs font-bold text-blue-400 uppercase mb-2">Did you know?</h4>
        <p className="text-xs text-slate-400 leading-normal">
          The Mandelbrot set is a self-similar fractal. No matter how much you zoom in, you will find infinite variations of the same "cardioid" shape and intricate filaments.
        </p>
      </section>
    </div>
  );
};
