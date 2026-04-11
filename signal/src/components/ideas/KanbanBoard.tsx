import type { VideoIdea, IdeaStatus } from '@/src/types/VideoIdea';
import { KanbanColumn } from './KanbanColumn';

const COLUMN_ORDER: readonly IdeaStatus[] = [
  'new',
  'draft',
  'approved',
  'create',
  'rejected',
] as const;

interface KanbanBoardProps {
  readonly ideas: readonly VideoIdea[];
  readonly onCardClick: (idea: VideoIdea) => void;
}

export function KanbanBoard({ ideas, onCardClick }: KanbanBoardProps) {
  const groupedIdeas = COLUMN_ORDER.reduce<Record<IdeaStatus, readonly VideoIdea[]>>(
    (acc, status) => ({
      ...acc,
      [status]: ideas.filter((idea) => idea.status === status),
    }),
    {} as Record<IdeaStatus, readonly VideoIdea[]>
  );

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory md:snap-none">
      {COLUMN_ORDER.map((status) => (
        <div key={status} className="snap-center">
          <KanbanColumn
            status={status}
            ideas={groupedIdeas[status]}
            onCardClick={onCardClick}
          />
        </div>
      ))}
    </div>
  );
}
