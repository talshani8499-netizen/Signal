import type { ReactNode } from 'react';
import { useUser } from '@/src/contexts/UserContext';

interface ProGateProps {
  readonly children: ReactNode;
  readonly fallback?: ReactNode;
  readonly featureName?: string;
}

function DefaultUpgradePrompt({ featureName }: { readonly featureName?: string }) {
  return (
    <div className="rounded-2xl border border-lilac/30 bg-lilac/10 p-6 text-center">
      <p className="text-lg font-semibold text-ink">
        {featureName ? `${featureName} is a Pro feature` : 'This is a Pro feature'}
      </p>
      <p className="mt-2 text-sm text-ink-light">
        Upgrade to Pro to unlock full access.
      </p>
    </div>
  );
}

export function ProGate({ children, fallback, featureName }: ProGateProps) {
  const { isPro } = useUser();

  if (isPro) {
    return <>{children}</>;
  }

  return <>{fallback ?? <DefaultUpgradePrompt featureName={featureName} />}</>;
}
