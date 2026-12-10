import { CHAPTERS_PART_1, STUDY_PLAN, WORLDS } from './chaptersPart1';
import { PART2_CHAPTERS } from './chaptersPart2';
import { PART3_CHAPTERS } from './chaptersPart3';
import type { ChapterData, UserProgress } from './types';

export { WORLDS, STUDY_PLAN };
export {
  VIVA_METHOD_STEPS,
  VIVA_WALKTHROUGH_STEPS,
  VIVA_CONFIDENT_PHRASES,
  VIVA_QUESTIONS,
  MOCK_EXAMS,
  PROGRAMMING_CHALLENGES,
} from './vivaAndExams';

export const ALL_CHAPTERS: ChapterData[] = [
  ...CHAPTERS_PART_1,
  ...PART2_CHAPTERS,
  ...PART3_CHAPTERS,
].sort((a, b) => a.id - b.id);

export const CHAPTER_BY_ID: Record<number, ChapterData> = Object.fromEntries(
  ALL_CHAPTERS.map((c) => [c.id, c])
);

export interface RankTier {
  name: string;
  minXp: number;
  color: string;
}

export const RANKS: RankTier[] = [
  { name: 'Zero', minXp: 0, color: '#64748B' },
  { name: 'Scripter', minXp: 150, color: '#1D5B8A' },
  { name: 'Looper', minXp: 400, color: '#16A34A' },
  { name: 'Data Tamer', minXp: 800, color: '#0D9488' },
  { name: 'Architect', minXp: 1300, color: '#4F46E5' },
  { name: 'Viva Ready', minXp: 1900, color: '#D97706' },
  { name: 'Python Hero A+', minXp: 2600, color: '#E11D48' },
];

export function getRankForXp(xp: number): { current: RankTier; next: RankTier | null; progressPct: number } {
  let current = RANKS[0];
  let next: RankTier | null = RANKS[1];
  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      current = RANKS[i];
      next = RANKS[i + 1] ?? null;
    }
  }
  const progressPct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progressPct };
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  accent: string;
  check: (p: UserProgress) => boolean;
}

export const BADGES: BadgeDef[] = [
  {
    id: 'first-quest',
    title: 'First Spark',
    description: 'Complete your first Chapter Quest.',
    accent: '#F5C518',
    check: (p) => p.completedChapters.length >= 1,
  },
  {
    id: 'part1-master',
    title: 'Algorithm Thinker',
    description: 'Finish Part I (Chapters 1 and 2).',
    accent: '#1D5B8A',
    check: (p) => [1, 2].every((id) => p.completedChapters.includes(id)),
  },
  {
    id: 'part2-master',
    title: 'Core Python Tamer',
    description: 'Master all 7 Core Python chapters (3 to 9).',
    accent: '#16A34A',
    check: (p) => [3, 4, 5, 6, 7, 8, 9].every((id) => p.completedChapters.includes(id)),
  },
  {
    id: 'part3-master',
    title: 'Systems Builder',
    description: 'Master all 6 Real Programs chapters (10 to 15).',
    accent: '#0D9488',
    check: (p) => [10, 11, 12, 13, 14, 15].every((id) => p.completedChapters.includes(id)),
  },
  {
    id: 'viva-speaker',
    title: 'Viva Voice',
    description: 'Master at least 10 Viva questions out loud.',
    accent: '#4F46E5',
    check: (p) => p.masteredVivaIds.length >= 10,
  },
  {
    id: 'exam-survivor',
    title: 'Exam Finisher',
    description: 'Score 70% or above on a full Mock Exam.',
    accent: '#D97706',
    check: (p) =>
      (p.mockExamScores.m1.try1 ?? 0) >= 70 ||
      (p.mockExamScores.m1.try2 ?? 0) >= 70 ||
      (p.mockExamScores.m2.try1 ?? 0) >= 70 ||
      (p.mockExamScores.m2.try2 ?? 0) >= 70,
  },
  {
    id: 'challenge-builder',
    title: 'Coursework Crafter',
    description: 'Complete at least 3 Programming Challenges.',
    accent: '#EC4899',
    check: (p) => p.completedChallenges.length >= 3,
  },
  {
    id: 'bible-hero',
    title: 'Python Hero A+',
    description: 'Earn 2,600+ XP across quests, viva, mocks & challenges.',
    accent: '#E11D48',
    check: (p) => p.xp >= 2600,
  },
];
