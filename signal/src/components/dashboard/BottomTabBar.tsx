import { Home, BarChart3, PlusCircle, TrendingUp, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DashboardTab } from '@/src/components/dashboard/types';

interface BottomTabBarProps {
  readonly activeTab: DashboardTab;
  readonly onTabChange: (tab: DashboardTab) => void;
}

const tabs: readonly { readonly tab: DashboardTab; readonly icon: typeof Home; readonly label: string }[] = [
  { tab: 'home', icon: Home, label: 'Home' },
  { tab: 'analyses', icon: BarChart3, label: 'Analyses' },
  { tab: 'new', icon: PlusCircle, label: 'New' },
  { tab: 'trends', icon: TrendingUp, label: 'Trends' },
  { tab: 'account', icon: User, label: 'Account' },
];

export function BottomTabBar({ activeTab, onTabChange }: BottomTabBarProps) {
  return (
    <nav aria-label="Main navigation" className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-warm-bg/95 backdrop-blur-xl border-t border-ink/10 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ tab, icon: Icon, label }) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-0 cursor-pointer',
              activeTab === tab ? 'text-lilac-dark' : 'text-ink-light'
            )}
            aria-label={label}
            aria-current={activeTab === tab ? 'page' : undefined}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[10px] font-medium truncate">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
