'use client';

import React from 'react';

export function UpcomingReminders() {
  const reminders = [
    {
      id: '1',
      medicationName: 'Metformin',
      dosage: '500 mg',
      time: '01:00 PM',
      type: 'Medication',
      icon: '💊',
      status: 'Upcoming',
    },
    {
      id: '2',
      medicationName: 'Lisinopril',
      dosage: '10 mg',
      time: '08:00 PM',
      type: 'Medication',
      icon: '💊',
      status: 'Scheduled',
    },
    {
      id: '3',
      medicationName: 'Hydration Check-in',
      dosage: '500 mL water',
      time: '04:00 PM',
      type: 'Routine',
      icon: '💧',
      status: 'WhatsApp Alert',
    },
  ];

  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <span>Upcoming Reminders</span>
          </h2>
          <p className="text-xs text-slate-400">Medications & scheduled health check-ins</p>
        </div>
        <span className="text-xs font-semibold bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full border border-emerald-500/20">
          3 Active Today
        </span>
      </div>

      <div className="space-y-3">
        {reminders.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between bg-slate-800/40 p-3.5 rounded-xl border border-slate-700/40 hover:border-slate-600/50 transition"
          >
            <div className="flex items-center space-x-3">
              <span className="text-xl p-2 bg-slate-800 rounded-lg">{r.icon}</span>
              <div>
                <h3 className="text-sm font-semibold text-white">{r.medicationName}</h3>
                <p className="text-xs text-slate-400">
                  {r.dosage} • <span className="text-slate-300 font-medium">{r.time}</span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-medium bg-slate-800 text-slate-300 border border-slate-700 px-2 py-1 rounded-md">
                {r.status}
              </span>
              <button className="bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-500/30 transition">
                Mark Taken
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
