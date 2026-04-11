import { motion } from 'motion/react';
import { Clock, Music } from 'lucide-react';
import type { VideoIdea, IdeaStatus } from '@/src/types/VideoIdea';

const STATUS_DOT_COLORS: Record<IdeaStatus, string> = {
  new: 'bg-blue',
  draft: 'bg-amber',
  approved: 'bg-green',
  create: 'bg-lilac-dark',
  rejected: 'bg-red',
};

interface IdeaCardProps {
  readonly idea: VideoIdea;
  readonly onClick: (idea: VideoIdea) => void;
}

export function IdeaCard({ idea, onClick }: IdeaCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onClick(idea)}
      whileHover={{ y: -2, boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
      transition={{ duration: 0.15 }}
      className="w-full cursor-pointer rounded-xl border border-ink/10 bg-card p-4 text-left hover:border-ink/20 hover:-translate-y-0.5 hover:shadow-md transition-all"
    >
      <div className="mb-2 flex items-start gap-2">
        <span
          className={`mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full ${STATUS_DOT_COLORS[idea.status]}`}
        />
        <h4 className="line-clamp-2 text-sm font-semibold text-ink">
          {idea.title}
        </h4>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {idea.nicheTags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-lilac/40 px-2.5 py-0.5 text-xs font-medium text-lilac-dark"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-3 text-xs text-ink-light">
        <span className="flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {idea.targetLength}
        </span>
        {idea.suggestedAudio && (
          <span className="flex items-center gap-1">
            <Music className="h-3.5 w-3.5" />
            Audio
          </span>
        )}
      </div>
    </motion.button>
  );
}
