'use client';

import React from 'react';

export function SubscriptionStatusCard() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 backdrop-blur-md p-6 rounded-2xl border border-indigo-500/20 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-lg">
              ⭐
            </div>
            <div>
              <h2 className="text-base font-bold text-white">Subscription Status</h2>
              <span className="text-xs text-emerald-400 font-medium">Auto-renewing</span>
            </div>
          </div>

          <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-3 py-1 rounded-full">
            PRO PLAN
          </span>
        </div>

        <div className="space-y-2 text-xs text-slate-300 mb-4 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
          <div className="flex justify-between">
            <span className="text-slate-400">Billing Cycle:</span>
            <span className="font-semibold text-slate-200">Monthly ($9.99/mo)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Next Renewal:</span>
            <span className="font-semibold text-slate-200">Sep 04, 2026</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">WhatsApp Alerts:</span>
            <span className="text-emerald-400 font-semibold">Priority Delivery</span>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2.5 rounded-xl transition shadow-lg shadow-indigo-600/20">
          Manage Billing
        </button>
        <button className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-700 transition">
          Upgrade Family
        </button>
      </div>
    </div>
  );
}
