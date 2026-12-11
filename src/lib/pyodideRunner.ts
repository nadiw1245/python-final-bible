/**
 * Runs student code in Python 3 (Pyodide) inside a Web Worker (python.worker.ts).
 *
 * The page never waits on Python directly, so it stays responsive. A program that
 * runs longer than RUN_TIME_LIMIT_MS, or that the student stops, is ended by
 * throwing the worker away; the next run starts a fresh one.
 */
import type { RunKind, RunRequest, WorkerMessage, WorkerResult } from './pythonProtocol';

export interface PythonRunResult {
  stdout: string;
  stderr: string;
  durationMs: number;
  ok: boolean;
}

export interface TracedVar {
  name: string;
  type: string;
  repr: string;
  kind: 'scalar' | 'sequence' | 'dict' | 'set';
  items?: string[];
  entries?: [string, string][];
  changed: boolean;
}

export interface TraceStep {
  stepIndex: number;
  line: number;
  sourceLine: string;
  event: 'line' | 'call' | 'return' | 'exception';
  funcName: string;
  callStack: string[];
  vars: TracedVar[];
  stdout: string;
  narration: string;
}

export interface PythonTraceResult {
  ok: boolean;
  steps: TraceStep[];
  error?: string;
  truncated?: boolean;
  durationMs: number;
}

/** How long a program may run before it is stopped (loading time is not counted). */
export const RUN_TIME_LIMIT_MS = 15_000;

type StopReason = 'time limit' | 'stopped by you';

type Outcome =
  | { kind: 'done'; result: WorkerResult }
  | { kind: 'failed'; message: string }
  | { kind: 'stopped'; reason: StopReason };

interface Job {
  request: RunRequest;
  queuedAt: number;
  startedAt?: number;
  stdout: string;
  stepsJson?: string;
  onStatus?: (status: string) => void;
  onOutput?: (stdout: string) => void;
  limitTimer?: ReturnType<typeof setTimeout>;
  outputTimer?: ReturnType<typeof setTimeout>;
  settle: (outcome: Outcome) => void;
}

let worker: Worker | null = null;
let nextId = 1;
const jobs = new Map<number, Job>();

function getWorker(): Worker {
  if (!worker) {
    const created = new Worker(new URL('./python.worker.ts', import.meta.url), { type: 'module' });
    created.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
      if (worker === created) handleMessage(event.data); // ignore a replaced worker's last words
    });
    created.addEventListener('error', (event) => {
      // The worker itself could not start (or crashed): fail what it was given.
      event.preventDefault();
      if (worker !== created) return;
      worker = null;
      created.terminate();
      for (const job of [...jobs.values()]) {
        finish(job, { kind: 'failed', message: `Python could not start in this browser. ${event.message ?? ''}`.trim() });
      }
    });
    worker = created;
  }
  return worker;
}

function handleMessage(message: WorkerMessage) {
  const job = jobs.get(message.id);
  if (!job) return; // a job that was already stopped
  switch (message.type) {
    case 'status':
      job.onStatus?.(message.text);
      break;
    case 'started':
      job.startedAt = performance.now();
      job.onStatus?.(job.request.kind === 'run' ? 'Running Python...' : 'Tracing execution line by line...');
      job.limitTimer = setTimeout(() => stopRunningJobs('time limit'), RUN_TIME_LIMIT_MS);
      break;
    case 'stdout':
      job.stdout += message.text;
      // Show new output at most 10 times a second.
      job.outputTimer ??= setTimeout(() => {
        job.outputTimer = undefined;
        job.onOutput?.(job.stdout);
      }, 100);
      break;
    case 'steps':
      job.stepsJson = message.json;
      break;
    case 'done':
      finish(job, { kind: 'done', result: message.result });
      break;
    case 'failed':
      finish(job, { kind: 'failed', message: message.message });
      // After a fatal error the interpreter cannot be used again: start a fresh one.
      if (/fatal error/i.test(message.message)) replaceWorker();
      break;
  }
}

function finish(job: Job, outcome: Outcome) {
  clearTimeout(job.limitTimer);
  clearTimeout(job.outputTimer);
  jobs.delete(job.request.id);
  job.settle(outcome);
}

