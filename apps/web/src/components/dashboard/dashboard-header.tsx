'use client';

import React from 'react';

interface DashboardHeaderProps {
  userName?: string;
  userRole?: string;
  subscriptionPlan?: string;
}

export function DashboardHeader({
  userName = 'Arthur Pendelton',
  subscriptionPlan = 'PRO',
}: DashboardHeaderProps) {
  const currentDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800">
      <div>
        <div className="flex items-center space-x-3 mb-1">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
            Welcome back, {userName} 👋
          </h1>
          <span className="bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-emerald-500/30">
            {subscriptionPlan} Plan
          </span>
        </div>
        <p className="text-sm text-slate-400">
          {currentDateStr} • Here is your health overview for today.
        </p>
      </div>

      <div className="flex items-center space-x-3">
        <button className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3.5 py-2.5 rounded-xl border border-slate-700 transition">
          <span>📱</span>
          <span>WhatsApp Connected</span>
        </button>

        <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-slate-200 cursor-pointer hover:border-emerald-500/50 transition">
          AP
        </div>
      </div>
    </header>
  );
}
