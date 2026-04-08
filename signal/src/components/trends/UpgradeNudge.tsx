import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export function UpgradeNudge() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate('/#pricing')}
      className="inline-flex items-center gap-1.5 rounded-full bg-lilac/20 px-4 py-2 text-sm font-medium text-lilac-dark transition-colors hover:bg-lilac/30 cursor-pointer"
    >
      <Sparkles className="h-4 w-4" />
      <span>Unlock with Pro</span>
    </button>
  );
}
