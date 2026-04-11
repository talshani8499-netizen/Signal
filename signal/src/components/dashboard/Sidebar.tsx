import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, Home, PlusCircle,
  TrendingUp, Layers, Settings, Gift, Sparkles, Crown,
  Clock, BarChart3,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/src/contexts/UserContext';
import { ReferralModal } from '@/src/components/shared/ReferralModal';
import { SignalLogo } from '@/src/components/shared/SignalLogo';
import { mockRecentAnalyses } from '@/src/data/mockDashboardData';
import type { DashboardTab } from '@/src/components/dashboard/types';

interface SidebarProps {
  readonly activeTab: DashboardTab;
  readonly onTabChange: (tab: DashboardTab) => void;
}

function getPercentileColor(p: number): string {
  if (p >= 75) return 'text-green-dark';
  if (p >= 25) return 'text-amber-dark';
  return 'text-red-dark';
}

function getPercentileBg(p: number): string {
  if (p >= 75) return 'bg-green/10';
  if (p >= 25) return 'bg-amber/10';
  return 'bg-red/10';
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [referralOpen, setReferralOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isPro, freeAnalysesRemaining } = useUser();

  const recentAnalyses = mockRecentAnalyses.slice(0, 4);

  // Navigation items
  const navItems = [
    { tab: 'home' as DashboardTab, icon: Home, label: 'Home' },
    { tab: 'new' as DashboardTab, icon: PlusCircle, label: 'New Analysis', highlighted: true },
    { tab: 'trends' as DashboardTab, icon: TrendingUp, label: 'Trends' },
    { tab: null, icon: Layers, label: 'Blueprints', proBadge: !isPro, route: '/ideas' },
  ];

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col bg-card border-r border-ink/10 transition-all duration-300 shrink-0',
        collapsed ? 'w-16' : 'w-72'
      )}
    >
      {/* Logo */}
      <div className="h-14 flex items-center gap-2 px-4 border-b border-ink/10 shrink-0">
        <SignalLogo size="sm" />
        {!collapsed && (
          <span className="font-heading font-bold text-lg tracking-tight uppercase">Signal</span>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          className="ml-auto p-1 rounded-md text-ink-light hover:bg-ink/5 transition-colors"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Scrollable middle section */}
      <div className="flex-1 overflow-y-auto min-h-0">
      <nav aria-label="Main navigation" className="flex flex-col gap-0.5 p-2 mt-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.route
            ? location.pathname === item.route
            : item.tab !== null && activeTab === item.tab;

          return (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                if (item.route) navigate(item.route);
                else if (item.tab !== null) onTabChange(item.tab);
              }}
              className={cn(
                'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all w-full text-left cursor-pointer',
                item.highlighted && !isActive && 'text-white font-semibold shadow-md',
                isActive && !item.highlighted && 'bg-lilac/20 text-lilac-dark',
                !isActive && !item.highlighted && 'text-ink-light hover:bg-ink/5 hover:text-ink',
                collapsed && 'justify-center px-0'
              )}
              style={item.highlighted && !isActive ? { background: 'linear-gradient(135deg, #A855F7, #6366F1)' } : undefined}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-4.5 h-4.5 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && item.proBadge && (
                <span className="ml-auto text-[9px] font-bold bg-lilac text-lilac-dark px-1.5 py-0.5 rounded-full">
                  PRO
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Analyses section */}
      {!collapsed && (
        <div className="px-2 mt-3">
          <div className="px-3 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-light/60">
              Analyses
            </span>
          </div>

          {/* All / Starred quick links */}
          <button
            type="button"
            onClick={() => onTabChange('analyses')}
            className={cn(
              'flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm w-full text-left transition-colors cursor-pointer',
              activeTab === 'analyses' ? 'text-ink font-medium bg-ink/5' : 'text-ink-light hover:text-ink hover:bg-ink/5'
            )}
          >
            <BarChart3 className="w-4 h-4" />
            <span>All Analyses</span>
            <span className="ml-auto text-[10px] font-medium text-ink-light/60 bg-ink/5 px-1.5 py-0.5 rounded">
              {mockRecentAnalyses.length}
            </span>
          </button>

          {/* Recents */}
          <div className="px-3 mt-3 mb-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-light/60 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              Recent
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            {recentAnalyses.map((analysis) => (
              <button
                key={analysis.id}
                type="button"
                onClick={() => navigate(`/analyze?id=${analysis.id}`)}
                className="flex items-center gap-2 rounded-lg px-3 py-1.5 text-left hover:bg-ink/5 transition-colors cursor-pointer group w-full"
              >
                <div className={cn(
                  'w-5 h-5 rounded flex items-center justify-center text-[9px] font-bold shrink-0',
                  getPercentileBg(analysis.percentile),
                  getPercentileColor(analysis.percentile)
                )}>
                  {analysis.percentile}
                </div>
                <span className="text-xs text-ink-light group-hover:text-ink truncate transition-colors">
                  {analysis.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      </div>
      {/* End scrollable section */}

      {/* Bottom sticky sections */}
      {/* Upgrade card (free users only) */}
      {!isPro && !collapsed && (
        <div className="px-3 mb-2">
          <div
            className="rounded-xl p-3 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #A855F7 0%, #6366F1 50%, #A855F7 100%)' }}
          >
            <div className="absolute top-1 right-1 opacity-20">
              <Sparkles className="w-16 h-16 text-white" />
            </div>
            <div className="relative">
              <div className="flex items-center gap-1.5 mb-1">
                <Crown className="w-4 h-4 text-amber" />
                <span className="text-xs font-bold text-white/90">GO PRO</span>
              </div>
              <p className="text-[11px] text-white/70 leading-tight mb-2">
                Unlimited analyses, trends & blueprints. {freeAnalysesRemaining === 0 ? "You're out of free analyses." : `${freeAnalysesRemaining} free left.`}
              </p>
              <button
                type="button"
                onClick={() => navigate('/#pricing')}
                className="w-full bg-white text-lilac-dark text-xs font-bold py-1.5 rounded-lg hover:bg-white/90 transition-colors cursor-pointer"
              >
                Upgrade — $9.99/mo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Signal referral card */}
      {!collapsed && (
        <div className="px-3 mb-2">
          <button
            type="button"
            onClick={() => setReferralOpen(true)}
            className="w-full rounded-xl border border-ink/10 bg-warm-bg p-3 text-left hover:border-ink/20 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-xs font-semibold text-ink">Share Signal</span>
              <Gift className="w-4 h-4 text-lilac-dark" />
            </div>
            <p className="text-[10px] text-ink-light leading-tight">
              50 credits per paid referral
            </p>
          </button>
        </div>
      )}

      {/* Referral Modal */}
      <ReferralModal open={referralOpen} onClose={() => setReferralOpen(false)} />

      {/* Profile */}
      <div className="p-2 border-t border-ink/10">
        <button
          type="button"
          onClick={() => onTabChange('account')}
          className={cn(
            'flex items-center gap-2.5 rounded-lg px-2 py-2 w-full text-left transition-colors cursor-pointer',
            activeTab === 'account' ? 'bg-ink/5' : 'hover:bg-ink/5'
          )}
        >
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
          >
            {user?.displayName?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-ink truncate">{user?.displayName ?? 'User'}</p>
              <p className="text-[10px] text-ink-light truncate">{user?.email ?? ''}</p>
            </div>
          )}
          {!collapsed && (
            <Settings className="w-4 h-4 text-ink-light shrink-0" />
          )}
        </button>
      </div>
    </aside>
  );
}