/** Throws the worker away; programs still waiting their turn move to a fresh one. */
function replaceWorker() {
  worker?.terminate();
  worker = null;
  if (jobs.size > 0) {
    const fresh = getWorker();
    for (const job of jobs.values()) fresh.postMessage(job.request);
  }
}

/** Ends the program that has run past the time limit; programs waiting their turn still run. */
function stopRunningJobs(reason: StopReason) {
  for (const job of [...jobs.values()]) {
    if (job.startedAt !== undefined) finish(job, { kind: 'stopped', reason });
  }
  replaceWorker();
}

/** Stop button: ends everything Python is doing, including a first download in progress. */
export function stopPython() {
  if (jobs.size === 0) return;
  for (const job of [...jobs.values()]) finish(job, { kind: 'stopped', reason: 'stopped by you' });
  replaceWorker();
}

function submit(
  kind: RunKind,
  code: string,
  stdin: string[],
  onStatus?: (status: string) => void,
  onOutput?: (stdout: string) => void
): Promise<{ job: Job; outcome: Outcome }> {
  return new Promise((resolve) => {
    const request: RunRequest = { type: 'run', id: nextId++, kind, code, stdin: stdin.map(String) };
    const job: Job = {
      request,
      queuedAt: performance.now(),
      stdout: '',
      onStatus,
      onOutput,
      settle: (outcome) => resolve({ job, outcome }),
    };
    jobs.set(request.id, job);
    try {
      getWorker().postMessage(request);
    } catch (err) {
      finish(job, { kind: 'failed', message: err instanceof Error ? err.message : String(err) });
    }
  });
}

function elapsed(job: Job) {
  return Math.round(performance.now() - (job.startedAt ?? job.queuedAt));
}

function stopMessage(reason: StopReason) {
  return reason === 'time limit'
    ? `Stopped after ${RUN_TIME_LIMIT_MS / 1000} seconds: the program was still running. ` +
        'Is there a loop that never ends? (Python restarts automatically for the next run.)'
    : 'Stopped: you pressed Stop.';
}

export async function runPythonCode(
  code: string,
  stdinLines: string[] = [],
  onStatus?: (status: string) => void,
  onOutput?: (stdout: string) => void
): Promise<PythonRunResult> {
  const { job, outcome } = await submit('run', code, stdinLines, onStatus, onOutput);
  const durationMs = elapsed(job);
  if (outcome.kind === 'done' && outcome.result.kind === 'run') {
    const { ok, stdout, stderr } = outcome.result;
    return { ok, stdout, stderr, durationMs };
  }
  if (outcome.kind === 'stopped') {
    const gap = job.stdout && !job.stdout.endsWith('\n') ? '\n' : '';
    return { ok: false, stdout: job.stdout, stderr: `${gap}${stopMessage(outcome.reason)}\n`, durationMs };
  }
  return { ok: false, stdout: '', stderr: outcome.kind === 'failed' ? outcome.message : 'Unexpected result.', durationMs };
}

export async function tracePythonExecution(
  code: string,
  stdinLines: string[] = [],
  onStatus?: (status: string) => void
): Promise<PythonTraceResult> {
  const { job, outcome } = await submit('trace', code, stdinLines, onStatus);
  const durationMs = elapsed(job);
  if (outcome.kind === 'done' && outcome.result.kind === 'trace') {
    return { ...(JSON.parse(outcome.result.json) as Omit<PythonTraceResult, 'durationMs'>), durationMs };
  }
  if (outcome.kind === 'stopped') {
    const error = stopMessage(outcome.reason);
    const steps: TraceStep[] = job.stepsJson ? JSON.parse(job.stepsJson) : [];
    const last = steps.at(-1);
    if (last) {
      steps.push({ ...last, stepIndex: steps.length, event: 'exception', narration: error });
    }
    return { ok: false, steps, error, truncated: steps.length > 0, durationMs };
  }
  return { ok: false, steps: [], error: outcome.kind === 'failed' ? outcome.message : 'Unexpected result.', durationMs };
}
