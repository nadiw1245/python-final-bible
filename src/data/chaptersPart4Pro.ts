import type { ChapterData } from './types';

export const PART4_PRO_CHAPTERS: ChapterData[] = [
  // =========================================================================
  // CHAPTER 16: OBJECT-ORIENTED PROGRAMMING (OOP) & DATACLASSES
  // =========================================================================
  {
    id: 16,
    worldId: 'part-4',
    title: 'Object-Oriented Programming & Dataclasses',
    shortTitle: 'OOP & Classes',
    bookQuestions: 18,
    bookMarks: 60,
    covers: [
      'Classes, objects, __init__ & self',
      'Instance vs class attributes & methods',
      'Encapsulation & @property getters/setters',
      'Inheritance, super() & polymorphism',
      'Dunder methods: __repr__, __eq__, __len__',
      'Modern @dataclass & frozen immutability',
    ],
    bigIdea:
      'A class is a blueprint that bundles data (attributes) and behaviour (methods) into one clean unit. Every instance built from that blueprint carries its own state, while @dataclass lets modern Python engineers write clean, bug-free data models in five lines instead of fifty.',
    accent: '#4F46E5',
    accentDark: '#3730A3',
    visualizer: 'oop-blueprint',
    sections: [
      {
        id: '16.1',
        number: '16.1',
        title: 'Classes, Instances, __init__ and self',
        paragraphs: [
          'When programs grow beyond a handful of dicts and lists, Object-Oriented Programming models real domain concepts (like BankAccount, Vector2D, or AIModel) directly. class defines the blueprint; calling ClassName(...) creates an independent object (instance) in memory.',
          'Inside every method, self is the automatic reference to that specific instance. Writing self.balance = amount attaches balance to that object alone, leaving other instances completely untouched.',
        ],
        codeExamples: [
          {
            title: 'Clean class with __init__, methods and __repr__',
            code: `class Wallet:
    currency = "USD"  # shared class attribute

    def __init__(self, owner: str, balance: float = 0.0):
        self.owner = owner
        self._balance = balance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Deposit must be positive")
        self._balance += amount

    @property
    def balance(self) -> float:
        return self._balance

    def __repr__(self) -> str:
        return f"Wallet(owner={self.owner!r}, balance={self._balance:.2f} {self.currency})"

w1 = Wallet("Ada", 250)
w2 = Wallet("Nadiw", 100)
w1.deposit(75)
print(w1)
print(w2)`,
            output: `Wallet(owner='Ada', balance=325.00 USD)
Wallet(owner='Nadiw', balance=100.00 USD)`,
            runnable: true,
          },
        ],
      },
      {
        id: '16.2',
        number: '16.2',
        title: 'Inheritance, super() and Polymorphism',
        paragraphs: [
          'Inheritance lets a specialised subclass reuse and extend a base class (class SavingsAccount(Wallet):). Call super().__init__(...) to run the parent setup cleanly without repeating code.',
          'Polymorphism means different classes share the same method interface (such as .score() or .predict()), so calling code works uniformly on any of them without fragile if/elif type checks.',
        ],
        codeExamples: [
          {
            title: 'Polymorphic model scorers with inheritance & super()',
            code: `class Model:
    def __init__(self, name: str):
        self.name = name

    def predict(self, x: float) -> float:
        raise NotImplementedError

class LinearModel(Model):
    def __init__(self, name: str, weight: float, bias: float):
        super().__init__(name)
        self.weight = weight
        self.bias = bias

    def predict(self, x: float) -> float:
        return self.weight * x + self.bias

class ThresholdModel(Model):
    def predict(self, x: float) -> float:
        return 1.0 if x >= 0.5 else 0.0

models = [LinearModel("LinearV1", 2.0, 1.0), ThresholdModel("GateV1")]
for m in models:
    print(f"{m.name}: predict(3.0) -> {m.predict(3.0)}")`,
            output: `LinearV1: predict(3.0) -> 7.0
GateV1: predict(3.0) -> 1.0`,
            runnable: true,
          },
        ],
      },
      {
        id: '16.3',
        number: '16.3',
        title: 'Modern @dataclass and Dunder Methods',
        paragraphs: [
          'In production Python (FastAPI, PyTorch, OpenAI SDK), @dataclass automatically generates __init__, __repr__, and __eq__ from type-annotated fields. Setting frozen=True makes instances immutable and hashable (safe as dict keys or set members!).',
          'Dunder (double-underscore) methods integrate your objects directly with Python built-ins: __len__ powers len(obj), __eq__ powers ==, and __add__ powers +.',
        ],
        codeExamples: [
          {
            title: 'Immutable Vector2D with @dataclass and __add__',
            code: `from dataclasses import dataclass

@dataclass(frozen=True)
class Vector2D:
    x: float
    y: float

    def __add__(self, other: "Vector2D") -> "Vector2D":
        return Vector2D(self.x + other.x, self.y + other.y)

    def magnitude(self) -> float:
        return (self.x ** 2 + self.y ** 2) ** 0.5

v1 = Vector2D(3, 4)
v2 = Vector2D(1, -1)
print("v1 + v2 =", v1 + v2)
print("v1 == Vector2D(3, 4):", v1 == Vector2D(3, 4))
print("|v1| =", v1.magnitude())`,
            output: `v1 + v2 = Vector2D(x=4, y=3)
v1 == Vector2D(3, 4): True
|v1| = 5.0`,
            runnable: true,
          },
        ],
        watchOut:
          'Never assign a mutable list directly as a class attribute (items = []) expecting each instance to get its own list! Use field(default_factory=list) in @dataclass or self.items = [] inside __init__.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using a mutable list as a class attribute (tags = [])',
        whatHappens: 'Every single instance shares the exact same list, causing mysterious cross-object contamination.',
        fix: 'Initialise self.tags = [] inside __init__, or use field(default_factory=list) in @dataclass.',
      },
      {
        mistake: 'Forgetting self as the first parameter of an instance method',
        whatHappens: 'Calling obj.run() raises TypeError: run() takes 0 positional arguments but 1 was given.',
        fix: 'Every instance method receives self first: def run(self):.',
      },
      {
        mistake: 'Writing bare attributes everywhere instead of validating invariants',
        whatHappens: 'Invalid state like negative bank balances creeps in silently.',
        fix: 'Use @property with validation in the setter or constructor methods.',
      },
    ],
    questQuestions: [
      {
        id: 'ch16-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does self represent inside a Python instance method?',
        options: [
          'The parent class',
          'The specific object instance on which the method was called',
          'The global module scope',
          'A reserved keyword that cannot be renamed',
        ],
        correctIndex: 1,
        explanation: 'Python passes the receiver object automatically as the first argument (conventionally named self).',
      },
      {
        id: 'ch16-q2',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print? (Classic senior interview bug!)',
        code: `class Bag:
    items = []

a = Bag()
b = Bag()
a.items.append("apple")
print(b.items)`,
        options: ['[]', "['apple']", 'AttributeError', 'None'],
        correctIndex: 1,
        explanation: 'items = [] is a CLASS attribute shared by ALL Bag instances! Mutating a.items mutates b.items too.',
      },
      {
        id: 'ch16-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which three methods does @dataclass automatically generate by default?',
        options: [
          '__init__, __repr__, __eq__',
          '__len__, __iter__, __next__',
          '__enter__, __exit__, __call__',
          '__str__, __hash__, __lt__',
        ],
        correctIndex: 0,
        explanation: '@dataclass writes boilerplate __init__, developer-friendly __repr__, and field-by-field __eq__ automatically.',
      },
      {
        id: 'ch16-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does @dataclass(frozen=True) guarantee?',
        options: [
          'Only one instance can exist',
          'Instances are immutable after creation (and hashable if fields are hashable)',
          'Methods cannot return values',
          'Subclasses are forbidden',
        ],
        correctIndex: 1,
        explanation: 'frozen=True raises FrozenInstanceError on attribute reassignment, making data objects safe and hashable.',
      },
      {
        id: 'ch16-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which dunder method lets Python evaluate len(my_playlist)?',
        options: ['__size__', '__count__', '__len__', '__length__'],
        correctIndex: 2,
        explanation: 'Built-in len(obj) delegates directly to obj.__len__().',
      },
      {
        id: 'ch16-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why call super().__init__(...) inside a subclass __init__?',
        options: [
          'To delete the parent class',
          'To run the parent initialisation logic cleanly without duplicating it',
          'To make attributes private',
          'To speed up loops',
        ],
        correctIndex: 1,
        explanation: 'super() delegates cleanly to the next class in the Method Resolution Order (MRO).',
      },
    ],
    codeExercises: [
      {
        id: 'ch16-ex1',
        number: 'P1',
        stars: 2,
        marks: 6,
        title: 'Build a TokenBudget @dataclass',
        prompt:
          'Create a TokenBudget class with limit (int) and used (default 0). Add consume(n) that raises ValueError if used + n > limit, otherwise adds n, plus a remaining property.',
        starterCode: `from dataclasses import dataclass

@dataclass
class TokenBudget:
    limit: int
    used: int = 0

    @property
    def remaining(self) -> int:
        # Return remaining tokens
        pass

    def consume(self, n: int) -> None:
        # Raise ValueError if n exceeds remaining, else add to used
        pass

b = TokenBudget(1000)
b.consume(350)
print("Remaining:", b.remaining)`,
        solutionCode: `from dataclasses import dataclass

@dataclass
class TokenBudget:
    limit: int
    used: int = 0

    @property
    def remaining(self) -> int:
        return self.limit - self.used

    def consume(self, n: int) -> None:
        if n < 0 or self.used + n > self.limit:
            raise ValueError("Budget exceeded")
        self.used += n

b = TokenBudget(1000)
b.consume(350)
print("Remaining:", b.remaining)`,
        expectedOutput: `Remaining: 650`,
        markScheme: '2m @dataclass fields, 2m remaining property, 2m consume() with ValueError guard.',
        testCode: `
_tb = TokenBudget(500)
assert _tb.remaining == 500, "Initial remaining should be 500"
_tb.consume(200)
assert _tb.remaining == 300, "After consuming 200, remaining should be 300"
_raised = False
try:
    _tb.consume(400)
except ValueError:
    _raised = True
assert _raised, "consume() must raise ValueError when exceeding limit"
print("ALL UNIT TESTS PASSED!")
`,
      },
    ],
  },

  // =========================================================================
  // CHAPTER 17: COMPREHENSIONS, GENERATORS & FUNCTIONAL PYTHON
  // =========================================================================
  {
    id: 17,
    worldId: 'part-4',
    title: 'Comprehensions, Generators & Iterators',
    shortTitle: 'Generators & Streams',
    bookQuestions: 16,
    bookMarks: 52,
    covers: [
      'List, dict & set comprehensions',
      'Lazy generators with yield & next()',
      'Generator expressions: O(1) memory vs O(n)',
      'Iterator protocol (__iter__, __next__)',
      'lambda, key=, zip, any, all & itertools',
    ],
    bigIdea:
      'A list holds every item in RAM at once; a generator produces one item on demand via yield and immediately pauses its state. Mastering comprehensions and lazy pipelines lets Python stream gigabytes of logs or AI training tokens using kilobytes of memory.',
    accent: '#4F46E5',
    accentDark: '#3730A3',
    visualizer: 'generator-pipeline',
    sections: [
      {
        id: '17.1',
        number: '17.1',
        title: 'List, Dict and Set Comprehensions',
        paragraphs: [
          'Comprehensions replace verbose append loops with crisp declarative expressions: [expr for item in iterable if condition]. They also build dicts ({k: v for ...}) and sets ({expr for ...}) cleanly.',
          'Rule of thumb from senior Python reviews: if a comprehension needs more than two clauses or hurts readability, write a regular named loop or helper function instead.',
        ],
        codeExamples: [
          {
            title: 'List, dict and set comprehensions in action',
            code: `scores = [("Ann", 78), ("Ravi", 92), ("Mei", 64), ("Nadiw", 96)]

honours = [name for name, s in scores if s >= 80]
grade_map = {name: ("A" if s >= 70 else "B") for name, s in scores}
unique_tens = {s // 10 * 10 for _, s in scores}

print("Honours:", honours)
print("Grades:", grade_map)
print("Bands:", sorted(unique_tens))`,
            output: `Honours: ['Ravi', 'Nadiw']
Grades: {'Ann': 'A', 'Ravi': 'A', 'Mei': 'B', 'Nadiw': 'A'}
Bands: [60, 70, 90]`,
            runnable: true,
          },
        ],
      },
      {
        id: '17.2',
        number: '17.2',
        title: 'Lazy Generators (yield) and O(1) Memory Streams',
        paragraphs: [
          'Replace return with yield inside a function and it becomes a generator function. Calling it does NOT run the body immediately; it returns a lazy generator object that computes one value per next() call and freezes its local variables between yields.',
          'Swap square brackets [x*x for x in range(10_000_000)] for parentheses (x*x for x in range(10_000_000)) and memory usage drops from hundreds of megabytes down to about 200 bytes, however long the sequence is.',
        ],
        codeExamples: [
          {
            title: 'Streaming Fibonacci generator + sys.getsizeof comparison',
            code: `import sys

def fibonacci(limit):
    a, b = 0, 1
    while a <= limit:
        yield a
        a, b = b, a + b

print("Fib <= 50:", list(fibonacci(50)))

eager = [x * x for x in range(10_000)]
lazy = (x * x for x in range(10_000))
# Byte counts depend on the Python build. 64-bit Python (most laptops) prints the
# numbers below; this site's in-browser Python is 32-bit, so it shows about half.
print(f"List bytes: {sys.getsizeof(eager):,} | Generator bytes: {sys.getsizeof(lazy):,}")`,
            output: `Fib <= 50: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
List bytes: 85,176 | Generator bytes: 200`,
            runnable: true,
          },
        ],
      },
      {
        id: '17.3',
        number: '17.3',
        title: 'any(), all(), zip(), lambda and itertools',
        paragraphs: [
          'any(gen) and all(gen) short-circuit on the very first True/False result without evaluating the rest of a generator! Pairing them with generator expressions writes expressive, zero-allocation checks.',
          'itertools.islice, chain, and batched (Python 3.12) compose streaming pipelines cleanly like Unix pipes.',
        ],
        codeExamples: [
          {
            title: 'Short-circuiting any()/all() & custom key sorting',
            code: `models = [
    {"name": "mini", "latency_ms": 42, "acc": 0.88},
    {"name": "pro",  "latency_ms": 180, "acc": 0.96},
    {"name": "nano", "latency_ms": 15, "acc": 0.81},
]

fastest = min(models, key=lambda m: m["latency_ms"])
all_above_80 = all(m["acc"] >= 0.80 for m in models)
print("Fastest:", fastest["name"], "| All >= 80%?", all_above_80)`,
            output: `Fastest: nano | All >= 80%? True`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Trying to loop over the same generator twice',
        whatHappens: 'Generators are single-use streams! The second loop produces zero items.',
        fix: 'Call the generator function again to create a fresh stream, or convert to a list if reuse is needed.',
      },
      {
        mistake: 'Building a huge list just to pass into sum([...]) or any([...])',
        whatHappens: 'Wastes gigabytes of RAM allocating a temporary list.',
        fix: 'Drop the square brackets: sum(x * x for x in data) streams directly in O(1) memory.',
      },
    ],
    questQuestions: [
      {
        id: 'ch17-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'What is the primary memory advantage of a generator expression (x for x in range(10**7)) over a list comprehension?',
        options: [
          'It uses O(1) constant memory by computing one item on demand',
          'It compresses numbers with gzip',
          'It runs on the GPU automatically',
          'It stores items on disk',
        ],
        correctIndex: 0,
        explanation: 'Generators produce one value at a time via yield/next() without materialising all elements in RAM.',
      },
      {
        id: 'ch17-q2',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print?',
        code: `g = (x * 10 for x in [1, 2, 3])
print(list(g), list(g))`,
        options: ['[10, 20, 30] [10, 20, 30]', '[10, 20, 30] []', '[] []', 'StopIteration'],
        correctIndex: 1,
        explanation: 'The first list(g) exhausts the generator; the second list(g) sees an already-exhausted stream -> [].',
      },
      {
        id: 'ch17-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which exception signals that an iterator has no more items?',
        options: ['IndexError', 'EOFError', 'StopIteration', 'KeyError'],
        correctIndex: 2,
        explanation: 'for loops silently catch StopIteration to know when to end.',
      },
      {
        id: 'ch17-q4',
        kind: 'predict',
        marks: 1,
        prompt: 'What does {w: len(w) for w in ["ai", "code"]} evaluate to?',
        options: ["['ai', 'code']", "{'ai': 2, 'code': 4}", "{2, 4}", "SyntaxError"],
        correctIndex: 1,
        explanation: 'A dictionary comprehension maps each word key to its length value.',
      },
      {
        id: 'ch17-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does yield do inside a Python function?',
        options: [
          'Terminates the whole program',
          'Emits one value to the caller and pauses the function state until next()',
          'Deletes local variables',
          'Runs a loop backwards',
        ],
        correctIndex: 1,
        explanation: 'yield suspends execution, returning a value while preserving local variables and instruction pointer.',
      },
      {
        id: 'ch17-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why is any(x > 100 for x in huge_stream) so fast when the first element is 250?',
        options: [
          'It sorts the stream first',
          'It short-circuits and returns True on the very first matching element',
          'It skips odd indices',
          'It evaluates in reverse',
        ],
        correctIndex: 1,
        explanation: 'any() stops pulling from the generator the instant it finds a single truthy value.',
      },
    ],
    codeExercises: [
      {
        id: 'ch17-ex1',
        number: 'P2',
        stars: 2,
        marks: 6,
        title: 'Lazy Chunk Batching Generator',
        prompt:
          'Write a generator chunks(items, size) that yields consecutive slices of length size (e.g. chunks([1,2,3,4,5], 2) -> [1,2], [3,4], [5]).',
        starterCode: `def chunks(items, size):
    # Yield slices of length size using range(0, len(items), size)
    pass

print(list(chunks([1, 2, 3, 4, 5], 2)))`,
        solutionCode: `def chunks(items, size):
    for i in range(0, len(items), size):
        yield items[i:i + size]

print(list(chunks([1, 2, 3, 4, 5], 2)))`,
        expectedOutput: `[[1, 2], [3, 4], [5]]`,
        markScheme: '2m range step by size, 2m yield slice items[i:i+size], 2m clean lazy behaviour.',
        testCode: `
import inspect
assert inspect.isgeneratorfunction(chunks), "chunks must be a generator function using yield!"
assert list(chunks([1, 2, 3, 4, 5], 2)) == [[1, 2], [3, 4], [5]]
assert list(chunks([], 3)) == []
assert list(chunks([10, 20, 30], 3)) == [[10, 20, 30]]
print("ALL UNIT TESTS PASSED!")
`,
      },
    ],
  },

  // =========================================================================
  // CHAPTER 18: DECORATORS, CLOSURES, TYPE HINTS & PATTERN MATCHING
  // =========================================================================
  {
    id: 18,
    worldId: 'part-4',
    title: 'Decorators, Closures, Types & Match-Case',
    shortTitle: 'Decorators & Types',
    bookQuestions: 16,
    bookMarks: 54,
    covers: [
      'First-class functions & closures',
      '@decorator syntax & functools.wraps',
      '@lru_cache memoization superpower',
      'Custom context managers (__enter__/__exit__)',
      'Type hints (list[int], int | None) & match/case',
    ],
    bigIdea:
      'In Python, functions are values you can pass into other functions and return from them. A decorator wraps an existing function to add timing, caching, logging, or auth cleanly without modifying a single line inside the function itself.',
    accent: '#4F46E5',
    accentDark: '#3730A3',
    visualizer: 'decorator-stack',
    sections: [
      {
        id: '18.1',
        number: '18.1',
        title: 'Closures and @decorator Wrappers',
        paragraphs: [
          'A closure is an inner function that remembers variables from its enclosing scope even after the outer function has returned.',
          'A decorator is simply syntactic sugar: putting @log_calls above def add(a, b): is 100% identical to writing add = log_calls(add). Always decorate your wrapper with @functools.wraps(fn) so the original function keeps its __name__ and docstring!',
        ],
        codeExamples: [
          {
            title: 'Production-grade @trace decorator with functools.wraps',
            code: `from functools import wraps

def trace(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        print(f"-> Calling {fn.__name__}{args}")
        result = fn(*args, **kwargs)
        print(f"<- {fn.__name__} returned {result}")
        return result
    return wrapper

@trace
def multiply(a: int, b: int) -> int:
    """Multiply two integers."""
    return a * b

multiply(6, 7)
print("Preserved name:", multiply.__name__)`,
            output: `-> Calling multiply(6, 7)
<- multiply returned 42
Preserved name: multiply`,
            runnable: true,
          },
        ],
      },
      {
        id: '18.2',
        number: '18.2',
        title: 'Memoization with @lru_cache and Structural match/case',
        paragraphs: [
          'Adding @functools.lru_cache(maxsize=None) turns an exponential O(2^n) recursive function like naive Fibonacci into an instant O(n) cached powerhouse in one single line!',
          'Python 3.10+ introduced structural pattern matching (match / case), which matches shapes of dicts, tuples, and API events far more cleanly than chained if/elif ladders.',
        ],
        codeExamples: [
          {
            title: '@lru_cache speedup and structural match/case',
            code: `from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print("fib(40) instantly:", fib(40))

def handle_event(event: dict) -> str:
    match event:
        case {"type": "click", "x": x, "y": y}:
            return f"Clicked at ({x}, {y})"
        case {"type": "error", "code": code} if code >= 500:
            return f"Server alert {code}"
        case _:
            return "Ignored event"

print(handle_event({"type": "click", "x": 120, "y": 45}))
print(handle_event({"type": "error", "code": 503}))`,
            output: `fib(40) instantly: 102334155
Clicked at (120, 45)
Server alert 503`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting return result inside a decorator wrapper',
        whatHappens: 'Every decorated function silently returns None!',
        fix: 'Always capture result = fn(*args, **kwargs) and return result.',
      },
      {
        mistake: 'Omitting @wraps(fn) on the inner wrapper',
        whatHappens: 'fn.__name__ becomes "wrapper" and docstrings disappear in help() and tracebacks.',
        fix: 'Always add @functools.wraps(fn) above def wrapper.',
      },
    ],
    questQuestions: [
      {
        id: 'ch18-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Writing @timer directly above def solve(): is identical to:',
        options: [
          'timer(solve())',
          'solve = timer(solve)',
          'def timer(solve):',
          'solve.timer()',
        ],
        correctIndex: 1,
        explanation: 'A decorator passes the function object itself to timer and rebinds the name solve to the returned wrapper.',
      },
      {
        id: 'ch18-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why should every custom decorator put @functools.wraps(fn) on its wrapper?',
        options: [
          'It makes code run 10x faster',
          'It preserves the original function __name__, docstring, and metadata',
          'It catches all exceptions automatically',
          'It converts lists to tuples',
        ],
        correctIndex: 1,
        explanation: 'Without @wraps(fn), debugging tools and help() see "wrapper" instead of the real function name.',
      },
      {
        id: 'ch18-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does @lru_cache do to a pure recursive function like fib(n)?',
        options: [
          'Runs it in multiple processes',
          'Caches previous argument -> result pairs so repeated subproblems return in O(1)',
          'Prevents recursion beyond depth 10',
          'Writes output to disk',
        ],
        correctIndex: 1,
        explanation: 'Memoization remembers prior results, collapsing exponential O(2^n) trees down to linear O(n).',
      },
      {
        id: 'ch18-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'In Python 3.10+ match/case, what does case _: match?',
        options: [
          'Only None',
          'Only empty strings',
          'Any value (wildcard default fallback)',
          'Only underscores',
        ],
        correctIndex: 2,
        explanation: 'case _: is the catch-all wildcard pattern placed at the bottom of a match block.',
      },
      {
        id: 'ch18-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does Python do with type hints like def add(a: int, b: int) -> int: at runtime?',
        options: [
          'Automatically rejects floats with a TypeError',
          'Stores them as metadata for static checkers (mypy/IDEs) without enforcing at runtime',
          'Compiles the function to C',
          'Ignores them completely and deletes them',
        ],
        correctIndex: 1,
        explanation: 'Type hints power IDE autocomplete, mypy/pyright checks, and frameworks like Pydantic, while Python stays dynamically typed at runtime.',
      },
      {
        id: 'ch18-q6',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this closure return?',
        code: `def make_multiplier(k):
    def inner(x):
        return x * k
    return inner

triple = make_multiplier(3)
print(triple(8))`,
        options: ['3', '8', '24', 'NameError'],
        correctIndex: 2,
        explanation: 'The closure inner remembers k = 3 from its enclosing scope, so triple(8) returns 24.',
      },
    ],
    codeExercises: [
      {
        id: 'ch18-ex1',
        number: 'P3',
        stars: 2,
        marks: 6,
        title: 'Write a @ensure_non_negative Decorator',
        prompt:
          'Write a decorator ensure_non_negative(fn) using @wraps(fn) that raises ValueError if any numeric positional argument is < 0, otherwise calls fn and returns its result.',
        starterCode: `from functools import wraps

def ensure_non_negative(fn):
    # Wrap fn, validate args >= 0, return result
    pass

@ensure_non_negative
def area(w, h):
    return w * h

print("Area:", area(5, 4))`,
        solutionCode: `from functools import wraps

def ensure_non_negative(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        for a in args:
            if isinstance(a, (int, float)) and a < 0:
                raise ValueError("Negative argument not allowed")
        return fn(*args, **kwargs)
    return wrapper

@ensure_non_negative
def area(w, h):
    return w * h

print("Area:", area(5, 4))`,
        expectedOutput: `Area: 20`,
        markScheme: '2m @wraps(fn), 2m validate negative args with ValueError, 2m return fn(*args, **kwargs).',
        testCode: `
assert area.__name__ == "area", "Use @wraps(fn) to preserve function name!"
assert area(6, 7) == 42
_failed = False
try:
    area(-2, 5)
except ValueError:
    _failed = True
assert _failed, "Must raise ValueError on negative arguments!"
print("ALL UNIT TESTS PASSED!")
`,
      },
    ],
  },

  // =========================================================================
  // CHAPTER 19: BIG-O COMPLEXITY, DATA STRUCTURES & INTERVIEW ALGORITHMS
  // =========================================================================
  {
    id: 19,
    worldId: 'part-4',
    title: 'Big-O Complexity, Hash Maps, Heaps & BFS',
    shortTitle: 'Big-O & Structures',
    bookQuestions: 18,
    bookMarks: 60,
    covers: [
      'Big-O: O(1), O(log n), O(n), O(n log n), O(n^2)',
      'Hash-table O(1) Two-Sum interview pattern',
      'Stacks (LIFO) & Queues (collections.deque)',
      'Priority Queues with heapq',
      'Graph BFS shortest path & Dynamic Programming',
    ],
    bigIdea:
      'Big-O measures how an algorithm scales as data grows to millions of records. Switching an O(n^2) nested loop to an O(n) hash map or O(log n) binary search is often the difference between a 10-hour timeout and a 5-millisecond response.',
    accent: '#4F46E5',
    accentDark: '#3730A3',
    visualizer: 'bigo-curves',
    sections: [
      {
        id: '19.1',
        number: '19.1',
        title: 'Big-O Time Complexity of Everyday Python Operations',
        paragraphs: [
          'Every senior Python engineer knows what costs O(1) vs O(n) under the hood. Checking x in a_set or d[key] is O(1) average via hashing; checking x in a_list or calling a_list.pop(0) is O(n) because Python scans or shifts every element!',
          'Explore the interactive Big-O Growth Curve SVG below to see why O(n^2) explodes while O(log n) stays almost flat even at n = 1,000,000.',
        ],
        table: {
          headers: ['Operation', 'Time Complexity', 'Why'],
          rows: [
            ['d[key], x in my_set, list.append(x), list.pop()', 'O(1)', 'Direct hash lookup or end-of-array slot'],
            ['Binary search on sorted list', 'O(log n)', 'Halves remaining search window every step'],
            ['x in my_list, list.pop(0), linear scan', 'O(n)', 'Scans or shifts up to n elements'],
            ['sorted(items) / Timsort', 'O(n log n)', 'Optimal comparison-based sorting'],
            ['Nested loop over pairs (Bubble/Selection sort)', 'O(n^2)', 'Compares roughly n * n / 2 pairs'],
          ],
        },
      },
      {
        id: '19.2',
        number: '19.2',
        title: 'Classic Pro Patterns: Two-Sum O(n), deque BFS & heapq',
        paragraphs: [
          'Two-Sum in O(n): instead of checking all pairs in O(n^2), walk once while storing seen[num] = idx in a dictionary. For each num, look up target - num in O(1)!',
          'For FIFO queues (like Breadth-First Search shortest path in a graph), ALWAYS use collections.deque with popleft() (O(1)) instead of list.pop(0) (O(n)). For always pulling the smallest item fast, use heapq.',
        ],
        codeExamples: [
          {
            title: 'O(n) Two-Sum & O(V+E) Shortest Path with deque BFS',
            code: `from collections import deque

def two_sum(nums: list[int], target: int) -> tuple[int, int]:
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return seen[need], i
        seen[x] = i
    return -1, -1

print("Two-Sum indices:", two_sum([2, 11, 7, 15], 9))

graph = {"A": ["B", "C"], "B": ["D"], "C": ["D", "E"], "D": ["F"], "E": ["F"], "F": []}
def shortest_hops(start: str, goal: str) -> int:
    q = deque([(start, 0)])
    visited = {start}
    while q:
        node, dist = q.popleft()
        if node == goal:
            return dist
        for nxt in graph[node]:
            if nxt not in visited:
                visited.add(nxt)
                q.append((nxt, dist + 1))
    return -1

print("Shortest hops A -> F:", shortest_hops("A", "F"))`,
            output: `Two-Sum indices: (0, 2)
Shortest hops A -> F: 3`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using list.pop(0) inside a BFS queue loop',
        whatHappens: 'Every pop(0) shifts the entire remaining list, degrading O(n) BFS into slow O(n^2)!',
        fix: 'Use collections.deque and call q.popleft() in O(1).',
      },
      {
        mistake: 'Checking x in huge_list inside an outer loop',
        whatHappens: 'Hidden O(n^2) bottleneck! Looks like one loop, runs like two.',
        fix: 'Convert to a set once (lookup = set(huge_list)) so every membership check is O(1).',
      },
    ],
    questQuestions: [
      {
        id: 'ch19-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'What is the average time complexity of checking key in my_dict or x in my_set?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 0,
        explanation: 'Python dicts and sets use hash tables, giving O(1) average-case lookup.',
      },
      {
        id: 'ch19-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why is collections.deque.popleft() preferred over list.pop(0) for queues?',
        options: [
          'deque.popleft() is O(1), whereas list.pop(0) is O(n) due to shifting',
          'list has no pop method',
          'deque only stores integers',
          'list.pop(0) deletes the last element',
        ],
        correctIndex: 0,
        explanation: 'deque is a doubly-linked block list supporting O(1) pushes and pops at both ends.',
      },
      {
        id: 'ch19-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which data structure drops Two-Sum from O(n^2) brute force down to O(n) single pass?',
        options: ['A stack', 'A hash map (dict) storing seen values -> indices', 'A linked list', 'A bubble sort'],
        correctIndex: 1,
        explanation: 'Looking up target - x in a dict takes O(1) per element, yielding O(n) overall.',
      },
      {
        id: 'ch19-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which graph traversal finds the shortest unweighted path (fewest hops) from Start to Goal?',
        options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS) with a queue', 'Bubble Sort', 'Random Walk'],
        correctIndex: 1,
        explanation: 'BFS explores nodes layer by layer in increasing distance order, guaranteeing shortest unweighted hops.',
      },
      {
        id: 'ch19-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What is the time complexity of Python built-in sorted(items)?',
        options: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n^2)'],
        correctIndex: 2,
        explanation: 'Timsort runs in O(n log n) worst-case (and O(n) on already-sorted data).',
      },
      {
        id: 'ch19-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'A list of 100,000 IDs is checked with if x in id_list inside a loop of 100,000 queries. How do you speed it up 10,000x?',
        options: [
          'Use a tuple instead of a list',
          'Convert id_list to a set once before the loop so each lookup is O(1)',
          'Reverse the list',
          'Use while instead of for',
        ],
        correctIndex: 1,
        explanation: 'Converting to a set turns O(n * m) into O(n + m).',
      },
    ],
    codeExercises: [
      {
        id: 'ch19-ex1',
        number: 'P4',
        stars: 3,
        marks: 8,
        title: 'Balanced Brackets Validator (Stack Interview Classic)',
        prompt:
          'Write is_balanced(expr: str) -> bool using a stack (list with append/pop) to verify matching (), [], {} brackets. Test "({[]})" -> True and "([)]" -> False.',
        starterCode: `def is_balanced(expr: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    # Push openers, pop & verify closers
    pass

print(is_balanced("({[]})"), is_balanced("([)]"))`,
        solutionCode: `def is_balanced(expr: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in expr:
        if ch in "([{":
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0

print(is_balanced("({[]})"), is_balanced("([)]"))`,
        expectedOutput: `True False`,
        markScheme: '2m push openers, 3m check empty stack + matching pair on closer, 3m return stack empty.',
        testCode: `
assert is_balanced("({[]})") is True
assert is_balanced("([)]") is False
assert is_balanced("(((") is False
assert is_balanced("]") is False
assert is_balanced("def f(x): return [x[0], {'a': 1}]") is True
print("ALL UNIT TESTS PASSED!")
`,
      },
    ],
  },

  // =========================================================================
  // CHAPTER 20: ASYNCIO CONCURRENCY, JSON, APIS & AI-READY PYTHON
  // =========================================================================
  {
    id: 20,
    worldId: 'part-4',
    title: 'Asyncio, JSON, APIs & AI-Ready Python',
    shortTitle: 'Async & AI Python',
    bookQuestions: 15,
    bookMarks: 50,
    covers: [
      'Sync blocking vs async/await concurrency',
      'asyncio.gather() concurrent I/O fan-out',
      'JSON serialisation & structured LLM responses',
      'pathlib modern cross-platform file paths',
      'Cosine similarity & vector math for AI engineers',
    ],
    bigIdea:
      'Modern AI and backend Python spends most of its time waiting on LLM APIs, databases, and networks. async/await lets one Python process juggle hundreds of concurrent API calls simultaneously without blocking, while JSON + vector math connect your Python straight to frontier AI models.',
    accent: '#4F46E5',
    accentDark: '#3730A3',
    visualizer: 'asyncio-race',
    sections: [
      {
        id: '20.1',
        number: '20.1',
        title: 'Synchronous Blocking vs async/await Concurrency',
        paragraphs: [
          'In synchronous code, calling 3 LLM endpoints that each take 1 second waits 1 + 1 + 1 = 3 seconds sequentially. With async def and await asyncio.gather(...), Python launches all 3 coroutines concurrently and finishes in ~1 second total!',
          'Use asyncio for I/O-bound workloads (HTTP APIs, LLM streaming, database queries). Use multiprocessing or C/Rust extensions (NumPy, PyTorch) for heavy CPU-bound crunching.',
        ],
        codeExamples: [
          {
            title: 'JSON structured payload + AI cosine similarity in pure Python',
            code: `import json
import math

payload = json.dumps({
    "model": "frontier-pro",
    "temperature": 0.2,
    "messages": [{"role": "user", "content": "Explain asyncio in 1 line"}],
}, indent=2)
data = json.loads(payload)
print("Parsed model:", data["model"])

def cosine_similarity(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(y * y for y in b))
    return dot / (norm_a * norm_b)

v_python = [0.9, 0.8, 0.1]
v_coding = [0.88, 0.82, 0.15]
v_banana = [0.05, 0.1, 0.98]
print(f"sim(python, coding) = {cosine_similarity(v_python, v_coding):.3f}")
print(f"sim(python, banana) = {cosine_similarity(v_python, v_banana):.3f}")`,
            output: `Parsed model: frontier-pro
sim(python, coding) = 0.999
sim(python, banana) = 0.187`,
            runnable: true,
          },
        ],
      },
      {
        id: '20.2',
        number: '20.2',
        title: 'Modern Python Engineering Toolkit (pathlib, venv/uv, Clean APIs)',
        paragraphs: [
          'Use pathlib.Path("data") / "marks.json" instead of brittle string concatenation like "data\\\\marks.json" so your scripts run identically on Windows, macOS, and Linux.',
          'Isolate every real project inside a virtual environment (python -m venv .venv or uv venv) and pin dependencies in pyproject.toml so teammates reproduce your exact environment every single time.',
        ],
        table: {
          headers: ['Modern Tool / Idiom', 'Replaces', 'Why Pros Use It'],
          rows: [
            ['pathlib.Path', 'os.path string joining', 'Cross-platform, clean / operator, .read_text()'],
            ['json.loads / json.dumps', 'Manual string parsing', 'Safe API & LLM structured output interchange'],
            ['asyncio.gather()', 'Sequential requests loop', 'Runs N network/LLM calls concurrently'],
            ['venv / uv + pyproject.toml', 'Global pip installs', 'Reproducible, conflict-free project dependencies'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling time.sleep(2) inside an async def coroutine',
        whatHappens: 'Freezes the ENTIRE event loop so no other concurrent tasks can run!',
        fix: 'Always await asyncio.sleep(2) (non-blocking) inside async code.',
      },
      {
        mistake: 'Forgetting await when calling an async def function',
        whatHappens: 'Returns an un-run <coroutine object> and triggers RuntimeWarning instead of the result.',
        fix: 'Always await async calls or schedule them via asyncio.gather() / create_task().',
      },
    ],
    questQuestions: [
      {
        id: 'ch20-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Three independent API calls each take 1.0s. Approximately how long does await asyncio.gather(call1(), call2(), call3()) take?',
        options: ['3.0 seconds', '~1.0 second', '0.01 seconds', '6.0 seconds'],
        correctIndex: 1,
        explanation: 'asyncio.gather() overlaps all three I/O waits concurrently, finishing in roughly the max single call duration (~1.0s).',
      },
      {
        id: 'ch20-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why should you NEVER call time.sleep(5) inside an async def coroutine?',
        options: [
          'It raises SyntaxError',
          'It blocks the entire single-threaded event loop, stalling all other tasks',
          'It only sleeps 5 milliseconds',
          'It deletes local variables',
        ],
        correctIndex: 1,
        explanation: 'Use await asyncio.sleep(5) so control yields back to the event loop while waiting.',
      },
      {
        id: 'ch20-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which json function parses a JSON string into a Python dict or list?',
        options: ['json.dumps()', 'json.loads()', 'json.parse()', 'json.decode_str()'],
        correctIndex: 1,
        explanation: 'json.loads() ("load string") parses JSON text -> Python objects; json.dumps() goes the other way.',
      },
      {
        id: 'ch20-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'What happens if you call an async def fetch() without await?',
        options: [
          'It runs synchronously',
          'It returns a coroutine object without executing its body yet',
          'It runs in a background thread',
          'It returns None',
        ],
        correctIndex: 1,
        explanation: 'Calling an async function creates a coroutine object; it only executes when awaited or scheduled.',
      },
      {
        id: 'ch20-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does a cosine similarity close to 1.0 between two AI embedding vectors mean?',
        options: [
          'The two concepts point in nearly the same semantic direction (very similar)',
          'They are completely unrelated',
          'One vector is empty',
          'They have opposite meanings',
        ],
        correctIndex: 0,
        explanation: 'Cosine similarity measures the cosine of the angle between vectors: 1.0 = identical direction, 0 = orthogonal.',
      },
      {
        id: 'ch20-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why do modern Python teams prefer pathlib.Path("data") / "out.json" over hardcoded backslashes?',
        options: [
          'It automatically encrypts files',
          'It works cleanly across Windows, macOS and Linux with readable methods like .read_text()',
          'It makes files smaller',
          'It replaces JSON',
        ],
        correctIndex: 1,
        explanation: 'pathlib handles OS path separators automatically and provides ergonomic object-oriented path operations.',
      },
    ],
    codeExercises: [
      {
        id: 'ch20-ex1',
        number: 'P5',
        stars: 3,
        marks: 8,
        title: 'Mini Semantic Search Engine (Cosine Similarity Top-1)',
        prompt:
          'Write find_best_match(query_vec, docs) where docs is a dict mapping title -> embedding vector. Return the title with the highest cosine similarity!',
        starterCode: `import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb)

def find_best_match(query_vec, docs):
    # Return the title in docs with the highest cosine similarity to query_vec
    pass

docs = {
    "Python Async Guide": [0.92, 0.85, 0.08],
    "Tropical Fruit Recipes": [0.04, 0.12, 0.99],
    "Neural Network Math": [0.85, 0.72, 0.25],
}
print("Best match:", find_best_match([0.90, 0.88, 0.05], docs))`,
        solutionCode: `import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb)

def find_best_match(query_vec, docs):
    return max(docs, key=lambda title: cosine(query_vec, docs[title]))

docs = {
    "Python Async Guide": [0.92, 0.85, 0.08],
    "Tropical Fruit Recipes": [0.04, 0.12, 0.99],
    "Neural Network Math": [0.85, 0.72, 0.25],
}
print("Best match:", find_best_match([0.90, 0.88, 0.05], docs))`,
        expectedOutput: `Best match: Python Async Guide`,
        markScheme: '3m cosine computation, 3m argmax over docs keys, 2m clean return of title.',
        testCode: `
_d = {"A": [1.0, 0.0], "B": [0.0, 1.0], "C": [0.7, 0.7]}
assert find_best_match([0.98, 0.02], _d) == "A"
assert find_best_match([0.01, 0.99], _d) == "B"
print("ALL UNIT TESTS PASSED!")
`,
      },
    ],
  },
];
