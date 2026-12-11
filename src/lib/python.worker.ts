/**
 * The site's Python: Pyodide (CPython 3.12 compiled to WebAssembly), running in a Web
 * Worker so that a slow or endless program never freezes the page. pyodideRunner.ts
 * starts this worker, sends it programs, and ends it when a program runs too long.
 */
import runScript from './python/run_user_code.py?raw';
import traceScript from './python/trace_user_code.py?raw';
import type { RunRequest, WorkerMessage } from './pythonProtocol';

const PYODIDE_CDN = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
// VITE_PYODIDE_INDEX_URL can point at a self-hosted copy of the same Pyodide files.
const INDEX_URL = new URL(import.meta.env.VITE_PYODIDE_INDEX_URL || PYODIDE_CDN, self.location.href).href;

const NEEDS_PACKAGES = /^\s*(import|from)\s+(numpy|pandas)\b/m;
const JOB_GLOBALS = ['__user_code__', '__user_stdin__', '__post_stdout__', '__post_steps__'];

interface PyProxy {
  toJs(): unknown;
  destroy(): void;
}

interface Pyodide {
  globals: { set(name: string, value: unknown): void; delete(name: string): void };
  runPythonAsync(code: string): Promise<unknown>;
  loadPackagesFromImports(code: string): Promise<unknown>;
}

// This file runs in a worker, but the project is typed for the page (DOM),
// so describe the little of the worker scope that is used here.
const scope = self as unknown as {
  postMessage(message: WorkerMessage): void;
  addEventListener(type: 'message', listener: (event: MessageEvent<RunRequest>) => void): void;
};
const post = (message: WorkerMessage) => scope.postMessage(message);

let python: Promise<Pyodide> | null = null;

function loadPython(id: number): Promise<Pyodide> {
  if (!python) {
    post({ type: 'status', id, text: 'Loading Python 3 (the first run takes a few seconds)...' });
    python = (async () => {
      let loader: { loadPyodide(options: { indexURL: string }): Promise<Pyodide> };
      try {
        loader = await import(/* @vite-ignore */ `${INDEX_URL}pyodide.mjs`);
      } catch {
        throw new Error(
          'Could not download Python (from cdn.jsdelivr.net). Check your internet connection, then press Run again.'
        );
      }
      return loader.loadPyodide({ indexURL: INDEX_URL });
    })();
    python.catch(() => {
      python = null; // the next run tries again
    });
  }
  return python;
}

async function run({ id, kind, code, stdin }: RunRequest) {
  let py: Pyodide | null = null;
  try {
    py = await loadPython(id);
    if (NEEDS_PACKAGES.test(code)) {
      post({ type: 'status', id, text: 'Loading NumPy / pandas (first time only)...' });
      try {
        await py.loadPackagesFromImports(code);
      } catch {
        // The program's own import line will then report the problem.
      }
    }
    py.globals.set('__user_code__', code);
    py.globals.set('__user_stdin__', stdin);
    py.globals.set('__post_stdout__', (text: string) => post({ type: 'stdout', id, text }));
    py.globals.set('__post_steps__', (json: string) => post({ type: 'steps', id, json }));
    post({ type: 'started', id });

    const value = await py.runPythonAsync(kind === 'run' ? runScript : traceScript);
    if (kind === 'trace') {
      post({ type: 'done', id, result: { kind, json: String(value) } });
    } else {
      const tuple = value as PyProxy;
      const [ok, stdout, stderr] = tuple.toJs() as [boolean, string, string];
      tuple.destroy();
      post({ type: 'done', id, result: { kind, ok, stdout, stderr } });
    }
  } catch (err) {
    post({ type: 'failed', id, message: err instanceof Error ? err.message : String(err) });
  } finally {
    for (const name of JOB_GLOBALS) {
      try {
        py?.globals.delete(name);
      } catch {
        // not set: nothing to clean up
      }
    }
  }
}

// One program at a time, in the order they arrive.
let queue: Promise<void> = Promise.resolve();
scope.addEventListener('message', (event) => {
  const request = event.data;
  queue = queue.then(() => run(request));
});
