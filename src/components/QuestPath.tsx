import { useState } from 'react';
import {
  Check,
  Crown,
  Play,
  Sparkles,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Mic,
  FileCheck2,
  Code2,
} from 'lucide-react';
import { ALL_CHAPTERS, STUDY_PLAN, WORLDS } from '../data';
import type { UserProgress } from '../data/types';
import type { ActiveTab } from './Navbar';

interface QuestPathProps {
  progress: UserProgress;
  nextChapterId: number;
  onOpenChapter: (chapterId: number) => void;
  onSelectTab: (tab: ActiveTab) => void;
}

// Gentle Duolingo-style horizontal S-curve offsets on desktop
const NODE_OFFSETS = [0, -76, -110, -56, 48, 108, 62];

export function QuestPath({
  progress,
  nextChapterId,
  onOpenChapter,
  onSelectTab,
}: QuestPathProps) {
  const [planOpen, setPlanOpen] = useState(false);

  return (
    <div id="quest-worlds" className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Collapsible 5-Week Study Plan Strip */}
      <div className="rounded-2xl bg-white border-2 border-slate-200 overflow-hidden shadow-sm">
        <button
          type="button"
          onClick={() => setPlanOpen((v) => !v)}
          className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-slate-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0">
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <div className="text-base font-extrabold text-[#0B1220]">
                Zero-to-Principal Roadmap &amp; 5-Week Study Plan
              </div>
              <div className="text-sm text-slate-600">
                25 chapters (Core + Pro + AI Track), 14 visual labs, 44 Viva answers, 2 Mock Exams and 10 Projects
              </div>
            </div>
          </div>
          {planOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
          )}
        </button>

        {planOpen && (
          <div className="px-5 pb-5 pt-2 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-3">
            {STUDY_PLAN.map((item) => (
              <div key={item.week} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-sm font-extrabold text-[#1D5B8A]">{item.week}</span>
                  <span className="text-xs font-bold text-slate-500">{item.dates}</span>
                </div>
                <p className="text-sm text-slate-700 leading-snug">{item.work}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* The 4 Illustrated Worlds */}
      {WORLDS.map((world) => {
        const chapters = ALL_CHAPTERS.filter((c) => world.chapterIds.includes(c.id));
        const completedInWorld = chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
        const pct =
          chapters.length > 0 ? Math.round((completedInWorld / chapters.length) * 100) : 0;

        return (
          <section key={world.id} className="space-y-8">
            {/* Illustrated World Header Banner */}
            <div
              style={{
                backgroundColor: world.surface,
                borderColor: world.border,
              }}
              className="rounded-3xl border-2 overflow-hidden shadow-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 items-center">
                <div className="md:col-span-6 p-6 sm:p-8 space-y-3">
                  <div
                    style={{ color: world.accent }}
                    className="text-sm font-extrabold uppercase tracking-wider"
                  >
                    {world.partLabel}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
                    {world.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {world.tagline}
                  </p>

                  {chapters.length > 0 && (
                    <div className="pt-2 space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-extrabold text-slate-700">
                        <span>
                          {completedInWorld} of {chapters.length} chapters mastered
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-3 rounded-full bg-white border border-slate-200 overflow-hidden">
                        <div
                          style={{ width: `${pct}%`, backgroundColor: world.accent }}
                          className="h-full rounded-full transition-[width] duration-500"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="md:col-span-6 h-52 sm:h-60 md:h-full">
                  <img
                    src={world.illustration}
                    alt={`${world.partLabel}: ${world.title}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            {/* S-Curve Chapter Nodes (Worlds 1-4) OR Championship Arena Buttons (World 5) */}
            {chapters.length > 0 ? (
              <div className="relative py-2 flex flex-col items-center gap-6">
                {/* Subtle SVG center path trail behind nodes on desktop */}
                <div
                  aria-hidden="true"
                  style={{ borderColor: world.border }}
                  className="hidden md:block pointer-events-none absolute top-12 bottom-12 left-1/2 -translate-x-1/2 border-l-4 border-dashed opacity-70"
                />
                {chapters.map((chapter, idx) => {
                  const isDone = progress.completedChapters.includes(chapter.id);
                  const isNext = chapter.id === nextChapterId;
                  const best = progress.chapterBestScores[chapter.id]?.percent;
                  const offsetPx = NODE_OFFSETS[idx % NODE_OFFSETS.length];

                  return (
                    <div
                      key={chapter.id}
                      style={{ ['--node-x' as string]: `${offsetPx}px` }}
                      className="w-full max-w-lg md:translate-x-[var(--node-x)] flex items-center gap-4 sm:gap-5"
                    >
                      {/* Tactile Circular Quest Node */}
                      <button
                        type="button"
                        onClick={() => onOpenChapter(chapter.id)}
                        style={{
                          backgroundColor: isDone ? '#F5C518' : world.accent,
                          borderBottomColor: isDone ? '#B48900' : world.accentDark,
                        }}
                        aria-label={`Open Chapter ${chapter.id}: ${chapter.title}`}
                        className={`quest-node relative w-20 h-20 rounded-full border-b-[6px] flex flex-col items-center justify-center shrink-0 text-white cursor-pointer shadow-md ${
                          isNext ? 'node-pulse ring-4 ring-[#F5C518]/60' : ''
                        }`}
                      >
                        {isDone ? (
                          <Crown className="w-8 h-8 text-[#0F172A] fill-[#0F172A]/15" />
                        ) : isNext ? (
                          <Play className="w-8 h-8 fill-current ml-1" />
                        ) : (
                          <span className="text-2xl font-extrabold">{chapter.id}</span>
                        )}
                        {isDone && (
                          <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#16A34A] border-2 border-white flex items-center justify-center">
                            <Check className="w-4 h-4 text-white stroke-[3]" />
                          </span>
                        )}
                      </button>

                      {/* Clean Clickable Chapter Card */}
                      <button
                        type="button"
                        onClick={() => onOpenChapter(chapter.id)}
                        className={`flex-1 text-left p-4 sm:p-5 rounded-2xl bg-white border-2 cursor-pointer transition-colors ${
                          isNext
                            ? 'border-[#1D5B8A] shadow-md'
                            : isDone
                              ? 'border-[#FDE047] hover:border-[#F5C518]'
                              : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                            Chapter {chapter.id}
                            {chapter.isExtra ? ' (Extra)' : ''}
                          </span>
                          <span className="text-xs font-bold text-slate-500">
                            {best !== undefined
                              ? `Best ${best}%`
                              : `${chapter.bookQuestions} Qs / ${chapter.bookMarks}m`}
                          </span>
                        </div>

                        <div className="text-base sm:text-lg font-extrabold text-[#0F172A] mt-0.5">
                          {chapter.title}
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-600">
                          <span>{chapter.sections.length} lessons</span>
                          <span>{chapter.questQuestions.length} quest drills</span>
                          {chapter.visualizer && (
                            <span className="inline-flex items-center gap-1 text-[#1D5B8A] font-bold">
                              <Sparkles className="w-3.5 h-3.5" />
                              Interactive Visual Lab
                            </span>
                          )}
                        </div>
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* World 4: Arena Launch Cards */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => onSelectTab('viva')}
                  className="text-left p-6 rounded-2xl bg-white border-2 border-[#C7D2FE] hover:border-[#4F46E5] cursor-pointer transition-colors shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center mb-4">
                    <Mic className="w-6 h-6" />
                  </div>
                  <div className="text-lg font-extrabold text-[#0F172A]">Viva Dojo (44 Qs)</div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Practice the 4-step spoken formula, 8-step walkthrough, and 44 live flashcards with a 30s timer.
                  </p>
                  <div className="mt-4 text-xs font-extrabold text-[#4F46E5]">
                    {progress.masteredVivaIds.length} / 44 mastered
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('exams')}
                  className="text-left p-6 rounded-2xl bg-white border-2 border-[#FDE68A] hover:border-[#D97706] cursor-pointer transition-colors shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-4">
                    <FileCheck2 className="w-6 h-6" />
                  </div>
                  <div className="text-lg font-extrabold text-[#0F172A]">2 Full Mock Exams</div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Sit Paper 1 and Paper 2 (100 marks, 2 hours each) with auto-graded MCQs, rubrics and live code runner.
                  </p>
                  <div className="mt-4 text-xs font-extrabold text-[#B45309]">
                    Paper 1: {progress.mockExamScores.m1.try1 ?? 'Not sat'} | Paper 2:{' '}
                    {progress.mockExamScores.m2.try1 ?? 'Not sat'}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onSelectTab('challenges')}
                  className="text-left p-6 rounded-2xl bg-white border-2 border-[#99F6E4] hover:border-[#0D9488] cursor-pointer transition-colors shadow-sm"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center mb-4">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div className="text-lg font-extrabold text-[#0F172A]">10 Coding Challenges</div>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                    Build all 10 coursework-grade Python projects right in the browser, from Progression Histogram to Contacts Persistence.
                  </p>
                  <div className="mt-4 text-xs font-extrabold text-[#0D9488]">
                    {progress.completedChallenges.length} / 10 completed
                  </div>
                </button>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
