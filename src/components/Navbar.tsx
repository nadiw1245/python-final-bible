import { useState } from 'react';
import {
  Flame,
  Zap,
  Heart,
  Map,
  Mic,
  FileCheck2,
  Code2,
  Terminal,
  Trophy,
  Workflow,
  Menu,
  X,
  Search,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { UserProgress } from '../data/types';
import { isSoundEnabled, setSoundEnabled } from '../lib/soundEffects';

export type ActiveTab = 'quest' | 'patterns' | 'viva' | 'exams' | 'challenges' | 'sandbox';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenScoreboard: () => void;
  onOpenSearch: () => void;
  onGoHome: () => void;
  progress: UserProgress;
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof Map }[] = [
  { id: 'quest', label: 'Quest Map', icon: Map },
  { id: 'patterns', label: 'Pattern Lab', icon: Workflow },
  { id: 'viva', label: 'Viva Dojo', icon: Mic },
  { id: 'exams', label: 'Mock Exams', icon: FileCheck2 },
  { id: 'challenges', label: '10 Projects', icon: Code2 },
  { id: 'sandbox', label: 'Sandbox', icon: Terminal },
];

export function Navbar({
  activeTab,
  onSelectTab,
  onOpenScoreboard,
  onOpenSearch,
  onGoHome,
  progress,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 cursor-pointer shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-[#0B1220] border-b-4 border-[#1D5B8A] flex items-center justify-center shadow-xs">
            <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
              <path
                d="M10 12C10 9.8 11.8 8 14 8H18C20.2 8 22 9.8 22 12V14.5H14C11.8 14.5 10 16.3 10 18.5V12Z"
                fill="#F5C518"
              />
              <path
                d="M22 20C22 22.2 20.2 24 18 24H14C11.8 24 10 22.2 10 20V17.5H18C20.2 17.5 22 15.7 22 13.5V20Z"
                fill="#38BDF8"
              />
              <circle cx="14" cy="11.2" r="1.15" fill="#0B1220" />
              <circle cx="18" cy="20.8" r="1.15" fill="#0B1220" />
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#0B1220]">
            Py<span className="text-[#1D5B8A]">Bible</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-0.5 xl:gap-1 shrink-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-2 xl:px-3 py-2 rounded-xl text-[13px] xl:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1D5B8A]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0B1220]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Search, Sound, Gamified Stats & Scoreboard */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search curriculum (Ctrl+K)"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-600 whitespace-nowrap cursor-pointer transition-colors"
            title="Quick Search (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="hidden sm:inline lg:hidden xl:inline px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[11px] text-slate-500 whitespace-nowrap">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundOn ? 'Sound chimes ON' : 'Sound chimes OFF'}
            className="hidden sm:inline-flex p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer transition-colors"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#1D5B8A]" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
          </button>

          <div
            className="hidden sm:flex items-center gap-1 text-sm font-extrabold text-[#D97706] whitespace-nowrap"
            title="Daily study streak"
          >
            <Flame className="w-4 h-4 fill-[#F59E0B] text-[#D97706] shrink-0" />
            <span>{progress.streak}</span>
          </div>
          <div
            className="flex items-center gap-1 text-sm font-extrabold text-[#1D5B8A] whitespace-nowrap"
            title="Total Experience Points"
          >
            <Zap className="w-4 h-4 fill-[#F5C518] text-[#CA8A04] shrink-0" />
            <span>{progress.xp} XP</span>
          </div>
          <div
            className="hidden md:flex items-center gap-1 text-sm font-extrabold text-[#EF4444] whitespace-nowrap"
            title="Quest Hearts"
          >
            <Heart className="w-4 h-4 fill-[#EF4444] text-[#EF4444] shrink-0" />
            <span>{progress.hearts}</span>
          </div>

          <button
            type="button"
            onClick={onOpenScoreboard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF9C3] border border-[#FDE047] text-sm font-extrabold text-[#854D0E] hover:bg-[#FEF08A] whitespace-nowrap cursor-pointer transition-colors"
            title="Open Score Tracker & Badges"
          >
            <Trophy className="w-4 h-4 shrink-0" />
            <span className="hidden xl:inline">Scoreboard</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1D5B8A]'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
          <div className="flex items-center justify-around pt-2 border-t border-slate-100 text-sm font-extrabold">
            <span className="flex items-center gap-1 text-[#D97706]">
              <Flame className="w-4 h-4 fill-[#F59E0B]" /> {progress.streak} day streak
            </span>
            <span className="flex items-center gap-1 text-[#EF4444]">
              <Heart className="w-4 h-4 fill-[#EF4444]" /> {progress.hearts} / 5 hearts
            </span>
            <button
              type="button"
              onClick={toggleSound}
              className="flex items-center gap-1 text-[#1D5B8A] cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {soundOn ? 'Sound ON' : 'Muted'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
