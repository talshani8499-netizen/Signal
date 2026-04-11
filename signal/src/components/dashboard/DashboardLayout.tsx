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
    <div className="flex h-screen">
      <Sidebar activeTab={activeTab} onTabChange={onTabChange} />

      <div className="flex-1 overflow-y-auto pb-24 lg:pb-6">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          {children}
        </div>
      </div>

      <BottomTabBar activeTab={activeTab} onTabChange={onTabChange} />
    </div>
  );
}
