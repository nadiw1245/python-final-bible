import { useState } from 'react';
import { Play, RotateCcw, Terminal, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { runPythonCode, type PythonRunResult } from '../lib/pyodideRunner';

interface CodeRunnerBoxProps {
  title?: string;
  initialCode: string;
  sampleInputs?: string[];
  expectedOutput?: string;
  compact?: boolean;
  onRunSuccess?: () => void;
}

export function CodeRunnerBox({
  title = 'Interactive Python 3 Runner',
  initialCode,
  sampleInputs,
  expectedOutput,
  compact = false,
  onRunSuccess,
}: CodeRunnerBoxProps) {
  const [code, setCode] = useState(initialCode);
  const [stdinText, setStdinText] = useState((sampleInputs ?? []).join('\n'));
  const [running, setRunning] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [result, setResult] = useState<PythonRunResult | null>(null);

  const needsInput = code.includes('input(') || (sampleInputs && sampleInputs.length > 0);

  async function handleRun() {
    setRunning(true);
    setStatusMsg('Starting Python 3...');
    const lines = stdinText
      .split('\n')
      .map((l) => l.replace(/\r$/, ''))
      .filter((_, idx, arr) => !(idx === arr.length - 1 && arr[idx] === ''));

    const res = await runPythonCode(code, lines, (s) => setStatusMsg(s));
    setResult(res);
    setRunning(false);
    setStatusMsg('');
    if (res.ok) {
      onRunSuccess?.();
    }
  }

  function handleReset() {
    setCode(initialCode);
    setStdinText((sampleInputs ?? []).join('\n'));
    setResult(null);
  }

  const lineCount = Math.max(compact ? 5 : 8, code.split('\n').length + 1);

  return (
    <div className="rounded-2xl border-2 border-[#CBD5E1] bg-[#0F172A] text-white overflow-hidden shadow-sm">
      {/* Header toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#1E293B] border-b border-[#334155]">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
          <Terminal className="w-4 h-4 text-[#F5C518]" />
          <span>{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-[#334155] text-slate-200 hover:bg-[#475569] cursor-pointer transition-colors"
            title="Reset code to starter"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            disabled={running}
            onClick={handleRun}
            className="btn-quest btn-quest-emerald px-3.5 py-1.5 text-xs rounded-xl"
          >
            {running ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            {running ? 'Running...' : 'Run Python'}
          </button>
        </div>
      </div>

      {/* Code Editor */}
      <div className="relative bg-[#0F172A]">
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          rows={Math.min(lineCount, 22)}
          aria-label={title}
          className="code-editor code-scroll w-full bg-[#0F172A] text-[#E2E8F0] p-4 text-[13.5px] leading-6 focus:outline-none resize-y"
        />
      </div>

      {/* Optional Stdin Input Queue */}
      {needsInput && (
        <div className="px-4 py-3 bg-[#172235] border-t border-[#293548]">
          <label className="block text-xs font-bold text-[#93C5FD] mb-1.5">
            Sample input() lines (one value per line, fed automatically when Run Python executes):
          </label>
          <textarea
            value={stdinText}
            onChange={(e) => setStdinText(e.target.value)}
            rows={Math.max(2, Math.min(5, (sampleInputs?.length ?? 2)))}
            spellCheck={false}
            placeholder="Type sample inputs here, one per line..."
            className="code-editor w-full rounded-xl bg-[#0F172A] border border-[#334155] px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-[#60A5FA]"
          />
        </div>
      )}

      {/* Status / Live Output */}
      {(running || result) && (
        <div className="border-t border-[#334155] bg-[#0B1120] p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase">
              {running ? (
                <span className="text-[#F5C518]">{statusMsg}</span>
              ) : result?.ok ? (
                <span className="inline-flex items-center gap-1.5 text-[#4ADE80]">
                  <CheckCircle2 className="w-4 h-4" />
                  OUTPUT ({result.durationMs} ms)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-[#F87171]">
                  <AlertTriangle className="w-4 h-4" />
                  TRACEBACK / ERROR
                </span>
              )}
            </div>
          </div>

          {!running && result && (
            <pre className="code-scroll overflow-x-auto text-[13px] leading-6 whitespace-pre-wrap font-mono">
              {result.stdout && <span className="text-[#F8FAFC]">{result.stdout}</span>}
              {result.stderr && <span className="text-[#FCA5A5]">{result.stderr}</span>}
              {!result.stdout && !result.stderr && (
                <span className="text-slate-400 italic">(Program finished with no printed output.)</span>
              )}
            </pre>
          )}
        </div>
      )}

      {/* Expected Book Output Preview (before running) */}
      {!running && !result && expectedOutput && (
        <div className="border-t border-[#334155] bg-[#0B1120] px-4 py-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">
            Book Reference Output (Click Run Python to execute live)
          </div>
          <pre className="code-scroll overflow-x-auto text-[13px] leading-6 text-slate-300 font-mono whitespace-pre-wrap">
            {expectedOutput}
          </pre>
        </div>
      )}
    </div>
  );
}
