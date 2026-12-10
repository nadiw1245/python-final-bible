import { useEffect, useState } from 'react';
import {
  Mic,
  Timer,
  CheckCircle2,
  Eye,
  EyeOff,
  RotateCcw,
  AlertTriangle,
  Shuffle,
  Volume2,
} from 'lucide-react';
import {
  VIVA_CONFIDENT_PHRASES,
  VIVA_METHOD_STEPS,
  VIVA_QUESTIONS,
  VIVA_WALKTHROUGH_STEPS,
} from '../data';
import type { UserProgress } from '../data/types';

interface VivaDojoProps {
  progress: UserProgress;
  onToggleMastered: (vivaId: number) => void;
}

export function VivaDojo({ progress, onToggleMastered }: VivaDojoProps) {
  const [filter, setFilter] = useState<'all' | 'theory' | 'explain-code' | 'unmastered'>('all');
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [spotlightId, setSpotlightId] = useState<number | null>(null);

  // Live 30-second spoken answer countdown timer
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (!timerActive) return;
    if (secondsLeft <= 0) {
      setTimerActive(false);
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerActive, secondsLeft]);

  const filtered = VIVA_QUESTIONS.filter((q) => {
    if (filter === 'theory') return q.category === 'theory';
    if (filter === 'explain-code') return q.category === 'explain-code';
    if (filter === 'unmastered') return !progress.masteredVivaIds.includes(q.id);
    return true;
  });

  function pickRandomDrill() {
    const pool = filtered.length > 0 ? filtered : VIVA_QUESTIONS;
    const chosen = pool[Math.floor(Math.random() * pool.length)];
    setSpotlightId(chosen.id);
    setRevealed((prev) => ({ ...prev, [chosen.id]: false }));
    setSecondsLeft(30);
    setTimerActive(true);
  }

  const masteredPct = Math.round((progress.masteredVivaIds.length / VIVA_QUESTIONS.length) * 100);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header Card */}
      <div className="rounded-3xl bg-[#4F46E5] text-white p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-200">
              Part IV: Spoken Oral Examination Trainer
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">The Viva Dojo (44 Qs)</h1>
            <p className="text-sm sm:text-base text-indigo-100 max-w-2xl">
              Master all 40 core theory questions and 4 explain-this-code drills out loud using the 20-second formula.
            </p>
          </div>

          {/* Live 30s Countdown Widget */}
          <div className="rounded-2xl bg-white/15 border border-white/25 p-4 flex items-center gap-4 min-w-[240px]">
            <div className="text-center">
              <div className="font-mono text-3xl font-extrabold text-[#FEF08A]">
                00:{String(secondsLeft).padStart(2, '0')}
              </div>
              <div className="text-xs font-bold text-indigo-100">Speak Timer</div>
            </div>
            <div className="flex flex-col gap-1.5 flex-1">
              <button
                type="button"
                onClick={() => setTimerActive((v) => !v)}
                className="btn-quest btn-quest-gold px-3 py-1.5 text-xs rounded-xl"
              >
                <Timer className="w-3.5 h-3.5" />
                {timerActive ? 'Pause' : 'Start 30s'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerActive(false);
                  setSecondsLeft(30);
                }}
                className="px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {/* Mastery Progress Bar */}
        <div className="space-y-1.5 pt-2">
          <div className="flex justify-between text-xs font-extrabold text-indigo-100">
            <span>{progress.masteredVivaIds.length} of 44 Viva answers mastered out loud</span>
            <span>{masteredPct}%</span>
          </div>
          <div className="h-3 rounded-full bg-indigo-950/50 overflow-hidden">
            <div
              style={{ width: `${masteredPct}%` }}
              className="h-full bg-[#4ADE80] rounded-full transition-[width] duration-500"
            />
          </div>
        </div>
      </div>

      {/* 4-Step Spoken Formula */}
      <section className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2.5">
          <Volume2 className="w-5 h-5 text-[#4F46E5]" />
          <h2 className="text-xl font-extrabold text-[#0F172A]">
            The 20-Second Spoken Formula: Define, Explain, Example, Why
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {VIVA_METHOD_STEPS.map((s) => (
            <div key={s.step} className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold text-[#4F46E5]">
                  {s.step}. {s.title}
                </span>
                <span className="font-mono text-xs font-bold text-slate-500">{s.seconds}</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{s.detail}</p>
              <p className="text-xs italic text-slate-600 bg-white p-2 rounded-lg border border-slate-100">
                {s.example}
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-[#FEF2F2] border-l-4 border-[#EF4444] flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" />
          <div className="text-sm text-[#7F1D1D]">
            <span className="font-extrabold">Golden Viva Rule: </span>
            Never say "I do not know, ChatGPT wrote that part." Always be able to trace every function, variable, and validation loop in your submission!
          </div>
        </div>
      </section>

      {/* 8-Step Coursework Walkthrough & 7 Confident Phrases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-white border-2 border-slate-200 p-5 space-y-3">
          <h2 className="text-lg font-extrabold text-[#0F172A]">8-Step Coursework Walkthrough</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {VIVA_WALKTHROUGH_STEPS.map((w) => (
              <div key={w.step} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-extrabold text-[#1D5B8A]">
                  {w.step}. {w.title}
                </div>
                <p className="text-xs text-slate-700 mt-1 leading-relaxed">{w.cue}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-white border-2 border-slate-200 p-5 space-y-3">
          <h2 className="text-lg font-extrabold text-[#0F172A]">7 Confident Viva Phrases</h2>
          <ul className="space-y-2">
            {VIVA_CONFIDENT_PHRASES.map((phrase, idx) => (
              <li
                key={idx}
                className="p-2.5 rounded-xl bg-[#EEF2FF] text-[#312E81] text-xs font-semibold leading-relaxed"
              >
                {phrase}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Filter Bar + Random Live Drill Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['all', 'All 44 Cards'],
              ['theory', 'Theory (Q1 to Q40)'],
              ['explain-code', 'Explain Code (Q41 to Q44)'],
              ['unmastered', 'Still To Master'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setFilter(key);
                setSpotlightId(null);
              }}
              className={`btn-quest px-3.5 py-2 text-xs rounded-xl ${
                filter === key ? 'btn-quest-cobalt' : 'btn-quest-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={pickRandomDrill}
          className="btn-quest btn-quest-gold px-4 py-2 text-xs rounded-xl"
        >
          <Shuffle className="w-4 h-4" />
          Random 30s Mock Viva Drill
        </button>
      </div>

      {/* Spotlight Card if Random Drill active */}
      {spotlightId !== null && (() => {
        const q = VIVA_QUESTIONS.find((item) => item.id === spotlightId);
        if (!q) return null;
        const open = Boolean(revealed[q.id]);
        const done = progress.masteredVivaIds.includes(q.id);
        return (
          <div className="rounded-3xl bg-[#FEFCE8] border-2 border-[#F5C518] p-6 space-y-4 shadow-md">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#92400E]">
                <Mic className="w-4 h-4" /> Live Mock Drill: Q{q.id} ({q.topic})
              </span>
              <button
                type="button"
                onClick={() => setSpotlightId(null)}
                className="text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Close Spotlight
              </button>
            </div>
            <h3 className="text-xl font-extrabold text-[#0F172A]">{q.question}</h3>
            {q.code && (
              <pre className="p-4 rounded-xl bg-[#0F172A] text-[#E2E8F0] font-mono text-xs leading-6 overflow-x-auto">
                {q.code}
              </pre>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                className="btn-quest btn-quest-cobalt px-4 py-2 text-xs rounded-xl"
              >
                {open ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {open ? 'Hide Model Answer' : 'Reveal Model Answer'}
              </button>
              <button
                type="button"
                onClick={() => onToggleMastered(q.id)}
                className={`btn-quest px-4 py-2 text-xs rounded-xl ${done ? 'btn-quest-emerald' : 'btn-quest-white'}`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {done ? 'Mastered (+15 XP)' : 'I Said This Out Loud!'}
              </button>
              <button
                type="button"
                onClick={pickRandomDrill}
                className="btn-quest btn-quest-white px-4 py-2 text-xs rounded-xl"
              >
                <RotateCcw className="w-4 h-4" />
                Next Random Q
              </button>
            </div>
            {open && (
              <div className="p-4 rounded-xl bg-white border border-amber-200 text-sm text-slate-800 leading-relaxed">
                {q.modelAnswer}
              </div>
            )}
          </div>
        );
      })()}

      {/* All Filtered Viva Flashcards */}
      <div className="space-y-3">
        {filtered.map((q) => {
          const open = Boolean(revealed[q.id]);
          const done = progress.masteredVivaIds.includes(q.id);
          return (
            <div
              key={q.id}
              className={`rounded-2xl bg-white border-2 p-5 space-y-3 transition-colors ${
                done ? 'border-[#86EFAC]' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 flex-1 min-w-[220px]">
                  <div className="text-xs font-extrabold text-[#4F46E5]">
                    Q{q.id} | {q.topic}
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">{q.question}</h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
                  >
                    {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {open ? 'Hide' : 'Answer'}
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleMastered(q.id)}
                    className={`btn-quest px-3 py-1.5 text-xs rounded-xl ${
                      done ? 'btn-quest-emerald' : 'btn-quest-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {done ? 'Mastered' : 'Master'}
                  </button>
                </div>
              </div>

              {q.code && (
                <pre className="p-4 rounded-xl bg-[#0F172A] text-[#E2E8F0] font-mono text-xs leading-6 overflow-x-auto">
                  {q.code}
                </pre>
              )}

              {open && (
                <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-sm text-[#14532D] leading-relaxed">
                  <span className="font-extrabold">Model Viva Answer: </span>
                  {q.modelAnswer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
