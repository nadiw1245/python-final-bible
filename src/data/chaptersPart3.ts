import type { ChapterData } from './types';

export const PART3_CHAPTERS: ChapterData[] = [
  // =========================================================================
  // CHAPTER 10: FUNCTIONS
  // =========================================================================
  {
    id: 10,
    worldId: 'part-3',
    title: 'Functions',
    shortTitle: 'Functions',
    bookQuestions: 20,
    bookMarks: 60,
    covers: [
      'Why functions (Reuse, DRY, Readability, Testing)',
      'def, docstrings & help()',
      'Parameters, arguments & default values',
      'return vs print() & multiple return values',
      'Local vs global scope & mutable parameters',
      'main() pattern & recursion',
    ],
    bigIdea:
      'A function is a named block of code that does one job. You define it once and call it whenever you need that job done. Data goes in through parameters and comes back out through return. Breaking a program into functions is the heart of writing programs that are easy to read, test and change.',
    accent: '#0D9488',
    accentDark: '#0A6E65',
    sections: [
      {
        id: '10.1',
        number: '10.1',
        title: 'Why Write Functions? (Five Exam Reasons)',
        paragraphs: [
          'Five reasons to write functions: Reuse (DRY: Do Not Repeat Yourself), Decomposition (smaller solvable chunks), Readability (self-documenting names), Testing (verify one function in isolation), and Maintenance (fix a bug in one place instead of ten).',
          'A function definition begins with def name(parameters): followed by an optional triple-quoted docstring explaining its purpose.',
        ],
        codeExamples: [
          {
            title: 'Defining, documenting and calling a function',
            code: `def circle_area(radius):
    """Return the area of a circle with the given radius."""
    return 3.14159 * radius ** 2

print(f"Radius 5 -> {circle_area(5):.2f}")`,
            output: `Radius 5 -> 78.54`,
            runnable: true,
          },
        ],
      },
      {
        id: '10.2',
        number: '10.2',
        title: 'Parameters, Arguments and Default Values',
        paragraphs: [
          'Parameters are the variable names listed in def; arguments are the actual values passed when calling the function. Arguments can be positional, keyword (discount(price=1000, rate=0.1)), or fall back to default values.',
          'Parameters with default values must always come AFTER parameters without defaults.',
        ],
        codeExamples: [
          {
            title: 'Default parameters and keyword arguments',
            code: `def power(base, exp=2):
    return base ** exp

print("power(5):", power(5))
print("power(2, 5):", power(2, 5))
print("keyword:", power(exp=3, base=4))`,
            output: `power(5): 25
power(2, 5): 32
keyword: 64`,
            runnable: true,
          },
        ],
      },
      {
        id: '10.3',
        number: '10.3',
        title: 'return vs print() and Multiple Return Values',
        paragraphs: [
          'print() only writes text to the screen for a human to read; it gives nothing back to the caller. return ends the function immediately and hands a value back to the caller so it can be stored, tested or passed into another function.',
          'A function with no return statement (or bare return) automatically returns None. Returning comma-separated values like return total, avg, top returns a tuple that can be unpacked directly.',
        ],
        codeExamples: [
          {
            title: 'Returning multiple statistics as a tuple',
            code: `def stats(values):
    total = sum(values)
    avg = total / len(values)
    top = max(values)
    return total, avg, top

t, a, hi = stats([70, 85, 92, 65])
print(f"Total={t}, Avg={a:.1f}, Highest={hi}")`,
            output: `Total=312, Avg=78.0, Highest=92`,
            runnable: true,
          },
        ],
        watchOut:
          'One of the top Viva questions: "What is the difference between return and print?" Always remember: print displays to the user; return sends a usable value back to the caller (otherwise the function returns None).',
      },
      {
        id: '10.4',
        number: '10.4',
        title: 'Scope, Mutable Arguments and Recursion',
        isExtra: true,
        paragraphs: [
          'Variables created inside a function are local: they exist only during that call. Variables defined at top level are global: functions can read them, but avoid mutating globals with the global keyword (EXTRA); pass parameters and return results instead.',
          'Reassigning an int parameter inside a function does not affect the caller, but mutating a passed list in place (e.g. lst.append(3)) DOES change the caller\'s list!',
          'EXTRA: Recursion is when a function calls itself on a smaller problem until it reaches a base case. Without a base case, Python stops with RecursionError.',
        ],
        codeExamples: [
          {
            title: 'Mutable list parameter vs immutable int & recursive factorial',
            code: `def demo(nums, n):
    nums.append(3)   # mutates caller's list!
    n = 99           # only rebinds local n

data = [1, 2]
value = 30
demo(data, value)
print(data, value)

def factorial(n):
    if n <= 1:       # base case
        return 1
    return n * factorial(n - 1)

print("factorial(5) =", factorial(5))`,
            output: `[1, 2, 3] 30
factorial(5) = 120`,
            runnable: true,
          },
        ],
      },
      {
        "id": "10.5",
        "number": "10.5",
        "title": "Functions Calling Functions: the main() Pattern",
        "paragraphs": [
          "Larger programs put the top-level steps in a function called main() and call it at the end. Each step is its own small function, so main() reads like the plan of the program.",
          "In grade() below, each return ends the function immediately, so no else is needed before the last line."
        ],
        "codeExamples": [
          {
            "title": "main() calls get_mark() and grade()",
            "code": "def get_mark():\n    mark = int(input(\"Mark (0-100): \"))\n    while mark < 0 or mark > 100:\n        mark = int(input(\"Invalid. Mark (0-100): \"))\n    return mark\n\ndef grade(mark):\n    if mark >= 70:\n        return \"A\"\n    elif mark >= 40:\n        return \"Pass\"\n    return \"Fail\"\n\ndef main():\n    mark = get_mark()\n    print(\"Result:\", grade(mark))\n\nmain()",
            "stdinSample": [
              "85"
            ],
            "runnable": true,
            "output": "Mark (0-100): 85\nResult: A"
          }
        ],
        "tip": "In the viva, say: \"main() is the top of my structure chart. Each function it calls is one box below it.\""
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using print() instead of return inside a calculation function',
        whatHappens: 'result = add(2, 3) stores None, crashing any later maths on result.',
        fix: 'Return the value from the function and let the caller print it.',
      },
      {
        mistake: 'Forgetting parentheses when calling a function',
        whatHappens: 'x = greet stores the function object itself instead of running it.',
        fix: 'Always include (): greet().',
      },
      {
        mistake: 'Writing a recursive function with no base case',
        whatHappens: 'Calls itself until Python raises RecursionError.',
        fix: 'Write and test the base case (e.g. if n <= 1: return 1) at the top.',
      },
    ],
    questQuestions: [
      {
        id: 'ch10-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which header correctly defines a function add taking two parameters a and b?',
        options: ['function add(a, b):', 'def add(a, b):', 'define add(a, b):', 'def add[a, b]:'],
        correctIndex: 1,
        explanation: 'Python functions are declared with def name(params):.',
      },
      {
        id: 'ch10-q2',
        kind: 'predict',
        marks: 1,
        prompt: 'What does this code output?',
        code: `def f(x, y=2):
    return x * y

print(f(5))`,
        options: ['5', '7', '10', 'TypeError'],
        correctIndex: 2,
        explanation: 'y takes its default value 2, so 5 * 2 = 10.',
      },
      {
        id: 'ch10-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does a Python function return if it finishes without executing a return statement?',
        options: ['0', '""', 'False', 'None'],
        correctIndex: 3,
        explanation: 'Every Python function without an explicit return implicitly returns None.',
      },
      {
        id: 'ch10-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does return do when executed inside a function?',
        options: [
          'Prints a value and keeps running the function',
          'Ends the function immediately and sends a value back to the caller',
          'Makes a local variable global',
          'Restarts the function from line 1',
        ],
        correctIndex: 1,
        explanation: 'return immediately exits the function and hands the returned object to the call site.',
      },
      {
        id: 'ch10-q5',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print?',
        code: `def boost(items, x):
    items.append(9)
    x += 5

a = [1, 2]
num = 10
boost(a, num)
print(a, num)`,
        options: ['[1, 2] 10', '[1, 2, 9] 15', '[1, 2, 9] 10', '[1, 2] 15'],
        correctIndex: 2,
        explanation: 'Mutating the list changes a in place; reassigning x only changes the local parameter, leaving num as 10.',
      },
      {
        id: 'ch10-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'What happens if a recursive function lacks a working base case?',
        options: ['Returns 0', 'Returns None', 'Raises RecursionError', 'Raises SyntaxError'],
        correctIndex: 2,
        explanation: 'Python hits its maximum recursion depth and raises RecursionError.',
      },
    ],
    codeExercises: [
      {
        id: 'ch10-ex1',
        number: 'Q18',
        stars: 2,
        marks: 5,
        title: 'Multi-Return Stats Function',
        prompt: 'Write stats(values) returning (total, average, highest). Call it on [64, 78, 91, 55] and unpack the result.',
        starterCode: `def stats(values):
    # Return total, average and highest
    pass

t, avg, hi = stats([64, 78, 91, 55])
print(f"Total={t}, Avg={avg:.1f}, Top={hi}")`,
        solutionCode: `def stats(values):
    total = sum(values)
    avg = total / len(values)
    hi = max(values)
    return total, avg, hi

t, avg, hi = stats([64, 78, 91, 55])
print(f"Total={t}, Avg={avg:.1f}, Top={hi}")`,
        expectedOutput: `Total=288, Avg=72.0, Top=91`,
        markScheme: '1m def + param, 2m total/avg/max, 1m return tuple, 1m unpacking call.',
      },
      {
        id: 'ch10-ex2',
        number: 'Q19',
        stars: 2,
        marks: 5,
        title: 'Character Frequency Helper',
        prompt: 'Write count_char(text, ch) that returns how many times ch appears in text without calling .count(). Test on ("mississippi", "s").',
        starterCode: `def count_char(text, ch):
    # Count occurrences using a loop
    pass

print(count_char("mississippi", "s"))`,
        solutionCode: `def count_char(text, ch):
    total = 0
    for c in text:
        if c == ch:
            total += 1
    return total

print(count_char("mississippi", "s"))`,
        expectedOutput: `4`,
        markScheme: '1m counter init, 2m loop & comparison, 1m return total, 1m correct output 4.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 11: DECOMPOSITION AND MODULES
  // =========================================================================
  {
    id: 11,
    worldId: 'part-3',
    title: 'Decomposition and Modules',
    shortTitle: 'Decomposition & Modules',
    bookQuestions: 15,
    bookMarks: 45,
    covers: [
      'Top-down design & stepwise refinement',
      'Structure charts (hierarchy diagrams)',
      'Cohesion, coupling & abstraction',
      '3 ways to import modules',
      'math & random (randint, seed)',
      'Custom modules & __name__ == "__main__"',
    ],
    bigIdea:
      'Decomposition means breaking a big problem into smaller problems until each one is simple enough to solve with a short function. Modules apply the same idea to files: related functions live together in a .py file that other programs can import.',
    accent: '#0D9488',
    accentDark: '#0A6E65',
    visualizer: 'structure-chart',
    sections: [
      {
        id: '11.1',
        number: '11.1',
        title: 'Top-Down Design and Structure Charts',
        paragraphs: [
          'Top-down design starts from the whole problem and splits it into sub-problems (stepwise refinement) until each leaf box is small enough for a single clean function.',
          'A structure chart draws the hierarchy of modules from top (main) to bottom, showing data flowing down as arguments and results returning upwards. Explore the interactive Structure Chart tree below!',
        ],
      },
      {
        id: '11.2',
        number: '11.2',
        title: 'Designing Good Functions: Cohesion, Coupling and Abstraction',
        isExtra: true,
        paragraphs: [
          'Abstraction hides how a job works behind a clear interface: you call math.sqrt(9) without needing to know Newton\'s method inside it.',
          'EXTRA: Aim for high cohesion (each function does ONE tightly focused job) and low coupling (functions talk through clean parameters and return values, not tangled globals). Name functions with clear verbs (read_marks, calc_grade) or is_ for booleans (is_valid_age).',
        ],
      },
      {
        id: '11.3',
        number: '11.3',
        title: 'Importing Modules: math and random',
        paragraphs: [
          'Python ships with a rich Standard Library. Three clean import styles exist: import math (call math.sqrt(9)), import random as r (alias r.randint(1, 6)), and from math import sqrt, pi (call sqrt(9) directly). Avoid from math import * because it clutters your namespace and hides where names came from.',
          'In random, randint(a, b) is INCLUSIVE of BOTH endpoints a and b (unlike range!). random.seed(n) locks the pseudo-random sequence so results are repeatable for testing.',
        ],
        codeExamples: [
          {
            title: 'Repeatable dice rolls with random.seed()',
            code: `import random
import math

random.seed(7)
for roll in range(1, 4):
    d1 = random.randint(1, 6)
    d2 = random.randint(1, 6)
    print(f"Roll {roll}: {d1} + {d2} = {d1 + d2}")

print("math.ceil(7.01) =", math.ceil(7.01))`,
            output: `Roll 1: 3 + 2 = 5
Roll 2: 4 + 6 = 10
Roll 3: 1 + 1 = 2
math.ceil(7.01) = 8`,
            runnable: true,
          },
        ],
      },
      {
        id: '11.4',
        number: '11.4',
        title: 'Writing Your Own Module and the __main__ Guard',
        isExtra: true,
        paragraphs: [
          'Any .py file you write (such as grades.py) is a module that another file can import with import grades. When Python runs a file directly, it sets the special variable __name__ to "__main__"; when the file is imported, __name__ is the module name ("grades").',
          'EXTRA: Putting demo or test calls inside if __name__ == "__main__": ensures they run when you execute the file directly, but NOT when another program imports your functions.',
        ],
        codeExamples: [
          {
            title: 'Clean reusable module pattern',
            code: `def grade(mark):
    if mark >= 70:
        return "A"
    elif mark >= 40:
        return "Pass"
    return "Fail"

if __name__ == "__main__":
    print("Direct run self-test:", grade(75), grade(32))`,
            output: `Direct run self-test: A Fail`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using from module import * everywhere',
        whatHappens: 'Silently overwrites existing names and makes code unreadable.',
        fix: 'Import the module (import math) or explicitly list needed names.',
      },
      {
        mistake: 'Assuming random.randint(1, 6) excludes 6 like range(1, 6)',
        whatHappens: 'Writing randint(1, 7) can roll a 7 on a 6-sided die!',
        fix: 'Remember randint(a, b) includes BOTH a and b.',
      },
      {
        mistake: 'Naming your own script random.py or math.py',
        whatHappens: 'Your file shadows the standard library, causing AttributeError on import.',
        fix: 'Never name scripts after built-in modules (use dice_game.py instead).',
      },
    ],
    questQuestions: [
      {
        id: 'ch11-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which call generates a random integer from 1 to 10 INCLUSIVE?',
        options: ['random.randint(1, 10)', 'random.randint(1, 11)', 'random.range(1, 10)', 'random.int(1, 10)'],
        correctIndex: 0,
        explanation: 'random.randint(a, b) includes both endpoints a and b.',
      },
      {
        id: 'ch11-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'After writing from math import sqrt, how do you compute the square root of 4?',
        options: ['math.sqrt(4)', 'sqrt(4)', 'import.sqrt(4)', 'm.sqrt(4)'],
        correctIndex: 1,
        explanation: 'from math import sqrt imports sqrt directly into your current namespace.',
      },
      {
        id: 'ch11-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'What does math.ceil(7.01) return?',
        options: ['7', '7.0', '8', '7.1'],
        correctIndex: 2,
        explanation: 'math.ceil() always rounds UP to the smallest integer >= the value, returning 8.',
      },
      {
        id: 'ch11-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'What is the value of __name__ when a Python file is run directly (not imported)?',
        options: ['The filename', '"main"', '"__main__"', 'None'],
        correctIndex: 2,
        explanation: 'Python sets __name__ to "__main__" for the top-level script being executed.',
      },
      {
        id: 'ch11-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does "high cohesion, low coupling" mean for good decomposition?',
        options: [
          'One giant function that shares many global variables',
          'Each function does one clear job and interacts via clean parameters/returns',
          'Every line is placed in a separate file',
          'Functions never call other functions',
        ],
        correctIndex: 1,
        explanation: 'High cohesion = single focused purpose; low coupling = minimal hidden dependencies.',
      },
      {
        id: 'ch11-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why is random.seed(5) useful during testing?',
        options: [
          'It makes random numbers faster',
          'It guarantees the exact same sequence of random numbers on every run',
          'It restricts numbers to 1..5',
          'It prevents duplicate values',
        ],
        correctIndex: 1,
        explanation: 'Setting a fixed seed makes pseudo-random output 100% reproducible.',
      },
    ],
    codeExercises: [
      {
        id: 'ch11-ex1',
        number: 'Q14',
        stars: 2,
        marks: 5,
        title: 'Decomposed Times-Table Mini Quiz',
        prompt:
          'Decompose a 3-question quiz into ask_question(a, b) (returns True if correct) and main() using random.seed(42) and random.randint(2, 9).',
        starterCode: `import random

def ask_question(a, b):
    # Prompt user for a * b and return True/False
    pass

def main():
    random.seed(42)
    score = 0
    # Ask 3 questions and print final score

if __name__ == "__main__":
    main()`,
        sampleInputs: ['6', '4', '30'],
        solutionCode: `import random

def ask_question(a, b):
    ans = int(input(f"{a} x {b} = "))
    if ans == a * b:
        print("Correct!")
        return True
    print(f"Oops, answer is {a * b}")
    return False

def main():
    random.seed(42)
    score = 0
    for _ in range(3):
        a = random.randint(2, 9)
        b = random.randint(2, 9)
        if ask_question(a, b):
            score += 1
    print(f"Score: {score}/3")

if __name__ == "__main__":
    main()`,
        expectedOutput: `3 x 2 = 6
Correct!
6 x 5 = 4
Oops, answer is 30
5 x 4 = 30
Oops, answer is 20
Score: 1/3`,
        markScheme: '2m ask_question returns bool, 2m main loop with score accumulator, 1m __main__ guard.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 12: FILES AND EXCEPTIONS
  // =========================================================================
  {
    id: 12,
    worldId: 'part-3',
    title: 'Files and Exceptions',
    shortTitle: 'Files & Exceptions',
    bookQuestions: 17,
    bookMarks: 54,
    covers: [
      'File modes: "r", "w", "a", "x"',
      'with open(...) context manager',
      'Reading lines, .strip().split(",") & csv',
      '7 common Python exceptions',
      'try / except / else / finally',
      'Robust get_int() & raise',
    ],
    bigIdea:
      'Variables disappear when a program ends; files keep data after it stops. And because real data and real users make mistakes, a robust program expects things to go wrong: it catches exceptions and responds sensibly instead of crashing.',
    accent: '#0D9488',
    accentDark: '#0A6E65',
    sections: [
      {
        id: '12.1',
        number: '12.1',
        title: 'Opening Files, Modes and the with Statement',
        paragraphs: [
          'Always open files with the with statement (with open("marks.txt", "r") as f:). It closes the file automatically when the block ends, even if an error happens inside.',
          'Know the four modes: "r" reads (fails with FileNotFoundError if missing), "w" creates or ERASES and overwrites, "a" appends to the end without erasing, and "x" (EXTRA) creates exclusively and fails if the file already exists.',
        ],
        table: {
          headers: ['Mode', 'Meaning', 'If file exists', 'If file missing'],
          rows: [
            ['"r"', 'Read (default)', 'Opens at start', 'FileNotFoundError'],
            ['"w"', 'Write', 'ERASES all contents!', 'Creates new file'],
            ['"a"', 'Append', 'Adds at end', 'Creates new file'],
            ['"x"', 'Exclusive create (EXTRA)', 'FileExistsError', 'Creates new file'],
          ],
        },
        codeExamples: [
          {
            title: 'Writing and reading a marks file cleanly (works live in browser!)',
            code: `with open("marks.txt", "w") as f:
    f.write("Ann,78\\n")
    f.write("Ravi,91\\n")
    f.write("Mei,54\\n")

with open("marks.txt", "r") as f:
    for line in f:
        name, mark = line.strip().split(",")
        status = "Pass" if int(mark) >= 60 else "Fail"
        print(f"{name}: {mark} ({status})")`,
            output: `Ann: 78 (Pass)
Ravi: 91 (Pass)
Mei: 54 (Fail)`,
            runnable: true,
          },
        ],
      },
      {
        id: '12.2',
        number: '12.2',
        title: 'The Seven Common Exceptions and try/except/else/finally',
        paragraphs: [
          'Instead of crashing when input or files go wrong, wrap risky lines in try and handle specific exceptions in except. Never use a bare except: because it hides real bugs (and even catches Ctrl+C).',
          'else runs ONLY when the try block raised NO exception. finally runs ALWAYS, whether an exception occurred or not (ideal for cleanup).',
        ],
        table: {
          headers: ['Exception', 'Typical Cause'],
          rows: [
            ['ValueError', 'Right type, wrong value: int("12a")'],
            ['TypeError', 'Wrong types combined: "age: " + 19'],
            ['ZeroDivisionError', 'Dividing or modulo by 0'],
            ['NameError', 'Using a variable that was never defined'],
            ['IndexError', 'List/string index out of range'],
            ['KeyError', 'Missing dictionary key accessed with d[k]'],
            ['FileNotFoundError', 'Opening a non-existent file in "r" mode'],
          ],
        },
        codeExamples: [
          {
            title: 'Robust get_int() validator loop + raise',
            code: `def get_int(prompt, low, high):
    while True:
        try:
            n = int(input(prompt))
        except ValueError:
            print("Please type a whole number.")
        else:
            if low <= n <= high:
                return n
            print(f"Must be between {low} and {high}.")

mark = get_int("Enter mark (0-100): ", 0, 100)
print("Accepted mark:", mark)`,
            stdinSample: ['abc', '150', '84'],
            output: `Enter mark (0-100): abc
Please type a whole number.
Enter mark (0-100): 150
Must be between 0 and 100.
Enter mark (0-100): 84
Accepted mark: 84`,
            runnable: true,
          },
        ],
      },
      {
        "id": "12.3",
        "number": "12.3",
        "title": "Reading Files: read(), readline(), readlines() and for line in f",
        "paragraphs": [
          "Each line read from a file ends with \"\\n\", so strip() it. Everything read from a text file is a STRING: you must convert with int() or float() before doing maths.",
          "The example writes marks.txt first, so it runs anywhere, then reads it back one line at a time, which is the usual way."
        ],
        "table": {
          "headers": [
            "Method",
            "Returns"
          ],
          "rows": [
            [
              "f.read()",
              "the whole file as one string"
            ],
            [
              "f.readline()",
              "the next line, including its \"\\n\""
            ],
            [
              "f.readlines()",
              "a list of all the lines"
            ],
            [
              "for line in f:",
              "each line in turn: the usual way"
            ]
          ]
        },
        "codeExamples": [
          {
            "title": "Average the marks in a file",
            "code": "with open(\"marks.txt\", \"w\") as f:\n    f.write(\"Ann,72\\nRavi,58\\nMei,91\\nTom,66\\n\")\n\ntotal = 0\ncount = 0\nwith open(\"marks.txt\", \"r\") as f:\n    for line in f:\n        name, mark = line.strip().split(\",\")\n        mark = int(mark)\n        print(f\"{name:<6}{mark}\")\n        total += mark\n        count += 1\nprint(\"Average:\", total / count)",
            "runnable": true,
            "output": "Ann   72\nRavi  58\nMei   91\nTom   66\nAverage: 71.75"
          }
        ]
      },
      {
        "id": "12.4",
        "number": "12.4",
        "title": "Appending with Mode \"a\"",
        "paragraphs": [
          "Mode \"a\" adds to the end of a file and creates it if it is missing. Opening with \"w\" a second time would have ERASED the first line; \"a\" keeps it."
        ],
        "codeExamples": [
          {
            "title": "A login log that grows",
            "code": "with open(\"log.txt\", \"a\") as f:\n    f.write(\"Login: Ann\\n\")\nwith open(\"log.txt\", \"a\") as f:\n    f.write(\"Login: Ravi\\n\")\nwith open(\"log.txt\") as f:\n    print(f.read(), end=\"\")",
            "runnable": true,
            "output": "Login: Ann\nLogin: Ravi"
          }
        ]
      },
      {
        "id": "12.5",
        "number": "12.5",
        "title": "The csv Module",
        "isExtra": true,
        "paragraphs": [
          "For comma-separated files, the csv module does the splitting for you, including values that themselves contain commas. Always open CSV files with newline=\"\".",
          "csv.reader gives each row as a list of strings. csv.DictReader uses the header row so you can write row[\"mark\"]."
        ],
        "codeExamples": [
          {
            "title": "Write a CSV file, then read it back two ways",
            "code": "import csv\n\nwith open(\"grades.csv\", \"w\", newline=\"\") as f:\n    writer = csv.writer(f)\n    writer.writerow([\"name\", \"mark\"])\n    writer.writerow([\"Ann\", 72])\n    writer.writerow([\"Ravi\", 58])\n\nwith open(\"grades.csv\", newline=\"\") as f:\n    for row in csv.reader(f):\n        print(row)\n\nwith open(\"grades.csv\", newline=\"\") as f:\n    for row in csv.DictReader(f):\n        print(row[\"name\"], \"scored\", row[\"mark\"])",
            "runnable": true,
            "output": "['name', 'mark']\n['Ann', '72']\n['Ravi', '58']\nAnn scored 72\nRavi scored 58"
          }
        ]
      },
      {
        "id": "12.6",
        "number": "12.6",
        "title": "Robust Input and Missing Files",
        "paragraphs": [
          "try-except inside a while True loop gives input that can never crash the program. Unlike isdigit(), this also accepts negative numbers such as -3.",
          "A missing file is handled the same way, by catching FileNotFoundError."
        ],
        "codeExamples": [
          {
            "title": "get_int() keeps asking until it gets a whole number",
            "code": "def get_int(prompt):\n    while True:\n        try:\n            return int(input(prompt))\n        except ValueError:\n            print(\"Whole numbers only, try again\")\n\nn = get_int(\"How many tickets? \")\nprint(\"Tickets:\", n)",
            "stdinSample": [
              "abc",
              "4.5",
              "7"
            ],
            "runnable": true,
            "output": "How many tickets? abc\nWhole numbers only, try again\nHow many tickets? 4.5\nWhole numbers only, try again\nHow many tickets? 7\nTickets: 7"
          },
          {
            "title": "Start with no data if the file is missing",
            "code": "try:\n    with open(\"missing.txt\") as f:\n        print(f.read())\nexcept FileNotFoundError:\n    print(\"missing.txt was not found; starting with no data\")",
            "runnable": true,
            "output": "missing.txt was not found; starting with no data"
          }
        ]
      },
      {
        "id": "12.7",
        "number": "12.7",
        "title": "Raising Your Own Exceptions",
        "isExtra": true,
        "paragraphs": [
          "Your own functions can signal a problem with raise. The caller decides what to do about it with try-except, and except ValueError as e gives you the message."
        ],
        "codeExamples": [
          {
            "title": "set_mark() refuses impossible marks",
            "code": "def set_mark(mark):\n    if not 0 <= mark <= 100:\n        raise ValueError(f\"mark must be 0-100, got {mark}\")\n    return mark\n\ntry:\n    set_mark(150)\nexcept ValueError as e:\n    print(\"Error:\", e)",
            "runnable": true,
            "output": "Error: mark must be 0-100, got 150"
          }
        ],
        "watchOut": "A bare except: around everything silently hides real bugs. Always catch the specific exception you expect."
      },
    ],
    commonMistakes: [
      {
        mistake: 'Opening an existing log file in "w" mode to add a line',
        whatHappens: 'Mode "w" wipes out all previous lines before writing.',
        fix: 'Use mode "a" (append) to preserve existing content.',
      },
      {
        mistake: 'Forgetting "\\n" when calling f.write()',
        whatHappens: 'write() does not add newlines, gluing all records onto one line.',
        fix: 'Include "\\n" explicitly at the end of each written line.',
      },
      {
        mistake: 'Using bare except: instead of except ValueError:',
        whatHappens: 'Swallows typos like NameError silently, making bugs impossible to find.',
        fix: 'Catch only the specific exception(s) you expect.',
      },
    ],
    questQuestions: [
      {
        id: 'ch12-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which file mode adds new lines to the end of an existing file without erasing it?',
        options: ['"r"', '"w"', '"a"', '"x"'],
        correctIndex: 2,
        explanation: 'Mode "a" opens the file for appending at the end.',
      },
      {
        id: 'ch12-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which exception does int("12a") raise?',
        options: ['TypeError', 'ValueError', 'NameError', 'SyntaxError'],
        correctIndex: 1,
        explanation: 'The argument is a string (valid type) but "12a" cannot be parsed as a base-10 integer -> ValueError.',
      },
      {
        id: 'ch12-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does f.readlines() return?',
        options: ['One giant string', 'A single line', 'A list of strings (one per line)', 'The number of lines'],
        correctIndex: 2,
        explanation: 'readlines() returns a list containing every line in the file (including trailing \\n).',
      },
      {
        id: 'ch12-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'When does the finally block execute in a try/except/else/finally statement?',
        options: ['Only on error', 'Only when no error happened', 'Always, error or not', 'Only when return is missing'],
        correctIndex: 2,
        explanation: 'finally always runs before leaving the try statement.',
      },
      {
        id: 'ch12-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'When does the else block execute in try/except/else?',
        options: ['When an exception is caught', 'Only when NO exception happened in try', 'Always', 'Never'],
        correctIndex: 1,
        explanation: 'else runs strictly when the try suite completed without raising any exception.',
      },
      {
        id: 'ch12-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why is with open(...) preferred over calling open() and close() manually?',
        options: [
          'It runs twice as fast',
          'It guarantees the file is closed automatically even if an exception occurs',
          'It converts all numbers to ints',
          'It prevents FileNotFoundError',
        ],
        correctIndex: 1,
        explanation: 'The context manager automatically closes the file handle on block exit, even during exceptions.',
      },
    ],
    codeExercises: [
      {
        id: 'ch12-ex1',
        number: 'Q16',
        stars: 2,
        marks: 5,
        title: 'Safe Division Helper',
        prompt:
          'Prompt for two numbers and divide them, gracefully handling both ValueError (bad text) and ZeroDivisionError (divide by 0).',
        starterCode: `try:
    a = float(input("Numerator: "))
    b = float(input("Denominator: "))
    # Print a / b safely
`,
        sampleInputs: ['25', '0'],
        solutionCode: `try:
    a = float(input("Numerator: "))
    b = float(input("Denominator: "))
    ans = a / b
except ValueError:
    print("Error: please enter valid numbers.")
except ZeroDivisionError:
    print("Error: cannot divide by zero.")
else:
    print(f"Result: {ans:.2f}")`,
        expectedOutput: `Numerator: 25
Denominator: 0
Error: cannot divide by zero.`,
        markScheme: '1m try floats, 1m except ValueError, 2m except ZeroDivisionError, 1m else result.',
      },
      {
        id: 'ch12-ex2',
        number: 'Q17',
        stars: 3,
        marks: 6,
        title: 'Marks File Processor (Pass Mark 60)',
        prompt:
          'Create marks.txt with 4 students, then read it and write results.txt with Name, Mark and Pass/Fail (pass >= 60). Print results.txt.',
        starterCode: `with open("marks.txt", "w") as f:
    f.write("Ann,78\\nRavi,52\\nMei,60\\nTom,88\\n")

# Read marks.txt, write results.txt, and print results.txt
`,
        solutionCode: `with open("marks.txt", "w") as f:
    f.write("Ann,78\\nRavi,52\\nMei,60\\nTom,88\\n")

with open("marks.txt", "r") as src, open("results.txt", "w") as dst:
    for line in src:
        name, raw = line.strip().split(",")
        mark = int(raw)
        outcome = "Pass" if mark >= 60 else "Fail"
        dst.write(f"{name},{mark},{outcome}\\n")

with open("results.txt", "r") as f:
    print(f.read().strip())`,
        expectedOutput: `Ann,78,Pass
Ravi,52,Fail
Mei,60,Pass
Tom,88,Pass`,
        markScheme: '2m with open read/write, 2m strip/split/int + >= 60 boundary, 2m clean output.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 13: TESTING AND DEBUGGING
  // =========================================================================
  {
    id: 13,
    worldId: 'part-3',
    title: 'Testing and Debugging',
    shortTitle: 'Testing & Debugging',
    bookQuestions: 14,
    bookMarks: 45,
    covers: [
      'Normal, Boundary & Erroneous test data',
      'Writing structured test plans',
      'assert statements (EXTRA)',
      'Black-box vs white-box & testing levels',
      'Reading tracebacks bottom-up',
      '7 debugging techniques & 8 classic bugs',
    ],
    bigIdea:
      'A program is not finished when it runs; it is finished when it gives the right answer for every kind of input. Testing compares expected results with actual results on purpose-chosen data. Debugging finds out why they differ, and fixes it.',
    accent: '#0D9488',
    accentDark: '#0A6E65',
    sections: [
      {
        id: '13.1',
        number: '13.1',
        title: 'Three Kinds of Test Data and Structured Test Plans',
        paragraphs: [
          'Good testing never picks random inputs. Always cover three categories: Normal (typical valid values inside the range), Boundary (exact edge values and 1 unit either side, where off-by-one bugs hide), and Erroneous (invalid values like -1, 101 or "abc" that must be rejected cleanly).',
          'A test plan table lists Test ID, Category, Input, Expected Output, Actual Output, and Pass/Fail.',
        ],
        table: {
          headers: ['Category', 'Example for mark (0..100)', 'What it checks'],
          rows: [
            ['Normal', '75, 52, 25', 'Typical inputs in the middle of each band'],
            ['Boundary', '0, 39, 40, 69, 70, 100', 'Exact cut-offs (< vs <= bugs!)'],
            ['Erroneous', '-1, 101, "abc", ""', 'Out-of-range or wrong-type handling'],
          ],
        },
      },
      {
        id: '13.2',
        number: '13.2',
        title: 'Testing Types, Levels and Automated assert Checks',
        isExtra: true,
        paragraphs: [
          'Black-box testing chooses tests solely from the specification (inputs and expected outputs) without reading the code. White-box testing inspects the code itself to exercise every if/else branch and loop path.',
          'Four levels build confidence upwards: Unit testing (individual functions) -> Integration testing (functions working together) -> System testing (complete program) -> Acceptance testing (real users confirm requirements).',
          'EXTRA: assert condition, "message" automates unit tests in Python. If condition is False, Python raises AssertionError.',
        ],
        codeExamples: [
          {
            title: 'Automated unit test with assert',
            code: `def is_valid_age(age):
    return isinstance(age, int) and 0 <= age <= 120

def test_is_valid_age():
    assert is_valid_age(25) is True     # normal
    assert is_valid_age(0) is True      # lower boundary
    assert is_valid_age(120) is True    # upper boundary
    assert is_valid_age(-1) is False    # erroneous
    assert is_valid_age(121) is False   # erroneous
    print("All 5 unit tests passed!")

test_is_valid_age()`,
            output: `All 5 unit tests passed!`,
            runnable: true,
          },
        ],
      },
      {
        id: '13.3',
        number: '13.3',
        title: 'Reading Tracebacks Bottom-Up and 7 Debugging Techniques',
        paragraphs: [
          'When Python crashes with a traceback, ALWAYS start at the LAST line! It gives the exact exception type and message, and the line right above it names the file and line number in your code.',
          'Seven reliable debugging moves: (1) Read the traceback bottom-up, (2) Reproduce with the smallest failing input, (3) Print intermediate values & types, (4) Dry-run with a trace table, (5) Rubber-duck explain each line out loud, (6) Step through with a debugger/breakpoints, (7) Binary-search comment out halves.',
        ],
      },
      {
        "id": "13.4",
        "number": "13.4",
        "title": "A Catalogue of Common Bugs",
        "paragraphs": [
          "Most bugs in exam code are one of a small set of repeat offenders. Learn their symptoms and you can find them in seconds during a dry run."
        ],
        "table": {
          "headers": [
            "Bug",
            "Example",
            "Symptom"
          ],
          "rows": [
            [
              "off-by-one",
              "range(1, 10) for 1 to 10",
              "one item too few"
            ],
            [
              "precedence",
              "a + b / 2",
              "wrong average"
            ],
            [
              "accumulator reset inside the loop",
              "total = 0 inside for",
              "total equals the last value"
            ],
            [
              "comparing strings instead of numbers",
              "\"10\" < \"9\" is True",
              "wrong order or maximum"
            ],
            [
              "wrong boundary",
              "mark > 40 for \"40 or more\"",
              "40 fails"
            ],
            [
              "and / or swapped",
              "mark < 0 and mark > 100",
              "invalid marks are never caught"
            ],
            [
              "integer division by accident",
              "7 // 2 for an average",
              "loses the .5"
            ],
            [
              "changing a list while looping over it",
              "remove() inside for",
              "items are skipped"
            ]
          ]
        },
        "codeExamples": [
          {
            "title": "Three of the bugs, live",
            "code": "a, b = 4, 6\nprint(\"precedence bug:\", a + b / 2, \"fixed:\", (a + b) / 2)\nprint(\"string compare:\", \"10\" < \"9\", \"fixed:\", 10 < 9)\nnums = [1, 2, 2, 3]\nfor n in nums:\n    if n == 2:\n        nums.remove(n)\nprint(\"remove while looping:\", nums)\nprint(\"fixed:\", [n for n in [1, 2, 2, 3] if n != 2])",
            "runnable": true,
            "output": "precedence bug: 7.0 fixed: 5.0\nstring compare: True fixed: False\nremove while looping: [1, 2, 3]\nfixed: [1, 3]"
          }
        ]
      },
    ],
    commonMistakes: [
      {
        mistake: 'Testing only "happy path" normal inputs',
        whatHappens: 'Off-by-one bugs at boundaries (> 40 instead of >= 40) slip straight into exams.',
        fix: 'Always test every exact boundary (39, 40, 41) plus invalid inputs.',
      },
      {
        mistake: 'Comparing numeric strings like "72" and "9" without int()',
        whatHappens: '"9" > "72" is True alphabetically because "9" comes after "7"!',
        fix: 'Convert strings to int/float before comparing or taking max().',
      },
    ],
    questQuestions: [
      {
        id: 'ch13-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'For a valid input range of 1 to 10 inclusive, which value is a BOUNDARY test case?',
        options: ['5', '10', '50', '"ten"'],
        correctIndex: 1,
        explanation: '1 and 10 (plus 0 and 11 right outside) are the boundary values.',
      },
      {
        id: 'ch13-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Where should you read FIRST in a Python traceback?',
        options: ['The very first line', 'The very last line', 'The middle line', 'Only line 1 of your file'],
        correctIndex: 1,
        explanation: 'The last line names the exception type and message; work upwards from there.',
      },
      {
        id: 'ch13-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'What happens when Python runs assert 2 + 2 == 5?',
        options: ['Prints False', 'Does nothing', 'Raises AssertionError', 'Returns False'],
        correctIndex: 2,
        explanation: 'A failing assert immediately raises AssertionError.',
      },
      {
        id: 'ch13-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'Testing how multiple functions work together is called:',
        options: ['Unit testing', 'Integration testing', 'Black-box testing', 'Dry running'],
        correctIndex: 1,
        explanation: 'Unit = single function; Integration = functions/modules combined together.',
      },
      {
        id: 'ch13-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'Choosing test cases by reading the code to hit every if/else branch is:',
        options: ['Black-box testing', 'White-box testing', 'Acceptance testing', 'Random testing'],
        correctIndex: 1,
        explanation: 'White-box testing looks inside the implementation to achieve branch/path coverage.',
      },
      {
        id: 'ch13-q6',
        kind: 'fix',
        marks: 2,
        prompt: 'Why does max(["72", "9", "58"]) return "9" instead of "72"?',
        options: [
          'max() cannot read lists',
          'Strings compare character-by-character ("9" > "7"), not numerically',
          'Python sorts lists backwards',
          '72 is an even number',
        ],
        correctIndex: 1,
        explanation: 'Convert to ints first: max(int(x) for x in ["72", "9", "58"]) returns 72.',
      },
    ],
    codeExercises: [
      {
        id: 'ch13-ex1',
        number: 'Q14',
        stars: 2,
        marks: 5,
        title: 'Debug count_passes() (Two Classic Bugs!)',
        prompt:
          'Fix the two bugs in count_passes(marks) so it correctly counts marks >= 40. Test on [39, 40, 72, 20, 40] -> expected 3.',
        starterCode: `def count_passes(marks):
    for m in marks:
        count = 0        # BUG 1!
        if m > 40:       # BUG 2!
            count += 1
    return count

print("Passes:", count_passes([39, 40, 72, 20, 40]))`,
        solutionCode: `def count_passes(marks):
    count = 0
    for m in marks:
        if m >= 40:
            count += 1
    return count

assert count_passes([39, 40, 72, 20, 40]) == 3
assert count_passes([]) == 0
print("Passes:", count_passes([39, 40, 72, 20, 40]))`,
        expectedOutput: `Passes: 3`,
        markScheme: '2m move count = 0 before loop, 2m change > 40 to >= 40, 1m asserts pass.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 14: SEARCHING AND SORTING (EXTRA)
  // =========================================================================
  {
    id: 14,
    worldId: 'part-3',
    title: 'Searching and Sorting',
    shortTitle: 'Search & Sort',
    isExtra: true,
    bookQuestions: 13,
    bookMarks: 40,
    covers: [
      'Linear search (unsorted OK, O(n))',
      'Binary search (sorted only, O(log2 n))',
      'Bubble sort (adjacent swaps + early stop)',
      'Selection sort (min to front, <=1 swap/pass)',
      'Python Timsort built-in',
    ],
    bigIdea:
      'Searching and sorting are the classic algorithms every programmer must be able to explain, trace and write. Linear search checks items one by one; binary search halves a sorted list at each step. Bubble sort swaps neighbours; selection sort picks the smallest item each time.',
    accent: '#0D9488',
    accentDark: '#0A6E65',
    visualizer: 'algo-arena',
    sections: [
      {
        id: '14.1',
        number: '14.1',
        title: 'Linear Search vs Binary Search',
        isExtra: true,
        paragraphs: [
          'Linear search scans from index 0 to the end until it finds the target or runs out. It works on ANY list (sorted or unsorted) and checks up to n items in the worst case.',
          'Binary search REQUIRES a sorted list. It tracks low = 0 and high = len(data) - 1, checks mid = (low + high) // 2, and discards half the remaining list every step! On 1,000 items it takes at most ~10 checks; on 1,000,000 items, at most ~20 checks!',
        ],
        codeExamples: [
          {
            title: 'Binary search returning (index, comparisons)',
            code: `def binary_search(data, target):
    low, high = 0, len(data) - 1
    steps = 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if data[mid] == target:
            return mid, steps
        elif target < data[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return -1, steps

nums = [4, 7, 11, 15, 19, 23, 30, 42]
idx, checks = binary_search(nums, 23)
print(f"Found 23 at index {idx} in {checks} checks")`,
            output: `Found 23 at index 5 in 3 checks`,
            runnable: true,
          },
        ],
      },
      {
        id: '14.2',
        number: '14.2',
        title: 'Bubble Sort vs Selection Sort (and Timsort)',
        isExtra: true,
        paragraphs: [
          'Bubble sort repeatedly compares adjacent pairs and swaps them if out of order. After Pass 1 of ascending bubble sort, the LARGEST element is guaranteed to sit at the very last position! Adding a swapped flag lets bubble sort stop early if the list is already sorted.',
          'Selection sort scans the unsorted suffix to find the smallest element and swaps it into position i once per pass (at most 1 swap per pass, fewer swaps than bubble sort, though no early stop). Both do roughly n^2 / 2 comparisons.',
          'In real projects, Python\'s built-in .sort() and sorted() use Timsort, which is dramatically faster on large data.',
        ],
        table: {
          headers: ['Algorithm', 'Precondition', 'Worst-case work', 'Key trait'],
          rows: [
            ['Linear Search', 'None', 'n checks', 'Works on unsorted lists'],
            ['Binary Search', 'MUST be sorted', 'log2(n) checks (~10 for 1000)', 'Halves search window each step'],
            ['Bubble Sort', 'None', '~n^2 / 2 comparisons', 'Adjacent swaps; early stop via swapped flag'],
            ['Selection Sort', 'None', '~n^2 / 2 comparisons', 'At most 1 swap per pass; puts smallest at front'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Running binary search on an unsorted list',
        whatHappens: 'Silently returns -1 even when the item is clearly present.',
        fix: 'Sort the list first or use linear search.',
      },
      {
        mistake: 'Writing while low < high: instead of while low <= high: in binary search',
        whatHappens: 'Misses the target when it sits on the single remaining element low == high.',
        fix: 'Always use while low <= high:.',
      },
    ],
    questQuestions: [
      {
        id: 'ch14-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'At most how many comparisons does binary search need on a sorted list of 1,000 items?',
        options: ['About 10', 'About 100', 'About 500', '1,000'],
        correctIndex: 0,
        explanation: '2^10 = 1024, so halving 1,000 items takes at most 10 comparisons.',
      },
      {
        id: 'ch14-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which search algorithm MUST you use if the list is NOT sorted?',
        options: ['Binary search', 'Linear search', 'Bubble search', 'Timsort'],
        correctIndex: 1,
        explanation: 'Binary search requires sorted order; linear search works on any list.',
      },
      {
        id: 'ch14-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'After Pass 1 of an ascending Bubble Sort on [4, 3, 2, 1], what is the list?',
        options: ['[1, 2, 3, 4]', '[3, 2, 1, 4]', '[1, 4, 3, 2]', '[3, 4, 2, 1]'],
        correctIndex: 1,
        explanation: 'The largest value 4 bubbles all the way to the end: [3, 2, 1, 4].',
      },
      {
        id: 'ch14-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'Why does Bubble Sort track a swapped boolean flag?',
        options: [
          'To count items',
          'To stop early when a full pass makes zero swaps (list is already sorted)',
          'To sort in descending order',
          'To avoid using len()',
        ],
        correctIndex: 1,
        explanation: 'If no swaps occur during a pass, the list is already sorted and remaining passes can be skipped.',
      },
      {
        id: 'ch14-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What sorting algorithm powers Python\'s built-in sorted() and list.sort()?',
        options: ['Bubble sort', 'Selection sort', 'Timsort', 'Linear sort'],
        correctIndex: 2,
        explanation: 'Python uses Timsort, a hybrid merge/insertion sort designed for real-world data.',
      },
      {
        id: 'ch14-q6',
        kind: 'trace',
        marks: 2,
        prompt: 'In binary search on [4, 7, 11, 15, 19, 23, 30, 42] for 23, what is the FIRST mid index checked?',
        options: ['2', '3 (value 15)', '4 (value 19)', '5 (value 23)'],
        correctIndex: 1,
        explanation: 'low=0, high=7 -> mid=(0+7)//2 = 3 (value 15). Since 23 > 15, next low becomes 4.',
      },
    ],
    codeExercises: [
      {
        id: 'ch14-ex1',
        number: 'Q12',
        stars: 2,
        marks: 6,
        title: 'Descending Bubble Sort Returning Swap Count',
        prompt: 'Implement bubble_sort_desc(items) that sorts a copy in descending order and returns (sorted_list, swap_count). Test on [4, 1, 9, 2, 7].',
        starterCode: `def bubble_sort_desc(items):
    data = items.copy()
    swaps = 0
    # Bubble sort descending with early stop
    return data, swaps

print(bubble_sort_desc([4, 1, 9, 2, 7]))`,
        solutionCode: `def bubble_sort_desc(items):
    data = items.copy()
    n = len(data)
    swaps = 0
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if data[j] < data[j + 1]:
                data[j], data[j + 1] = data[j + 1], data[j]
                swaps += 1
                swapped = True
        if not swapped:
            break
    return data, swaps

print(bubble_sort_desc([4, 1, 9, 2, 7]))`,
        expectedOutput: `([9, 7, 4, 2, 1], 7)`,
        markScheme: '2m nested loops, 2m < comparison & swap counter, 1m early stop, 1m returns tuple.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 15: VERSION CONTROL WITH GIT
  // =========================================================================
  {
    id: 15,
    worldId: 'part-3',
    title: 'Version Control with Git',
    shortTitle: 'Git & VCS',
    bookQuestions: 13,
    bookMarks: 42,
    covers: [
      '4 core ideas: Commit, Repo, Branch, Merge',
      'Local vs Centralised vs Distributed VCS',
      'Git history (Linus Torvalds, 2005) & Git vs GitHub',
      'The 3 Git areas: Working -> Staging -> Repo',
      'Branching, HEAD & fast-forward merge',
      'Remotes: clone, push, pull, fetch & PATs',
    ],
    bigIdea:
      'Version control is a time machine for a project. Instead of saving copies called Final_v1, Final_v2 and Final_final, you save commits: snapshots of the whole project, each with a message, an author and a time. You can go back to any of them, work on new ideas in branches, and merge them in when they work.',
    accent: '#0D9488',
    accentDark: '#0A6E65',
    visualizer: 'git-timemachine',
    sections: [
      {
        id: '15.1',
        number: '15.1',
        title: 'Four Core Ideas and Three Generations of VCS',
        paragraphs: [
          'Version control rests on four concepts: a Commit (an immutable snapshot with author, timestamp and message), a Repository (the project plus its entire commit history), a Branch (a parallel line of work), and a Merge (combining changes from one branch into another).',
          'Four major benefits: Collaboration (teams edit safely in parallel), Accountability (who changed what and why), Safety Net (roll back broken code), and Traceability (full audit trail).',
        ],
        table: {
          headers: ['Type', 'Example', 'How it works', 'Main limitation / strength'],
          rows: [
            ['Local VCS', 'RCS', 'History stored only on your own PC', 'No collaboration; disk failure loses everything'],
            ['Centralised VCS', 'SVN', 'One central server holds full history', 'Single point of failure; needs network to commit'],
            ['Distributed VCS', 'Git', 'Every developer clones the FULL history locally', 'Works offline, fast commits, natural backup'],
          ],
        },
      },
      {
        id: '15.2',
        number: '15.2',
        title: 'Git History and Git vs GitHub',
        paragraphs: [
          'Git was created by Linus Torvalds on 7 April 2005 for the Linux kernel after licensing changes to BitKeeper, and has been maintained since 2005 by Junio Hamano.',
          'Exam favourite: Git is the local command-line version control tool installed on your machine; GitHub is a cloud web hosting service for Git repositories that adds pull requests, issues, and collaboration.',
        ],
      },
      {
        id: '15.3',
        number: '15.3',
        title: 'The Three Git Areas and Essential Commands',
        paragraphs: [
          'Files travel through three local zones before reaching a remote: Working Directory (files you edit) --[git add]--> Staging Area (the next snapshot draft) --[git commit]--> Local Repository (permanent history) --[git push]--> Remote (GitHub).',
          'Try the interactive Git Time Machine lab below to move files through every zone and perform a branch & merge!',
        ],
        table: {
          headers: ['Command', 'What it does'],
          rows: [
            ['git init', 'Create a brand-new local Git repository (.git folder)'],
            ['git status', 'Inspect modified, untracked and staged files'],
            ['git add <file> / git add .', 'Move changes from Working Directory to Staging Area'],
            ['git commit -m "msg"', 'Save staged snapshot permanently into Local Repository'],
            ['git log --oneline', 'View commit history compactly'],
            ['git branch <name> / git switch -c <name>', 'Create / switch to a feature branch (moves HEAD)'],
            ['git merge <branch>', 'Combine <branch> into the currently active branch'],
            ['git clone <url>', 'Copy a remote repository and its full history locally'],
            ['git push / git pull / git fetch', 'Upload commits / fetch+merge / fetch without merging'],
          ],
        },
        codeExamples: [
          {
            title: 'Standard local + remote workflow (VersionDemo)',
            code: `mkdir VersionDemo && cd VersionDemo
git init
echo "Hello Git" > greetings.txt
git add greetings.txt
git commit -m "Add initial greetings file"
git switch -c feature-welcome
git add .
git commit -m "Add welcome banner"
git switch main
git merge feature-welcome
git remote add origin https://github.com/user/VersionDemo.git
git push -u origin main`,
            isTerminal: true,
            runnable: false,
          },
        ],
        tip:
          'When pushing over HTTPS to GitHub, GitHub no longer accepts account passwords; authenticate with a Personal Access Token (PAT) or SSH key.',
      },
    ],
    commonMistakes: [
      {
        mistake: 'Running git commit without running git add first',
        whatHappens: 'Git reports "nothing added to commit" because the staging area is empty.',
        fix: 'Stage files with git add <file> or git add . before committing.',
      },
      {
        mistake: 'Confusing Git with GitHub in theory exams or Viva',
        whatHappens: 'Loses easy definition marks.',
        fix: 'Git = distributed VCS software on your PC; GitHub = web hosting platform for Git repos.',
      },
      {
        mistake: 'Confusing git pull with git fetch',
        whatHappens: 'git fetch downloads remote commits without touching your files; git pull fetches AND merges them.',
        fix: 'Remember: pull = fetch + merge.',
      },
    ],
    questQuestions: [
      {
        id: 'ch15-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which command initializes a new local Git repository in the current folder?',
        options: ['git start', 'git init', 'git create', 'git new'],
        correctIndex: 1,
        explanation: 'git init creates the .git directory turning the folder into a repository.',
      },
      {
        id: 'ch15-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which command stages ALL modified and untracked files in the current directory?',
        options: ['git commit .', 'git add .', 'git stage all', 'git push .'],
        correctIndex: 1,
        explanation: 'git add . moves changes into the staging area ready for the next commit.',
      },
      {
        id: 'ch15-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which command uploads your local commits to a remote repository like GitHub?',
        options: ['git pull', 'git clone', 'git push', 'git save'],
        correctIndex: 2,
        explanation: 'git push sends committed snapshots from your local repo to the remote.',
      },
      {
        id: 'ch15-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'What type of Version Control System is Git?',
        options: ['Local', 'Centralised', 'Distributed', 'Cloud-only'],
        correctIndex: 2,
        explanation: 'Git is a Distributed VCS: every developer has a full local copy of the repository history.',
      },
      {
        id: 'ch15-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What is the difference between git fetch and git pull?',
        options: [
          'They are identical',
          'git fetch downloads remote history without merging; git pull fetches AND merges',
          'git pull uploads commits; git fetch downloads them',
          'git fetch deletes branches',
        ],
        correctIndex: 1,
        explanation: 'git fetch updates remote-tracking refs safely; git pull runs fetch followed by merge.',
      },
      {
        id: 'ch15-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which command saves the currently staged changes as a permanent snapshot in your local repository?',
        options: ['git add', 'git commit', 'git status', 'git branch'],
        correctIndex: 1,
        explanation: 'git commit records the staging area snapshot into the local repository history.',
      },
    ],
    codeExercises: [
      {
        id: 'ch15-ex1',
        number: 'Q12',
        stars: 1,
        marks: 4,
        title: 'Commit History Inspector Simulator',
        prompt:
          'Run this Python simulation of Git commit snapshots to verify how each commit links back to its parent ID and how HEAD tracks the active branch.',
        starterCode: `commits = [
    {"id": "a1b2c3", "msg": "Initial commit", "parent": None},
    {"id": "d4e5f6", "msg": "Add grade function", "parent": "a1b2c3"},
    {"id": "g7h8i9", "msg": "Fix boundary >= 40", "parent": "d4e5f6"},
]

# Print git log --oneline from newest to oldest
`,
        solutionCode: `commits = [
    {"id": "a1b2c3", "msg": "Initial commit", "parent": None},
    {"id": "d4e5f6", "msg": "Add grade function", "parent": "a1b2c3"},
    {"id": "g7h8i9", "msg": "Fix boundary >= 40", "parent": "d4e5f6"},
]

print("HEAD -> main")
for c in reversed(commits):
    print(f"{c['id']}  {c['msg']}")`,
        expectedOutput: `HEAD -> main
g7h8i9  Fix boundary >= 40
d4e5f6  Add grade function
a1b2c3  Initial commit`,
        markScheme: '2m reverse traversal from HEAD, 2m clean id + message output.',
      },
    ],
  },
];
