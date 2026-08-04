'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: '📊' },
    { name: 'Health Logs', href: '#', icon: '🩺' },
    { name: 'Reminders', href: '#', icon: '⏰' },
    { name: 'Weekly Digest', href: '#', icon: '📝' },
    { name: 'Subscription', href: '#', icon: '💳' },
    { name: 'Settings', href: '#', icon: '⚙️' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen hidden md:flex flex-col justify-between p-4 border-r border-slate-800">
      <div>
        <div className="flex items-center space-x-3 px-2 py-4 mb-6">
          <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center font-bold text-xl text-slate-950 shadow-lg shadow-emerald-500/20">
            💚
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none text-slate-100">Health Companion</h1>
            <span className="text-xs text-emerald-400 font-medium">WhatsApp Enabled</span>
          </div>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href === '/dashboard' && pathname === '/');
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-3.5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300">WhatsApp Integration</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed mb-2">
          Send vitals to <strong className="text-slate-200">+1 415 555 2671</strong>
        </p>
        <span className="inline-block text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">
          CONNECTED
        </span>
      </div>
    </aside>
  );
}
