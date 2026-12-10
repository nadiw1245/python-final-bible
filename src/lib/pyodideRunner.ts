export interface PythonRunResult {
  stdout: string;
  stderr: string;
  durationMs: number;
  ok: boolean;
}

type PyodideInterface = {
  globals: {
    set: (key: string, value: unknown) => void;
    delete: (key: string) => void;
  };
  runPythonAsync: (code: string) => Promise<unknown>;
};

declare global {
  interface Window {
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideInterface>;
  }
}

const PYODIDE_INDEX_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

let pyodideInstance: PyodideInterface | null = null;
let pyodidePromise: Promise<PyodideInterface> | null = null;

function injectPyodideScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Pyodide requires a browser environment.'));
  }
  if (window.loadPyodide) return Promise.resolve();

  const existing = document.querySelector<HTMLScriptElement>(`script[src="${PYODIDE_SCRIPT_URL}"]`);
  if (existing) {
    return new Promise((resolve, reject) => {
      if (window.loadPyodide) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide runtime.')), { once: true });
    });
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = PYODIDE_SCRIPT_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Could not download Pyodide runtime from CDN. Check internet connection.'));
    document.head.appendChild(script);
  });
}

export async function ensurePyodideLoaded(onStatus?: (status: string) => void): Promise<PyodideInterface> {
  if (pyodideInstance) return pyodideInstance;
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      onStatus?.('Downloading Python 3 WebAssembly runtime (first run only)...');
      await injectPyodideScript();
      if (!window.loadPyodide) {
        throw new Error('Pyodide loader did not initialize.');
      }
      onStatus?.('Booting Python 3 interpreter...');
      const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      pyodideInstance = py;
      return py;
    })().catch((err) => {
      pyodidePromise = null;
      throw err;
    });
  }
  return pyodidePromise;
}

export function isPyodideReady(): boolean {
  return pyodideInstance !== null;
}

export async function runPythonCode(
  code: string,
  stdinLines: string[] = [],
  onStatus?: (status: string) => void
): Promise<PythonRunResult> {
  const start = performance.now();
  try {
    const py = await ensurePyodideLoaded(onStatus);
    onStatus?.('Running Python...');

    py.globals.set('__user_code__', code);
    py.globals.set('__user_stdin__', stdinLines);

    const runnerScript = `
import sys, io, builtins, traceback

_stdout_buf = io.StringIO()
_stderr_buf = io.StringIO()
_old_stdout, _old_stderr = sys.stdout, sys.stderr
_old_input = builtins.input
_inputs = list(__user_stdin__)
_input_idx = 0

def _mock_input(prompt=""):
    global _input_idx
    if prompt:
        _stdout_buf.write(str(prompt))
    if _input_idx < len(_inputs):
        val = str(_inputs[_input_idx])
        _input_idx += 1
        _stdout_buf.write(val + "\\n")
        return val
    raise EOFError("No more sample input lines left! Add more lines in the Input box above.")

sys.stdout = _stdout_buf
sys.stderr = _stderr_buf
builtins.input = _mock_input

_ok = True
try:
    _ns = {"__name__": "__main__"}
    exec(compile(__user_code__, "<pybible>", "exec"), _ns)
except Exception:
    _ok = False
    traceback.print_exc(file=_stderr_buf)
finally:
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr
    builtins.input = _old_input

(_ok, _stdout_buf.getvalue(), _stderr_buf.getvalue())
`;

    const rawResult = (await py.runPythonAsync(runnerScript)) as { toJs?: () => [boolean, string, string] };
    const [ok, stdout, stderr] =
      typeof rawResult?.toJs === 'function' ? rawResult.toJs() : [true, '', ''];

    py.globals.delete('__user_code__');
    py.globals.delete('__user_stdin__');

    return {
      ok: Boolean(ok),
      stdout: String(stdout ?? ''),
      stderr: String(stderr ?? ''),
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      ok: false,
      stdout: '',
      stderr: err instanceof Error ? err.message : String(err),
      durationMs: Math.round(performance.now() - start),
    };
  }
}
