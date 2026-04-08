import type { VideoIdea, IdeaStatus } from '@/src/types/VideoIdea';
import { IdeaCard } from './IdeaCard';

const COLUMN_CONFIG: Record<
  IdeaStatus,
  { readonly label: string; readonly bg: string; readonly headerColor: string }
> = {
  new: { label: 'New Ideas', bg: 'bg-blue/5', headerColor: 'text-blue-dark' },
  draft: { label: 'Draft', bg: 'bg-amber/5', headerColor: 'text-amber-dark' },
  approved: {
    label: 'Approved',
    bg: 'bg-green/5',
    headerColor: 'text-green-dark',
  },
  create: {
    label: 'In Production',
    bg: 'bg-lilac/10',
    headerColor: 'text-lilac-dark',
  },
  rejected: {
    label: 'Rejected',
    bg: 'bg-red/5',
    headerColor: 'text-red-dark',
  },
};

interface KanbanColumnProps {
  readonly status: IdeaStatus;
  readonly ideas: readonly VideoIdea[];
  readonly onCardClick: (idea: VideoIdea) => void;
}

export function KanbanColumn({
  status,
  ideas,
  onCardClick,
}: KanbanColumnProps) {
  const config = COLUMN_CONFIG[status];

  return (
    <div
      className={`flex min-w-[260px] flex-1 flex-col rounded-2xl ${config.bg} p-3`}
    >
      {/* Column Header */}
      <div className="mb-3 flex items-center justify-between px-1">
        <h3 className={`text-sm font-semibold ${config.headerColor}`}>
          {config.label}
        </h3>
        <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium text-ink-light shadow-sm">
          {ideas.length}
        </span>
      </div>

      {/* Card List */}
      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto">
        {ideas.length === 0 ? (
          <div className="flex flex-1 items-center justify-center py-12">
            <p className="text-center text-xs text-ink-light/60">
              No ideas here yet
            </p>
          </div>
        ) : (
          ideas.map((idea) => (
            <IdeaCard key={idea.id} idea={idea} onClick={onCardClick} />
          ))
        )}
      </div>
    </div>
  );
}
