import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  AlertTriangle,
  Sparkles,
  Code2,
  CheckCircle2,
  XCircle,
  Heart,
  Lightbulb,
  Eye,
  EyeOff,
  Trophy,
  RotateCcw,
  Flame,
  Layers,
} from 'lucide-react';
import type { ChapterData, UserProgress } from '../data/types';
import { ALL_CHAPTERS } from '../data';
import { CodeRunnerBox } from './CodeRunnerBox';
import { CodeBlock } from './CodeBlock';
import { InteractiveVisualizer } from './InteractiveVisualizers';
import { PythonStepSimulator } from './PythonStepSimulator';
import { playCorrectChime, playVictoryFanfare, playWrongChime } from '../lib/soundEffects';

interface ChapterLessonProps {
  chapter: ChapterData;
  progress: UserProgress;
  onBack: () => void;
  onSelectChapter: (chapterId: number) => void;
  onLoseHeart: () => void;
  onRefillHearts: () => void;
  onCompleteQuest: (chapterId: number, scorePct: number, xpEarned: number) => void;
  onAwardXp: (amount: number) => void;
}

type LessonMode = 'theory' | 'mistakes' | 'quiz' | 'code';

export function ChapterLesson({
  chapter,
  progress,
  onBack,
  onSelectChapter,
  onLoseHeart,
  onRefillHearts,
  onCompleteQuest,
  onAwardXp,
}: ChapterLessonProps) {
  const [mode, setMode] = useState<LessonMode>('theory');
  const [revealedMistakes, setRevealedMistakes] = useState<Record<number, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  // Duolingo Quest Quiz state + Combo Streak Multiplier
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [quizDone, setQuizDone] = useState(false);
  const [quizSimOpen, setQuizSimOpen] = useState(false);

  const questions = chapter.questQuestions;
  const currentQ = questions[qIdx];

  function resetQuiz() {
    setQIdx(0);
    setSelectedOpt(null);
    setChecked(false);
    setCorrectCount(0);
    setCombo(0);
    setQuizDone(false);
    setQuizSimOpen(false);
  }

  // A correct answer earns 20 XP (40 for a Hard Mode question), plus 10 on a 3x combo.
  const answerXp = (currentQ?.level === 'hard' ? 40 : 20) + (combo >= 3 ? 10 : 0);
  const codeIsPython = !currentQ?.codeLanguage;
  const codeTitle = currentQ?.codeLanguage
    ? { pseudocode: 'Pseudocode', shell: 'Terminal', text: 'Diagram' }[currentQ.codeLanguage]
    : 'Python Snippet';

  function handleCheckAnswer() {
    if (selectedOpt === null || checked) return;
    setChecked(true);
    if (selectedOpt === currentQ.correctIndex) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setCorrectCount((c) => c + 1);
      onAwardXp((currentQ.level === 'hard' ? 40 : 20) + (nextCombo >= 3 ? 10 : 0));
      playCorrectChime();
    } else {
      setCombo(0);
      onLoseHeart();
      playWrongChime();
    }
  }

  function handleNextQuestion() {
    setQuizSimOpen(false);
    if (qIdx + 1 < questions.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
      setChecked(false);
    } else {
      const pct = Math.round((correctCount / questions.length) * 100);
      const bonusXp = pct === 100 ? 50 : pct >= 60 ? 25 : 10;
      setQuizDone(true);
      onCompleteQuest(chapter.id, pct, bonusXp);
      if (pct >= 60) {
        playVictoryFanfare();
        confetti({
          particleCount: 100,
          spread: 75,
          origin: { y: 0.65 },
        });
      }
    }
  }

  const tabs: { id: LessonMode; label: string; icon: typeof BookOpen }[] = [
    { id: 'theory', label: 'Theory & Visuals', icon: BookOpen },
    { id: 'mistakes', label: `Common Mistakes (${chapter.commonMistakes.length})`, icon: AlertTriangle },
    { id: 'quiz', label: `Quest Quiz (${questions.length})`, icon: Sparkles },
    { id: 'code', label: `Write Code (${chapter.codeExercises.length})`, icon: Code2 },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Top Breadcrumb & Chapter Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-extrabold text-[#1D5B8A] hover:text-[#133E5F] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Quest Map
        </button>

        <div className="flex items-center gap-2">
          {chapter.id > ALL_CHAPTERS[0].id && (
            <button
              type="button"
              onClick={() => onSelectChapter(chapter.id - 1)}
              className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
            >
              Ch {chapter.id - 1}
            </button>
          )}
          {chapter.id < ALL_CHAPTERS[ALL_CHAPTERS.length - 1].id && (
            <button
              type="button"
              onClick={() => onSelectChapter(chapter.id + 1)}
              className="btn-quest btn-quest-cobalt px-3 py-1.5 text-xs rounded-xl"
            >
              Next: Ch {chapter.id + 1}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Chapter Banner */}
      <div
        style={{ backgroundColor: chapter.accent }}
        className="rounded-3xl p-6 sm:p-8 text-white shadow-md space-y-3"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wider text-white/85">
          <span>
            Chapter {chapter.id} of {ALL_CHAPTERS.length}{chapter.worldId === 'part-4' ? ' (Pro Track)' : chapter.worldId === 'part-ai' ? ' (AI Track)' : chapter.isExtra ? ' (Extra Syllabus Topic)' : ''}
          </span>
          <span>
            Book Reference: {chapter.bookQuestions} questions, {chapter.bookMarks} marks
          </span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">{chapter.title}</h1>

        {/* The Big Idea Callout */}
        <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-white/15 backdrop-blur-xs border border-white/25">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#FEF08A] mb-1">
            The Big Idea
          </div>
          <p className="text-sm sm:text-base font-semibold leading-relaxed text-white">
            {chapter.bigIdea}
          </p>
        </div>
      </div>

      {/* 4-Mode Navigation Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = mode === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id)}
              className={`btn-quest px-4 py-3 text-sm rounded-2xl ${
                active ? 'btn-quest-cobalt' : 'btn-quest-white'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: THEORY & INTERACTIVE VISUALS                               */}
      {/* ================================================================= */}
      {mode === 'theory' && (
        <div className="space-y-6">
          {/* Embedded Chapter Interactive Visual Lab */}
          {chapter.visualizer && <InteractiveVisualizer id={chapter.visualizer} />}

          {/* Every Numbered Section */}
          {chapter.sections.map((sec) => (
            <article
              key={sec.id}
              className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-7 space-y-4 shadow-xs"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D5B8A] font-mono text-xs font-extrabold">
                  {sec.number}
                </span>
                <h2 className="text-xl font-extrabold text-[#0F172A]">{sec.title}</h2>
                {sec.isExtra && (
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] text-[#92400E] text-xs font-extrabold">
                    EXTRA
                  </span>
                )}
              </div>

              {sec.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}

              {sec.bullets && (
                <ul className="space-y-2 pl-5 list-disc text-base text-slate-700">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="leading-relaxed">
                      {b}
                    </li>
                  ))}
                </ul>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#1D5B8A] text-white">
                      <tr>
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-4 py-2.5 font-bold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-2.5 text-slate-700 ${
                                cIdx === 0 ? 'font-mono font-bold text-[#0F172A]' : ''
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Live Runnable Code Examples OR Static Pseudocode/Terminal */}
              {sec.codeExamples?.map((ex, eIdx) =>
                ex.runnable ? (
                  <CodeRunnerBox
                    key={eIdx}
                    title={ex.title ?? `Example ${sec.number}`}
                    initialCode={ex.code}
                    sampleInputs={ex.stdinSample}
                    expectedOutput={ex.output}
                    compact
                    onRunSuccess={() => onAwardXp(5)}
                  />
                ) : (
                  <CodeBlock key={eIdx} code={ex.code} title={ex.title} />
                )
              )}

              {sec.watchOut && (
                <div className="p-4 rounded-xl bg-[#FEF2F2] border-l-4 border-[#EF4444] flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#7F1D1D] leading-relaxed">
                    <span className="font-extrabold">Watch Out: </span>
                    {sec.watchOut}
                  </div>
                </div>
              )}

              {sec.tip && (
                <div className="p-4 rounded-xl bg-[#F0FDF4] border-l-4 border-[#16A34A] flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                  <div className="text-sm text-[#14532D] leading-relaxed">
                    <span className="font-extrabold">Exam Tip: </span>
                    {sec.tip}
                  </div>
                </div>
              )}
            </article>
          ))}

          {/* Bottom CTA to jump right into the Quest Quiz */}
          <div className="rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-lg font-extrabold text-[#0F172A]">Ready to test Chapter {chapter.id}?</div>
              <p className="text-sm text-slate-600">
                Complete the {questions.length}-question Quest Quiz to earn XP and unlock your golden crown!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetQuiz();
                setMode('quiz');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-quest btn-quest-emerald px-6 py-3.5 text-base rounded-2xl shrink-0"
            >
              <Sparkles className="w-5 h-5" />
              Start Quest Quiz
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: COMMON MISTAKES RADAR                                      */}
      {/* ================================================================= */}
      {mode === 'mistakes' && (
        <div className="space-y-4">
          <p className="text-base text-slate-600 font-medium">
            Predict what breaks and how to fix each trap before revealing the answer. These traps cause 80% of lost exam marks!
          </p>

          {chapter.commonMistakes.map((m, idx) => {
            const open = Boolean(revealedMistakes[idx]);
            return (
              <div key={idx} className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#FEF2F2] text-[#EF4444] flex items-center justify-center shrink-0">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-[#DC2626]">
                        Trap #{idx + 1}
                      </div>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A] mt-0.5">
                        {m.mistake}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedMistakes((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="btn-quest btn-quest-white px-3.5 py-2 text-xs rounded-xl"
                  >
                    {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {open ? 'Hide Fix' : 'Reveal Fix'}
                  </button>
                </div>

                {open && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                    <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA]">
                      <div className="text-xs font-extrabold uppercase text-[#B91C1C] mb-1">
                        What Happens
                      </div>
                      <p className="text-sm text-[#7F1D1D] leading-relaxed">{m.whatHappens}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0]">
                      <div className="text-xs font-extrabold uppercase text-[#15803D] mb-1">
                        How to Fix It
                      </div>
                      <p className="text-sm text-[#14532D] leading-relaxed font-semibold">{m.fix}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: DUOLINGO GAMIFIED QUEST QUIZ                               */}
      {/* ================================================================= */}
      {mode === 'quiz' && (
        <div className="rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-8 shadow-sm">
          {progress.hearts === 0 && !quizDone ? (
            <div className="text-center py-8 space-y-4">
              <Heart className="w-14 h-14 text-[#EF4444] mx-auto" />
              <h2 className="text-2xl font-extrabold text-[#0F172A]">Out of Hearts!</h2>
              <p className="text-base text-slate-600 max-w-md mx-auto">
                Take a quick breather, review the Theory tab, or refill your 5 hearts free right now to keep practicing.
              </p>
              <button
                type="button"
                onClick={onRefillHearts}
                className="btn-quest btn-quest-emerald px-6 py-3.5 text-base rounded-2xl"
              >
                Refill 5 Hearts Free
              </button>
            </div>
          ) : quizDone ? (
            <div className="text-center py-6 space-y-5">
              <div className="w-20 h-20 rounded-full bg-[#FEF3C7] text-[#CA8A04] flex items-center justify-center mx-auto">
                <Trophy className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-extrabold text-[#0F172A]">
                {Math.round((correctCount / questions.length) * 100) >= 60
                  ? `Chapter ${chapter.id} Quest Complete!`
                  : 'Good Practice Run!'}
              </h2>
              <p className="text-lg font-bold text-slate-700">
                Score: <span className="text-[#16A34A]">{correctCount} / {questions.length}</span> (
                {Math.round((correctCount / questions.length) * 100)}%)
              </p>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Your score has been saved to your Score Tracker (Try 1 / Try 2). Ready to write real Python code next?
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="btn-quest btn-quest-white px-5 py-3 text-sm rounded-2xl"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retry Quest
                </button>
                <button
                  type="button"
                  onClick={() => setMode('code')}
                  className="btn-quest btn-quest-cobalt px-5 py-3 text-sm rounded-2xl"
                >
                  <Code2 className="w-4 h-4" />
                  Write Chapter Code
                </button>
                {chapter.id < ALL_CHAPTERS[ALL_CHAPTERS.length - 1].id && (
                  <button
                    type="button"
                    onClick={() => onSelectChapter(chapter.id + 1)}
                    className="btn-quest btn-quest-emerald px-6 py-3 text-sm rounded-2xl"
                  >
                    Next: Chapter {chapter.id + 1}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Duolingo Top Progress Bar + Hearts */}
              <div className="flex items-center gap-4">
                <div className="flex-1 h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                  <div
                    style={{
                      width: `${Math.round(((qIdx + (checked ? 1 : 0)) / questions.length) * 100)}%`,
                    }}
                    className="h-full bg-[#16A34A] rounded-full transition-[width] duration-300"
                  />
                </div>
                <span className="text-sm font-extrabold text-slate-600 shrink-0">
                  {qIdx + 1} / {questions.length}
                </span>
                {combo >= 2 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] text-[#B45309] text-xs font-extrabold shrink-0">
                    <Flame className="w-3.5 h-3.5 fill-[#F59E0B]" />
                    {combo}x COMBO
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#EF4444] shrink-0">
                  <Heart className="w-4 h-4 fill-[#EF4444]" /> {progress.hearts}
                </span>
              </div>

              {/* Prompt */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#1D5B8A]">
                    {currentQ.kind === 'predict'
                      ? 'Predict the Output'
                      : currentQ.kind === 'trace'
                        ? 'Trace the Loop'
                        : currentQ.kind === 'fix'
                          ? 'Spot & Fix the Bug'
                          : 'Multiple Choice'}
                  </span>
                  {currentQ.level === 'hard' && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#7F1D1D] text-white text-[11px] font-extrabold uppercase tracking-wider">
                      <Flame className="w-3 h-3 fill-[#FCA5A5]" />
                      Hard Mode · {currentQ.marks} marks
                    </span>
                  )}
                  {(currentQ.level === 'easy' || currentQ.level === 'medium') && (
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold uppercase tracking-wider ${
                        currentQ.level === 'easy' ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'
                      }`}
                    >
                      {currentQ.level} · {currentQ.marks} {currentQ.marks === 1 ? 'mark' : 'marks'}
                    </span>
                  )}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug">
                  {currentQ.prompt}
                </h2>
                {currentQ.code && <CodeBlock code={currentQ.code} title={codeTitle} />}
              </div>

              {/* Answer Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((opt, idx) => {
                  const isPicked = selectedOpt === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  let style =
                    'bg-white border-slate-200 hover:border-[#1D5B8A] hover:bg-[#F8FAFC] text-[#0F172A]';

                  if (checked) {
                    if (isCorrect) {
                      style = 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]';
                    } else if (isPicked && !isCorrect) {
                      style = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
                    } else {
                      style = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  } else if (isPicked) {
                    style = 'bg-[#EFF6FF] border-[#1D5B8A] text-[#1D5B8A] ring-2 ring-[#BFDBFE]';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={checked}
                      onClick={() => setSelectedOpt(idx)}
                      className={`p-4 rounded-2xl border-2 border-b-4 text-left font-bold text-base flex items-center gap-3 cursor-pointer transition-colors ${style}`}
                    >
                      <span className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 font-mono text-sm font-extrabold flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="font-mono text-sm sm:text-base break-words">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Instant Duolingo Green/Red Feedback Bar */}
              {checked ? (
                <div
                  className={`p-5 rounded-2xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    selectedOpt === currentQ.correctIndex
                      ? 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D]'
                      : 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {selectedOpt === currentQ.correctIndex ? (
                      <CheckCircle2 className="w-7 h-7 text-[#16A34A] shrink-0" />
                    ) : (
                      <XCircle className="w-7 h-7 text-[#EF4444] shrink-0" />
                    )}
                    <div>
                      <div className="text-lg font-extrabold">
                        {selectedOpt === currentQ.correctIndex
                          ? combo >= 3
                            ? `Unstoppable ${combo}x Combo! +${answerXp} XP`
                            : `Spot on! +${answerXp} XP`
                          : 'Not quite!'}
                      </div>
                      <p className="text-sm font-medium mt-0.5 leading-relaxed">
                        {currentQ.explanation}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {currentQ.code && codeIsPython && (
                      <button
                        type="button"
                        onClick={() => setQuizSimOpen((s) => !s)}
                        className="btn-quest btn-quest-gold px-4 py-3 text-sm rounded-2xl"
                      >
                        <Layers className="w-4 h-4" />
                        {quizSimOpen ? 'Hide Simulation' : 'Simulate Step-by-Step'}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className={`btn-quest px-6 py-3 text-sm rounded-2xl ${
                        selectedOpt === currentQ.correctIndex ? 'btn-quest-emerald' : 'btn-quest-coral'
                      }`}
                    >
                      {qIdx + 1 < questions.length ? 'Continue' : 'Finish Quest'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-end">
                  <button
                    type="button"
                    disabled={selectedOpt === null}
                    onClick={handleCheckAnswer}
                    className="btn-quest btn-quest-emerald px-8 py-3.5 text-base rounded-2xl"
                  >
                    Check Answer
                  </button>
                </div>
              )}

              {/* Live Step-by-Step Question Code Simulator */}
              {checked && quizSimOpen && currentQ.code && codeIsPython && (
                <PythonStepSimulator
                  code={currentQ.code}
                  stdinLines={['4', '5', '10', '20']}
                  title={`Simulate Question ${qIdx + 1}: Watch What Happened`}
                  onClose={() => setQuizSimOpen(false)}
                />
              )}
            </div>
          )}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: WRITE THE CODE EXERCISES                                   */}
      {/* ================================================================= */}
      {mode === 'code' && (
        <div className="space-y-6">
          {chapter.codeExercises.map((ex, exIdx) => {
            const showSol = Boolean(revealedSolutions[ex.id]);
            const hard = ex.level === 'hard';
            const firstHard = hard && chapter.codeExercises[exIdx - 1]?.level !== 'hard';
            return (
              <div key={ex.id} className="space-y-6">
                {firstHard && (
                  <div className="rounded-2xl bg-[#1F1235] border-2 border-[#7F1D1D] p-5 sm:p-6 text-white">
                    <div className="flex items-center gap-2 text-lg font-extrabold">
                      <Flame className="w-5 h-5 text-[#F97316] fill-[#F97316]" />
                      Hard Mode: interview-level challenges
                    </div>
                    <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">
                      These go beyond the book: tricky edge cases, plus large inputs that a slow solution cannot
                      pass. Plan your approach before you type. Passing one earns 80 XP.
                    </p>
                  </div>
                )}
                <section
                  className={`rounded-2xl bg-white border-2 p-5 sm:p-7 space-y-4 shadow-xs ${
                    hard ? 'border-[#7F1D1D]/40' : 'border-slate-200'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold ${
                          hard ? 'bg-[#7F1D1D] text-white' : 'bg-[#EFF6FF] text-[#1D5B8A]'
                        }`}
                      >
                        {ex.number}
                      </span>
                      <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A]">{ex.title}</h3>
                    </div>
                    <span className="text-xs font-extrabold text-[#B45309]">
                      {hard && <span className="text-[#7F1D1D] uppercase tracking-wider mr-1.5">Hard</span>}
                      {'★'.repeat(ex.stars)} ({ex.marks} marks)
                    </span>
                  </div>

                  <p className="text-base text-slate-700 leading-relaxed">{ex.prompt}</p>

                  <CodeRunnerBox
                    title={hard ? `Hard Challenge ${ex.number}: ${ex.title}` : `Exercise ${ex.number}: ${ex.title}`}
                    initialCode={ex.starterCode}
                    sampleInputs={ex.sampleInputs}
                    expectedOutput={ex.expectedOutput}
                    testCode={ex.testCode}
                    passXp={hard ? 80 : 40}
                    onRunSuccess={() => onAwardXp(15)}
                    onGradePass={() => onAwardXp(hard ? 80 : 40)}
                  />

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))
                      }
                      className="btn-quest btn-quest-white px-4 py-2 text-xs rounded-xl"
                    >
                      {showSol ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {hard
                        ? showSol
                          ? 'Hide Model Solution'
                          : 'Reveal Model Solution & Mark Scheme'
                        : showSol
                          ? 'Hide Official Book Solution'
                          : 'Reveal Official Book Solution & Mark Scheme'}
                    </button>

                    {showSol && (
                      <div className="mt-4 space-y-3">
                        <CodeRunnerBox
                          title="Official Model Answer (Click Run to verify)"
                          initialCode={ex.solutionCode}
                          sampleInputs={ex.sampleInputs}
                          expectedOutput={ex.expectedOutput}
                          compact
                        />
                        <div className="p-3.5 rounded-xl bg-[#FEFCE8] border border-[#FDE047] text-sm text-[#713F12]">
                          <span className="font-extrabold">Mark Scheme ({ex.marks}m): </span>
                          {ex.markScheme}
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
