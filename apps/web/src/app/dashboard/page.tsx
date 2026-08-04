'use client';

import React from 'react';
import { Sidebar } from '../../components/layout/sidebar';
import { DashboardHeader } from '../../components/dashboard/dashboard-header';
import { TodaysProgress } from '../../components/dashboard/todays-progress';
import { CurrentStreakCard } from '../../components/dashboard/current-streak-card';
import { SubscriptionStatusCard } from '../../components/dashboard/subscription-status-card';
import { UpcomingReminders } from '../../components/dashboard/upcoming-reminders';
import { HealthScorePlaceholder } from '../../components/dashboard/health-score-placeholder';
import { RecentActivity } from '../../components/dashboard/recent-activity';
import { WeeklyProgressPlaceholder } from '../../components/dashboard/weekly-progress-placeholder';

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 antialiased font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Content Dashboard Area */}
      <main className="flex-1 p-4 md:p-8 max-w-7xl mx-auto overflow-y-auto">
        {/* Header Overview */}
        <DashboardHeader userName="Arthur Pendelton" subscriptionPlan="PRO" />

        {/* Core Dashboard Grid */}
        <div className="space-y-6">
          {/* Top Row: Todays Progress + Current Streak */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TodaysProgress />
            </div>
            <div>
              <CurrentStreakCard currentStreak={14} longestStreak={21} />
            </div>
          </div>

          {/* Middle Row: Upcoming Reminders + Health Score + Subscription */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <UpcomingReminders />
            <HealthScorePlaceholder score={92} />
            <SubscriptionStatusCard />
          </div>

          {/* Bottom Row: Recent Activity + Weekly Progress Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div>
              <RecentActivity />
            </div>
            <div className="lg:col-span-2">
              <WeeklyProgressPlaceholder />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
