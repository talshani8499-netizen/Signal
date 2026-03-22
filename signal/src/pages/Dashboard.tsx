import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { DashboardLayout } from '@/src/components/dashboard/DashboardLayout';
import { WelcomeHeader } from '@/src/components/dashboard/WelcomeHeader';
import { CreatorScore } from '@/src/components/dashboard/CreatorScore';
import { StreakSection } from '@/src/components/dashboard/StreakSection';
import { RecentAnalyses } from '@/src/components/dashboard/RecentAnalyses';
import { NichePulse } from '@/src/components/dashboard/NichePulse';
import { DailyAction } from '@/src/components/dashboard/DailyAction';
import { AnalysesTab } from '@/src/components/dashboard/AnalysesTab';
import { AccountTab } from '@/src/components/dashboard/AccountTab';
import type { DashboardTab } from '@/src/components/dashboard/types';

function HomeTab() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col gap-6"
    >
      <WelcomeHeader />
      <CreatorScore />
      <StreakSection />
      <RecentAnalyses />
      <NichePulse />
      <DailyAction />
    </motion.div>
  );
}

function TrendsPlaceholder() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card rounded-2xl border border-ink/10 shadow-sm p-10 text-center"
    >
      <span className="text-4xl mb-4 block">{'\u{1F4C8}'}</span>
      <h2 className="text-xl font-serif font-bold text-ink mb-2">Trends coming soon</h2>
      <p className="text-sm text-ink-light max-w-md mx-auto">
        We&apos;re building deep niche trend analysis so you can stay ahead of what&apos;s
        working. Check back soon.
      </p>
    </motion.div>
  );
}

function renderTab(tab: DashboardTab) {
  switch (tab) {
    case 'home':
      return <HomeTab />;
    case 'analyses':
      return <AnalysesTab />;
    case 'trends':
      return <TrendsPlaceholder />;
    case 'account':
      return <AccountTab />;
    default:
      return <HomeTab />;
  }
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<DashboardTab>('home');
  const navigate = useNavigate();

  // Redirect to /analyze when "new" tab is selected
  useEffect(() => {
    if (activeTab === 'new') {
      navigate('/analyze');
    }
  }, [activeTab, navigate]);

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderTab(activeTab)}
    </DashboardLayout>
  );
}
