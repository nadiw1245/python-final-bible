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
  Menu,
  X,
} from 'lucide-react';
import type { UserProgress } from '../data/types';

export type ActiveTab = 'quest' | 'viva' | 'exams' | 'challenges' | 'sandbox';

interface NavbarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenScoreboard: () => void;
  onGoHome: () => void;
  progress: UserProgress;
}

const NAV_ITEMS: { id: ActiveTab; label: string; icon: typeof Map }[] = [
  { id: 'quest', label: 'Quest Map', icon: Map },
  { id: 'viva', label: 'Viva Dojo', icon: Mic },
  { id: 'exams', label: 'Mock Exams', icon: FileCheck2 },
  { id: 'challenges', label: '10 Challenges', icon: Code2 },
  { id: 'sandbox', label: 'Sandbox', icon: Terminal },
];

export function Navbar({
  activeTab,
  onSelectTab,
  onOpenScoreboard,
  onGoHome,
  progress,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-[#1D5B8A] border-b-4 border-[#133E5F] flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
              <path
                d="M7 9.5C7 7.6 8.6 6 10.5 6H21.5C23.4 6 25 7.6 25 9.5V22.5C25 24.4 23.4 26 21.5 26H10.5C8.6 26 7 24.4 7 22.5V9.5Z"
                fill="#FFFFFF"
                fillOpacity="0.18"
              />
              <path
                d="M11 12.5C11 10.6 12.6 9 14.5 9H17.5C19.4 9 21 10.6 21 12.5V14.5H14.5C12.6 14.5 11 16.1 11 18V12.5Z"
                fill="#F5C518"
              />
              <path
                d="M21 19.5C21 21.4 19.4 23 17.5 23H14.5C12.6 23 11 21.4 11 19.5V17.5H17.5C19.4 17.5 21 15.9 21 14V19.5Z"
                fill="#4ADE80"
              />
              <circle cx="14.2" cy="11.6" r="1.1" fill="#0F172A" />
              <circle cx="17.8" cy="20.4" r="1.1" fill="#0F172A" />
            </svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight text-[#0F172A]">
            Py<span className="text-[#1D5B8A]">Bible</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-bold cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#EFF6FF] text-[#1D5B8A] border-2 border-[#BFDBFE]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 border-2 border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Live Gamified Stats + Scoreboard */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className="hidden sm:flex items-center gap-1.5 text-sm font-extrabold text-[#D97706]"
            title="Daily study streak"
          >
            <Flame className="w-4 h-4 fill-[#F59E0B] text-[#D97706]" />
            <span>{progress.streak}</span>
          </div>
          <div
            className="flex items-center gap-1 text-sm font-extrabold text-[#1D5B8A]"
            title="Total Experience Points"
          >
            <Zap className="w-4 h-4 fill-[#F5C518] text-[#CA8A04]" />
            <span>{progress.xp} XP</span>
          </div>
          <div
            className="hidden sm:flex items-center gap-1 text-sm font-extrabold text-[#EF4444]"
            title="Quest Hearts"
          >
            <Heart className="w-4 h-4 fill-[#EF4444] text-[#EF4444]" />
            <span>{progress.hearts}</span>
          </div>

          <button
            type="button"
            onClick={onOpenScoreboard}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEF9C3] border-2 border-[#FDE047] text-sm font-extrabold text-[#854D0E] hover:bg-[#FEF08A] cursor-pointer transition-colors"
            title="Open Score Tracker & Badges"
          >
            <Trophy className="w-4 h-4" />
            <span className="hidden md:inline">Scoreboard</span>
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl border-2 border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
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
                    ? 'bg-[#EFF6FF] text-[#1D5B8A] border-2 border-[#BFDBFE]'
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
          </div>
        </div>
      )}
    </header>
  );
}
