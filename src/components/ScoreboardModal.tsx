import { X, Trophy, Award, RotateCcw, Flame, Zap, Heart } from 'lucide-react';
import { ALL_CHAPTERS, BADGES, getRankForXp } from '../data';
import type { UserProgress } from '../data/types';

interface ScoreboardModalProps {
  open: boolean;
  onClose: () => void;
  progress: UserProgress;
  onReset: () => void;
  onRefillHearts: () => void;
}

export function ScoreboardModal({
  open,
  onClose,
  progress,
  onReset,
  onRefillHearts,
}: ScoreboardModalProps) {
  if (!open) return null;

  const { current, next, progressPct } = getRankForXp(progress.xp);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Score Tracker and Achievements"
    >
      <div className="bg-white rounded-3xl border-2 border-slate-200 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#0F172A]">
                Score Tracker &amp; Achievements
              </h2>
              <p className="text-xs font-semibold text-slate-500">
                Try 1 / Try 2 revision tracker from The Python Final Bible
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scoreboard"
            className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Rank Ladder Summary */}
          <div className="rounded-2xl bg-[#F8FAFC] border-2 border-slate-200 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  Current Rank
                </div>
                <div style={{ color: current.color }} className="text-2xl font-extrabold">
                  {current.name}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-sm font-extrabold">
                <span className="inline-flex items-center gap-1.5 text-[#1D5B8A]">
                  <Zap className="w-4 h-4 fill-[#F5C518] text-[#CA8A04]" /> {progress.xp} XP
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#D97706]">
                  <Flame className="w-4 h-4 fill-[#F59E0B]" /> {progress.streak} day streak
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#EF4444]">
                  <Heart className="w-4 h-4 fill-[#EF4444]" /> {progress.hearts}/5 hearts
                </span>
                {progress.hearts < 5 && (
                  <button
                    type="button"
                    onClick={onRefillHearts}
                    className="btn-quest btn-quest-emerald px-3 py-1 text-xs rounded-xl"
                  >
                    Refill Hearts
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-600">
                <span>
                  {next
                    ? `${next.minXp - progress.xp} XP until ${next.name}`
                    : 'Maximum Rank Reached!'}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                <div
                  style={{ width: `${progressPct}%`, backgroundColor: current.color }}
                  className="h-full rounded-full transition-[width] duration-500"
                />
              </div>
            </div>
          </div>

          {/* 8 Achievement Badges */}
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <Award className="w-5 h-5 text-[#1D5B8A]" />
              Badges ({progress.earnedBadges.length} / {BADGES.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BADGES.map((b) => {
                const earned = progress.earnedBadges.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`p-3.5 rounded-2xl border-2 transition-colors ${
                      earned
                        ? 'bg-[#FEFCE8] border-[#F5C518]'
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <div
                      style={{ backgroundColor: earned ? b.accent : '#CBD5E1' }}
                      className="w-8 h-8 rounded-xl text-white flex items-center justify-center mb-2"
                    >
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-extrabold text-[#0F172A]">{b.title}</div>
                    <p className="text-xs text-slate-600 mt-0.5 leading-snug">{b.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Book Score Tracker Table */}
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-[#0F172A]">
              Book Score Tracker (Try 1 &amp; Try 2)
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#1D5B8A] text-white">
                  <tr>
                    <th className="px-3.5 py-2.5 font-bold">Chapter / Paper</th>
                    <th className="px-3.5 py-2.5 font-bold">Try 1</th>
                    <th className="px-3.5 py-2.5 font-bold">Try 2</th>
                    <th className="px-3.5 py-2.5 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ALL_CHAPTERS.map((c) => {
                    const rec = progress.chapterBestScores[c.id];
                    const done = progress.completedChapters.includes(c.id);
                    return (
                      <tr key={c.id} className="bg-white">
                        <td className="px-3.5 py-2 font-bold text-[#0F172A]">
                          Ch {c.id}: {c.shortTitle}
                        </td>
                        <td className="px-3.5 py-2 font-mono text-xs">
                          {rec?.try1 !== undefined ? `${rec.try1}%` : '-'}
                        </td>
                        <td className="px-3.5 py-2 font-mono text-xs">
                          {rec?.try2 !== undefined ? `${rec.try2}%` : '-'}
                        </td>
                        <td className="px-3.5 py-2 text-xs font-extrabold">
                          {done ? (
                            <span className="text-[#16A34A]">Mastered</span>
                          ) : (
                            <span className="text-slate-400">Open</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[#EFF6FF]">
                    <td className="px-3.5 py-2.5 font-extrabold text-[#1D5B8A]">Mock Exam 1 (/100)</td>
                    <td className="px-3.5 py-2.5 font-mono text-xs font-bold">
                      {progress.mockExamScores.m1.try1 ?? '-'}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-xs font-bold">
                      {progress.mockExamScores.m1.try2 ?? '-'}
                    </td>
                    <td className="px-3.5 py-2.5 text-xs font-extrabold text-[#1D5B8A]">
                      {(progress.mockExamScores.m1.try1 ?? 0) >= 70 ||
                      (progress.mockExamScores.m1.try2 ?? 0) >= 70
                        ? 'First Class'
                        : 'Practice'}
                    </td>
                  </tr>
                  <tr className="bg-[#EFF6FF]">
                    <td className="px-3.5 py-2.5 font-extrabold text-[#1D5B8A]">Mock Exam 2 (/100)</td>
                    <td className="px-3.5 py-2.5 font-mono text-xs font-bold">
                      {progress.mockExamScores.m2.try1 ?? '-'}
                    </td>
                    <td className="px-3.5 py-2.5 font-mono text-xs font-bold">
                      {progress.mockExamScores.m2.try2 ?? '-'}
                    </td>
                    <td className="px-3.5 py-2.5 text-xs font-extrabold text-[#1D5B8A]">
                      {(progress.mockExamScores.m2.try1 ?? 0) >= 70 ||
                      (progress.mockExamScores.m2.try2 ?? 0) >= 70
                        ? 'First Class'
                        : 'Practice'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Reset */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <span className="text-xs text-slate-500">
              Progress is saved automatically in your browser localStorage.
            </span>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Reset all XP, chapters, mock exam scores and badges?')) {
                  onReset();
                }
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#DC2626] hover:bg-rose-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Progress
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
