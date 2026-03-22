import type { ReactNode } from 'react';
import { Sidebar } from '@/src/components/dashboard/Sidebar';
import { BottomTabBar } from '@/src/components/dashboard/BottomTabBar';
import type { DashboardTab } from '@/src/components/dashboard/types';

interface DashboardLayoutProps {
  readonly activeTab: DashboardTab;
  readonly onTabChange: (tab: DashboardTab) => void;
  readonly children: ReactNode;
}

export function DashboardLayout({ activeTab, onTabChange, children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-[calc(100vh-80px)]">
      <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

      <div className="flex-1 overflow-y-auto pb-24 lg:pb-8">
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 lg:py-10">
          {children}
        </div>
      </div>

      <BottomTabBar activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
