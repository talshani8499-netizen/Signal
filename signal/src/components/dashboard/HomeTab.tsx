import { motion } from 'motion/react';
import { WelcomeHeader } from '@/src/components/dashboard/WelcomeHeader';
import { CreatorScore } from '@/src/components/dashboard/CreatorScore';
import { StreakSection } from '@/src/components/dashboard/StreakSection';
import { RecentAnalyses } from '@/src/components/dashboard/RecentAnalyses';
import { NichePulse } from '@/src/components/dashboard/NichePulse';
import { DailyAction } from '@/src/components/dashboard/DailyAction';

export function HomeTab() {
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
