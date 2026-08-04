'use client';

import React from 'react';

export function CurrentStreakCard({ currentStreak = 14, longestStreak = 21 }) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const activeMask = [true, true, true, true, true, true, true]; // active week

  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-2xl animate-bounce">🔥</span>
            <div>
              <h2 className="text-lg font-bold text-white">Logging Streak</h2>
              <p className="text-xs text-slate-400">Consistency tracker</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-orange-400">{currentStreak}</span>
            <span className="text-xs text-slate-400 font-medium ml-1">Days</span>
          </div>
        </div>

        <div className="bg-slate-800/40 border border-slate-700/40 rounded-xl p-3.5 mb-4">
          <div className="flex items-center justify-between text-xs text-slate-300 mb-2">
            <span>This Week's Consistency</span>
            <span className="text-orange-400 font-semibold">100% Complete</span>
          </div>

          <div className="flex justify-between items-center gap-1">
            {days.map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 flex-1">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition ${
                    activeMask[idx]
                      ? 'bg-gradient-to-tr from-orange-500 to-amber-400 text-slate-950 shadow-md shadow-orange-500/20'
                      : 'bg-slate-800 text-slate-500 border border-slate-700'
                  }`}
                >
                  ✓
                </div>
                <span className="text-[10px] text-slate-400">{day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center text-xs text-slate-400 border-t border-slate-800 pt-3">
        <span>Personal Best: <strong className="text-slate-200">{longestStreak} Days</strong></span>
        <span className="text-emerald-400 font-medium">Keep it going! 🔥</span>
      </div>
    </div>
  );
}
