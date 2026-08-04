'use client';

import React from 'react';

export function RecentActivity() {
  const activities = [
    {
      id: '1',
      title: 'Blood Pressure Logged',
      detail: '120/80 mmHg via WhatsApp message',
      time: '10 mins ago',
      icon: '🫀',
      badge: 'WhatsApp',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
    {
      id: '2',
      title: 'Medication Confirmed',
      detail: 'Metformin 500mg marked taken',
      time: '2 hours ago',
      icon: '✅',
      badge: 'Reminder',
      badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    },
    {
      id: '3',
      title: 'Blood Glucose Logged',
      detail: '95 mg/dL fasting level',
      time: '4 hours ago',
      icon: '🩸',
      badge: 'WhatsApp',
      badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    },
  ];

  return (
    <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">Recent Activity</h2>
          <p className="text-xs text-slate-400">Timeline of logs and alerts</p>
        </div>
        <button className="text-xs font-semibold text-slate-400 hover:text-slate-200 transition">
          View All
        </button>
      </div>

      <div className="space-y-3">
        {activities.map((a) => (
          <div
            key={a.id}
            className="flex items-center justify-between bg-slate-800/40 p-3 rounded-xl border border-slate-700/30"
          >
            <div className="flex items-center space-x-3">
              <span className="text-lg p-2 bg-slate-800 rounded-lg">{a.icon}</span>
              <div>
                <h3 className="text-xs font-semibold text-white">{a.title}</h3>
                <p className="text-[11px] text-slate-400">{a.detail}</p>
              </div>
            </div>

            <div className="text-right">
              <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full border ${a.badgeColor}`}>
                {a.badge}
              </span>
              <span className="block text-[10px] text-slate-500 mt-1">{a.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
