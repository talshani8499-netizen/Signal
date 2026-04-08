import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, ChevronLeft, ChevronRight, Home, BarChart3, PlusCircle, TrendingUp, Layers, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { DashboardTab } from '@/src/components/dashboard/types';

interface SidebarProps {
  readonly activeTab: DashboardTab;
  readonly onTabChange: (tab: DashboardTab) => void;
}

interface NavItem {
  readonly tab: DashboardTab | null;
  readonly icon: typeof Home;
  readonly label: string;
  readonly highlighted?: boolean;
  readonly proBadge?: boolean;
  readonly route?: string;
}

const navItems: readonly NavItem[] = [
  { tab: 'home', icon: Home, label: 'Home' },
  { tab: 'analyses', icon: BarChart3, label: 'My Analyses' },
  { tab: 'new', icon: PlusCircle, label: '+ New Analysis', highlighted: true },
  { tab: 'trends', icon: TrendingUp, label: 'Niche Trends' },
  { tab: null, icon: Layers, label: 'Reel Blueprints', proBadge: true, route: '/ideas' },
  { tab: 'account', icon: User, label: 'Account' },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col bg-warm-bg border-r border-ink/10 transition-all duration-300 shrink-0',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center gap-2 px-4 border-b border-ink/10">
        <div className="w-8 h-8 rounded-lg bg-ink flex items-center justify-center text-warm-bg shrink-0">
          <Activity className="w-5 h-5" />
        </div>
        {!collapsed && (
          <span className="font-serif font-semibold text-xl tracking-tight">Signal</span>
        )}
      </div>

      {/* Navigation */}
      <nav aria-label="Main navigation" className="flex-1 flex flex-col gap-1 p-3 mt-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.tab !== null && activeTab === item.tab;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.route) {
                  navigate(item.route);
                } else if (item.tab !== null) {
                  onTabChange(item.tab);
                }
              }}
              disabled={item.tab === null && !item.route}
              className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors w-full text-left',
                item.highlighted && !isActive && 'bg-lilac text-lilac-dark',
                isActive && 'bg-lilac/30 text-ink font-medium',
                !isActive && !item.highlighted && 'text-ink-light hover:bg-ink/5',
                item.tab === null && !item.route && 'opacity-70 cursor-not-allowed',
                collapsed && 'justify-center px-0'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 shrink-0" />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
              {!collapsed && item.proBadge && (
                <span className="ml-auto text-[10px] font-bold bg-lilac text-lilac-dark px-1.5 py-0.5 rounded-full">
                  PRO
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-ink/10">
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="flex items-center justify-center w-full rounded-xl p-2 text-ink-light hover:bg-ink/5 transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <ChevronLeft className="w-5 h-5" />
          )}
        </button>
      </div>
    </aside>
  );
}
