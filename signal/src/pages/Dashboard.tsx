import { useCallback, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { DashboardLayout } from '@/src/components/dashboard/DashboardLayout';
import { HomeTab } from '@/src/components/dashboard/HomeTab';
import { AnalysesTab } from '@/src/components/dashboard/AnalysesTab';
import { AccountTab } from '@/src/components/dashboard/AccountTab';
import type { DashboardTab } from '@/src/components/dashboard/types';

const VALID_TABS: readonly DashboardTab[] = ['home', 'analyses', 'new', 'trends', 'account'];

function isValidTab(value: string | null): value is DashboardTab {
  return value !== null && (VALID_TABS as readonly string[]).includes(value);
}

function renderTab(tab: DashboardTab) {
  switch (tab) {
    case 'home':
      return <HomeTab />;
    case 'analyses':
      return <AnalysesTab />;
    case 'account':
      return <AccountTab />;
    default:
      return <HomeTab />;
  }
}

export default function Dashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const tabParam = searchParams.get('tab');
  const activeTab: DashboardTab = isValidTab(tabParam) ? tabParam : 'home';

  const handleTabChange = useCallback(
    (tab: DashboardTab) => {
      if (tab === 'new') {
        navigate('/analyze');
        return;
      }
      if (tab === 'trends') {
        navigate('/trends');
        return;
      }
      setSearchParams(tab === 'home' ? {} : { tab });
    },
    [navigate, setSearchParams]
  );

  // Redirect if someone navigates directly to ?tab=new or ?tab=trends
  useEffect(() => {
    if (activeTab === 'new') {
      navigate('/analyze');
    }
    if (activeTab === 'trends') {
      navigate('/trends');
    }
  }, [activeTab, navigate]);

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={handleTabChange}>
      {renderTab(activeTab)}
    </DashboardLayout>
  );
}
