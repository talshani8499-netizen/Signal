import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '@/src/contexts/UserContext';
import { ProGate } from '@/src/components/shared/ProGate';
import { ProPaywall } from '@/src/components/ideas/ProPaywall';
import { KanbanBoard } from '@/src/components/ideas/KanbanBoard';
import { IdeaDetail } from '@/src/components/ideas/IdeaDetail';
import { IdeaWizard } from '@/src/components/ideas/IdeaWizard';
import { DashboardLayout } from '@/src/components/dashboard/DashboardLayout';
import type { DashboardTab } from '@/src/components/dashboard/types';
import { mockIdeas } from '@/src/data/mockIdeasData';
import type { VideoIdea, IdeaStatus } from '@/src/types/VideoIdea';

type ViewState = 'board' | 'detail' | 'wizard';

export default function IdeasBoard() {
  const navigate = useNavigate();
  const { isPro } = useUser();
  const [ideas, setIdeas] = useState<readonly VideoIdea[]>(mockIdeas);
  const [viewState, setViewState] = useState<ViewState>('board');
  const [selectedIdea, setSelectedIdea] = useState<VideoIdea | null>(null);

  const handleCardClick = useCallback((idea: VideoIdea) => {
    setSelectedIdea(idea);
    setViewState('detail');
  }, []);

  const handleStatusChange = useCallback(
    (ideaId: string, status: IdeaStatus) => {
      setIdeas((prev) =>
        prev.map((idea) =>
          idea.id === ideaId ? { ...idea, status } : idea
        )
      );
      if (selectedIdea && selectedIdea.id === ideaId) {
        setSelectedIdea({ ...selectedIdea, status });
      }
    },
    [selectedIdea]
  );

  const handleBackToBoard = useCallback(() => {
    setSelectedIdea(null);
    setViewState('board');
  }, []);

  const handleOpenWizard = useCallback(() => {
    setViewState('wizard');
  }, []);

  const handleWizardClose = useCallback(() => {
    setViewState('board');
  }, []);

  const handleIdeaCreated = useCallback((idea: VideoIdea) => {
    setIdeas((prev) => {
      const exists = prev.some((existing) => existing.id === idea.id);
      if (exists) {
        return prev.map((existing) =>
          existing.id === idea.id ? idea : existing
        );
      }
      return [idea, ...prev];
    });
  }, []);

  const handleGoBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  const handleTabChange = useCallback((tab: DashboardTab) => {
    if (tab === 'new') { navigate('/analyze'); return; }
    if (tab === 'trends') { navigate('/trends'); return; }
    navigate(tab === 'home' ? '/dashboard' : `/dashboard?tab=${tab}`);
  }, [navigate]);

  return (
    <DashboardLayout activeTab="home" onTabChange={handleTabChange}>
    <ProGate
      featureName="Reel Blueprints"
      fallback={<ProPaywall onGoBack={handleGoBack} />}
    >
      <div>
        <AnimatePresence mode="wait">
          {viewState === 'board' && (
            <motion.div
              key="board"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header */}
              <div className="mx-auto max-w-7xl px-4 pt-8 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="font-heading text-3xl font-bold text-ink">
                      Reel Blueprints
                    </h1>
                    <p className="mt-1 text-sm text-ink-light">
                      AI-powered video ideas tailored to your niche
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleOpenWizard}
                    className="hidden cursor-pointer items-center gap-2 rounded-xl bg-lilac-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lilac-dark/90 sm:flex"
                  >
                    <Plus className="h-4 w-4" />
                    New Idea
                  </button>
                </div>
              </div>

              {/* Kanban Board */}
              <div className="mx-auto max-w-7xl px-4 pb-24">
                <KanbanBoard ideas={ideas} onCardClick={handleCardClick} />
              </div>

              {/* Mobile FAB */}
              <motion.button
                type="button"
                onClick={handleOpenWizard}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="fixed right-6 bottom-6 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-lilac-dark text-white shadow-lg sm:hidden"
              >
                <Plus className="h-6 w-6" />
              </motion.button>
            </motion.div>
          )}

          {viewState === 'detail' && selectedIdea && (
            <motion.div
              key="detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <IdeaDetail
                idea={selectedIdea}
                onBack={handleBackToBoard}
                onStatusChange={handleStatusChange}
              />
            </motion.div>
          )}

          {viewState === 'wizard' && (
            <motion.div
              key="wizard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <IdeaWizard
                onClose={handleWizardClose}
                onIdeaCreated={handleIdeaCreated}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ProGate>
    </DashboardLayout>
  );
}
