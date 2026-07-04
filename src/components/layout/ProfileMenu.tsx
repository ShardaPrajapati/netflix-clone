import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogOut, Settings } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '@/context/ProfileContext';

export default function ProfileMenu() {
  const { activeProfile, setActiveProfile } = useProfile();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  if (!activeProfile) return null;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-md p-1 transition-opacity hover:opacity-80"
      >
        <span
          className="flex h-8 w-8 items-center justify-center rounded-md font-display text-sm font-bold text-ink-950"
          style={{ backgroundColor: activeProfile.avatarColor }}
          aria-hidden="true"
        >
          {activeProfile.name.charAt(0)}
        </span>
        <ChevronDown
          size={16}
          className={`hidden text-bone-muted transition-transform sm:block ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="menu"
            className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-lg border border-ink-700 bg-ink-900/95 shadow-card-hover backdrop-blur-md"
          >
            <div className="border-b border-ink-700 px-4 py-3">
              <p className="text-sm font-semibold text-bone">{activeProfile.name}</p>
              <p className="text-xs text-bone-faint">
                {activeProfile.isKids ? 'Kids profile' : 'Standard profile'}
              </p>
            </div>
            <button
              type="button"
              role="menuitem"
              onClick={() => setActiveProfile(null)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-bone-muted transition-colors hover:bg-ink-800 hover:text-bone"
            >
              <Settings size={16} /> Manage profiles
            </button>
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setActiveProfile(null);
                navigate('/profiles');
              }}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-bone-muted transition-colors hover:bg-ink-800 hover:text-bone"
            >
              <LogOut size={16} /> Switch profile
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
