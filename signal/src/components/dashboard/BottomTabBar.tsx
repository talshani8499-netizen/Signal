import { Home, BarChart3, PlusCircle, TrendingUp, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const isTabActive = (tab: DashboardTab) => {
    if (tab === 'trends' && location.pathname === '/trends') return true;
    if (tab === 'new' && location.pathname === '/analyze') return true;
    if (location.pathname === '/dashboard') return activeTab === tab;
    return false;
  };

  return (
    <nav aria-label="Main navigation" className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-warm-bg/95 backdrop-blur-xl border-t border-ink/10 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around px-2 py-2">
        {tabs.map(({ tab, icon: Icon, label }) => {
          const isNewAnalysis = tab === 'new';

          return (
            <button
              key={tab}
              type="button"
              onClick={() => onTabChange(tab)}
              className={cn(
                'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors min-w-0 cursor-pointer',
                isNewAnalysis && '-translate-y-1 scale-110 text-white shadow-lg rounded-full',
                !isNewAnalysis && isTabActive(tab) ? 'text-lilac-dark' : !isNewAnalysis ? 'text-ink-light' : ''
              )}
              style={isNewAnalysis ? { background: 'linear-gradient(135deg, #A855F7, #6366F1)' } : undefined}
              aria-label={label}
              aria-current={isTabActive(tab) ? 'page' : undefined}
            >
              <Icon className={cn('w-5 h-5', isNewAnalysis && 'w-6 h-6')} />
              {!isNewAnalysis && (
                <span className="text-[10px] font-medium truncate">{label}</span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
