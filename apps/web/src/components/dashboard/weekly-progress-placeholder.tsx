'use client';

import React from 'react';

export function WeeklyProgressPlaceholder() {
  const days = [
    { day: 'Mon', completion: 100, label: '4/4 Logs' },
    { day: 'Tue', completion: 100, label: '4/4 Logs' },
    { day: 'Wed', completion: 75, label: '3/4 Logs' },
    { day: 'Thu', completion: 100, label: '4/4 Logs' },
    { day: 'Fri', completion: 100, label: '4/4 Logs' },
    { day: 'Sat', completion: 100, label: '4/4 Logs' },
    { day: 'Sun', completion: 50, label: '2/4 Logs' },
  ];

  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Weekly Progress Overview</span>
          </h2>
          <p className="text-xs text-slate-400">7-Day Log Completion Summary (Chart Module Placeholder)</p>
        </div>
        <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
          95% Weekly Target
        </span>
      </div>

      <div className="grid grid-cols-7 gap-2 pt-2">
        {days.map((item) => (
          <div key={item.day} className="flex flex-col items-center gap-2 bg-slate-800/40 p-2.5 rounded-xl border border-slate-700/30">
            <span className="text-xs font-semibold text-slate-300">{item.day}</span>
            <div className="w-full bg-slate-700/60 rounded-full h-12 flex flex-col justify-end p-0.5">
              <div
                className="w-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ height: `${item.completion}%` }}
              ></div>
            </div>
            <span className="text-[9px] text-slate-400 font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
