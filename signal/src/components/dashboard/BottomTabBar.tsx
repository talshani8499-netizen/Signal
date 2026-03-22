import { cn } from '@/lib/utils';
import type { DashboardTab } from '@/src/components/dashboard/types';

interface BottomTabBarProps {
  readonly activeTab: DashboardTab;
  readonly onTabChange: (tab: DashboardTab) => void;
}

const tabs: readonly { readonly tab: DashboardTab; readonly icon: string; readonly label: string }[] = [
  { tab: 'home', icon: '\u{1F3E0}', label: 'Home' },
  { tab: 'analyses', icon: '\u{1F4CA}', label: 'Analyses' },
  { tab: 'new', icon: '\u{1F3AC}', label: 'New' },
  { tab: 'trends', icon: '\u{1F4C8}', label: 'Trends' },
  { tab: 'account', icon: '\u{1F464}', label: 'Account' },
];

export function BottomTabBar({ activeTab, onTabChange }: BottomTabBarProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-warm-bg/95 backdrop-blur-xl border-t border-ink/10 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ tab, icon, label }) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-0',
              activeTab === tab ? 'text-lilac-dark' : 'text-ink-light'
            )}
          >
            <span className="text-xl leading-none">{icon}</span>
            <span className="text-[10px] font-medium truncate">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
