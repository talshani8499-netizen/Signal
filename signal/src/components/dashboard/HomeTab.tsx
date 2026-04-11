import { AnalysisLeftBar } from '@/src/components/dashboard/AnalysisLeftBar';
import { ScoreCard } from '@/src/components/dashboard/ScoreCard';
import { MascotCard } from '@/src/components/dashboard/MascotCard';
import { TrendChart } from '@/src/components/dashboard/TrendChart';
import { RecentAnalyses } from '@/src/components/dashboard/RecentAnalyses';
import { NichePulse } from '@/src/components/dashboard/NichePulse';

export function HomeTab() {
  return (
    <div className="flex flex-col gap-3">
      <AnalysisLeftBar />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-3">
          <ScoreCard />
        </div>
        <div className="lg:col-span-2 overflow-visible">
          <MascotCard />
        </div>
      </div>

      <TrendChart />
      <RecentAnalyses />
      <NichePulse />
    </div>
  );
}
