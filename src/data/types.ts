export type WorldId = 'part-1' | 'part-2' | 'part-3' | 'part-4' | 'part-ai' | 'part-5';

export type VisualizerId =
  | 'flowchart-trace'
  | 'operators-lab'
  | 'loop-range'
  | 'string-slicer'
  | 'list-aliasing'
  | 'set-venn'
  | 'structure-chart'
  | 'algo-arena'
  | 'git-timemachine'
  | 'oop-blueprint'
  | 'generator-pipeline'
  | 'decorator-stack'
  | 'bigo-curves'
  | 'asyncio-race';

export interface WorldMeta {
  id: WorldId;
  partLabel: string;
  title: string;
  tagline: string;
  accent: string;
  accentDark: string;
  surface: string;
  border: string;
  chapterIds: number[];
}

export interface TableBlock {
  headers: string[];
  rows: string[][];
}

export interface CodeExample {
  title?: string;
  code: string;
  output?: string;
  stdinSample?: string[];
  isShell?: boolean;
  isPseudocode?: boolean;
  isTerminal?: boolean;
  runnable?: boolean;
}

export interface TheorySection {
  id: string;
  number: string;
  title: string;
  isExtra?: boolean;
  paragraphs: string[];
  bullets?: string[];
  table?: TableBlock;
  codeExamples?: CodeExample[];
  watchOut?: string;
  tip?: string;
}

export interface CommonMistake {
  mistake: string;
  whatHappens: string;
  fix: string;
}

export interface QuizQuestion {
  id: string;
  kind: 'mcq' | 'predict' | 'fix' | 'trace' | 'explain';
  /** Difficulty badge. 'hard' items come from Hard Mode (src/data/hardMode.ts). */
  level?: 'easy' | 'medium' | 'hard';
  prompt: string;
  marks: number;
  code?: string;
  /** What `code` is written in, when it is not Python (it then cannot be simulated). */
  codeLanguage?: 'pseudocode' | 'shell' | 'text';
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface CodeChallengeExercise {
  id: string;
  number: string;
  /** 'hard': a Hard Mode challenge (src/data/hardMode.ts). */
  level?: 'hard';
  stars: 1 | 2 | 3;
  marks: number;
  title: string;
  prompt: string;
  starterCode: string;
  sampleInputs?: string[];
  solutionCode: string;
  expectedOutput: string;
  markScheme: string;
  testCode?: string;
  isExtra?: boolean;
}

export interface ChapterData {
  id: number;
  worldId: 'part-1' | 'part-2' | 'part-3' | 'part-4' | 'part-ai';
  title: string;
  shortTitle: string;
  isExtra?: boolean;
  bookQuestions: number;
  bookMarks: number;
  covers: string[];
  bigIdea: string;
  accent: string;
  accentDark: string;
  visualizer?: VisualizerId;
  sections: TheorySection[];
  commonMistakes: CommonMistake[];
  questQuestions: QuizQuestion[];
  codeExercises: CodeChallengeExercise[];
}

export interface VivaQuestion {
  id: number;
  category: 'theory' | 'explain-code';
  topic: string;
  question: string;
  code?: string;
  modelAnswer: string;
}

export interface MockExamMCQ {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  marks: number;
}

export interface MockExamTheoryQ {
  id: string;
  question: string;
  marks: number;
  modelAnswer: string;
  rubricPoints: string[];
  table?: TableBlock;
  code?: string;
}

export interface MockExamCodeReadQ {
  id: string;
  question: string;
  marks: number;
  code: string;
  expectedOutput: string;
  explanation: string;
  traceTable?: TableBlock;
}

export interface MockExamWriteQ {
  id: string;
  question: string;
  marks: number;
  starterCode: string;
  sampleInputs?: string[];
  solutionCode: string;
  expectedOutput: string;
  markScheme: string;
}

export interface MockExamData {
  id: 'm1' | 'm2';
  code: string;
  title: string;
  instructions: string;
  durationMinutes: number;
  totalMarks: number;
  sectionA: MockExamMCQ[];
  sectionB: MockExamTheoryQ[];
  sectionC: MockExamCodeReadQ[];
  sectionD: MockExamWriteQ[];
}

export interface ProgrammingChallenge {
  id: number;
  title: string;
  stars: 2 | 3;
  topics: string[];
  prompt: string;
  starterCode: string;
  sampleInputs?: string[];
  solutionCode: string;
  expectedOutput: string;
  vivaNotes: string;
}

export interface StudyWeek {
  week: string;
  dates: string;
  work: string;
  chapterIds?: number[];
}

export interface UserProgress {
  xp: number;
  streak: number;
  lastActiveDate: string;
  hearts: number;
  completedChapters: number[];
  chapterBestScores: Record<number, { try1?: number; try2?: number; percent: number }>;
  masteredVivaIds: number[];
  completedChallenges: number[];
  mockExamScores: Record<'m1' | 'm2', { try1?: number; try2?: number }>;
  earnedBadges: string[];
}
