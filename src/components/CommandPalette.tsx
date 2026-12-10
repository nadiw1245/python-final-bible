import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, BookOpen, Mic, FileCheck2, Code2, Sparkles, X } from 'lucide-react';
import { ALL_CHAPTERS, PROGRAMMING_CHALLENGES, VIVA_QUESTIONS } from '../data';
import type { ActiveTab } from './Navbar';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenChapter: (id: number) => void;
  onSelectTab: (tab: ActiveTab) => void;
}

export function CommandPalette({
  open,
  onClose,
  onOpenChapter,
  onSelectTab,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) onClose();
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const chapters = ALL_CHAPTERS.filter(
      (c) =>
        !q ||
        c.title.toLowerCase().includes(q) ||
        `chapter ${c.id}`.includes(q) ||
        c.covers.some((t) => t.toLowerCase().includes(q))
    ).slice(0, 6);

    const viva = q
      ? VIVA_QUESTIONS.filter(
          (v) => v.question.toLowerCase().includes(q) || v.topic.toLowerCase().includes(q)
        ).slice(0, 4)
      : [];

    const challenges = q
      ? PROGRAMMING_CHALLENGES.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.topics.some((t) => t.toLowerCase().includes(q))
        ).slice(0, 3)
      : [];

    return { chapters, viva, challenges };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Search Command Palette"
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white border-2 border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-200">
          <Search className="w-5 h-5 text-[#1D5B8A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 20 chapters, visual labs, Big-O, asyncio, decorators, Viva..."
            className="flex-1 text-base font-medium text-[#0B1220] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-3">
          {/* Quick Arenas */}
          {!query && (
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectTab('viva');
                  onClose();
                }}
                className="p-3 rounded-xl bg-[#EEF2FF] text-[#3730A3] text-xs font-extrabold flex items-center gap-2 hover:bg-[#E0E7FF] cursor-pointer"
              >
                <Mic className="w-4 h-4" /> Viva Dojo
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTab('exams');
                  onClose();
                }}
                className="p-3 rounded-xl bg-[#FEF3C7] text-[#92400E] text-xs font-extrabold flex items-center gap-2 hover:bg-[#FDE68A] cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4" /> Mock Exams
              </button>
              <button
                type="button"
                onClick={() => {
                  onSelectTab('challenges');
                  onClose();
                }}
                className="p-3 rounded-xl bg-[#F0FDFA] text-[#0F766E] text-xs font-extrabold flex items-center gap-2 hover:bg-[#CCFBF1] cursor-pointer"
              >
                <Code2 className="w-4 h-4" /> 10 Projects
              </button>
            </div>
          )}

          {/* Matching Chapters */}
          {results.chapters.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Chapters ({results.chapters.length})
              </div>
              {results.chapters.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onOpenChapter(c.id);
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#EFF6FF] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[#1D5B8A] text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                      {c.id}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-[#0B1220] truncate">{c.title}</div>
                      <div className="text-xs text-slate-500 truncate">{c.covers.slice(0, 2).join(' | ')}</div>
                    </div>
                  </div>
                  {c.visualizer && <Sparkles className="w-4 h-4 text-[#4F46E5] shrink-0" />}
                </button>
              ))}
            </div>
          )}

          {/* Matching Viva */}
          {results.viva.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Viva Questions
              </div>
              {results.viva.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => {
                    onSelectTab('viva');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#EEF2FF] flex items-center gap-2.5 text-sm font-bold text-slate-800 cursor-pointer"
                >
                  <Mic className="w-4 h-4 text-[#4F46E5] shrink-0" />
                  <span className="truncate">Q{v.id}: {v.question}</span>
                </button>
              ))}
            </div>
          )}

          {/* Matching Challenges */}
          {results.challenges.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Programming Challenges
              </div>
              {results.challenges.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onSelectTab('challenges');
                    onClose();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F0FDFA] flex items-center gap-2.5 text-sm font-bold text-slate-800 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#0D9488] shrink-0" />
                  <span className="truncate">Challenge #{p.id}: {p.title}</span>
                </button>
              ))}
            </div>
          )}

          {query && results.chapters.length === 0 && results.viva.length === 0 && results.challenges.length === 0 && (
            <div className="py-8 text-center text-sm font-semibold text-slate-500">
              No matches for "{query}". Try searching "asyncio", "Big-O", "OOP", or "strings".
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
