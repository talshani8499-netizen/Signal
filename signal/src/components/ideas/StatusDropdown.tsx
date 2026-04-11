import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { IdeaStatus } from '@/src/types/VideoIdea';

const STATUS_CONFIG: readonly {
  readonly value: IdeaStatus;
  readonly label: string;
  readonly color: string;
}[] = [
  { value: 'new', label: 'New Idea', color: 'bg-blue' },
  { value: 'draft', label: 'Draft', color: 'bg-amber' },
  { value: 'approved', label: 'Approved', color: 'bg-green' },
  { value: 'create', label: 'In Production', color: 'bg-lilac-dark' },
  { value: 'rejected', label: 'Rejected', color: 'bg-red' },
] as const;

interface StatusDropdownProps {
  readonly currentStatus: IdeaStatus;
  readonly onStatusChange: (status: IdeaStatus) => void;
}

export function StatusDropdown({
  currentStatus,
  onStatusChange,
}: StatusDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentConfig = STATUS_CONFIG.find((s) => s.value === currentStatus);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex cursor-pointer items-center gap-2 rounded-full border border-ink/15 px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-ink/30"
      >
        <span
          className={`inline-block h-2.5 w-2.5 rounded-full ${currentConfig?.color ?? 'bg-ink-light'}`}
        />
        <span>{currentConfig?.label ?? 'Unknown'}</span>
        <ChevronDown className="h-3.5 w-3.5 text-ink-light" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full right-0 z-50 mt-1 min-w-[160px] overflow-hidden rounded-xl border border-ink/10 bg-card shadow-lg"
          >
            {STATUS_CONFIG.map((status) => (
              <button
                key={status.value}
                type="button"
                onClick={() => {
                  onStatusChange(status.value);
                  setIsOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-2.5 px-4 py-2.5 text-left text-sm transition-colors hover:bg-warm-bg ${
                  status.value === currentStatus
                    ? 'bg-lilac/20 font-medium text-ink'
                    : 'text-ink-light'
                }`}
              >
                <span
                  className={`inline-block h-2.5 w-2.5 rounded-full ${status.color}`}
                />
                <span>{status.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
