import { ArrowRight } from 'lucide-react';
import { CHAPTER_BY_ID } from '../data';
import type { UserProgress } from '../data/types';

interface HeroLandingProps {
  progress: UserProgress;
  nextChapterId: number;
  onStartQuest: (chapterId: number) => void;
  onJumpToDemo: () => void;
}

export function HeroLanding({
  progress,
  nextChapterId,
  onStartQuest,
  onJumpToDemo,
}: HeroLandingProps) {
  const nextChapter = CHAPTER_BY_ID[nextChapterId] ?? CHAPTER_BY_ID[1];
  const hasStarted = progress.completedChapters.length > 0 || progress.xp > 0;

  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
      {/* Subtle porcelain gallery lighting wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(29,91,138,0.08),transparent_70%)]"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-9 pb-10 sm:pt-12 sm:pb-14 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-[58px] font-extrabold tracking-[-0.03em] text-[#0B1220] leading-[1.06] max-w-3xl mx-auto">
          Master Python from Zero to{' '}
          <span className="text-[#1D5B8A]">Principal Engineer.</span>
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
          25 interactive chapters, 14 visual labs, live in-browser Python 3 with unit-test grading,
          44 Viva drills, and two 100-mark mock exams.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onStartQuest(nextChapter.id)}
            className="btn-quest btn-quest-cobalt px-8 py-3.5 text-base sm:text-lg rounded-2xl shadow-md"
          >
            {hasStarted
              ? `Continue Ch ${nextChapter.id}: ${nextChapter.shortTitle}`
              : 'Start Your Mastery Path'}
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onJumpToDemo}
            className="text-sm sm:text-base font-bold text-slate-700 hover:text-[#1D5B8A] underline underline-offset-4 cursor-pointer transition-colors"
          >
            Try an interactive lab right here
          </button>
        </div>

        {/* Seamless museum-grade 3D sculptural hero artwork */}
        <div className="mt-7 max-w-2xl mx-auto">
          <div className="rounded-3xl overflow-hidden border border-slate-200/80 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.22)] bg-[#EEF1F5]">
            <img
              src="/illustrations/hero-flagship-studio.jpg"
              alt="Sculptural translucent cobalt and brushed-gold intertwined Python ribbon floating above a marble plinth with glass prisms and emerald orbital nodes"
              className="w-full max-h-[300px] object-cover mx-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
