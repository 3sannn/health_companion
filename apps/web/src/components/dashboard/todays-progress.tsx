'use client';

import React from 'react';

export function TodaysProgress() {
  const metrics = [
    {
      name: 'Blood Pressure',
      val: '120/80',
      unit: 'mmHg',
      status: 'Normal',
      statusColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      icon: '🫀',
      lastLogged: '08:30 AM',
    },
    {
      name: 'Blood Glucose',
      val: '95',
      unit: 'mg/dL',
      status: 'Fasting Normal',
      statusColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      icon: '🩸',
      lastLogged: '08:15 AM',
    },
    {
      name: 'Hydration Intake',
      val: '1,800 / 2,500',
      unit: 'mL',
      status: '72% Goal',
      statusColor: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      icon: '💧',
      progressPercent: 72,
      lastLogged: '10:00 AM',
    },
    {
      name: 'Body Weight',
      val: '74.2',
      unit: 'kg',
      status: '-0.3 kg this week',
      statusColor: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
      icon: '⚖️',
      lastLogged: 'Yesterday',
    },
  ];

  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Today's Progress</span>
          </h2>
          <p className="text-xs text-slate-400">Recorded vitals & daily health targets</p>
        </div>
        <button className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition">
          + Log Vital
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {metrics.map((m) => (
          <div key={m.name} className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50 flex flex-col justify-between">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center space-x-2.5">
                <span className="text-xl p-2 bg-slate-800 rounded-lg">{m.icon}</span>
                <div>
                  <h3 className="text-xs font-medium text-slate-300">{m.name}</h3>
                  <div className="flex items-baseline space-x-1">
                    <span className="text-xl font-bold text-white">{m.val}</span>
                    <span className="text-xs text-slate-400">{m.unit}</span>
                  </div>
                </div>
              </div>

              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${m.statusColor}`}>
                {m.status}
              </span>
            </div>

            {m.progressPercent !== undefined && (
              <div className="w-full bg-slate-700/60 rounded-full h-1.5 mt-2">
                <div
                  className="bg-blue-500 h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${m.progressPercent}%` }}
                ></div>
              </div>
            )}

            <div className="text-[10px] text-slate-500 mt-2 text-right">
              Logged {m.lastLogged}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
