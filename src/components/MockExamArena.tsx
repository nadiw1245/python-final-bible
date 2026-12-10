import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  FileCheck2,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Save,
  RotateCcw,
  Layers,
} from 'lucide-react';
import { MOCK_EXAMS } from '../data';
import type { UserProgress } from '../data/types';
import { CodeRunnerBox } from './CodeRunnerBox';
import { PythonStepSimulator } from './PythonStepSimulator';

interface MockExamArenaProps {
  progress: UserProgress;
  onSaveScore: (examId: 'm1' | 'm2', totalScore: number) => void;
}

export function MockExamArena({ progress, onSaveScore }: MockExamArenaProps) {
  const [activeId, setActiveId] = useState<'m1' | 'm2'>('m1');
  const exam = MOCK_EXAMS.find((e) => e.id === activeId) ?? MOCK_EXAMS[0];

  // 2-hour exam countdown timer
  const [remainingSec, setRemainingSec] = useState(120 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Section A MCQ picks + submitted toggle
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [mcqGraded, setMcqGraded] = useState(false);

  // Self-marked marks for Section B (25m), Section C (30m), Section D (30m)
  const [selfMarks, setSelfMarks] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [simOpen, setSimOpen] = useState<Record<string, boolean>>({});
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (!timerRunning || remainingSec <= 0) return;
    const id = window.setTimeout(() => setRemainingSec((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, remainingSec]);

  function switchPaper(id: 'm1' | 'm2') {
    setActiveId(id);
    setMcqPicks({});
    setMcqGraded(false);
    setSelfMarks({});
    setRevealed({});
    setSavedNotice(false);
    setTimerRunning(false);
    setRemainingSec(120 * 60);
  }

  const secAScore = exam.sectionA.reduce(
    (sum, q) => sum + (mcqPicks[q.id] === q.correctIndex ? q.marks : 0),
    0
  );
  const secBScore = exam.sectionB.reduce((sum, q) => sum + (selfMarks[q.id] ?? 0), 0);
  const secCScore = exam.sectionC.reduce((sum, q) => sum + (selfMarks[q.id] ?? 0), 0);
  const secDScore = exam.sectionD.reduce((sum, q) => sum + (selfMarks[q.id] ?? 0), 0);
  const totalScore = secAScore + secBScore + secCScore + secDScore;

  const hrs = Math.floor(remainingSec / 3600);
  const mins = Math.floor((remainingSec % 3600) / 60);
  const secs = remainingSec % 60;

  function handleSaveToTracker() {
    setMcqGraded(true);
    onSaveScore(exam.id, totalScore);
    setSavedNotice(true);
    if (totalScore >= 70) {
      confetti({ particleCount: 100, spread: 75, origin: { y: 0.65 } });
    }
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Paper Switcher & Exam Header */}
      <div className="rounded-3xl bg-[#1D5B8A] text-white p-6 sm:p-8 shadow-md space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {MOCK_EXAMS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => switchPaper(m.id)}
                className={`btn-quest px-4 py-2 text-sm rounded-xl ${
                  activeId === m.id ? 'btn-quest-gold' : 'btn-quest-white'
                }`}
              >
                <FileCheck2 className="w-4 h-4" />
                {m.code}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 bg-white/15 px-4 py-2 rounded-2xl border border-white/25">
            <Clock className="w-5 h-5 text-[#FEF08A]" />
            <span className="font-mono text-xl font-extrabold">
              {String(hrs).padStart(2, '0')}:{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="px-3 py-1 rounded-lg bg-[#F5C518] text-[#0F172A] text-xs font-extrabold cursor-pointer"
            >
              {timerRunning ? 'Pause' : 'Start 2h'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setRemainingSec(120 * 60);
              }}
              aria-label="Reset exam timer"
              className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">{exam.title}</h1>
          <p className="text-sm sm:text-base text-blue-100 mt-1">{exam.instructions}</p>
        </div>

        {/* Live 100-Mark Scoreboard Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-1">
          <div className="p-3 rounded-xl bg-white/10">
            <div className="text-xs font-bold text-blue-200">Sec A (MCQ)</div>
            <div className="font-mono text-lg font-extrabold">{mcqGraded ? secAScore : Object.keys(mcqPicks).length} / 15</div>
          </div>
          <div className="p-3 rounded-xl bg-white/10">
            <div className="text-xs font-bold text-blue-200">Sec B (Theory)</div>
            <div className="font-mono text-lg font-extrabold">{secBScore} / 25</div>
          </div>
          <div className="p-3 rounded-xl bg-white/10">
            <div className="text-xs font-bold text-blue-200">Sec C (Reading)</div>
            <div className="font-mono text-lg font-extrabold">{secCScore} / 30</div>
          </div>
          <div className="p-3 rounded-xl bg-white/10">
            <div className="text-xs font-bold text-blue-200">Sec D (Code)</div>
            <div className="font-mono text-lg font-extrabold">{secDScore} / 30</div>
          </div>
          <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-[#F5C518] text-[#0F172A]">
            <div className="text-xs font-extrabold">Total Score</div>
            <div className="font-mono text-xl font-extrabold">{totalScore} / 100</div>
          </div>
        </div>
      </div>

      {/* SECTION A: 15 AUTO-GRADED MCQs */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-extrabold text-[#0F172A]">
            Section A: Multiple Choice (15 marks)
          </h2>
          <button
            type="button"
            onClick={() => setMcqGraded(true)}
            className="btn-quest btn-quest-emerald px-5 py-2 text-xs rounded-xl"
          >
            Auto-Grade Section A ({Object.keys(mcqPicks).length}/15 answered)
          </button>
        </div>

        <div className="space-y-3">
          {exam.sectionA.map((q, idx) => {
            const pick = mcqPicks[q.id];
            const isRight = pick === q.correctIndex;
            return (
              <div key={q.id} className="rounded-2xl bg-white border-2 border-slate-200 p-5 space-y-3">
                <div className="text-base font-extrabold text-[#0F172A]">
                  Q{idx + 1}. {q.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, oIdx) => {
                    const selected = pick === oIdx;
                    let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:border-[#1D5B8A]';
                    if (mcqGraded) {
                      if (oIdx === q.correctIndex) cls = 'bg-[#DCFCE7] border-[#16A34A] text-[#14532D] font-extrabold';
                      else if (selected) cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
                    } else if (selected) {
                      cls = 'bg-[#EFF6FF] border-[#1D5B8A] text-[#1D5B8A] font-extrabold';
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => !mcqGraded && setMcqPicks((p) => ({ ...p, [q.id]: oIdx }))}
                        className={`p-3 rounded-xl border-2 text-left text-sm font-mono cursor-pointer transition-colors ${cls}`}
                      >
                        {String.fromCharCode(97 + oIdx)}) {opt}
                      </button>
                    );
                  })}
                </div>
                {mcqGraded && (
                  <div className={`text-xs font-bold flex items-center gap-1.5 ${isRight ? 'text-[#16A34A]' : 'text-[#DC2626]'}`}>
                    {isRight ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION B: SHORT THEORY (25 MARKS) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0F172A]">
          Section B: Short Theory Answers (25 marks)
        </h2>
        {exam.sectionB.map((q, idx) => {
          const open = Boolean(revealed[q.id]);
          return (
            <div key={q.id} className="rounded-2xl bg-white border-2 border-slate-200 p-5 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#0F172A] flex-1">
                  Q{16 + idx}. {q.question}
                </h3>
                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D5B8A] text-xs font-extrabold shrink-0">
                  {q.marks} marks
                </span>
              </div>

              <textarea
                rows={3}
                placeholder="Draft your answer here before checking the official marking scheme..."
                className="w-full rounded-xl border border-slate-300 p-3 text-sm focus:outline-none focus:border-[#1D5B8A]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className="btn-quest btn-quest-white px-3.5 py-1.5 text-xs rounded-xl"
                >
                  {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {open ? 'Hide Mark Scheme' : 'Check Model Answer & Self-Mark'}
                </button>

                <label className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                  Your Mark:
                  <input
                    type="number"
                    min={0}
                    max={q.marks}
                    value={selfMarks[q.id] ?? 0}
                    onChange={(e) =>
                      setSelfMarks((p) => ({
                        ...p,
                        [q.id]: Math.max(0, Math.min(q.marks, Number(e.target.value) || 0)),
                      }))
                    }
                    className="w-16 px-2 py-1 rounded-lg border-2 border-[#1D5B8A] text-center font-mono font-bold"
                  />
                  / {q.marks}
                </label>
              </div>

              {open && (
                <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] space-y-2 text-sm text-[#14532D]">
                  <p className="whitespace-pre-line font-medium leading-relaxed">{q.modelAnswer}</p>
                  <ul className="list-disc pl-5 text-xs font-bold text-[#166534]">
                    {q.rubricPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* SECTION C: CODE READING & TRACING (30 MARKS) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0F172A]">
          Section C: Code Reading &amp; Tracing (30 marks)
        </h2>
        {exam.sectionC.map((q, idx) => {
          const open = Boolean(revealed[q.id]);
          return (
            <div key={q.id} className="rounded-2xl bg-white border-2 border-slate-200 p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#0F172A]">
                  Q{21 + idx}. {q.question}
                </h3>
                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D5B8A] text-xs font-extrabold shrink-0">
                  {q.marks} marks
                </span>
              </div>

              <pre className="p-4 rounded-xl bg-[#0F172A] text-[#E2E8F0] font-mono text-xs sm:text-sm leading-6 overflow-x-auto">
                {q.code}
              </pre>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="btn-quest btn-quest-white px-3.5 py-1.5 text-xs rounded-xl"
                  >
                    {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    {open ? 'Hide Exact Output' : 'Reveal Exact Output'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSimOpen((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="btn-quest btn-quest-gold px-3.5 py-1.5 text-xs rounded-xl"
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {simOpen[q.id] ? 'Hide Simulation' : 'Simulate Line-by-Line'}
                  </button>
                </div>
                <label className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                  Your Mark:
                  <input
                    type="number"
                    min={0}
                    max={q.marks}
                    value={selfMarks[q.id] ?? 0}
                    onChange={(e) =>
                      setSelfMarks((p) => ({
                        ...p,
                        [q.id]: Math.max(0, Math.min(q.marks, Number(e.target.value) || 0)),
                      }))
                    }
                    className="w-16 px-2 py-1 rounded-lg border-2 border-[#1D5B8A] text-center font-mono font-bold"
                  />
                  / {q.marks}
                </label>
              </div>

              {simOpen[q.id] && (
                <PythonStepSimulator
                  code={q.code}
                  title={`Simulate ${exam.code} Q${21 + idx} Step-by-Step`}
                  onClose={() => setSimOpen((p) => ({ ...p, [q.id]: false }))}
                />
              )}

              {open && (
                <div className="p-4 rounded-xl bg-[#0B1120] text-[#4ADE80] font-mono text-xs space-y-2">
                  <pre className="whitespace-pre-wrap">{q.expectedOutput}</pre>
                  <p className="font-sans text-slate-300 pt-2 border-t border-slate-700">
                    {q.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* SECTION D: WRITE PYTHON PROGRAMS LIVE (30 MARKS) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-extrabold text-[#0F172A]">
          Section D: Write Full Python Programs (30 marks)
        </h2>
        {exam.sectionD.map((q, idx) => {
          const open = Boolean(revealed[q.id]);
          return (
            <div key={q.id} className="rounded-2xl bg-white border-2 border-slate-200 p-5 space-y-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-extrabold text-[#0F172A]">
                  Q{26 + idx}. {q.question}
                </h3>
                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D5B8A] text-xs font-extrabold shrink-0">
                  {q.marks} marks
                </span>
              </div>

              <CodeRunnerBox
                title={`${exam.code} Q${26 + idx} Coding Studio`}
                initialCode={q.starterCode}
                sampleInputs={q.sampleInputs}
                expectedOutput={q.expectedOutput}
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setRevealed((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className="btn-quest btn-quest-white px-3.5 py-1.5 text-xs rounded-xl"
                >
                  {open ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {open ? 'Hide Official Solution' : 'Reveal Official Solution & Rubric'}
                </button>
                <label className="flex items-center gap-2 text-xs font-extrabold text-slate-700">
                  Your Mark:
                  <input
                    type="number"
                    min={0}
                    max={q.marks}
                    value={selfMarks[q.id] ?? 0}
                    onChange={(e) =>
                      setSelfMarks((p) => ({
                        ...p,
                        [q.id]: Math.max(0, Math.min(q.marks, Number(e.target.value) || 0)),
                      }))
                    }
                    className="w-16 px-2 py-1 rounded-lg border-2 border-[#1D5B8A] text-center font-mono font-bold"
                  />
                  / {q.marks}
                </label>
              </div>

              {open && (
                <div className="space-y-3">
                  <CodeRunnerBox
                    title="Official Model Solution"
                    initialCode={q.solutionCode}
                    sampleInputs={q.sampleInputs}
                    expectedOutput={q.expectedOutput}
                    compact
                  />
                  <div className="p-3.5 rounded-xl bg-[#FEFCE8] border border-[#FDE047] text-sm text-[#713F12]">
                    <span className="font-extrabold">Mark Scheme ({q.marks}m): </span>
                    {q.markScheme}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Final Save Score Footer */}
      <div className="rounded-3xl bg-[#F0FDF4] border-2 border-[#86EFAC] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="text-xl font-extrabold text-[#0F172A]">
            {exam.code} Total: {totalScore} / 100
          </div>
          <p className="text-sm text-slate-600">
            Previous records: Try 1 = {progress.mockExamScores[exam.id].try1 ?? 'Not recorded'} | Try 2 ={' '}
            {progress.mockExamScores[exam.id].try2 ?? 'Not recorded'}
          </p>
          {savedNotice && (
            <p className="text-sm font-extrabold text-[#16A34A] mt-1">
              Saved to your Score Tracker and awarded +{Math.max(40, totalScore)} XP!
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={handleSaveToTracker}
          className="btn-quest btn-quest-emerald px-6 py-3.5 text-base rounded-2xl shrink-0"
        >
          <Save className="w-5 h-5" />
          Save {exam.code} Score
        </button>
      </div>
    </div>
  );
}
