'use client';

import React from 'react';

export function HealthScorePlaceholder({ score = 92 }) {
  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl">🛡️</span>
            <div>
              <h2 className="text-base font-bold text-white">Health Score</h2>
              <p className="text-xs text-slate-400">Algorithmic Index Placeholder</p>
            </div>
          </div>
          <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/30 font-semibold">
            Optimal
          </span>
        </div>

        <div className="flex items-center justify-center py-4">
          <div className="relative w-32 h-32 rounded-full border-8 border-slate-800 flex items-center justify-center bg-slate-900/80 shadow-inner">
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="52"
                stroke="currentColor"
                strokeWidth="8"
                className="text-slate-800"
                fill="transparent"
              />
              <circle
                cx="64"
                cy="64"
                r="52"
                stroke="currentColor"
                strokeWidth="8"
                className="text-emerald-500"
                fill="transparent"
                strokeDasharray={326}
                strokeDashoffset={326 - (326 * score) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="text-center z-10">
              <span className="text-3xl font-black text-white leading-none">{score}</span>
              <span className="block text-[10px] text-slate-400 font-medium mt-0.5">out of 100</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center text-xs text-slate-400 border-t border-slate-800/80 pt-3">
        Based on blood pressure consistency & medication adherence.
      </div>
    </div>
  );
}
