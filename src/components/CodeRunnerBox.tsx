import { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Play,
  RotateCcw,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  ShieldCheck,
  Layers,
  Square,
} from 'lucide-react';
import { runPythonCode, stopPython, type PythonRunResult } from '../lib/pyodideRunner';
import { playCorrectChime, playWrongChime } from '../lib/soundEffects';
import { PythonStepSimulator } from './PythonStepSimulator';

interface CodeRunnerBoxProps {
  title?: string;
  initialCode: string;
  sampleInputs?: string[];
  expectedOutput?: string;
  testCode?: string;
  /** XP shown in the banner when the auto-grader passes. */
  passXp?: number;
  compact?: boolean;
  onRunSuccess?: () => void;
  onGradePass?: () => void;
}

export function CodeRunnerBox({
  title = 'Interactive Python 3 Studio',
  initialCode,
  sampleInputs,
  expectedOutput,
  testCode,
  passXp = 40,
  compact = false,
  onRunSuccess,
  onGradePass,
}: CodeRunnerBoxProps) {
  const [code, setCode] = useState(initialCode);
  const [stdinText, setStdinText] = useState((sampleInputs ?? []).join('\n'));
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [liveOutput, setLiveOutput] = useState('');
  const [result, setResult] = useState<PythonRunResult | null>(null);
  const [gradeStatus, setGradeStatus] = useState<'idle' | 'passed' | 'failed'>('idle');
  const [simOpen, setSimOpen] = useState(false);

  const needsInput = code.includes('input(') || (sampleInputs && sampleInputs.length > 0);

  function parseStdin(): string[] {
    return stdinText
      .split('\n')
      .map((l) => l.replace(/\r$/, ''))
      .filter((_, idx, arr) => !(idx === arr.length - 1 && arr[idx] === ''));
  }

  async function handleRun(withGrader = false) {
    setRunning(true);
    setGradeStatus('idle');
    setLiveOutput('');
    setStatusMsg(withGrader ? 'Running automated unit tests...' : 'Starting Python 3...');

    const payload = withGrader && testCode ? `${code}\n\n# --- Automated Unit Tests ---\n${testCode}` : code;
    const res = await runPythonCode(payload, parseStdin(), (s) => setStatusMsg(s), setLiveOutput);
    setResult(res);
    setRunning(false);
    setStatusMsg('');
    setLiveOutput('');

    if (withGrader && testCode) {
      if (res.ok) {
        setGradeStatus('passed');
        playCorrectChime();
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 } });
        onGradePass?.();
      } else {
        setGradeStatus('failed');
        playWrongChime();
      }
    } else if (res.ok) {
      onRunSuccess?.();
    }
  }

  function handleReset() {
    setCode(initialCode);
    setStdinText((sampleInputs ?? []).join('\n'));
    setResult(null);
    setGradeStatus('idle');
  }

  const lineCount = Math.max(compact ? 5 : 8, code.split('\n').length + 1);

  return (
    <div className="rounded-2xl border border-slate-700/80 bg-[#0B1220] text-white overflow-hidden shadow-md">
      {/* Studio Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#141E33] border-b border-slate-700/80">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
          <Terminal className="w-4 h-4 text-[#F5C518]" />
          <span>{title}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 text-slate-200 hover:bg-slate-700 cursor-pointer transition-colors"
            title="Reset code to starter"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            disabled={running}
            onClick={() => setSimOpen((s) => !s)}
            className="btn-quest btn-quest-gold px-3.5 py-1.5 text-xs rounded-xl"
            title="Step through this Python code visually line by line"
          >
            <Layers className="w-3.5 h-3.5" />
            {simOpen ? 'Hide Sim' : 'Simulate'}
          </button>
          {running ? (
            <button
              type="button"
              onClick={() => stopPython()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#B91C1C] text-white hover:bg-[#DC2626] cursor-pointer transition-colors"
              title="Stop the program that is running"
            >
              <Square className="w-3 h-3 fill-current" />
              Stop
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleRun(false)}
              className="btn-quest btn-quest-cobalt px-3.5 py-1.5 text-xs rounded-xl"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Run Python
            </button>
          )}
          {testCode && (
            <button
              type="button"
              disabled={running}
              onClick={() => handleRun(true)}
              className="btn-quest btn-quest-emerald px-3.5 py-1.5 text-xs rounded-xl"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Run &amp; Auto-Grade
            </button>
          )}
        </div>
      </div>

      {/* Editor */}
      <div className="relative bg-[#0B1220]">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          rows={Math.min(lineCount, 22)}
          aria-label={title}
          className="code-editor code-scroll w-full bg-[#0B1220] text-[#E2E8F0] p-4 text-[13.5px] leading-6 focus:outline-none resize-y"
        />
      </div>

      {/* Stdin Queue */}
      {needsInput && (
        <div className="px-4 py-3 bg-[#111A2E] border-t border-slate-800">
          <label className="block text-xs font-bold text-[#93C5FD] mb-1.5">
            Sample input() queue (one value per line):
          </label>
          <textarea
            value={stdinText}
            onChange={(e) => setStdinText(e.target.value)}
            rows={Math.max(2, Math.min(5, sampleInputs?.length ?? 2))}
            spellCheck={false}
            placeholder="Type sample inputs here, one per line..."
            className="code-editor w-full rounded-xl bg-[#0B1220] border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-[#60A5FA]"
          />
        </div>
      )}

      {/* Auto-Grader Pass Banner */}
      {gradeStatus === 'passed' && (
        <div className="px-4 py-3 bg-[#14532D] border-t border-[#22C55E] flex items-center gap-2.5 text-sm font-extrabold text-[#DCFCE7]">
          <ShieldCheck className="w-5 h-5 text-[#4ADE80] shrink-0" />
          Automated Test Suite Passed! (+{passXp} XP awarded)
        </div>
      )}

      {/* Live Output */}
      {(running || result) && (
        <div className="border-t border-slate-800 bg-[#070B14] p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase">
              {running ? (
                <span className="inline-flex items-center gap-1.5 text-[#F5C518]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  {statusMsg}
                </span>
              ) : result?.ok ? (
                <span className="inline-flex items-center gap-1.5 text-[#4ADE80]">
                  <CheckCircle2 className="w-4 h-4" />
                  OUTPUT ({result.durationMs} ms)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#F87171]">
                  <AlertTriangle className="w-4 h-4" />
                  {gradeStatus === 'failed' ? 'UNIT TEST FAILED (READ TRACEBACK BOTTOM-UP)' : 'TRACEBACK / ERROR'}
                </span>
              )}
            </div>
          </div>

          {running && liveOutput && (
            <pre className="code-scroll overflow-x-auto max-h-96 overflow-y-auto text-[13px] leading-6 whitespace-pre-wrap font-mono text-[#F8FAFC]">
              {liveOutput}
            </pre>
          )}

          {!running && result && (
            <pre className="code-scroll overflow-x-auto max-h-[32rem] overflow-y-auto text-[13px] leading-6 whitespace-pre-wrap font-mono">
              {result.stdout && <span className="text-[#F8FAFC]">{result.stdout}</span>}
              {result.stderr && <span className="text-[#FCA5A5]">{result.stderr}</span>}
              {!result.stdout && !result.stderr && (
                <span className="text-slate-400 italic">(Program finished with no printed output.)</span>
              )}
            </pre>
          )}
        </div>
      )}

      {/* Live Step-by-Step Execution Simulator Drawer */}
      {simOpen && (
        <div className="p-3 bg-[#060912] border-t border-slate-800">
          <PythonStepSimulator
            code={code}
            stdinLines={parseStdin()}
            title={`Step-by-Step Trace: ${title}`}
            onClose={() => setSimOpen(false)}
          />
        </div>
      )}

      {/* Expected Book Output Preview */}
      {!running && !result && expectedOutput && (
        <div className="border-t border-slate-800 bg-[#070B14] px-4 py-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Reference Output (Click Run Python{testCode ? ' or Run & Auto-Grade' : ''} to execute live)
          </div>
          <pre className="code-scroll overflow-x-auto text-[13px] leading-6 text-slate-300 font-mono whitespace-pre-wrap">
            {expectedOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
