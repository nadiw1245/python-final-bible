# Runs one student program for the code runner (Pyodide, inside a Web Worker).
#
# The caller sets these globals first:
#   __user_code__    the program text
#   __user_stdin__   the lines that input() returns, in order
#   __post_stdout__  optional: called with each new piece of output, so the page can
#                    show it while the program runs, and keep it if the program hangs
# The value of the last line, (ok, stdout, stderr), is the result.
#
# The same file is run by the content checks in CPython: compile it with
# ast.PyCF_ALLOW_TOP_LEVEL_AWAIT and await the result, as Pyodide's runPythonAsync does.
import ast
import builtins
import inspect
import io
import linecache
import sys
import time
import traceback
import warnings

# pandas 2.2.0 (the version Pyodide ships) warns about a future pyarrow dependency
# when it is imported. That warning is not about the student's code, so hide it.
warnings.filterwarnings(
    "ignore", message=r"\s*Pyarrow will become a required dependency", category=DeprecationWarning
)

_OUTPUT_LIMIT = 200_000


class _OutputLimitReached(BaseException):
    """A BaseException, so `except Exception` in student code cannot swallow it."""


class _Capture(io.StringIO):
    """Collects the program's output and, with `live`, passes each new piece on.

    While a program prints a little, every write is passed on at once, so the last
    lines before a hang are never lost. A program that prints a lot is passed on in
    batches (at most 20 calls per quarter second), so streaming stays cheap.
    """

    def __init__(self, live=None):
        super().__init__()
        self._live = live
        self._unsent = []
        self._window_end = 0.0
        self._sent_in_window = 0

    def write(self, text):
        room = _OUTPUT_LIMIT - self.tell()
        if len(text) > room:
            super().write(text[: max(room, 0)])
            raise _OutputLimitReached()
        written = super().write(text)
        if self._live is not None:
            self._unsent.append(text)
            now = time.monotonic()
            if now >= self._window_end:
                self._window_end, self._sent_in_window = now + 0.25, 0
            if self._sent_in_window < 20:
                self._sent_in_window += 1
                self._live("".join(self._unsent))
                self._unsent.clear()
        return written


class _AwaitTopLevelAsyncioRun(ast.NodeTransformer):
    """Turn `asyncio.run(x)` outside any function into `await x`.

    The browser already runs an event loop, so asyncio.run() cannot start a second
    one there ("cannot be called from a running event loop"). The runner awaits the
    program instead, so the usual `asyncio.run(main())` works unchanged.
    """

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


_stdout_buf = _Capture(globals().get("__post_stdout__"))
_stderr_buf = io.StringIO()
_inputs = [str(line) for line in __user_stdin__]
_input_idx = 0


def _mock_input(prompt=""):
    global _input_idx
    if prompt:
        _stdout_buf.write(str(prompt))
    if _input_idx < len(_inputs):
        value = _inputs[_input_idx]
        _input_idx += 1
        _stdout_buf.write(value + "\n")
        return value
    raise EOFError("No more sample input lines left! Add more lines in the Input box above.")


# Register the source so tracebacks can show the failing line, and so inspect works.
linecache.cache["<pybible>"] = (len(__user_code__), None, __user_code__.splitlines(True), "<pybible>")

_old_stdout, _old_stderr, _old_input = sys.stdout, sys.stderr, builtins.input
sys.stdout, sys.stderr, builtins.input = _stdout_buf, _stderr_buf, _mock_input
_ok = True
try:
    _program = _compile_program(__user_code__)
    _running = eval(_program, {"__name__": "__main__"})
    if _program.co_flags & inspect.CO_COROUTINE:  # the program awaits at top level
        await _running
except _OutputLimitReached:
    _ok = False
    _stderr_buf.write(
        f"\nStopped: the program printed more than {_OUTPUT_LIMIT:,} characters. "
        "Is a loop running forever?\n"
    )
except SystemExit as _exit:
    if _exit.code not in (None, 0):
        _ok = False
        _stderr_buf.write(f"{_exit.code}\n" if isinstance(_exit.code, str) else f"Exited with status {_exit.code}\n")
except SyntaxError as _error:
    _ok = False
    traceback.print_exception(type(_error), _error, None, file=_stderr_buf)
except Exception as _error:
    _ok = False
    # Skip this runner's own frame: the traceback starts at the student's code.
    traceback.print_exception(type(_error), _error, _error.__traceback__.tb_next, file=_stderr_buf)
finally:
    sys.stdout, sys.stderr, builtins.input = _old_stdout, _old_stderr, _old_input

(_ok, _stdout_buf.getvalue(), _stderr_buf.getvalue())
