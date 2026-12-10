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

type PyodideInterface = {
  globals: {
    set: (key: string, value: unknown) => void;
    delete: (key: string) => void;
  };
  runPythonAsync: (code: string) => Promise<unknown>;
  loadPackagesFromImports: (code: string) => Promise<unknown>;
};

/** Loads scientific packages (numpy, pandas...) that the code imports, on first use. */
async function loadImportedPackages(py: PyodideInterface, code: string, onStatus?: (status: string) => void) {
  if (!/^\s*(import|from)\s+(numpy|pandas)\b/m.test(code)) return;
  onStatus?.('Loading NumPy / pandas (first time only)...');
  try {
    await py.loadPackagesFromImports(code);
  } catch {
    // Fall through: the import error will be shown in the program output.
  }
}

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
    await loadImportedPackages(py, code, onStatus);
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

export async function tracePythonExecution(
  code: string,
  stdinLines: string[] = [],
  onStatus?: (status: string) => void
): Promise<PythonTraceResult> {
  const start = performance.now();
  try {
    const py = await ensurePyodideLoaded(onStatus);
    await loadImportedPackages(py, code, onStatus);
    onStatus?.('Tracing execution line by line...');

    py.globals.set('__trace_code__', code);
    py.globals.set('__trace_stdin__', stdinLines);

    const tracerScript = `
import sys, io, builtins, json, types

_MAX_STEPS = 140
_src_lines = __trace_code__.splitlines()
_stdout_buf = io.StringIO()
_old_stdout, _old_stderr = sys.stdout, sys.stderr
_old_input = builtins.input
_inputs = list(__trace_stdin__)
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
    raise EOFError("Add sample input lines above to trace input() calls.")

_steps = []
_prev_reprs = {}
_truncated = False
_error_msg = None

def _is_user_val(k, v):
    if k.startswith("__") and k.endswith("__"):
        return False
    if isinstance(v, (types.ModuleType, types.FunctionType, types.BuiltinFunctionType, type)):
        return False
    return True

def _serialize_vars(frame_locals):
    global _prev_reprs
    out = []
    curr_reprs = {}
    for k, v in frame_locals.items():
        if not _is_user_val(k, v):
            continue
        try:
            r = repr(v)
        except Exception:
            r = "<object>"
        if len(r) > 64:
            r = r[:61] + "..."
        curr_reprs[k] = r
        changed = (k not in _prev_reprs) or (_prev_reprs[k] != r)
        tname = type(v).__name__
        entry = {"name": k, "type": tname, "repr": r, "kind": "scalar", "changed": changed}
        if isinstance(v, (list, tuple)) and len(v) <= 14:
            entry["kind"] = "sequence"
            entry["items"] = [repr(x) if isinstance(x, str) else str(x) for x in v]
        elif isinstance(v, str) and 1 <= len(v) <= 14:
            entry["kind"] = "sequence"
            entry["items"] = list(v)
        elif isinstance(v, dict) and len(v) <= 12:
            entry["kind"] = "dict"
            entry["entries"] = [[str(dk), str(dv)] for dk, dv in list(v.items())[:12]]
        elif isinstance(v, set) and len(v) <= 12:
            entry["kind"] = "set"
            entry["items"] = [str(x) for x in list(v)[:12]]
        out.append(entry)
    _prev_reprs = curr_reprs
    return out

def _build_stack(frame):
    stack = []
    f = frame
    while f is not None:
        if f.f_code.co_filename == "<pybible>":
            stack.append(f.f_code.co_name)
        f = f.f_back
    stack.reverse()
    return stack

def _record(frame, event, arg):
    global _truncated
    if frame.f_code.co_filename != "<pybible>":
        return _record
    if len(_steps) >= _MAX_STEPS:
        _truncated = True
        sys.settrace(None)
        return None
    lineno = frame.f_lineno
    src = _src_lines[lineno - 1].strip() if 1 <= lineno <= len(_src_lines) else ""
    vars_list = _serialize_vars(frame.f_locals)
    changed = [v for v in vars_list if v["changed"]]
    if event == "call" and frame.f_code.co_name != "<module>":
        narr = f"Call {frame.f_code.co_name}() at line {lineno}"
    elif event == "return":
        if frame.f_code.co_name == "<module>":
            narr = f"Finished execution (stdout has {len(_stdout_buf.getvalue().splitlines())} lines)"
        else:
            narr = f"Return {repr(arg)} from {frame.f_code.co_name}()"
    elif event == "exception":
        narr = f"Exception raised at line {lineno}: {arg[0].__name__}: {arg[1]}"
    else:
        if changed:
            summary = ", ".join(f"{v['name']} = {v['repr']}" for v in changed[:3])
            narr = f"Line {lineno}: Executing '{src}'  |  Updated: {summary}"
        else:
            narr = f"Line {lineno}: Executing '{src}'"
    _steps.append({
        "stepIndex": len(_steps),
        "line": lineno,
        "sourceLine": src,
        "event": event,
        "funcName": frame.f_code.co_name,
        "callStack": _build_stack(frame),
        "vars": vars_list,
        "stdout": _stdout_buf.getvalue(),
        "narration": narr,
    })
    return _record

sys.stdout = _stdout_buf
sys.stderr = _stdout_buf
builtins.input = _mock_input

_ns = {"__name__": "__main__"}
try:
    _compiled = compile(__trace_code__, "<pybible>", "exec")
    sys.settrace(_record)
    exec(_compiled, _ns)
except Exception as e:
    _error_msg = f"{type(e).__name__}: {e}"
finally:
    sys.settrace(None)
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr
    builtins.input = _old_input

# Capture final settled variable state cleanly
_final_vars = _serialize_vars(_ns)
if _steps:
    _steps.append({
        "stepIndex": len(_steps),
        "line": _steps[-1]["line"],
        "sourceLine": _steps[-1]["sourceLine"],
        "event": "return" if _error_msg is None else "exception",
        "funcName": "<module>",
        "callStack": ["<module>"],
        "vars": _final_vars,
        "stdout": _stdout_buf.getvalue(),
        "narration": ("Done! Final program state & output shown." if _error_msg is None else f"Stopped with {_error_msg}"),
    })

json.dumps({
    "ok": _error_msg is None,
    "steps": _steps,
    "error": _error_msg,
    "truncated": _truncated,
})
`;

    const rawJson = String(await py.runPythonAsync(tracerScript));
    py.globals.delete('__trace_code__');
    py.globals.delete('__trace_stdin__');

    const parsed = JSON.parse(rawJson) as Omit<PythonTraceResult, 'durationMs'>;
    return {
      ...parsed,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      ok: false,
      steps: [],
      error: err instanceof Error ? err.message : String(err),
      durationMs: Math.round(performance.now() - start),
    };
  }
}
