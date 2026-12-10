import { useState } from 'react';
import confetti from 'canvas-confetti';
import { Code2, CheckCircle2, Eye, EyeOff, MessageSquareQuote } from 'lucide-react';
import { PROGRAMMING_CHALLENGES } from '../data';
import type { UserProgress } from '../data/types';
import { CodeRunnerBox } from './CodeRunnerBox';

interface ChallengesHubProps {
  progress: UserProgress;
  onToggleComplete: (challengeId: number) => void;
}

export function ChallengesHub({ progress, onToggleComplete }: ChallengesHubProps) {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [showSolution, setShowSolution] = useState(false);

  const challenge =
    PROGRAMMING_CHALLENGES.find((c) => c.id === selectedId) ?? PROGRAMMING_CHALLENGES[0];
  const isDone = progress.completedChallenges.includes(challenge.id);

  function handleMarkDone() {
    if (!isDone) {
      confetti({ particleCount: 80, spread: 65, origin: { y: 0.65 } });
    }
    onToggleComplete(challenge.id);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="rounded-3xl bg-[#0D9488] text-white p-6 sm:p-8 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-teal-100">
            Part V: Coursework-Grade Python Projects
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">10 Programming Challenges</h1>
          <p className="text-sm sm:text-base text-teal-50 max-w-2xl">
            Solve all 10 real-world projects live in your browser with full file I/O, validation, and Viva talking points.
          </p>
        </div>
        <div className="px-5 py-3 rounded-2xl bg-white/15 border border-white/25 text-center">
          <div className="font-mono text-2xl font-extrabold text-[#FEF08A]">
            {progress.completedChallenges.length} / 10
          </div>
          <div className="text-xs font-bold text-teal-100">Completed</div>
        </div>
      </div>

      {/* Main Master-Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar List */}
        <div className="lg:col-span-4 space-y-2">
          {PROGRAMMING_CHALLENGES.map((c) => {
            const active = c.id === challenge.id;
            const done = progress.completedChallenges.includes(c.id);
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setSelectedId(c.id);
                  setShowSolution(false);
                }}
                className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#F0FDFA] border-[#0D9488] text-[#0F172A] shadow-xs'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#0D9488]">
                    Challenge #{c.id} {'★'.repeat(c.stars)}
                  </div>
                  <div className="text-sm font-extrabold truncate">{c.title}</div>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                ) : (
                  <Code2 className="w-4 h-4 text-slate-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Active Challenge Studio */}
        <div className="lg:col-span-8 rounded-3xl bg-white border-2 border-slate-200 p-5 sm:p-7 space-y-5 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0D9488]">
                Challenge #{challenge.id} | Difficulty {'★'.repeat(challenge.stars)} | Topics: {challenge.topics.join(', ')}
              </div>
              <h2 className="text-2xl font-extrabold text-[#0F172A] mt-1">{challenge.title}</h2>
            </div>

            <button
              type="button"
              onClick={handleMarkDone}
              className={`btn-quest px-4 py-2 text-xs rounded-xl ${
                isDone ? 'btn-quest-emerald' : 'btn-quest-gold'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isDone ? 'Completed (+50 XP)' : 'Mark Complete (+50 XP)'}
            </button>
          </div>

          <p className="text-base text-slate-700 leading-relaxed">{challenge.prompt}</p>

          <CodeRunnerBox
            key={`challenge-${challenge.id}`}
            title={`Challenge #${challenge.id}: ${challenge.title}`}
            initialCode={challenge.starterCode}
            sampleInputs={challenge.sampleInputs}
            expectedOutput={challenge.expectedOutput}
          />

          <div className="p-4 rounded-xl bg-[#EEF2FF] border-l-4 border-[#4F46E5] flex items-start gap-3">
            <MessageSquareQuote className="w-5 h-5 text-[#4F46E5] shrink-0 mt-0.5" />
            <div className="text-sm text-[#312E81]">
              <span className="font-extrabold">Viva Talking Point: </span>
              {challenge.vivaNotes}
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="btn-quest btn-quest-white px-4 py-2 text-xs rounded-xl"
            >
              {showSolution ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showSolution ? 'Hide Official Solution' : 'Reveal Official Book Solution'}
            </button>

            {showSolution && (
              <div className="mt-4">
                <CodeRunnerBox
                  key={`sol-${challenge.id}`}
                  title={`Official Book Solution #${challenge.id}`}
                  initialCode={challenge.solutionCode}
                  sampleInputs={challenge.sampleInputs}
                  expectedOutput={challenge.expectedOutput}
                  compact
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
