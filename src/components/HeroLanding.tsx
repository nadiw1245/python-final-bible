import { ArrowRight } from 'lucide-react';
import { CHAPTER_BY_ID } from '../data';
import type { UserProgress } from '../data/types';

interface HeroLandingProps {
  progress: UserProgress;
  nextChapterId: number;
  onStartQuest: (chapterId: number) => void;
  onJumpToMap: () => void;
}

export function HeroLanding({
  progress,
  nextChapterId,
  onStartQuest,
  onJumpToMap,
}: HeroLandingProps) {
  const nextChapter = CHAPTER_BY_ID[nextChapterId] ?? CHAPTER_BY_ID[1];
  const hasStarted = progress.completedChapters.length > 0 || progress.xp > 0;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F4FAFF] to-[#F7FAFC] border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-10 sm:pb-12 text-center">
        {/* Centered monumental headline - zero eyebrow kickers, zero floating badges */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0F172A] leading-[1.08] max-w-3xl mx-auto">
          From Zero to <span className="text-[#1D5B8A]">Python Hero.</span>
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
          Master all 15 chapters of The Python Final Bible through interactive visual labs,
          real in-browser Python, 44 Viva drills, and two 100-mark mock exams.
        </p>

        {/* Single bold primary CTA + subtle text action */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onStartQuest(nextChapter.id)}
            className="btn-quest btn-quest-emerald px-8 py-4 text-base sm:text-lg rounded-2xl shadow-md"
          >
            {hasStarted ? `Continue Chapter ${nextChapter.id}: ${nextChapter.shortTitle}` : 'Start Chapter 1 Quest'}
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onJumpToMap}
            className="text-sm sm:text-base font-bold text-[#1D5B8A] hover:text-[#133E5F] underline underline-offset-4 cursor-pointer transition-colors"
          >
            Explore all 4 Worlds below
          </button>
        </div>

        {/* Seamless sunlit editorial mascot illustration */}
        <div className="mt-7 max-w-md mx-auto">
          <div className="rounded-3xl bg-white p-2.5 sm:p-3 border-2 border-slate-200 shadow-lg">
            <img
              src="/illustrations/hero-python-mascot.jpg"
              alt="Cheerful friendly cobalt-and-gold Python mascot with an open textbook and geometric building blocks"
              className="w-full max-h-72 rounded-2xl object-contain mascot-float"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
