# Records a program's execution line by line for the Step Simulator
# (Pyodide, inside a Web Worker).
#
# The caller sets __user_code__ and __user_stdin__ (as in run_user_code.py), and
# optionally __post_steps__: called once with the steps (JSON) when recording stops
# after _MAX_STEPS, so the page still has them if the rest of the program never ends.
# The value of the last line is a JSON string: {"ok", "steps", "error", "truncated"}.
import ast
import builtins
import inspect
import io
import json
import sys
import types
import warnings

warnings.filterwarnings(
    "ignore", message=r"\s*Pyarrow will become a required dependency", category=DeprecationWarning
)

_MAX_STEPS = 140
_OUTPUT_LIMIT = 200_000
_src_lines = __user_code__.splitlines()


class _OutputLimitReached(BaseException):
    """A BaseException, so `except Exception` in student code cannot swallow it."""


class _Capture(io.StringIO):
    def write(self, text):
        room = _OUTPUT_LIMIT - self.tell()
        if len(text) > room:
            super().write(text[: max(room, 0)])
            raise _OutputLimitReached()
        return super().write(text)


class _AwaitTopLevelAsyncioRun(ast.NodeTransformer):
    """Turn `asyncio.run(x)` outside any function into `await x` (see run_user_code.py)."""

    def _leave_alone(self, node):
        return node

    visit_FunctionDef = visit_AsyncFunctionDef = visit_Lambda = _leave_alone
    visit_ClassDef = visit_GeneratorExp = _leave_alone

    def visit_Call(self, node):
        self.generic_visit(node)
        func = node.func
        if (isinstance(func, ast.Attribute) and func.attr == "run" and isinstance(func.value, ast.Name)
                and func.value.id == "asyncio" and len(node.args) == 1):
            return ast.copy_location(ast.Await(value=node.args[0]), node)
        return node


def _compile_program(source):
    tree = _AwaitTopLevelAsyncioRun().visit(ast.parse(source, "<pybible>"))
    ast.fix_missing_locations(tree)
    return compile(tree, "<pybible>", "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)


_stdout_buf = _Capture()
_old_stdout, _old_stderr = sys.stdout, sys.stderr
_old_input = builtins.input
_inputs = [str(line) for line in __user_stdin__]
_input_idx = 0


def _mock_input(prompt=""):
    global _input_idx
    if prompt:
        _stdout_buf.write(str(prompt))
    if _input_idx < len(_inputs):
        val = _inputs[_input_idx]
        _input_idx += 1
        _stdout_buf.write(val + "\n")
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
        sys.settrace(None)  # the rest of the program runs at full speed, unrecorded
        _post_steps = globals().get("__post_steps__")
        if _post_steps is not None:
            _post_steps(json.dumps(_steps))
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
    _compiled = _compile_program(__user_code__)
    sys.settrace(_record)
    _running = eval(_compiled, _ns)
    if _compiled.co_flags & inspect.CO_COROUTINE:  # the program awaits at top level
        await _running
except _OutputLimitReached:
    _error_msg = f"Stopped: the program printed more than {_OUTPUT_LIMIT:,} characters"
except Exception as e:
    _error_msg = f"{type(e).__name__}: {e}"
finally:
    sys.settrace(None)
    sys.stdout = _old_stdout
    sys.stderr = _old_stderr
    builtins.input = _old_input

# Capture the final settled variable state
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
        "narration": (
            ("Done! Final program state & output shown."
             + (f" (Only the first {_MAX_STEPS} steps were recorded; the rest ran without stopping.)"
                if _truncated else ""))
            if _error_msg is None else f"Stopped with {_error_msg}"
        ),
    })

json.dumps({
    "ok": _error_msg is None,
    "steps": _steps,
    "error": _error_msg,
    "truncated": _truncated,
})
