import { useCallback, useEffect, useState } from 'react';
import { BADGES } from '../data';
import type { UserProgress } from '../data/types';

const STORAGE_KEY = 'pybible_progress_v1';

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

const DEFAULT_PROGRESS: UserProgress = {
  xp: 0,
  streak: 1,
  lastActiveDate: todayIso(),
  hearts: 5,
  completedChapters: [],
  chapterBestScores: {},
  masteredVivaIds: [],
  completedChallenges: [],
  mockExamScores: { m1: {}, m2: {} },
  earnedBadges: [],
};

function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const merged: UserProgress = {
      ...DEFAULT_PROGRESS,
      ...parsed,
      mockExamScores: {
        m1: { ...(parsed.mockExamScores?.m1 ?? {}) },
        m2: { ...(parsed.mockExamScores?.m2 ?? {}) },
      },
    };
    // Update daily streak if returning on a new day
    const today = todayIso();
    if (merged.lastActiveDate !== today) {
      const prev = new Date(merged.lastActiveDate);
      const curr = new Date(today);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / 86400000);
      merged.streak = diffDays === 1 ? merged.streak + 1 : 1;
      merged.lastActiveDate = today;
    }
    return merged;
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [newBadgeToast, setNewBadgeToast] = useState<{ title: string; description: string } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const applyWithBadges = useCallback((updater: (prev: UserProgress) => UserProgress) => {
    setProgress((prev) => {
      const next = updater({ ...prev, lastActiveDate: todayIso() });
      const newlyEarned: string[] = [];
      for (const badge of BADGES) {
        if (!next.earnedBadges.includes(badge.id) && badge.check(next)) {
          newlyEarned.push(badge.id);
        }
      }
      if (newlyEarned.length > 0) {
        const first = BADGES.find((b) => b.id === newlyEarned[0]);
        if (first) {
          setNewBadgeToast({ title: first.title, description: first.description });
        }
        return {
          ...next,
          earnedBadges: [...next.earnedBadges, ...newlyEarned],
        };
      }
      return next;
    });
  }, []);

  const awardXp = useCallback(
    (amount: number) => {
      applyWithBadges((prev) => ({ ...prev, xp: prev.xp + amount }));
    },
    [applyWithBadges]
  );

  const loseHeart = useCallback(() => {
    applyWithBadges((prev) => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
  }, [applyWithBadges]);

  const refillHearts = useCallback(() => {
    applyWithBadges((prev) => ({ ...prev, hearts: 5 }));
  }, [applyWithBadges]);

  const recordChapterQuest = useCallback(
    (chapterId: number, scorePct: number, xpEarned: number) => {
      applyWithBadges((prev) => {
        const existing = prev.chapterBestScores[chapterId] ?? { percent: 0 };
        const updatedScore =
          existing.try1 === undefined
            ? { try1: scorePct, percent: Math.max(existing.percent, scorePct) }
            : {
                try1: existing.try1,
                try2: scorePct,
                percent: Math.max(existing.percent, scorePct),
              };

        const completed =
          scorePct >= 60 && !prev.completedChapters.includes(chapterId)
            ? [...prev.completedChapters, chapterId]
            : prev.completedChapters;

        return {
          ...prev,
          xp: prev.xp + xpEarned,
          completedChapters: completed,
          chapterBestScores: {
            ...prev.chapterBestScores,
            [chapterId]: updatedScore,
          },
        };
      });
    },
    [applyWithBadges]
  );

  const toggleVivaMastered = useCallback(
    (vivaId: number) => {
      applyWithBadges((prev) => {
        const already = prev.masteredVivaIds.includes(vivaId);
        return {
          ...prev,
          xp: already ? prev.xp : prev.xp + 15,
          masteredVivaIds: already
            ? prev.masteredVivaIds.filter((id) => id !== vivaId)
            : [...prev.masteredVivaIds, vivaId],
        };
      });
    },
    [applyWithBadges]
  );

  const toggleChallengeComplete = useCallback(
    (challengeId: number) => {
      applyWithBadges((prev) => {
        const already = prev.completedChallenges.includes(challengeId);
        return {
          ...prev,
          xp: already ? prev.xp : prev.xp + 50,
          completedChallenges: already
            ? prev.completedChallenges.filter((id) => id !== challengeId)
            : [...prev.completedChallenges, challengeId],
        };
      });
    },
    [applyWithBadges]
  );

  const recordMockExamScore = useCallback(
    (examId: 'm1' | 'm2', totalScore: number) => {
      applyWithBadges((prev) => {
        const prevScores = prev.mockExamScores[examId] ?? {};
        const nextExamScores =
          prevScores.try1 === undefined
            ? { try1: totalScore }
            : { try1: prevScores.try1, try2: totalScore };
        return {
          ...prev,
          xp: prev.xp + Math.max(40, totalScore),
          mockExamScores: {
            ...prev.mockExamScores,
            [examId]: nextExamScores,
          },
        };
      });
    },
    [applyWithBadges]
  );

  const resetAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const dismissBadgeToast = useCallback(() => setNewBadgeToast(null), []);

  return {
    progress,
    newBadgeToast,
    dismissBadgeToast,
    awardXp,
    loseHeart,
    refillHearts,
    recordChapterQuest,
    toggleVivaMastered,
    toggleChallengeComplete,
    recordMockExamScore,
    resetAllProgress,
  };
}
