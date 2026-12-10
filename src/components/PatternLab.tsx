import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Maximize2,
  Minimize2,
  Sparkles,
  CheckCircle2,
  XCircle,
  Clock,
  Database,
  Lightbulb,
  Shuffle,
} from 'lucide-react';
import { PATTERNS, type ArrayRow, type PatternDef, type PatternFrame, type Tone } from '../lib/patternSims';
import { CodeRunnerBox } from './CodeRunnerBox';

const TONE_BG: Record<Tone, string> = {
  amber: 'bg-[#F59E0B] text-[#0B1220]',
  emerald: 'bg-[#10B981] text-[#052E16]',
  sky: 'bg-[#38BDF8] text-[#082F49]',
  rose: 'bg-[#FB7185] text-[#4C0519]',
  violet: 'bg-[#A78BFA] text-[#1E1B4B]',
};
const TONE_BORDER: Record<Tone, string> = {
  amber: 'border-t-[#F59E0B]',
  emerald: 'border-t-[#10B981]',
  sky: 'border-t-[#38BDF8]',
  rose: 'border-t-[#FB7185]',
  violet: 'border-t-[#A78BFA]',
};

interface PatternLabProps {
  onAwardXp: (amount: number) => void;
}

export function PatternLab({ onAwardXp }: PatternLabProps) {
  const [patternId, setPatternId] = useState(PATTERNS[0].id);
  const pattern = PATTERNS.find((p) => p.id === patternId) ?? PATTERNS[0];

  return (
    <div className="bg-[#F8FAFC]">
      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top_left,#16264A_0%,#0B1220_60%)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5C518]/15 border border-[#F5C518]/40 text-[#F5C518] text-xs font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Pattern Lab
          </div>
          <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight max-w-3xl leading-[1.05]">
            Watch algorithms think, one line at a time.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            {PATTERNS.length} interview patterns every Python programmer should own. Change the input, press play, and
            follow the pointers, stacks, queues and call frames as the code runs. Then prove it in a real Python
            runtime.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-[250px_1fr] gap-6">
        {/* Pattern picker */}
        <nav aria-label="Patterns" className="lg:sticky lg:top-20 self-start">
          <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
            {PATTERNS.map((p, i) => {
              const on = p.id === pattern.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPatternId(p.id)}
                  className={`shrink-0 text-left px-3.5 py-3 rounded-xl border-2 transition-colors cursor-pointer ${
                    on
                      ? 'bg-[#0B1220] border-[#0B1220] text-white'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[11px] font-extrabold ${on ? 'text-[#F5C518]' : 'text-slate-400'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-extrabold whitespace-nowrap">{p.title}</span>
                  </div>
                  <div className={`mt-0.5 pl-7 text-[11px] font-bold ${on ? 'text-slate-400' : 'text-slate-500'}`}>
                    {p.family} · {p.difficulty}
                  </div>
                </button>
              );
            })}
          </div>
        </nav>

        <PatternView key={pattern.id} pattern={pattern} onAwardXp={onAwardXp} />
      </div>
    </div>
  );
}

function PatternView({ pattern, onAwardXp }: { pattern: PatternDef; onAwardXp: (n: number) => void }) {
  const [raw, setRaw] = useState(pattern.input.default);
  const [param, setParam] = useState(pattern.param?.default ?? 0);
  const [draft, setDraft] = useState(pattern.input.default);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);

  const frames = useMemo(() => pattern.generate(raw, param), [pattern, raw, param]);
  const idx = Math.min(step, frames.length - 1);
  const frame = frames[idx];
  const atEnd = idx >= frames.length - 1;

  useEffect(() => {
    if (!playing) return;
    if (atEnd) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), Math.round(900 / speed));
    return () => window.clearTimeout(id);
  }, [playing, atEnd, idx, speed]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') setStep((s) => Math.min(frames.length - 1, s + 1));
      else if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
      else if (e.key === 'Escape') setFullscreen(false);
      else if (e.key === ' ' && fullscreen) {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [frames.length, fullscreen]);

  function load(value: string, p?: number) {
    setRaw(value);
    setDraft(value);
    if (p !== undefined) setParam(p);
    setStep(0);
    setPlaying(false);
  }

  const code = pattern.code.map((l) => l.replace('(N)', `(${param})`));
  const showInput = pattern.input.hint !== '';

  const stage = (
    <div className={`rounded-2xl bg-[#090E1A] border border-slate-800 text-white overflow-hidden shadow-xl ${fullscreen ? 'h-full flex flex-col' : ''}`}>
      {/* Controls bar */}
      <div className="px-4 py-3 bg-[#111A2E] border-b border-slate-800 flex flex-wrap items-center gap-2">
        {showInput && (
          <form
            className="flex items-center gap-2 flex-1 min-w-[220px]"
            onSubmit={(e) => {
              e.preventDefault();
              load(draft);
            }}
          >
            <label className="font-mono text-xs font-extrabold text-slate-400 shrink-0" htmlFor={`in-${pattern.id}`}>
              {pattern.input.label} =
            </label>
            <input
              id={`in-${pattern.id}`}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={pattern.input.hint}
              className="flex-1 min-w-0 px-3 py-1.5 rounded-lg bg-[#060A12] border border-slate-700 font-mono text-sm text-white focus:outline-none focus:border-[#38BDF8]"
            />
            <button type="submit" className="px-3 py-1.5 rounded-lg bg-[#10B981] hover:bg-[#34D399] text-[#052E16] text-xs font-extrabold cursor-pointer">
              Run
            </button>
          </form>
        )}
        {pattern.param && (
          <label className="flex items-center gap-2 font-mono text-xs font-extrabold text-slate-300">
            {pattern.param.label} = {param}
            <input
              type="range"
              min={pattern.param.min}
              max={pattern.param.max}
              value={param}
              onChange={(e) => {
                setParam(Number(e.target.value));
                setStep(0);
                setPlaying(false);
              }}
              className="w-24 accent-[#F5C518]"
            />
          </label>
        )}
        <div className="flex flex-wrap gap-1.5">
          {pattern.presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => load(p.value || raw, p.param)}
              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-slate-200 cursor-pointer"
            >
              {p.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setFullscreen((f) => !f)}
          aria-label={fullscreen ? 'Exit full screen' : 'Full screen'}
          className="ml-auto p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer"
        >
          {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
        </button>
      </div>

      {/* Code + canvas */}
      <div className={`grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] ${fullscreen ? 'flex-1 min-h-0' : ''}`}>
        <pre className="m-0 py-4 bg-[#070B14] border-b md:border-b-0 md:border-r border-slate-800 font-mono text-[12.5px] leading-6 overflow-auto">
          {code.map((line, i) => {
            const on = frame.line === i + 1;
            return (
              <div
                key={i}
                className={`flex pr-4 transition-colors duration-200 ${on ? 'bg-[#F5C518]/15 shadow-[inset_3px_0_0_#F5C518]' : ''}`}
              >
                <span className={`w-10 shrink-0 text-right pr-3 select-none ${on ? 'text-[#F5C518]' : 'text-slate-600'}`}>
                  {i + 1}
                </span>
                <span className={`whitespace-pre ${on ? 'text-white' : 'text-slate-400'}`}>{line || ' '}</span>
              </div>
            );
          })}
        </pre>

        <div className="p-4 sm:p-6 bg-[radial-gradient(ellipse_at_top,#131D33_0%,#070B14_75%)] overflow-auto space-y-5 min-h-[320px]">
          <Canvas frame={frame} />
        </div>
      </div>

      {/* Narration + variables */}
      <div className="px-4 py-3 border-t border-slate-800 bg-[#0D1424] grid sm:grid-cols-[1fr_auto] gap-3 items-start">
        <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed min-h-[2.75rem]" aria-live="polite">
          <span className="font-mono text-[11px] font-extrabold text-[#F5C518] mr-2">LINE {frame.line}</span>
          {frame.note}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:justify-end">
          {frame.vars.map(([k, v]) => (
            <span key={k} className="px-2 py-1 rounded-md bg-slate-800/90 border border-slate-700 font-mono text-[11px]">
              <span className="text-slate-400">{k}</span> <span className="text-[#38BDF8] font-extrabold">{v}</span>
            </span>
          ))}
          {frame.result !== undefined && (
            <span className="px-2 py-1 rounded-md bg-[#10B981]/20 border border-[#10B981] font-mono text-[11px] font-extrabold text-[#4ADE80]">
              return {frame.result}
            </span>
          )}
        </div>
      </div>

      {/* Transport */}
      <div className="px-4 py-3 border-t border-slate-800 bg-[#111A2E] flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <IconBtn label="Restart" onClick={() => { setStep(0); setPlaying(false); }}><RotateCcw className="w-4 h-4" /></IconBtn>
          <IconBtn label="Previous step" onClick={() => setStep(Math.max(0, idx - 1))}><ChevronLeft className="w-4 h-4" /></IconBtn>
          <button
            type="button"
            onClick={() => {
              if (atEnd) setStep(0);
              setPlaying((p) => !p || atEnd);
            }}
            className="px-4 py-2 rounded-xl bg-[#F5C518] hover:bg-[#FDE047] text-[#0B1220] text-sm font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Pause' : atEnd ? 'Replay' : 'Play'}
          </button>
          <IconBtn label="Next step" onClick={() => setStep(Math.min(frames.length - 1, idx + 1))}><ChevronRight className="w-4 h-4" /></IconBtn>
        </div>
        <input
          type="range"
          min={0}
          max={frames.length - 1}
          value={idx}
          onChange={(e) => {
            setStep(Number(e.target.value));
            setPlaying(false);
          }}
          aria-label="Scrub through steps"
          className="flex-1 min-w-[120px] accent-[#38BDF8]"
        />
        <span className="font-mono text-xs font-bold text-slate-400 tabular-nums">
          {idx + 1} / {frames.length}
        </span>
        <div className="flex gap-1">
          {[0.5, 1, 2].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSpeed(s)}
              className={`px-2 py-1 rounded-md font-mono text-[11px] font-extrabold cursor-pointer ${
                speed === s ? 'bg-[#38BDF8] text-[#082F49]' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <article className="space-y-6 min-w-0">
      {/* Header + theory */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold">
          <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#1D5B8A]">{pattern.family}</span>
          <span className={`px-2.5 py-1 rounded-lg ${pattern.difficulty === 'Easy' ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#FEF3C7] text-[#92400E]'}`}>
            {pattern.difficulty}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono">
            <Clock className="w-3 h-3" /> {pattern.time}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-mono">
            <Database className="w-3 h-3" /> {pattern.space}
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0B1220]">{pattern.title}</h2>
        <p className="text-lg font-bold text-[#1D5B8A]">{pattern.tagline}</p>
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-4">
          <p className="text-[15px] text-slate-700 leading-relaxed">{pattern.idea}</p>
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#B45309]">
              <Lightbulb className="w-3.5 h-3.5" /> Reach for it when you see
            </div>
            <ul className="mt-2 space-y-1 text-sm text-slate-700">
              {pattern.whenToUse.map((w) => (
                <li key={w} className="flex gap-2">
                  <span className="text-[#F5C518]">▸</span>
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>

      {fullscreen ? (
        <div className="fixed inset-0 z-50 bg-[#03060C]/95 p-3 sm:p-6">{stage}</div>
      ) : (
        stage
      )}
      <p className="text-xs text-slate-500 -mt-3">
        Tip: use <kbd className="px-1 rounded bg-slate-200 font-mono">←</kbd>{' '}
        <kbd className="px-1 rounded bg-slate-200 font-mono">→</kbd> to step, and full screen for a split view.
      </p>

      {/* Predict quiz */}
      <section className="rounded-2xl bg-white border-2 border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#7C3AED]">
          <Shuffle className="w-3.5 h-3.5" /> Check yourself
        </div>
        <p className="text-base sm:text-lg font-bold text-[#0B1220]">{pattern.quiz.prompt}</p>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {pattern.quiz.options.map((opt, i) => {
            const answered = picked !== null;
            const correct = i === pattern.quiz.correctIndex;
            let cls = 'bg-white border-slate-200 hover:border-slate-400';
            if (answered && correct) cls = 'bg-[#DCFCE7] border-[#16A34A]';
            else if (answered && i === picked) cls = 'bg-[#FEE2E2] border-[#EF4444]';
            else if (answered) cls = 'bg-white border-slate-200 opacity-60';
            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => {
                  setPicked(i);
                  if (correct) onAwardXp(20);
                }}
                className={`text-left px-4 py-3 rounded-xl border-2 text-sm font-bold text-slate-800 transition-colors cursor-pointer disabled:cursor-default ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
        {picked !== null && (
          <div
            className={`flex gap-3 p-4 rounded-xl ${
              picked === pattern.quiz.correctIndex ? 'bg-[#F0FDF4] text-[#14532D]' : 'bg-[#FEF2F2] text-[#7F1D1D]'
            }`}
          >
            {picked === pattern.quiz.correctIndex ? (
              <CheckCircle2 className="w-6 h-6 shrink-0 text-[#16A34A]" />
            ) : (
              <XCircle className="w-6 h-6 shrink-0 text-[#EF4444]" />
            )}
            <div className="space-y-2">
              <p className="text-sm leading-relaxed">
                <span className="font-extrabold">{picked === pattern.quiz.correctIndex ? 'Correct! +20 XP. ' : 'Not quite. '}</span>
                {pattern.quiz.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  load(pattern.input.default, pattern.param?.default);
                  setPlaying(true);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-extrabold underline cursor-pointer"
              >
                Watch it happen in the simulation
              </button>
              {picked !== pattern.quiz.correctIndex && (
                <button type="button" onClick={() => setPicked(null)} className="ml-3 text-xs font-extrabold underline cursor-pointer">
                  Try again
                </button>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Real Python */}
      <section className="space-y-2">
        <h3 className="text-lg font-extrabold text-[#0B1220]">Run it for real</h3>
        <p className="text-sm text-slate-600">
          The same algorithm with your current input, executed by a real Python 3 runtime in your browser. Edit it,
          break it, fix it.
        </p>
        <CodeRunnerBox
          key={`${raw}|${param}`}
          title={`${pattern.title} · Python 3`}
          initialCode={pattern.runnable(raw, param)}
          onRunSuccess={() => onAwardXp(5)}
        />
      </section>
    </article>
  );
}

function IconBtn({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 cursor-pointer"
    >
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Canvas: renders whichever structures the current frame carries
// ---------------------------------------------------------------------------
function Canvas({ frame }: { frame: PatternFrame }) {
  return (
    <>
      {frame.arrays?.map((row) => <ArrayStrip key={row.name} row={row} />)}
      {frame.linked && <LinkedStrip view={frame.linked} />}
      {frame.tree && <TreeSvg view={frame.tree} />}
      {frame.calls && <CallStack calls={frame.calls} />}
      {(frame.stack || frame.map) && (
        <div className="flex flex-wrap gap-4 items-start">
          {frame.stack && <StackPanel {...frame.stack} />}
          {frame.map && <MapPanel {...frame.map} />}
        </div>
      )}
    </>
  );
}

function ArrayStrip({ row }: { row: ArrayRow }) {
  const cell = 'w-11 sm:w-12';
  const inWin = (i: number) => row.window !== undefined && i >= row.window[0] && i <= row.window[1];
  return (
    <div className="min-w-max">
      <div className="font-mono text-[11px] font-extrabold text-slate-400 mb-1">{row.name}</div>
      <div className="flex gap-1.5 h-7 items-end">
        {row.values.map((_, i) => (
          <div key={i} className={`${cell} flex flex-col items-center`}>
            {row.pointers?.filter((p) => p.index === i).map((p) => (
              <div key={p.label} className="flex flex-col items-center">
                <span className={`px-1.5 rounded font-mono text-[10px] font-extrabold ${TONE_BG[p.tone ?? 'amber']}`}>{p.label}</span>
                <span className={`w-0 h-0 border-x-4 border-x-transparent border-t-[5px] ${TONE_BORDER[p.tone ?? 'amber']}`} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex gap-1.5 pt-1">
        {row.values.map((v, i) => {
          let cls = 'bg-gradient-to-b from-[#475569] to-[#293548] border-b-[#1E293B] text-white';
          if (row.bad?.includes(i)) cls = 'bg-gradient-to-b from-[#FB7185] to-[#E11D48] border-b-[#881337] text-white -translate-y-1';
          else if (row.done?.includes(i)) cls = 'bg-gradient-to-b from-[#34D399] to-[#059669] border-b-[#065F46] text-[#022C22]';
          else if (row.active?.includes(i)) cls = 'bg-gradient-to-b from-[#FCD34D] to-[#D97706] border-b-[#92400E] text-[#0B1220] -translate-y-2 shadow-[0_10px_22px_rgba(245,158,11,0.4)]';
          else if (row.dim?.includes(i)) cls = 'bg-[#131B2B] border-b-[#0B101B] text-slate-600';
          return (
            <div
              key={i}
              className={`${cell} h-11 sm:h-12 rounded-lg border-b-[5px] flex items-center justify-center font-mono text-sm sm:text-base font-extrabold transition-[transform,background-color,color] duration-300 ${cls} ${
                inWin(i) ? 'ring-2 ring-[#38BDF8] ring-offset-2 ring-offset-[#0B1220]' : ''
              }`}
            >
              {v}
            </div>
          );
        })}
      </div>
      <div className="flex gap-1.5 mt-1">
        {row.values.map((_, i) => (
          <div key={i} className={`${cell} text-center font-mono text-[10px] font-bold text-[#38BDF8]/80`}>
            {i}
          </div>
        ))}
      </div>
    </div>
  );
}

function StackPanel({ title, items, hiTop, tone = 'violet' }: { title: string; items: string[]; hiTop?: boolean; tone?: Tone }) {
  const horizontal = tone === 'sky';
  return (
    <div className="rounded-xl bg-[#0B1220]/80 border border-slate-700 p-3 min-w-[130px]">
      <div className="font-mono text-[11px] font-extrabold text-slate-400 mb-2">{title}</div>
      {items.length === 0 ? (
        <div className="font-mono text-xs text-slate-500">empty</div>
      ) : horizontal ? (
        <div className="flex gap-1.5">
          {items.map((it, i) => (
            <div key={i} className={`px-3 py-1.5 rounded-md font-mono text-sm font-extrabold ${i === 0 ? TONE_BG.sky : 'bg-slate-700 text-white'}`}>
              {it}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col-reverse gap-1">
          {items.map((it, i) => {
            const top = i === items.length - 1;
            return (
              <div
                key={i}
                className={`px-3 py-1.5 rounded-md font-mono text-sm font-extrabold text-center transition-colors ${
                  top && hiTop ? TONE_BG[tone] : 'bg-slate-700 text-white'
                }`}
              >
                {it}
                {top && <span className="ml-2 text-[10px] opacity-70">← top</span>}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MapPanel({ title, entries, hi }: { title: string; entries: [string, string][]; hi?: string }) {
  return (
    <div className="rounded-xl bg-[#0B1220]/80 border border-slate-700 p-3 min-w-[160px]">
      <div className="font-mono text-[11px] font-extrabold text-slate-400 mb-2">{title} (dict)</div>
      {entries.length === 0 ? (
        <div className="font-mono text-xs text-slate-500">{'{}'}</div>
      ) : (
        <div className="grid gap-1">
          {entries.map(([k, v]) => (
            <div
              key={k}
              className={`flex justify-between gap-4 px-2.5 py-1 rounded-md font-mono text-xs font-extrabold border transition-colors ${
                hi === k ? 'bg-[#10B981]/20 border-[#10B981] text-[#4ADE80]' : 'bg-slate-800/90 border-slate-700 text-slate-200'
              }`}
            >
              <span>{k}</span>
              <span className="text-[#38BDF8]">{v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function LinkedStrip({ view }: { view: NonNullable<PatternFrame['linked']> }) {
  const n = view.values.length;
  const ptrAt = (i: number | null) => view.pointers.filter((p) => p.index === i);
  // A link between slot a and b (b = a + 1). -1 = left None, n = right None.
  const arrow = (a: number, b: number) => {
    const fwd = a >= 0 && b < n ? view.next[a] === b : a === n - 1 && view.next[a] === null && n > 1;
    const back = b < n && b >= 0 && (a >= 0 ? view.next[b] === a : view.next[b] === null && (n === 1 || view.next[0] === null));
    if (a === -1) return back ? <span className="text-[#A78BFA]">←</span> : <span className="text-slate-700">·</span>;
    if (b === n) return fwd ? <span className="text-slate-300">→</span> : <span className="text-slate-700">·</span>;
    if (fwd) return <span className="text-slate-300">→</span>;
    if (back) return <span className="text-[#A78BFA]">←</span>;
    return <span className="text-slate-700">·</span>;
  };
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-start gap-y-2">
        <NullBox pointers={ptrAt(null).filter((p) => p.label === 'prev')} />
        {view.values.map((v, i) => (
          <div key={i} className="flex items-start">
            <div className="w-9 h-12 flex items-center justify-center font-mono text-lg font-extrabold">{arrow(i - 1, i)}</div>
            <div className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-xl border-b-[5px] flex items-center justify-center font-mono font-extrabold transition-colors duration-300 ${
                  view.active?.includes(i)
                    ? 'bg-gradient-to-b from-[#FCD34D] to-[#D97706] border-b-[#92400E] text-[#0B1220]'
                    : 'bg-gradient-to-b from-[#475569] to-[#293548] border-b-[#1E293B] text-white'
                }`}
              >
                {v}
              </div>
              <PtrTags pointers={ptrAt(i)} />
            </div>
          </div>
        ))}
        <div className="flex items-start">
          <div className="w-9 h-12 flex items-center justify-center font-mono text-lg font-extrabold">{arrow(n - 1, n)}</div>
          <NullBox pointers={ptrAt(null).filter((p) => p.label !== 'prev')} />
        </div>
      </div>
      <p className="font-mono text-[11px] leading-relaxed text-slate-500">
        purple ← links are already reversed · grey → links still point forward
      </p>
    </div>
  );
}

function NullBox({ pointers }: { pointers: { label: string; tone?: Tone }[] }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-12 h-12 rounded-xl border-2 border-dashed border-slate-600 flex items-center justify-center font-mono text-[11px] font-bold text-slate-500">
        None
      </div>
      <PtrTags pointers={pointers} />
    </div>
  );
}

function PtrTags({ pointers }: { pointers: { label: string; tone?: Tone }[] }) {
  return (
    <div className="flex flex-col items-center gap-0.5 mt-1 min-h-[2.5rem]">
      {pointers.map((p) => (
        <span key={p.label} className={`px-1.5 rounded font-mono text-[10px] font-extrabold ${TONE_BG[p.tone ?? 'amber']}`}>
          {p.label}
        </span>
      ))}
    </div>
  );
}

function TreeSvg({ view }: { view: NonNullable<PatternFrame['tree']> }) {
  const W = 420;
  const levels = Math.max(1, Math.floor(Math.log2(view.values.length)) + 1);
  const H = levels * 70 + 10;
  const pos = (i: number) => {
    const d = Math.floor(Math.log2(i + 1));
    const first = 2 ** d - 1;
    const slots = 2 ** d;
    return { x: ((i - first + 0.5) / slots) * W, y: 30 + d * 70 };
  };
  const present = view.values.map((v, i) => (v === null ? -1 : i)).filter((i) => i >= 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-[460px] mx-auto" role="img" aria-label="Binary tree">
      {present.map((i) => {
        if (i === 0) return null;
        const p = pos(Math.floor((i - 1) / 2));
        const c = pos(i);
        return <line key={`e${i}`} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="#334155" strokeWidth={2} />;
      })}
      {present.map((i) => {
        const { x, y } = pos(i);
        const active = view.active?.includes(i);
        const done = view.done?.includes(i);
        const queued = view.queued?.includes(i);
        const fill = active ? '#F59E0B' : done ? '#10B981' : queued ? '#0EA5E9' : '#334155';
        const text = active || done ? '#0B1220' : '#FFFFFF';
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={19} fill={fill} stroke={queued && !active ? '#7DD3FC' : '#0B1220'} strokeWidth={2} style={{ transition: 'fill 300ms' }} />
            <text x={x} y={y + 5} textAnchor="middle" fontFamily="ui-monospace, monospace" fontWeight={800} fontSize={14} fill={text}>
              {view.values[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function CallStack({ calls }: { calls: NonNullable<PatternFrame['calls']> }) {
  return (
    <div className="rounded-xl bg-[#0B1220]/80 border border-slate-700 p-3 max-w-md">
      <div className="font-mono text-[11px] font-extrabold text-slate-400 mb-2">call stack (top = running now)</div>
      {calls.length === 0 ? (
        <div className="font-mono text-xs text-slate-500">empty: back in the main program</div>
      ) : (
        <div className="space-y-1.5">
          {calls.map((c, i) => (
            <div
              key={`${c.label}-${i}`}
              className={`flex items-center justify-between gap-3 px-3 py-2 rounded-lg border font-mono text-xs transition-colors ${
                c.state === 'returning'
                  ? 'bg-[#10B981]/20 border-[#10B981] text-[#4ADE80]'
                  : c.state === 'active'
                    ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#FCD34D]'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300'
              }`}
              style={{ marginLeft: `${(calls.length - 1 - i) * 10}px` }}
            >
              <span className="font-extrabold">{c.label}</span>
              <span className="opacity-90">{c.detail}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
