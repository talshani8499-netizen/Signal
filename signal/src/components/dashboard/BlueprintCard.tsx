import { useNavigate } from 'react-router-dom';
import { Clapperboard, ArrowRight } from 'lucide-react';
import { ProGate } from '@/src/components/shared/ProGate';

export function BlueprintCard() {
  const navigate = useNavigate();

  return (
    <ProGate
      featureName="Reel Blueprints"
      fallback={
        <button
          type="button"
          onClick={() => navigate('/#pricing')}
          className="bg-card rounded-xl border border-lilac/30 shadow-sm p-3 flex flex-col items-center justify-center text-center w-full h-full cursor-pointer hover:border-lilac-dark/30 hover:shadow-md transition-all relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03]" style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }} />
          <div className="relative">
            <Clapperboard className="w-6 h-6 text-lilac-dark mb-1.5 mx-auto" />
            <h3 className="text-sm font-semibold text-ink mb-0.5">Build a Blueprint</h3>
            <p className="text-xs text-ink-light mb-2">Unlock Reel Blueprints with Pro</p>
            <span className="text-xs font-medium text-white inline-flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}>
              Upgrade to Pro <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </button>
      }
    >
      <button
        type="button"
        onClick={() => navigate('/ideas')}
        className="bg-card rounded-xl border border-ink/10 shadow-sm p-3 flex flex-col items-center justify-center text-center w-full h-full cursor-pointer hover:shadow-md transition-all"
      >
        <Clapperboard className="w-6 h-6 text-ink-light mb-1.5" />
        <h3 className="text-sm font-semibold text-ink mb-0.5">Build a Blueprint</h3>
        <p className="text-xs text-ink-light mb-2">Create a winning template from your top reels</p>
        <span className="text-xs font-medium bg-lilac text-lilac-dark px-4 py-1.5 rounded-full hover:bg-lilac-hover transition-colors">
          Start Building
        </span>
      </button>
    </ProGate>
  );
}
