import { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Maximize2,
  Minimize2,
  Loader2,
  Layers,
  Terminal,
  X,
} from 'lucide-react';
import {
  stopPython,
  tracePythonExecution,
  type PythonTraceResult,
  type TracedVar,
} from '../lib/pyodideRunner';

interface PythonStepSimulatorProps {
  code: string;
  stdinLines?: string[];
  title?: string;
  autoStart?: boolean;
  onClose?: () => void;
}

const POINTER_NAMES = new Set([
  'i', 'j', 'k', 'low', 'high', 'left', 'right', 'mid', 'idx', 'pos', 'write', 'read',
]);

export function PythonStepSimulator({
  code,
  stdinLines = [],
  title = 'Live Python Step-by-Step Execution Simulator',
  autoStart = true,
  onClose,
}: PythonStepSimulatorProps) {
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [trace, setTrace] = useState<PythonTraceResult | null>(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  async function runTrace() {
    setLoading(true);
    setPlaying(false);
    setStep(0);
    setStatusMsg('Starting live Python tracer...');
    const res = await tracePythonExecution(code, stdinLines, (s) => setStatusMsg(s));
    setTrace(res);
    setLoading(false);
    setStatusMsg('');
  }

  useEffect(() => {
    if (autoStart) {
      void runTrace();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code]);

  const steps = trace?.steps ?? [];
  const clampedStep = Math.min(step, Math.max(0, steps.length - 1));
  const current = steps[clampedStep];

  useEffect(() => {
    if (!playing || steps.length === 0) return;
    if (clampedStep >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(
      () => setStep((s) => Math.min(steps.length - 1, s + 1)),
      Math.round(950 / speed)
    );
    return () => window.clearTimeout(id);
  }, [playing, clampedStep, steps.length, speed]);

  const codeLines = code.split('\n');

  // Auto-detect integer pointer variables so we can float amber pointer tags on 3D list/string cubes!
  const pointerVars: { name: string; val: number }[] = [];
  if (current) {
    for (const v of current.vars) {
      if (v.kind === 'scalar' && v.type === 'int' && POINTER_NAMES.has(v.name)) {
        const parsed = Number(v.repr);
        if (!Number.isNaN(parsed)) pointerVars.push({ name: v.name, val: parsed });
      }
    }
  }

  const sequences: TracedVar[] = current?.vars.filter((v) => v.kind === 'sequence' && (v.items?.length ?? 0) > 0) ?? [];
  const dicts: TracedVar[] = current?.vars.filter((v) => v.kind === 'dict') ?? [];
  const sets: TracedVar[] = current?.vars.filter((v) => v.kind === 'set') ?? [];
  const scalars: TracedVar[] = current?.vars.filter((v) => v.kind === 'scalar') ?? [];

  const body = (
    <div className="rounded-2xl bg-[#090E1A] border-2 border-[#38BDF8]/40 text-white overflow-hidden shadow-xl">
      {/* Header */}
      <div className="px-4 py-2.5 bg-[#121B2E] border-b border-slate-700/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#38BDF8]">
          <Layers className="w-4 h-4 text-[#F5C518]" />
          <span>{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit fullscreen' : 'Fullscreen split view'}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                setFullscreen(false);
                onClose();
              }}
              aria-label="Close simulator"
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-200 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="p-10 flex flex-col items-center justify-center gap-3 text-center">
          <Loader2 className="w-8 h-8 text-[#F5C518] animate-spin" />
          <div className="text-sm font-bold text-slate-200">{statusMsg || 'Tracing Python execution...'}</div>
          <p className="text-xs text-slate-400">
            First run downloads Python 3 WebAssembly once; every simulation after that runs in milliseconds.
          </p>
          <button
            type="button"
            onClick={() => stopPython()}
            className="mt-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-200 hover:bg-[#B91C1C] cursor-pointer transition-colors"
          >
            Stop
          </button>
        </div>
      ) : trace && steps.length === 0 ? (
        <div className="p-6 text-sm text-rose-300 font-mono">
          {trace.error || 'No executable lines recorded.'}
        </div>
      ) : current ? (
        <div className="p-4 space-y-4">
          {/* Split or Stacked: Code + 3D Live Memory Cinema */}
          <div className={`grid gap-4 ${fullscreen ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1 lg:grid-cols-12'}`}>
            {/* Synced Active-Line Code Pane */}
            <div className="lg:col-span-5 rounded-xl bg-[#070B14] border border-slate-800 overflow-hidden">
              <div className="px-3 py-1.5 bg-[#101827] border-b border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>Stack: {current.callStack.join(' -> ')}</span>
                <span className="text-[#F5C518] font-bold">Line {current.line}</span>
              </div>
              <div className="py-2 font-mono text-xs leading-6 overflow-x-auto max-h-72 overflow-y-auto code-scroll">
                {codeLines.map((line, i) => {
                  const ln = i + 1;
                  const active = ln === current.line;
                  return (
                    <div
                      key={ln}
                      className={`flex px-2.5 transition-colors ${
                        active
                          ? 'bg-[#1D5B8A]/50 border-l-4 border-l-white text-white font-extrabold'
                          : 'border-l-4 border-l-transparent text-slate-400'
                      }`}
                    >
                      <span className="w-6 select-none text-right pr-2.5 text-slate-600">{ln}</span>
                      <span className="whitespace-pre">{line || ' '}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3D Live Memory + Variables + Stdout Cinema */}
            <div className="lg:col-span-7 rounded-xl bg-[radial-gradient(ellipse_at_top,#131D33_0%,#070B14_80%)] border border-slate-800 p-4 space-y-4">
              {/* 3D Lifting Cubes for every List / Tuple / String variable! */}
              {sequences.map((seq) => (
                <div key={seq.name} className="space-y-1.5 overflow-x-auto pb-1">
                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className="font-extrabold text-[#38BDF8]">{seq.name}</span>
                    <span className="text-slate-500">({seq.type})</span>
                    {seq.changed && (
                      <span className="px-1.5 py-0.5 rounded bg-[#F59E0B]/20 text-[#FCD34D] text-[10px] font-extrabold">
                        UPDATED
                      </span>
                    )}
                  </div>
                  <div className="inline-flex flex-col items-start min-w-max">
                    <div className="flex items-end gap-2 pt-3 pb-1">
                      {seq.items!.map((item, idx) => {
                        const pointing = pointerVars.filter((p) => p.val === idx);
                        const isPointed = pointing.length > 0;
                        return (
                          <div key={idx} className="flex flex-col items-center">
                            <div
                              className={`min-w-10 px-2.5 h-10 rounded-lg border-t-2 border-b-[5px] flex items-center justify-center font-mono text-xs font-extrabold transition-[transform,background-color] duration-200 ${
                                isPointed
                                  ? 'bg-gradient-to-b from-[#FCD34D] to-[#D97706] border-t-[#FEF3C7] border-b-[#92400E] text-[#0B1220] -translate-y-2 shadow-[0_8px_18px_rgba(245,158,11,0.45)]'
                                  : seq.changed
                                    ? 'bg-gradient-to-b from-[#34D399] to-[#059669] border-t-[#A7F3D0] border-b-[#065F46] text-[#022C22]'
                                    : 'bg-gradient-to-b from-[#64748B] to-[#334155] border-t-white/25 border-b-[#1E293B] text-white'
                              }`}
                            >
                              {item}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#67E8F9] to-[#0EA5E9]" />
                    <div className="flex items-start gap-2 mt-1">
                      {seq.items!.map((_, idx) => {
                        const pointing = pointerVars.filter((p) => p.val === idx);
                        return (
                          <div key={idx} className="min-w-10 flex flex-col items-center">
                            <span className="font-mono text-[10px] font-bold text-[#38BDF8]">{idx}</span>
                            {pointing.map((p) => (
                              <span
                                key={p.name}
                                className="mt-0.5 px-1.5 py-0.5 rounded bg-[#F59E0B] text-[#0B1220] font-mono text-[10px] font-extrabold"
                              >
                                {p.name}
                              </span>
                            ))}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {/* Dict & Set Slots */}
              {dicts.map((d) => (
                <div key={d.name} className="space-y-1.5">
                  <div className="font-mono text-xs font-extrabold text-[#A78BFA]">
                    {d.name} <span className="text-slate-500 font-normal">(dict)</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(d.entries ?? []).length === 0 ? (
                      <span className="font-mono text-xs text-slate-500">{'{ }'}</span>
                    ) : (
                      d.entries!.map(([k, v]) => (
                        <div
                          key={k}
                          className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                            d.changed
                              ? 'bg-[#4F46E5]/25 border-[#818CF8] text-indigo-100'
                              : 'bg-slate-800 border-slate-700 text-slate-200'
                          }`}
                        >
                          {k} : <span className="text-[#4ADE80]">{v}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}

              {sets.map((s) => (
                <div key={s.name} className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                  <span className="font-extrabold text-[#2DD4BF]">{s.name}:</span>
                  {(s.items ?? []).map((it) => (
                    <span key={it} className="px-2 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/50 text-teal-200 font-bold">
                      {it}
                    </span>
                  ))}
                </div>
              ))}

              {/* Scalar Variables Pills */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  Live Variables in Memory
                </div>
                <div className="flex flex-wrap gap-2">
                  {scalars.length === 0 && sequences.length === 0 && dicts.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">No variables created yet at this line.</span>
                  ) : (
                    scalars.map((v) => (
                      <div
                        key={v.name}
                        className={`px-3 py-1.5 rounded-xl font-mono text-xs border transition-colors ${
                          v.changed
                            ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#FEF3C7] shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                            : 'bg-slate-800/80 border-slate-700 text-slate-200'
                        }`}
                      >
                        <span className="font-extrabold text-[#38BDF8]">{v.name}</span>
                        <span className="text-slate-400"> = </span>
                        <span className="font-extrabold">{v.repr}</span>
                        <span className="ml-1.5 text-[10px] text-slate-400">{v.type}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Cumulative Live Console Output */}
              <div className="rounded-lg bg-[#04070D] border border-slate-800 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                  <Terminal className="w-3 h-3 text-[#4ADE80]" />
                  Console Output (up to Step {clampedStep})
                </div>
                <pre className="font-mono text-xs text-[#4ADE80] whitespace-pre-wrap min-h-5">
                  {current.stdout || '(nothing printed yet)'}
                </pre>
              </div>
            </div>
          </div>

          {/* Narration Banner */}
          <div className="rounded-xl bg-[#101827] border border-slate-700/80 border-l-4 border-l-[#22C55E] px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-100">
            <span className="text-[#4ADE80] font-extrabold mr-1.5">Step:</span>
            {current.narration}
          </div>

          {/* Playback Bar */}
          <div className="rounded-xl bg-[#111827] border border-slate-700/80 px-3 py-2 flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  if (clampedStep >= steps.length - 1) setStep(0);
                  setPlaying((p) => !p);
                }}
                aria-label={playing ? 'Pause' : 'Play'}
                className="w-8 h-8 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center cursor-pointer"
              >
                {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <button
                type="button"
                disabled={clampedStep <= 0}
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.max(0, s - 1));
                }}
                aria-label="Previous step"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={clampedStep >= steps.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStep((s) => Math.min(steps.length - 1, s + 1));
                }}
                aria-label="Next step"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setStep(0);
                }}
                aria-label="Reset"
                className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex-1 min-w-[120px] flex items-center gap-3">
              <input
                type="range"
                min={0}
                max={Math.max(0, steps.length - 1)}
                value={clampedStep}
                onChange={(e) => {
                  setPlaying(false);
                  setStep(Number(e.target.value));
                }}
                aria-label="Trace step scrubber"
                className="w-full accent-[#22C55E] cursor-pointer"
              />
              <span className="font-mono text-xs font-extrabold text-slate-300 whitespace-nowrap">
                {clampedStep} / {Math.max(0, steps.length - 1)}
              </span>
            </div>

            <select
              value={speed}
              onChange={(e) => setSpeed(Number(e.target.value))}
              aria-label="Speed"
              className="px-2 py-1 rounded-lg bg-slate-800 border border-slate-700 font-mono text-xs font-bold text-slate-200 cursor-pointer"
            >
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={4}>4x</option>
            </select>
          </div>
        </div>
      ) : null}
    </div>
  );

  if (fullscreen) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#050811]/95 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
      >
        <div className="max-w-7xl mx-auto">{body}</div>
      </div>
    );
  }

  return body;
}
