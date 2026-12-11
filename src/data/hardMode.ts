// Hard Mode: two tricky quiz questions and two auto-graded three-star
// challenges per chapter. Every answer and expected output below was
// produced by running the code through the site's own Python runner
// (src/lib/python/run_user_code.py) in CPython 3.13 and in Pyodide 0.26.4
// (Python 3.12, the Python this site runs in the browser);
// each challenge's tests fail on its starter code and pass on its model
// solution; NumPy/pandas items were run with numpy 1.26.4 and pandas 2.2.0,
// the versions the browser loads. If you change an item, re-run all three checks.
import type { CodeChallengeExercise, QuizQuestion } from './types';

export const HARD_QUIZ: Record<number, QuizQuestion[]> = {
  "1": [
    {
      "id": "h1-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "This file has a mistake on line 3. What does Python print when you run it?",
      "marks": 4,
      "code": "print(\"start\")\nx = 5\nif x > 3\n    print(\"big\")\nprint(\"end\")",
      "options": [
        "start, then a SyntaxError",
        "Nothing: a SyntaxError is reported before any line runs",
        "start big end",
        "start end"
      ],
      "correctIndex": 1,
      "explanation": "Python compiles the whole file to bytecode before running line 1. The missing colon is found at compile time, so not even \"start\" is printed. Compare this with a runtime error, which only stops the program when that line is reached."
    },
    {
      "id": "h1-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Now the mistake only shows up while running. What is printed before the program stops?",
      "marks": 4,
      "code": "print(\"A\")\ntotal = 10\nprint(\"B\", total)\nratio = total / 0\nprint(\"C\")",
      "options": [
        "Nothing: the error is found before running",
        "A, then a ZeroDivisionError",
        "A and B 10, then a ZeroDivisionError",
        "A, B 10 and C, then a ZeroDivisionError"
      ],
      "correctIndex": 2,
      "explanation": "Dividing by zero is legal syntax, so the file compiles. The interpreter runs statements in order, prints A and B 10, then crashes on line 4. Line 5 never runs."
    }
  ],
  "2": [
    {
      "id": "h2-q1",
      "kind": "trace",
      "level": "hard",
      "prompt": "Dry-run this post-test loop. What is output?",
      "marks": 4,
      "code": "SET n TO 10\nSET count TO 0\nREPEAT\n    SET n TO n DIV 3\n    SET count TO count + 1\nUNTIL n < 1\nOUTPUT count",
      "codeLanguage": "pseudocode",
      "options": [
        "2",
        "3",
        "4",
        "It never stops"
      ],
      "correctIndex": 1,
      "explanation": "REPEAT runs the body before testing. n goes 10 -> 3 (count 1) -> 1 (count 2) -> 0 (count 3). Only then is n < 1 true, so the output is 3. A pre-test WHILE n >= 1 loop would give the same here, but REPEAT always runs at least once."
    },
    {
      "id": "h2-q2",
      "kind": "mcq",
      "level": "hard",
      "prompt": "SET x TO 1, then WHILE x <> 10 DO SET x TO x + 2 ENDWHILE. Which property of a good algorithm does this break?",
      "marks": 4,
      "code": "SET x TO 1\nWHILE x <> 10 DO\n    SET x TO x + 2\nENDWHILE\nOUTPUT x",
      "codeLanguage": "pseudocode",
      "options": [
        "Finiteness: x jumps 9 -> 11 and never equals 10, so the loop never ends",
        "Definiteness: the steps are ambiguous",
        "It is fine: it outputs 11",
        "Input: it needs at least one input"
      ],
      "correctIndex": 0,
      "explanation": "x takes only odd values (1, 3, 5, 7, 9, 11, ...), so x <> 10 stays true forever. Every algorithm must finish after a finite number of steps. Testing x < 10 instead of x <> 10 fixes it."
    }
  ],
  "3": [
    {
      "id": "h3-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Strings, ints and floats meet. What is printed?",
      "marks": 4,
      "code": "a = \"7\"\nb = 3\nprint(a * b, int(a) * b, float(a) / b)",
      "options": [
        "21 21 2.33",
        "777 21 2.3333333333333335",
        "TypeError",
        "777 21 2.33"
      ],
      "correctIndex": 1,
      "explanation": "\"7\" * 3 repeats the string to \"777\". int(\"7\") * 3 is 21. float(\"7\") / 3 prints all 17 significant digits, 2.3333333333333335, because print does not round unless you format it."
    },
    {
      "id": "h3-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Read the format specs carefully. What is printed?",
      "marks": 4,
      "code": "price = 1234.5\nqty = 3\nprint(f\"{qty:>3}|{price:,.2f}|{price * qty:08.1f}\")",
      "options": [
        "3|1234.50|3703.5",
        "  3|1,234.50|003703.5",
        "3  |1,234.50|3703.50",
        "  3|1,234.5|0003703.5"
      ],
      "correctIndex": 1,
      "explanation": ">3 right-aligns in 3 characters. ,.2f adds a thousands separator and 2 decimals. 08.1f pads with zeros to a total width of 8 characters, decimal point included: 003703.5."
    }
  ],
  "4": [
    {
      "id": "h4-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Floor division, modulo and rounding with negatives. What is printed?",
      "marks": 4,
      "code": "print(-7 // 2, -7 % 2, 7 // -2, round(2.5), round(3.5))",
      "options": [
        "-3 -1 -3 3 4",
        "-4 1 -4 2 4",
        "-4 -1 -3 2 4",
        "-3 1 -4 3 4"
      ],
      "correctIndex": 1,
      "explanation": "// rounds down towards minus infinity, so -7 // 2 is -4 and 7 // -2 is -4. % takes the sign of the divisor: -7 % 2 is 1, because -4 * 2 + 1 == -7. round() uses banker's rounding: halves go to the even number, so 2.5 -> 2 and 3.5 -> 4."
    },
    {
      "id": "h4-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Precedence and chained comparisons. What is printed?",
      "marks": 4,
      "code": "x = 5\nprint(2 ** 3 ** 2, -2 ** 2, 1 < x < 10 == True, not x == 5 or x > 3)",
      "options": [
        "64 4 True True",
        "512 -4 False True",
        "512 4 True False",
        "64 -4 False False"
      ],
      "correctIndex": 1,
      "explanation": "** is right-associative: 2 ** (3 ** 2) is 2 ** 9 = 512. ** binds tighter than unary minus, so -2 ** 2 is -(2 ** 2) = -4. 1 < x < 10 == True chains to (1 < x) and (x < 10) and (10 == True), and the last part is False. not applies to x == 5, giving False, then or x > 3 gives True."
    }
  ],
  "5": [
    {
      "id": "h5-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Watch the if / if / elif structure. What grade is printed for 85?",
      "marks": 4,
      "code": "score = 85\ngrade = \"F\"\nif score >= 50:\n    grade = \"C\"\nif score >= 70:\n    grade = \"B\"\nelif score >= 80:\n    grade = \"A\"\nprint(grade)",
      "options": [
        "A",
        "B",
        "C",
        "F"
      ],
      "correctIndex": 1,
      "explanation": "The first if sets C. The second if starts a new chain: 85 >= 70 is true, so grade becomes B and its elif is skipped. The bigger threshold must be tested first: if score >= 80 ... elif score >= 70 ..."
    },
    {
      "id": "h5-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Truthiness and short-circuiting. What is printed?",
      "marks": 4,
      "code": "name = \"\"\nage = 0\nitems = [0]\nprint(bool(name or \"guest\"), name or \"guest\", age and 10 / age, bool(items))",
      "options": [
        "True guest 0 True",
        "False guest ZeroDivisionError",
        "True guest 0 False",
        "True  0 True"
      ],
      "correctIndex": 0,
      "explanation": "or returns the first truthy value: \"\" is falsy, so the result is \"guest\". and returns the first falsy value: age is 0, so 10 / age never runs and no error is raised. [0] is a non-empty list, so it is truthy even though it holds a zero."
    }
  ],
  "6": [
    {
      "id": "h6-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "The loop variable outlives the loop. What is printed?",
      "marks": 4,
      "code": "total = 0\nfor i in range(1, 10, 3):\n    total += i\nprint(total, i)",
      "options": [
        "12 10",
        "12 7",
        "22 10",
        "15 7"
      ],
      "correctIndex": 1,
      "explanation": "range(1, 10, 3) gives 1, 4, 7 (10 is excluded). total is 12. After the loop, i keeps its last value, 7; it never becomes 10."
    },
    {
      "id": "h6-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "A while loop with an else clause. What is printed?",
      "marks": 4,
      "code": "n = 10\nsteps = 0\nwhile n != 1:\n    n = n // 2 if n % 2 == 0 else 3 * n + 1\n    steps += 1\nelse:\n    steps += 100\nprint(steps)",
      "options": [
        "6",
        "7",
        "106",
        "107"
      ],
      "correctIndex": 2,
      "explanation": "n goes 10, 5, 16, 8, 4, 2, 1: that is 6 steps. A loop's else block runs when the loop ends normally (not through break), so 100 is added: 106."
    }
  ],
  "7": [
    {
      "id": "h7-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Negative steps and out-of-range slices. What is printed?",
      "marks": 4,
      "code": "s = \"PYTHONISTA\"\nprint(s[::-3], s[-2:2:-2], s[3:100])",
      "options": [
        "ATSN TIO HONISTA",
        "AIHP TIO HONISTA",
        "AIHP TNH IndexError",
        "ASOT TIO HONIST"
      ],
      "correctIndex": 1,
      "explanation": "s[::-3] starts at the last index (9, A) and steps back 3: indexes 9, 6, 3, 0 give AIHP. s[-2:2:-2] starts at index 8 (T) and steps back 2 while staying above index 2: 8, 6, 4 give TIO. Slices never raise IndexError; s[3:100] just stops at the end."
    },
    {
      "id": "h7-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Strings are immutable. What is printed?",
      "marks": 4,
      "code": "s = \"banana\"\nt = s.replace(\"a\", \"o\", 2)\ns.upper()\nprint(s, t, s.find(\"n\", 3), s.count(\"ana\"))",
      "options": [
        "BANANA bonona 4 2",
        "banana bonona 4 1",
        "banana bonona 2 2",
        "banana bonono 4 1"
      ],
      "correctIndex": 1,
      "explanation": "s.upper() makes a new string and throws it away, so s is unchanged. replace(..., 2) changes only the first two a's. find('n', 3) starts looking at index 3 and finds the n at 4. count() counts non-overlapping matches, so 'ana' at index 1 uses up the a at 3 and only one match is counted."
    }
  ],
  "8": [
    {
      "id": "h8-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "List multiplication and aliasing. What is printed?",
      "marks": 4,
      "code": "grid = [[0] * 3] * 2\ngrid[0][0] = 9\nrow = grid[1]\nrow.append(5)\nprint(grid)",
      "options": [
        "[[9, 0, 0], [0, 0, 0, 5]]",
        "[[9, 0, 0, 5], [9, 0, 0, 5]]",
        "[[9, 0, 0], [0, 0, 0]]",
        "[[9, 0, 0, 5], [0, 0, 0]]"
      ],
      "correctIndex": 1,
      "explanation": "[[0] * 3] * 2 copies the reference, not the inner list, so both rows are the same list object. Changing grid[0] or appending through row changes 'both' rows. Build grids with [[0] * 3 for _ in range(2)]."
    },
    {
      "id": "h8-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "sort(), sorted() and copies. What is printed?",
      "marks": 4,
      "code": "a = [3, 1, 2]\nb = a\nc = a[:]\na.sort()\nd = sorted(c, reverse=True)\nprint(b, c, d, a.sort())",
      "options": [
        "[3, 1, 2] [3, 1, 2] [3, 2, 1] [1, 2, 3]",
        "[1, 2, 3] [3, 1, 2] [3, 2, 1] None",
        "[1, 2, 3] [1, 2, 3] [3, 2, 1] None",
        "[1, 2, 3] [3, 1, 2] [1, 2, 3] None"
      ],
      "correctIndex": 1,
      "explanation": "b is another name for a, so it shows the sorted list. c = a[:] is a copy made before sorting. sorted() returns a new list. list.sort() sorts in place and returns None, which is what the last argument prints."
    }
  ],
  "9": [
    {
      "id": "h9-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "1, True and 1.0 as dictionary keys. What is printed?",
      "marks": 4,
      "code": "d = {1: \"a\", True: \"b\", 1.0: \"c\"}\nprint(len(d), d[1])",
      "options": [
        "3 a",
        "1 c",
        "1 a",
        "2 c"
      ],
      "correctIndex": 1,
      "explanation": "1 == True == 1.0 and they have the same hash, so they are the same key. The first key object (1) is kept, but each later assignment overwrites the value. One entry, value 'c'."
    },
    {
      "id": "h9-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Tuples need a comma; sets have operators. What is printed?",
      "marks": 4,
      "code": "t = (5)\nu = (5,)\ns = {3, 1, 2} | {2, 4}\nprint(type(t).__name__, len(u), sorted(s - {1, 9}), {1, 2} ^ {2, 3})",
      "options": [
        "tuple 1 [2, 3, 4] {1, 3}",
        "int 1 [2, 3, 4] {1, 3}",
        "int 1 [2, 3, 4, 9] {2}",
        "int 5 [2, 3, 4] {1, 2, 3}"
      ],
      "correctIndex": 1,
      "explanation": "(5) is just 5 in brackets; the comma makes a tuple. | is union, - removes items (9 was never there), and ^ (symmetric difference) keeps the items that are in exactly one set."
    }
  ],
  "10": [
    {
      "id": "h10-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "A mutable default argument. What is printed?",
      "marks": 4,
      "code": "def add(item, bag=[]):\n    bag.append(item)\n    return bag\n\nadd(1)\nadd(2)\nprint(add(3), add(4, []))",
      "options": [
        "[3] [4]",
        "[1, 2, 3] [4]",
        "[1, 2, 3] [1, 2, 3, 4]",
        "[3] [1, 2, 3, 4]"
      ],
      "correctIndex": 1,
      "explanation": "The default list is created once, when def runs, and shared by every call that leaves bag out. Calls 1-3 keep appending to it. add(4, []) passes a fresh list. Use bag=None and create the list inside the function."
    },
    {
      "id": "h10-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Nested functions and nonlocal. What is printed?",
      "marks": 4,
      "code": "x = 10\n\ndef f():\n    x = 20\n    def g():\n        nonlocal x\n        x += 1\n        return x\n    return g() + x\n\nprint(f(), x)",
      "options": [
        "41 10",
        "42 10",
        "42 11",
        "31 21"
      ],
      "correctIndex": 1,
      "explanation": "nonlocal x refers to f's x (20), not the global. g() makes it 21 and returns 21; then + x adds the updated 21, giving 42. The global x was never touched, so it is still 10."
    }
  ],
  "11": [
    {
      "id": "h11-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Two ways to import from math. What is printed?",
      "marks": 4,
      "code": "import math as m\nfrom math import sqrt as root\nprint(m.floor(-2.5), root(16), m.ceil(-2.5), round(-2.5))",
      "options": [
        "-2 4 -3 -3",
        "-3 4.0 -2 -2",
        "-3 4 -2 -3",
        "-2 4.0 -3 -2"
      ],
      "correctIndex": 1,
      "explanation": "floor goes down (-3), ceil goes up (-2). sqrt always returns a float (4.0). round(-2.5) uses banker's rounding to the even neighbour, -2."
    },
    {
      "id": "h11-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "A star import followed by a new variable. What is printed?",
      "marks": 4,
      "code": "from math import *\npow = 3\nprint(pow ** 2, e > 2.7, floor(pi))",
      "options": [
        "9 True 3",
        "TypeError",
        "9.0 True 3",
        "NameError: e"
      ],
      "correctIndex": 0,
      "explanation": "from math import * dumps every public name (pow, e, pi, floor, ...) into your module. pow = 3 then silently replaces math.pow with a number. That works here, but it is exactly why star imports cause hard-to-find bugs."
    }
  ],
  "12": [
    {
      "id": "h12-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "return inside try, with a finally block. What is printed?",
      "marks": 4,
      "code": "def f():\n    try:\n        return \"try\"\n    finally:\n        print(\"finally\", end=\" \")\n\nprint(f())",
      "options": [
        "try",
        "finally try",
        "try finally",
        "finally"
      ],
      "correctIndex": 1,
      "explanation": "finally always runs, even when the try block returns. The return value is ready, finally prints, and only then does f() hand back 'try' for the outer print."
    },
    {
      "id": "h12-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "try, except, else and finally together. What is printed?",
      "marks": 4,
      "code": "def parse(x):\n    try:\n        n = int(x)\n        r = 10 / n\n    except ValueError:\n        return \"bad\"\n    except ZeroDivisionError:\n        return \"zero\"\n    else:\n        return r\n    finally:\n        print(\"*\", end=\"\")\n\nprint(parse(\"5\"), parse(\"0\"), parse(\"x\"))",
      "options": [
        "2.0 zero bad ***",
        "***2.0 zero bad",
        "*2.0 *zero *bad",
        "2.0 zero bad"
      ],
      "correctIndex": 1,
      "explanation": "All three calls run (printing * each time in finally) before print() can show its arguments. else runs only when try raised nothing, so parse('5') returns 2.0."
    }
  ],
  "13": [
    {
      "id": "h13-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "This test always passes. What is printed when x is 0?",
      "marks": 4,
      "code": "x = 0\ntry:\n    assert(x > 5, \"x too small\")\n    print(\"passed\")\nexcept AssertionError:\n    print(\"failed\")",
      "options": [
        "failed",
        "passed",
        "AssertionError: x too small",
        "SyntaxError"
      ],
      "correctIndex": 1,
      "explanation": "The brackets turn the assert's argument into a tuple: (False, 'x too small'). A non-empty tuple is truthy, so the assertion can never fail (Python only shows a SyntaxWarning). Write assert x > 5, \"x too small\"."
    },
    {
      "id": "h13-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Comparing floats in a test. What is printed?",
      "marks": 4,
      "code": "print(0.1 + 0.2 == 0.3, round(0.1 + 0.2, 10) == 0.3, abs((0.1 + 0.2) - 0.3) < 1e-9)",
      "options": [
        "True True True",
        "False True True",
        "False False True",
        "False True False"
      ],
      "correctIndex": 1,
      "explanation": "0.1 + 0.2 is 0.30000000000000004 in binary floating point, so == fails. Tests should compare with a tolerance: round(), abs(a - b) < tolerance, or math.isclose."
    }
  ],
  "14": [
    {
      "id": "h14-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Binary search on a list that is not sorted. What is printed?",
      "marks": 4,
      "code": "def bsearch(a, t):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == t:\n            return mid\n        if a[mid] < t:\n            lo = mid + 1\n        else:\n            hi = mid - 1\n    return -1\n\ndata = [9, 2, 7, 4, 5, 1]\nprint(bsearch(data, 9), bsearch(data, 7), bsearch(sorted(data), 9))",
      "options": [
        "0 2 5",
        "-1 2 5",
        "-1 -1 5",
        "0 2 -1"
      ],
      "correctIndex": 1,
      "explanation": "Looking for 9: mid 2 holds 7 < 9, so lo moves right past the 9 at index 0, which is never seen again: -1. 7 is found at the first mid by luck. On the sorted list [1, 2, 4, 5, 7, 9], 9 is at index 5."
    },
    {
      "id": "h14-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Sorting by one field keeps ties in order. What is printed?",
      "marks": 4,
      "code": "people = [(\"Ana\", 30), (\"Ben\", 25), (\"Cal\", 30), (\"Dee\", 25)]\nby_age = sorted(people, key=lambda p: p[1])\nprint([n for n, _ in by_age], [n for n, _ in sorted(people, key=lambda p: -p[1])])",
      "options": [
        "['Ben', 'Dee', 'Ana', 'Cal'] ['Ana', 'Cal', 'Ben', 'Dee']",
        "['Dee', 'Ben', 'Cal', 'Ana'] ['Cal', 'Ana', 'Dee', 'Ben']",
        "['Ben', 'Dee', 'Ana', 'Cal'] ['Cal', 'Ana', 'Dee', 'Ben']",
        "['Ana', 'Ben', 'Cal', 'Dee'] ['Ana', 'Ben', 'Cal', 'Dee']"
      ],
      "correctIndex": 0,
      "explanation": "Python's sort is stable: items with equal keys keep their original order. So Ben stays before Dee and Ana before Cal in both sorts, even when sorting by descending age."
    }
  ],
  "15": [
    {
      "id": "h15-q1",
      "kind": "mcq",
      "level": "hard",
      "prompt": "You run git add app.py, then edit app.py again, then git commit -m \"fix\" (no -a). What ends up in the commit?",
      "marks": 4,
      "code": "git add app.py\n# ...edit app.py again...\ngit commit -m \"fix\"",
      "codeLanguage": "shell",
      "options": [
        "The version of app.py from the moment you ran git add; the later edit stays as an unstaged change",
        "The latest version of app.py, because commit always reads the working folder",
        "Nothing: Git refuses to commit a file that changed after git add",
        "Both versions, as two commits"
      ],
      "correctIndex": 0,
      "explanation": "git add copies the file's current content into the staging area (index). commit saves the index, not the working folder. git status will now show app.py as modified but not staged."
    },
    {
      "id": "h15-q2",
      "kind": "mcq",
      "level": "hard",
      "prompt": "main points at C2. You branch feature from C2 and commit C3 and C4 on it. main has no new commits. What does git switch main then git merge feature do?",
      "marks": 4,
      "code": "C1 -- C2          <- main\n         \\\n          C3 -- C4  <- feature",
      "codeLanguage": "text",
      "options": [
        "A fast-forward: main simply moves to C4 and no merge commit is created",
        "A three-way merge that creates a new merge commit M",
        "A conflict, because both branches contain C2",
        "It rebases C3 and C4 onto main and gives them new ids"
      ],
      "correctIndex": 0,
      "explanation": "main's tip (C2) is an ancestor of feature's tip (C4), so there is nothing to combine: Git just moves the main label forward. A merge commit is only needed once both branches have new commits (or with --no-ff)."
    }
  ],
  "16": [
    {
      "id": "h16-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "A list defined on the class. What is printed?",
      "marks": 4,
      "code": "class Team:\n    members = []\n\n    def __init__(self, name):\n        self.name = name\n\n    def join(self, person):\n        self.members.append(person)\n\na = Team(\"A\")\nb = Team(\"B\")\na.join(\"Ana\")\nb.join(\"Ben\")\nprint(len(a.members), Team.members is b.members)",
      "options": [
        "1 False",
        "2 True",
        "1 True",
        "2 False"
      ],
      "correctIndex": 1,
      "explanation": "members is a class attribute: one list shared by every Team. self.members.append finds that shared list, so both joins land in it. Create per-object lists in __init__: self.members = []."
    },
    {
      "id": "h16-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "super() in a diamond of classes. What is printed?",
      "marks": 4,
      "code": "class A:\n    def hi(self):\n        return \"A\"\n\nclass B(A):\n    def hi(self):\n        return \"B\" + super().hi()\n\nclass C(A):\n    def hi(self):\n        return \"C\" + super().hi()\n\nclass D(B, C):\n    def hi(self):\n        return \"D\" + super().hi()\n\nprint(D().hi(), [k.__name__ for k in D.__mro__][:4])",
      "options": [
        "DBA ['D', 'B', 'A', 'C']",
        "DBCA ['D', 'B', 'C', 'A']",
        "DCBA ['D', 'C', 'B', 'A']",
        "DBACA ['D', 'B', 'C', 'A']"
      ],
      "correctIndex": 1,
      "explanation": "super() means 'the next class in the method resolution order', not 'my parent'. D's MRO is D, B, C, A, so B's super().hi() calls C, not A, and A runs once at the end."
    }
  ],
  "17": [
    {
      "id": "h17-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "A generator can only be used once. What is printed?",
      "marks": 4,
      "code": "squares = (n * n for n in range(4))\nprint(sum(squares), sum(squares), list(map(str, range(3))))",
      "options": [
        "14 14 ['0', '1', '2']",
        "14 0 ['0', '1', '2']",
        "14 0 [0, 1, 2]",
        "TypeError"
      ],
      "correctIndex": 1,
      "explanation": "The first sum() consumes the generator (0 + 1 + 4 + 9 = 14). It is now exhausted, so the second sum() sees no items and returns 0. map(str, ...) turns each number into a string."
    },
    {
      "id": "h17-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Lambdas made in a comprehension. What is printed?",
      "marks": 4,
      "code": "funcs = [lambda: i for i in range(3)]\nprint([f() for f in funcs], [x for x in range(10) if x % 3 == 0 if x % 2])",
      "options": [
        "[0, 1, 2] [3, 9]",
        "[2, 2, 2] [3, 9]",
        "[2, 2, 2] [0, 3, 6, 9]",
        "[0, 1, 2] [0, 6]"
      ],
      "correctIndex": 1,
      "explanation": "Each lambda looks up i when it is called, not when it was made, and by then the loop has finished with i = 2 (late binding). Fix it with lambda i=i: i. Two if clauses both have to be true: multiples of 3 that are odd."
    }
  ],
  "18": [
    {
      "id": "h18-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Two decorators with arguments, stacked. What is printed?",
      "marks": 4,
      "code": "def tag(name):\n    def deco(fn):\n        def wrapper():\n            return f\"<{name}>{fn()}</{name}>\"\n        return wrapper\n    return deco\n\n@tag(\"b\")\n@tag(\"i\")\ndef hello():\n    return \"hi\"\n\nprint(hello(), hello.__name__)",
      "options": [
        "<i><b>hi</b></i> hello",
        "<b><i>hi</i></b> wrapper",
        "<b><i>hi</i></b> hello",
        "<i><b>hi</b></i> wrapper"
      ],
      "correctIndex": 1,
      "explanation": "Decorators apply bottom-up: hello = tag('b')(tag('i')(hello)), so <b> is the outer tag. Without functools.wraps the outer wrapper's own name, 'wrapper', replaces hello's name."
    },
    {
      "id": "h18-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "match with guards, captures and a star pattern. What is printed?",
      "marks": 4,
      "code": "def describe(p):\n    match p:\n        case (0, 0):\n            return \"origin\"\n        case (x, 0) if x > 0:\n            return \"east\"\n        case (x, y) if x == y:\n            return \"diagonal\"\n        case [x, *rest]:\n            return f\"list-like {len(rest)}\"\n        case _:\n            return \"other\"\n\nprint(describe((0, 0)), describe((-3, 0)), describe([2, 2]), describe((1, 2, 3)), describe(\"ab\"))",
      "options": [
        "origin east diagonal list-like 2 list-like 1",
        "origin list-like 1 diagonal list-like 2 other",
        "origin other diagonal list-like 2 other",
        "origin list-like 1 list-like 1 list-like 2 list-like 1"
      ],
      "correctIndex": 1,
      "explanation": "(-3, 0) matches (x, 0) but the guard x > 0 fails, and -3 != 0, so it falls to [x, *rest]. Sequence patterns match lists and tuples alike, so [2, 2] is 'diagonal'. Strings never match sequence patterns, so 'ab' reaches the wildcard."
    }
  ],
  "19": [
    {
      "id": "h19-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "heapq only gives you a min-heap. What does this max-heap trick print?",
      "marks": 4,
      "code": "import heapq\nh = []\nfor x in [5, 1, 4, 2, 3]:\n    heapq.heappush(h, -x)\ntop = [-heapq.heappop(h) for _ in range(2)]\nprint(top, len(h), -h[0])",
      "options": [
        "[1, 2] 3 3",
        "[5, 4] 3 3",
        "[5, 4] 3 1",
        "[-5, -4] 3 -3"
      ],
      "correctIndex": 1,
      "explanation": "Pushing -x turns the min-heap upside down: the most negative number, -5, comes out first. After popping 5 and 4, three items are left and h[0] (always the smallest, -3) is the next largest value, 3. Each push and pop costs O(log n)."
    },
    {
      "id": "h19-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Breadth-first search with a deque. What is printed?",
      "marks": 4,
      "code": "from collections import deque\ngraph = {\"A\": [\"B\", \"C\"], \"B\": [\"D\"], \"C\": [\"D\", \"E\"], \"D\": [\"F\"], \"E\": [\"F\"], \"F\": []}\ndist = {\"A\": 0}\nqueue = deque([\"A\"])\norder = []\nwhile queue:\n    node = queue.popleft()\n    order.append(node)\n    for nxt in graph[node]:\n        if nxt not in dist:\n            dist[nxt] = dist[node] + 1\n            queue.append(nxt)\nprint(\"\".join(order), dist[\"F\"], dist[\"E\"])",
      "options": [
        "ABDFCE 3 2",
        "ABCDEF 3 2",
        "ABCDEF 4 2",
        "ABCDEF 3 3"
      ],
      "correctIndex": 1,
      "explanation": "popleft() makes the deque a first-in, first-out queue, so nodes come out level by level: A, then B C, then D E, then F. The first time BFS reaches a node is along a shortest path, so F is 3 edges away. ABDFCE is the depth-first order you would get from recursion."
    }
  ],
  "20": [
    {
      "id": "h20-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Three coroutines run with asyncio.gather. What is printed?",
      "marks": 4,
      "code": "import asyncio\n\nasync def work(name, delay):\n    await asyncio.sleep(delay)\n    print(name, end=\" \")\n    return name\n\nasync def main():\n    results = await asyncio.gather(work(\"A\", 0.3), work(\"B\", 0.1), work(\"C\", 0.2))\n    print(results)\n\nasyncio.run(main())",
      "options": [
        "A B C ['A', 'B', 'C']",
        "B C A ['B', 'C', 'A']",
        "B C A ['A', 'B', 'C']",
        "A B C ['B', 'C', 'A']"
      ],
      "correctIndex": 2,
      "explanation": "The three coroutines wait at the same time, so they finish, and print, in order of their delays: B, C, A. gather() still returns the results in the order you passed the coroutines in. The whole thing takes about 0.3 s, not 0.6 s."
    },
    {
      "id": "h20-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "A dictionary goes to JSON and back. What is printed?",
      "marks": 4,
      "code": "import json\ndata = {1: [1, 2], \"ok\": True, \"none\": None, \"t\": (3, 4)}\ntext = json.dumps(data)\nback = json.loads(text)\nprint(text, back == data, 1 in back)",
      "options": [
        "{\"1\": [1, 2], \"ok\": true, \"none\": null, \"t\": [3, 4]} False False",
        "{1: [1, 2], \"ok\": True, \"none\": None, \"t\": (3, 4)} True True",
        "{\"1\": [1, 2], \"ok\": true, \"none\": null, \"t\": [3, 4]} True False",
        "TypeError: Object of type tuple is not JSON serializable"
      ],
      "correctIndex": 0,
      "explanation": "JSON object keys are always strings, so 1 becomes \"1\". JSON has no tuples, so (3, 4) becomes the list [3, 4]. True and None become true and null. After the round trip the data has changed: back == data is False, and the int key 1 is gone."
    }
  ],
  "21": [
    {
      "id": "h21-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "A frozen dataclass with a list field. What is printed?",
      "marks": 4,
      "code": "from dataclasses import dataclass, field, FrozenInstanceError\n\n@dataclass(frozen=True)\nclass P:\n    x: int\n    tags: list = field(default_factory=list)\n\np = P(1)\ntry:\n    p.x = 2\nexcept FrozenInstanceError as e:\n    print(type(e).__name__, end=\" \")\np.tags.append(\"a\")\nprint(p)",
      "options": [
        "FrozenInstanceError P(x=1, tags=['a'])",
        "FrozenInstanceError P(x=1, tags=[])",
        "P(x=2, tags=['a'])",
        "AttributeError P(x=1, tags=[])"
      ],
      "correctIndex": 0,
      "explanation": "frozen=True stops you assigning to fields (FrozenInstanceError, a kind of AttributeError). It is shallow, though: the list inside can still be changed with append. For data that truly cannot change, store a tuple instead of a list."
    },
    {
      "id": "h21-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Type hints and what happens at run time. What is printed?",
      "marks": 4,
      "code": "def double(x: int) -> int:\n    return x * 2\n\nprint(double(\"ab\"), double([1]), double.__annotations__[\"return\"].__name__)",
      "options": [
        "TypeError",
        "abab [1, 1] int",
        "4 2 int",
        "abab [1, 1] <class 'int'>"
      ],
      "correctIndex": 1,
      "explanation": "Python does not check type hints when the program runs: it happily doubles a string and a list. Tools such as mypy or pyright read the hints before you run and would flag both calls. The hints are kept in __annotations__."
    }
  ],
  "22": [
    {
      "id": "h22-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Reading an API response. What is printed?",
      "marks": 4,
      "code": "import json\nraw = '{\"user\": {\"name\": \"Ana\", \"tags\": []}, \"page\": {\"next\": null}, \"count\": \"1\"}'\ndata = json.loads(raw)\nprint(data[\"user\"].get(\"email\", \"n/a\"), data[\"page\"].get(\"next\", \"end\"), data[\"user\"][\"tags\"] or \"none\", data[\"count\"] * 2)",
      "options": [
        "n/a end none 2",
        "n/a None none 11",
        "n/a end [] 11",
        "KeyError: 'email'"
      ],
      "correctIndex": 1,
      "explanation": ".get() only uses its default when the key is MISSING. \"next\" is present with the value null, which becomes None. An empty list is falsy, so `or` picks \"none\". \"count\" is the STRING \"1\", so * 2 repeats it: \"11\". Never trust the types in API data: check and convert them."
    },
    {
      "id": "h22-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "A retry loop meets three different servers. What is printed?",
      "marks": 4,
      "code": "def call_with_retry(responses, max_tries=4):\n    waits = []\n    for attempt in range(max_tries):\n        status = responses[attempt]\n        if status < 400:\n            return status, waits\n        if status not in (429, 500, 502, 503, 504):\n            return status, waits          # retrying will not fix this\n        if attempt < max_tries - 1:\n            waits.append(2 ** attempt)    # exponential backoff\n    return \"gave up\", waits\n\nprint(call_with_retry([503, 429, 200]), call_with_retry([500, 404, 200]), call_with_retry([503] * 4))",
      "options": [
        "(200, [1, 2]) (404, [1]) ('gave up', [1, 2, 4])",
        "(200, [1, 2]) (200, [1, 2]) ('gave up', [1, 2, 4, 8])",
        "(200, [0, 1]) (404, [0]) ('gave up', [0, 1, 2])",
        "(200, [2, 4]) (404, [2]) ('gave up', [2, 4, 8])"
      ],
      "correctIndex": 0,
      "explanation": "503 and 429 are temporary, so the loop waits 2**0 = 1, then 2**1 = 2, and succeeds. A 404 means the request itself is wrong: retrying would get the same answer, so it returns at once. With four 503s it waits only between attempts (1, 2, 4), never after the last one."
    }
  ],
  "23": [
    {
      "id": "h23-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "NumPy broadcasting. What is printed?",
      "marks": 4,
      "code": "import numpy as np\na = np.arange(6).reshape(2, 3)\nb = np.array([10, 20, 30])\nc = a + b\nprint(c.shape, c.sum(), c[1] - a[0])",
      "options": [
        "(2, 3) 135 [13 23 33]",
        "(3, 2) 135 [13 23 33]",
        "(2, 3) 75 [10 20 30]",
        "ValueError: operands could not be broadcast together"
      ],
      "correctIndex": 0,
      "explanation": "b has shape (3,), so NumPy stretches it across both rows of a (broadcasting) without copying it: c = [[10, 21, 32], [13, 24, 35]]. Its sum is 15 + 2 x 60 = 135, and c[1] - a[0] is [13, 24, 35] - [0, 1, 2]."
    },
    {
      "id": "h23-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Slices, index lists and dtypes. What is printed?",
      "marks": 4,
      "code": "import numpy as np\na = np.array([1, 2, 3, 4])\ns = a[1:3]       # a slice\ns[0] = 99\nt = a[[0, 3]]    # a list of indexes\nt[0] = -1\na[3] = 7.9\nprint(a)",
      "options": [
        "[ 1  2  3  4]",
        "[-1 99  3  7]",
        "[ 1 99  3  7]",
        "[ 1.  99.   3.   7.9]"
      ],
      "correctIndex": 2,
      "explanation": "A slice is a VIEW of the same memory, so s[0] = 99 changes a. Indexing with a list (fancy indexing) makes a COPY, so t[0] = -1 leaves a alone. a holds integers, so 7.9 is cut down to 7 when it is stored."
    }
  ],
  "24": [
    {
      "id": "h24-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "The API is stateless, so a chat app resends the history on every call. How many input tokens are sent in total?",
      "marks": 4,
      "code": "turns = [200, 150, 250]   # tokens in each new user message\nreply = 100               # tokens in every model reply\nsent = 0\nhistory = 0\nfor t in turns:\n    history += t\n    sent += history       # each call sends the whole conversation\n    history += reply\nprint(sent, history)",
      "options": [
        "600 900",
        "1450 900",
        "1450 1200",
        "900 900"
      ],
      "correctIndex": 1,
      "explanation": "Call 1 sends 200 tokens, call 2 sends 200 + 100 + 150 = 450, and call 3 sends 450 + 100 + 250 = 800: 1,450 input tokens, although the user typed only 600. Every turn costs more than the one before, which is why chat apps trim or summarise old messages and use prompt caching."
    },
    {
      "id": "h24-q2",
      "kind": "mcq",
      "level": "hard",
      "prompt": "Your app asks Claude for JSON and calls json.loads() on the reply. On long answers it sometimes raises JSONDecodeError, and in exactly those responses stop_reason is \"max_tokens\". What is happening, and what is the right fix?",
      "marks": 4,
      "options": [
        "The reply was cut off at the max_tokens limit, so the JSON is incomplete. Check stop_reason before parsing, and raise max_tokens or ask for a shorter answer.",
        "The model makes random syntax mistakes. Catch the error and resend the identical request until it parses.",
        "json.loads() cannot read model output. Use eval() on the reply instead.",
        "The reply continues in the next response. Call the API again with no new message and join the two replies."
      ],
      "correctIndex": 0,
      "explanation": "\"max_tokens\" means the model stopped because it hit YOUR output limit, not because it had finished, and a cut-off JSON document can never parse. Always check stop_reason (\"end_turn\" means a complete answer) before trusting the content. Never eval() model output: it would run whatever code the text contains."
    }
  ],
  "25": [
    {
      "id": "h25-q1",
      "kind": "predict",
      "level": "hard",
      "prompt": "Cosine similarity of three pairs of vectors. What is printed?",
      "marks": 4,
      "code": "import math\n\ndef cos(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    return dot / (math.hypot(*a) * math.hypot(*b))\n\nprint(round(cos([1, 0], [0, 3]), 3), round(cos([2, 2], [5, 5]), 3), round(cos([1, 2], [-2, -4]), 3))",
      "options": [
        "0.0 1.0 -1.0",
        "0 20 -10",
        "0.0 0.4 -1.0",
        "1.0 1.0 1.0"
      ],
      "correctIndex": 0,
      "explanation": "Cosine similarity measures direction only. Perpendicular vectors score 0; vectors pointing the same way score 1 whatever their lengths ([2, 2] and [5, 5]); opposite directions score -1. That is why the embedding of a short text and a long text about the same topic can still match closely."
    },
    {
      "id": "h25-q2",
      "kind": "predict",
      "level": "hard",
      "prompt": "Chunking a document with overlap for RAG. What is printed?",
      "marks": 4,
      "code": "words = \"a b c d e f g h i j\".split()\nsize, overlap = 4, 1\nstep = size - overlap\nchunks = [words[i:i + size] for i in range(0, len(words), step)]\nprint(len(chunks), [len(c) for c in chunks], chunks[-1])",
      "options": [
        "3 [4, 4, 4] ['g', 'h', 'i', 'j']",
        "4 [4, 4, 4, 1] ['j']",
        "3 [4, 4, 2] ['i', 'j']",
        "4 [4, 4, 4, 2] ['i', 'j']"
      ],
      "correctIndex": 1,
      "explanation": "The chunks start at range(0, 10, 3): 0, 3, 6 and 9. The chunk at 9 holds only 'j', which is already the last word of the chunk before it (that is the overlap). A careful chunker stops once a chunk reaches the end of the text, so it never stores a tiny duplicate chunk."
    }
  ]
};

export const HARD_CHALLENGES: Record<number, CodeChallengeExercise[]> = {
  "1": [
    {
      "id": "h1-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Seconds to a Readable Duration",
      "prompt": "Input, process, output in one function. Write readable(seconds) that turns a whole number of seconds into words, for example readable(93784) returns \"1 day, 2 hours, 3 minutes and 4 seconds\". Leave out zero parts, use the singular for 1 (\"1 minute\"), join the last two parts with \"and\", and return \"now\" for 0. Negative input raises ValueError.",
      "starterCode": "def readable(seconds):\n    # days, hours, minutes, seconds: use // and %\n    return \"\"\n\nprint(readable(93784))\nprint(readable(3601))\nprint(readable(0))\n",
      "solutionCode": "def readable(seconds):\n    if seconds < 0:\n        raise ValueError(\"seconds must not be negative\")\n    if seconds == 0:\n        return \"now\"\n    parts = []\n    for name, size in ((\"day\", 86400), (\"hour\", 3600), (\"minute\", 60), (\"second\", 1)):\n        amount, seconds = divmod(seconds, size)\n        if amount:\n            parts.append(f\"{amount} {name}\" + (\"\" if amount == 1 else \"s\"))\n    if len(parts) == 1:\n        return parts[0]\n    return \", \".join(parts[:-1]) + \" and \" + parts[-1]\n\nprint(readable(93784))\nprint(readable(3601))\nprint(readable(0))\n",
      "expectedOutput": "1 day, 2 hours, 3 minutes and 4 seconds\n1 hour and 1 second\nnow",
      "markScheme": "2m divmod/units loop, 2m omits zero parts, 2m singular vs plural, 2m comma and 'and' joining, 1m 'now', 1m ValueError.",
      "testCode": "assert readable(93784) == \"1 day, 2 hours, 3 minutes and 4 seconds\"\nassert readable(3601) == \"1 hour and 1 second\"\nassert readable(60) == \"1 minute\"\nassert readable(62) == \"1 minute and 2 seconds\"\nassert readable(172800) == \"2 days\"\nassert readable(0) == \"now\"\nassert readable(1) == \"1 second\"\ntry:\n    readable(-5)\n    raise AssertionError(\"negative input was accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h1-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "A Tiny Machine: Fetch, Decode, Execute",
      "prompt": "Build the loop every CPU runs. run(program) takes a list of instructions and returns a list of the values it output. Registers are named by letters and start at 0. Instructions: \"SET r x\", \"ADD r x\", \"SUB r x\" (x is a number or a register), \"OUT r\" (append the register's value), and \"JNZ x k\" (if x is not zero, jump k instructions forward or back; otherwise go to the next one). The program stops when the program counter leaves the list. An unknown instruction raises ValueError.",
      "starterCode": "def run(program):\n    regs = {}\n    out = []\n    pc = 0\n    # fetch program[pc], decode it with .split(), execute it\n    return out\n\ncountdown = [\"SET a 3\", \"OUT a\", \"SUB a 1\", \"JNZ a -2\", \"OUT a\"]\nprint(run(countdown))\n",
      "solutionCode": "def run(program):\n    regs = {}\n    out = []\n    pc = 0\n\n    def value(token):\n        return regs.get(token, 0) if token.isalpha() else int(token)\n\n    while 0 <= pc < len(program):\n        op, *args = program[pc].split()\n        if op == \"SET\":\n            regs[args[0]] = value(args[1])\n        elif op == \"ADD\":\n            regs[args[0]] = regs.get(args[0], 0) + value(args[1])\n        elif op == \"SUB\":\n            regs[args[0]] = regs.get(args[0], 0) - value(args[1])\n        elif op == \"OUT\":\n            out.append(regs.get(args[0], 0))\n        elif op == \"JNZ\":\n            if value(args[0]) != 0:\n                pc += int(args[1])\n                continue\n        else:\n            raise ValueError(f\"unknown instruction: {op}\")\n        pc += 1\n    return out\n\ncountdown = [\"SET a 3\", \"OUT a\", \"SUB a 1\", \"JNZ a -2\", \"OUT a\"]\nprint(run(countdown))\n",
      "expectedOutput": "[3, 2, 1, 0]",
      "markScheme": "2m fetch loop with program counter, 2m decoding with split, 2m register or literal operands, 2m JNZ relative jump, 1m stops past the end, 1m ValueError.",
      "testCode": "assert run([\"SET a 3\", \"OUT a\", \"SUB a 1\", \"JNZ a -2\", \"OUT a\"]) == [3, 2, 1, 0]\n# multiply 3 x 4 by repeated addition\nassert run([\"SET a 3\", \"SET b 4\", \"ADD c b\", \"SUB a 1\", \"JNZ a -2\", \"OUT c\"]) == [12]\n# registers start at zero; JNZ with a literal always jumps\nassert run([\"OUT z\", \"JNZ 1 2\", \"OUT z\", \"SET z 7\", \"OUT z\"]) == [0, 7]\n# Fibonacci: 0 1 1 2 3 5\nfib = [\"SET a 0\", \"SET b 1\", \"SET n 6\", \"OUT a\", \"SET t a\", \"ADD t b\", \"SET a b\", \"SET b t\", \"SUB n 1\", \"JNZ n -6\"]\nassert run(fib) == [0, 1, 1, 2, 3, 5]\nassert run([]) == []\ntry:\n    run([\"MUL a 2\"])\n    raise AssertionError(\"unknown instruction accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "2": [
    {
      "id": "h2-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Luhn Checksum: Is This Card Number Valid?",
      "prompt": "Turn a real algorithm into code. luhn_valid(number) takes a string, ignores spaces, and returns True when the Luhn check passes: starting from the rightmost digit, double every second digit, subtract 9 from any result above 9, add everything up, and the total must be divisible by 10. Return False for fewer than 2 digits or any character that is not a digit or a space.",
      "starterCode": "def luhn_valid(number):\n    # 1. remove spaces  2. reject bad input  3. walk the digits from the right\n    return False\n\nprint(luhn_valid(\"4539 1488 0343 6467\"))\nprint(luhn_valid(\"8273 1232 7352 0569\"))\n",
      "solutionCode": "def luhn_valid(number):\n    digits = number.replace(\" \", \"\")\n    if len(digits) < 2 or not digits.isdigit():\n        return False\n    total = 0\n    for i, ch in enumerate(reversed(digits)):\n        d = int(ch)\n        if i % 2 == 1:\n            d *= 2\n            if d > 9:\n                d -= 9\n        total += d\n    return total % 10 == 0\n\nprint(luhn_valid(\"4539 1488 0343 6467\"))\nprint(luhn_valid(\"8273 1232 7352 0569\"))\n",
      "expectedOutput": "True\nFalse",
      "markScheme": "2m strips spaces and validates, 3m doubles every second digit from the right, 2m subtract 9 rule, 2m total % 10, 1m returns booleans.",
      "testCode": "assert luhn_valid(\"4539 1488 0343 6467\") is True\nassert luhn_valid(\"8273 1232 7352 0569\") is False\nassert luhn_valid(\"79927398713\") is True\nassert luhn_valid(\"059\") is True\nassert luhn_valid(\" 0 \") is False\nassert luhn_valid(\"0\") is False\nassert luhn_valid(\"059a\") is False\nassert luhn_valid(\"4539-1488-0343-6467\") is False\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h2-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Longest Collatz Chain",
      "prompt": "Iteration and selection together. For a start number n, keep applying: if n is even, n = n // 2, otherwise n = 3n + 1, until n is 1. steps(n) counts the steps (steps(1) is 0, steps(9) is 19). longest_chain(limit) returns (start, steps) for the start below limit with the most steps; on a tie, keep the smaller start. limit must be at least 2, otherwise raise ValueError.",
      "starterCode": "def steps(n):\n    return 0\n\ndef longest_chain(limit):\n    return (1, 0)\n\nprint(steps(9))\nprint(longest_chain(10))\n",
      "solutionCode": "def steps(n):\n    count = 0\n    while n != 1:\n        n = n // 2 if n % 2 == 0 else 3 * n + 1\n        count += 1\n    return count\n\n\ndef longest_chain(limit):\n    if limit < 2:\n        raise ValueError(\"limit must be at least 2\")\n    best_start, best_steps = 1, 0\n    for start in range(1, limit):\n        s = steps(start)\n        if s > best_steps:\n            best_start, best_steps = start, s\n    return best_start, best_steps\n\nprint(steps(9))\nprint(longest_chain(10))\n",
      "expectedOutput": "19\n(9, 19)",
      "markScheme": "2m while loop to 1, 2m even/odd rule, 2m step counter, 3m tracks the best start with strict > for ties, 1m ValueError.",
      "testCode": "assert steps(1) == 0\nassert steps(6) == 8\nassert steps(9) == 19\nassert steps(27) == 111\nassert longest_chain(2) == (1, 0)\nassert longest_chain(10) == (9, 19)\nassert longest_chain(1000) == (871, 178)\ntry:\n    longest_chain(1)\n    raise AssertionError(\"limit 1 accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "3": [
    {
      "id": "h3-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Parse Any Number Safely",
      "prompt": "to_number(text) converts user input to the right type: an int when it looks like a whole number (\"  42 \", \"-3\", \"1_000\"), otherwise a float (\"3.50\", \"1e3\", \".5\"). Anything else raises ValueError with a message that quotes the bad text. Also reject \"nan\" and \"inf\" (they convert to floats, but they are not usable numbers).",
      "starterCode": "def to_number(text):\n    # try int first, then float; reject nan and inf\n    return text\n\nfor raw in [\"  42 \", \"3.50\", \"1e3\", \"1_000\"]:\n    value = to_number(raw)\n    print(repr(raw), \"->\", value, type(value).__name__)\n",
      "solutionCode": "import math\n\n\ndef to_number(text):\n    cleaned = text.strip()\n    try:\n        return int(cleaned)\n    except ValueError:\n        pass\n    try:\n        value = float(cleaned)\n    except ValueError:\n        raise ValueError(f\"not a number: {text!r}\") from None\n    if not math.isfinite(value):\n        raise ValueError(f\"not a finite number: {text!r}\")\n    return value\n\nfor raw in [\"  42 \", \"3.50\", \"1e3\", \"1_000\"]:\n    value = to_number(raw)\n    print(repr(raw), \"->\", value, type(value).__name__)\n",
      "expectedOutput": "'  42 ' -> 42 int\n'3.50' -> 3.5 float\n'1e3' -> 1000.0 float\n'1_000' -> 1000 int",
      "markScheme": "2m strips whitespace, 2m int before float, 2m float fallback, 2m rejects nan/inf, 2m ValueError message quotes the input.",
      "testCode": "for raw, want, kind in [(\"  42 \", 42, int), (\"-3\", -3, int), (\"1_000\", 1000, int),\n                        (\"3.50\", 3.5, float), (\"1e3\", 1000.0, float), (\".5\", 0.5, float)]:\n    got = to_number(raw)\n    assert got == want and type(got) is kind, (raw, got)\nfor bad in [\"abc\", \"\", \"4.2.1\", \"nan\", \"inf\", \"-inf\"]:\n    try:\n        to_number(bad)\n        raise AssertionError(f\"accepted {bad!r}\")\n    except ValueError as e:\n        assert repr(bad) in str(e), str(e)\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h3-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Aligned Receipt Formatter",
      "prompt": "receipt(items) takes a list of (name, qty, unit_price) and returns one string. Each line is f\"{name:<10}{qty:>3} x {price:>8,.2f} = {line_total:>10,.2f}\". Names longer than 10 characters are cut to 9 characters plus \"~\". The last line is \"TOTAL\" left-aligned in 27 characters followed by the grand total in 10 characters with 2 decimals and thousands separators. Lines are joined with \"\\n\".",
      "starterCode": "def receipt(items):\n    lines = []\n    return \"\\n\".join(lines)\n\nprint(receipt([(\"tea\", 3, 650), (\"notebook\", 2, 1800.5), (\"watercolours\", 1, 4250)]))\n",
      "solutionCode": "def receipt(items):\n    lines = []\n    total = 0\n    for name, qty, price in items:\n        if len(name) > 10:\n            name = name[:9] + \"~\"\n        line_total = qty * price\n        total += line_total\n        lines.append(f\"{name:<10}{qty:>3} x {price:>8,.2f} = {line_total:>10,.2f}\")\n    lines.append(f\"{'TOTAL':<27}{total:>10,.2f}\")\n    return \"\\n\".join(lines)\n\nprint(receipt([(\"tea\", 3, 650), (\"notebook\", 2, 1800.5), (\"watercolours\", 1, 4250)]))\n",
      "expectedOutput": "tea         3 x   650.00 =   1,950.00\nnotebook    2 x 1,800.50 =   3,601.00\nwatercolo~  1 x 4,250.00 =   4,250.00\nTOTAL                        9,801.00",
      "markScheme": "3m exact format specs, 2m truncation with ~, 2m running total, 2m total line aligned, 1m joins with newlines.",
      "testCode": "r = receipt([(\"tea\", 3, 650), (\"notebook\", 2, 1800.5), (\"watercolours\", 1, 4250)])\nlines = r.split(\"\\n\")\nassert lines[0] == \"tea         3 x   650.00 =   1,950.00\", lines[0]\nassert lines[1] == \"notebook    2 x 1,800.50 =   3,601.00\", lines[1]\nassert lines[2] == \"watercolo~  1 x 4,250.00 =   4,250.00\", lines[2]\nassert lines[3] == \"TOTAL                        9,801.00\", lines[3]\nassert len({len(line) for line in lines}) == 1, \"every line must be the same width\"\nassert receipt([]) == \"TOTAL                            0.00\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "4": [
    {
      "id": "h4-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Day of the Week with Pure Arithmetic",
      "prompt": "Use only //, % and arithmetic. is_leap(year) applies the Gregorian rule (every 4 years, except centuries, except every 400 years). day_of_week(day, month, year) returns the weekday name using Zeller's congruence: treat January and February as months 13 and 14 of the previous year, then h = (day + 13*(month+1)//5 + K + K//4 + J//4 + 5*J) % 7, where K = year % 100 and J = year // 100. h = 0 is Saturday, 1 is Sunday, and so on. Do not import datetime or calendar.",
      "starterCode": "def is_leap(year):\n    return False\n\ndef day_of_week(day, month, year):\n    names = [\"Saturday\", \"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\"]\n    return names[0]\n\nprint(day_of_week(1, 1, 2000), is_leap(2000), is_leap(1900))\n",
      "solutionCode": "def is_leap(year):\n    return year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)\n\n\ndef day_of_week(day, month, year):\n    names = [\"Saturday\", \"Sunday\", \"Monday\", \"Tuesday\", \"Wednesday\", \"Thursday\", \"Friday\"]\n    if month < 3:\n        month += 12\n        year -= 1\n    k = year % 100\n    j = year // 100\n    h = (day + 13 * (month + 1) // 5 + k + k // 4 + j // 4 + 5 * j) % 7\n    return names[h]\n\nprint(day_of_week(1, 1, 2000), is_leap(2000), is_leap(1900))\n",
      "expectedOutput": "Saturday True False",
      "markScheme": "3m leap year rule with correct precedence, 2m January/February shift, 3m Zeller formula with integer division, 2m maps h to the right name.",
      "testCode": "import datetime as _dt\nassert [is_leap(y) for y in (1900, 2000, 2024, 2023, 2100)] == [False, True, True, False, False]\n_d = _dt.date(1899, 12, 25)\nfor _ in range(3000):\n    _d += _dt.timedelta(days=47)\n    assert day_of_week(_d.day, _d.month, _d.year) == _d.strftime(\"%A\"), _d\nassert day_of_week(29, 2, 2024) == \"Thursday\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h4-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Digit Statistics Without Strings",
      "prompt": "digit_stats(n) returns (digit_sum, digit_count, reversed_number) for any integer, using // and % only (no str(), no len()). The sign carries over to the reversed number: digit_stats(-4021) is (7, 4, -1204), and digit_stats(0) is (0, 1, 0).",
      "starterCode": "def digit_stats(n):\n    # peel digits off with % 10 and // 10\n    return (0, 0, 0)\n\nprint(digit_stats(-4021))\nprint(digit_stats(1200))\n",
      "solutionCode": "def digit_stats(n):\n    sign = -1 if n < 0 else 1\n    n = abs(n)\n    if n == 0:\n        return (0, 1, 0)\n    total = count = rev = 0\n    while n > 0:\n        digit = n % 10\n        total += digit\n        count += 1\n        rev = rev * 10 + digit\n        n //= 10\n    return (total, count, sign * rev)\n\nprint(digit_stats(-4021))\nprint(digit_stats(1200))\n",
      "expectedOutput": "(7, 4, -1204)\n(3, 4, 21)",
      "markScheme": "3m digit loop with % and //, 2m sum and count, 3m builds the reversed number, 2m handles zero and negatives.",
      "testCode": "assert digit_stats(0) == (0, 1, 0)\nassert digit_stats(7) == (7, 1, 7)\nassert digit_stats(1200) == (3, 4, 21)\nassert digit_stats(-4021) == (7, 4, -1204)\nassert digit_stats(987654321) == (45, 9, 123456789)\ndef _names_used(code):\n    names = set(code.co_names)\n    for const in code.co_consts:\n        if hasattr(const, \"co_names\"):\n            names |= _names_used(const)\n    return names\nassert not {\"str\", \"len\"} & _names_used(digit_stats.__code__), \"solve it with // and % only (no str() or len())\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "5": [
    {
      "id": "h5-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Triangle Classifier with Right Angles",
      "prompt": "classify(a, b, c) returns \"invalid\" when any side is not positive or the sides break the triangle inequality (the two shorter sides must add up to MORE than the longest). Otherwise it returns \"equilateral\", \"isosceles\" or \"scalene\", prefixed with \"right \" when the triangle has a right angle. Compare floats with math.isclose, so (1, 1, 2 ** 0.5) is \"right isosceles\".",
      "starterCode": "import math\n\ndef classify(a, b, c):\n    return \"invalid\"\n\nfor sides in [(3, 4, 5), (2, 2, 2), (1, 2, 3)]:\n    print(sides, classify(*sides))\n",
      "solutionCode": "import math\n\n\ndef classify(a, b, c):\n    x, y, z = sorted((a, b, c))\n    if x <= 0 or x + y <= z:\n        return \"invalid\"\n    if x == y == z:\n        kind = \"equilateral\"\n    elif x == y or y == z:\n        kind = \"isosceles\"\n    else:\n        kind = \"scalene\"\n    if math.isclose(x * x + y * y, z * z, rel_tol=1e-9):\n        return \"right \" + kind\n    return kind\n\nfor sides in [(3, 4, 5), (2, 2, 2), (1, 2, 3)]:\n    print(sides, classify(*sides))\n",
      "expectedOutput": "(3, 4, 5) right scalene\n(2, 2, 2) equilateral\n(1, 2, 3) invalid",
      "markScheme": "2m sorts sides, 2m validity with <=, 3m equilateral/isosceles/scalene order, 2m right angle with isclose, 1m prefix.",
      "testCode": "assert classify(3, 4, 5) == \"right scalene\"\nassert classify(5, 3, 4) == \"right scalene\"\nassert classify(1, 1, 2 ** 0.5) == \"right isosceles\"\nassert classify(2, 2, 2) == \"equilateral\"\nassert classify(5, 5, 8) == \"isosceles\"\nassert classify(2, 3, 4) == \"scalene\"\nassert classify(1, 2, 3) == \"invalid\"\nassert classify(0, 1, 1) == \"invalid\"\nassert classify(-3, 4, 5) == \"invalid\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h5-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Shipping Cost Rules (Boundary Heavy)",
      "prompt": "shipping_cost(weight_kg, zone, express=False, member=False) in rupees. Zones and (base, per extra kg): local (250, 50), national (450, 100), international (2000, 800). The base covers the first kg; every started kg after that is charged (1.01 kg pays for 1 extra). Express multiplies by 1.5 but is not allowed for international (ValueError). Members get 10% off, but never pay less than Rs 200, and local orders up to 1 kg are free for members. A weight that is not positive, or an unknown zone, raises ValueError. Round to 2 decimals.",
      "starterCode": "import math\n\ndef shipping_cost(weight_kg, zone, express=False, member=False):\n    return 0.0\n\nprint(shipping_cost(1, \"local\"), shipping_cost(1.01, \"local\"), shipping_cost(3.2, \"national\", express=True))\n",
      "solutionCode": "import math\n\nRATES = {\"local\": (250, 50), \"national\": (450, 100), \"international\": (2000, 800)}\n\n\ndef shipping_cost(weight_kg, zone, express=False, member=False):\n    if weight_kg <= 0 or zone not in RATES:\n        raise ValueError(\"bad weight or zone\")\n    if express and zone == \"international\":\n        raise ValueError(\"no express for international\")\n    if member and zone == \"local\" and weight_kg <= 1:\n        return 0.0\n    base, per_kg = RATES[zone]\n    extra_kg = max(0, math.ceil(weight_kg - 1))\n    cost = base + extra_kg * per_kg\n    if express:\n        cost *= 1.5\n    if member:\n        cost = max(200, cost * 0.9)\n    return round(cost, 2)\n\nprint(shipping_cost(1, \"local\"), shipping_cost(1.01, \"local\"), shipping_cost(3.2, \"national\", express=True))\n",
      "expectedOutput": "250 300 1125.0",
      "markScheme": "2m validation, 2m started-kg rounding with ceil, 2m express rule and ban, 2m member discount with Rs 200 floor, 1m free local member rule, 1m rounding.",
      "testCode": "assert shipping_cost(1, \"local\") == 250\nassert shipping_cost(1.01, \"local\") == 300\nassert shipping_cost(2, \"local\") == 300\nassert shipping_cost(3.2, \"national\", express=True) == 1125.0\nassert shipping_cost(0.5, \"international\") == 2000\nassert shipping_cost(2.5, \"international\", member=True) == 3240.0\nassert shipping_cost(1, \"local\", member=True) == 0.0\nassert shipping_cost(1.5, \"local\", member=True) == 270.0\nassert shipping_cost(0.2, \"national\", member=True) == 405.0\nassert shipping_cost(1, \"national\", express=True, member=True) == 607.5\nfor args in [(0, \"local\"), (-1, \"local\"), (1, \"mars\")]:\n    try:\n        shipping_cost(*args)\n        raise AssertionError(f\"accepted {args}\")\n    except ValueError:\n        pass\ntry:\n    shipping_cost(1, \"international\", express=True)\n    raise AssertionError(\"express international accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "6": [
    {
      "id": "h6-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Number Diamond",
      "prompt": "diamond(n) returns the diamond of palindromic numbers as one string, for n from 1 to 9. Row k (1 to n and back down) is the digits 1..k..1, centred with leading spaces only (no trailing spaces). diamond(3) is \"  1\\n 121\\n12321\\n 121\\n  1\". Anything outside 1..9 raises ValueError.",
      "starterCode": "def diamond(n):\n    rows = []\n    return \"\\n\".join(rows)\n\nprint(diamond(4))\n",
      "solutionCode": "def diamond(n):\n    if not 1 <= n <= 9:\n        raise ValueError(\"n must be 1..9\")\n    rows = []\n    for k in list(range(1, n + 1)) + list(range(n - 1, 0, -1)):\n        up = \"\".join(str(d) for d in range(1, k + 1))\n        rows.append(\" \" * (n - k) + up + up[-2::-1])\n    return \"\\n\".join(rows)\n\nprint(diamond(4))\n",
      "expectedOutput": "   1\n  121\n 12321\n1234321\n 12321\n  121\n   1",
      "markScheme": "3m up-and-down row sequence, 3m builds each palindrome, 2m centring without trailing spaces, 2m validation.",
      "testCode": "assert diamond(1) == \"1\"\nassert diamond(3) == \"  1\\n 121\\n12321\\n 121\\n  1\"\nd9 = diamond(9).split(\"\\n\")\nassert len(d9) == 17 and d9[8] == \"12345678987654321\" and d9[0] == \" \" * 8 + \"1\"\nassert all(row == row.rstrip() for row in d9)\nfor bad in (0, 10, -1):\n    try:\n        diamond(bad)\n        raise AssertionError(f\"accepted {bad}\")\n    except ValueError:\n        pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h6-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Run-Length Encoding Both Ways",
      "prompt": "encode(\"aaabccdddd\") returns \"3ab2c4d\": runs of 2 or more become count + character, single characters stay as they are. decode reverses it and must handle counts of more than one digit (\"12a\" is twelve a's). Inputs to encode never contain digits. decode(encode(s)) must give back s for any such string.",
      "starterCode": "def encode(text):\n    return \"\"\n\ndef decode(text):\n    return \"\"\n\nprint(encode(\"aaabccdddd\"))\nprint(decode(\"3ab2c4d\"))\n",
      "solutionCode": "def encode(text):\n    out = []\n    i = 0\n    while i < len(text):\n        j = i\n        while j < len(text) and text[j] == text[i]:\n            j += 1\n        run = j - i\n        out.append((str(run) if run > 1 else \"\") + text[i])\n        i = j\n    return \"\".join(out)\n\n\ndef decode(text):\n    out = []\n    count = \"\"\n    for ch in text:\n        if ch.isdigit():\n            count += ch\n        else:\n            out.append(ch * (int(count) if count else 1))\n            count = \"\"\n    return \"\".join(out)\n\nprint(encode(\"aaabccdddd\"))\nprint(decode(\"3ab2c4d\"))\n",
      "expectedOutput": "3ab2c4d\naaabccdddd",
      "markScheme": "3m scans runs with nested loop or counter, 2m omits count of 1, 3m decode with multi-digit counts, 2m round trip.",
      "testCode": "assert encode(\"aaabccdddd\") == \"3ab2c4d\"\nassert encode(\"\") == \"\" and decode(\"\") == \"\"\nassert encode(\"abc\") == \"abc\"\nassert encode(\"z\" * 12) == \"12z\"\nassert decode(\"12a3b\") == \"a\" * 12 + \"bbb\"\nfor s in [\"hello  world\", \"!!!??\", \"x\", \"aabbaa\", \"mississippi\"]:\n    assert decode(encode(s)) == s, s\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "7": [
    {
      "id": "h7-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Vigenère Cipher",
      "prompt": "vigenere(text, key, decrypt=False) shifts each letter by the matching letter of the key (A = 0, B = 1, ...), keeping upper or lower case. Non-letters are copied unchanged and do NOT use up a key letter. The key may be any case. An empty key, or a key with non-letters, raises ValueError. vigenere(\"ATTACK AT DAWN\", \"LEMON\") is \"LXFOPV EF RNHR\".",
      "starterCode": "def vigenere(text, key, decrypt=False):\n    return text\n\nsecret = vigenere(\"Attack at dawn!\", \"Lemon\")\nprint(secret)\nprint(vigenere(secret, \"LEMON\", decrypt=True))\n",
      "solutionCode": "def vigenere(text, key, decrypt=False):\n    if not key or not key.isalpha():\n        raise ValueError(\"key must be letters only\")\n    shifts = [ord(k) - ord(\"A\") for k in key.upper()]\n    out = []\n    i = 0\n    for ch in text:\n        if ch.isalpha() and ch.isascii():\n            base = ord(\"A\") if ch.isupper() else ord(\"a\")\n            shift = shifts[i % len(shifts)]\n            if decrypt:\n                shift = -shift\n            out.append(chr((ord(ch) - base + shift) % 26 + base))\n            i += 1\n        else:\n            out.append(ch)\n    return \"\".join(out)\n\nsecret = vigenere(\"Attack at dawn!\", \"Lemon\")\nprint(secret)\nprint(vigenere(secret, \"LEMON\", decrypt=True))\n",
      "expectedOutput": "Lxfopv ef rnhr!\nAttack at dawn!",
      "markScheme": "2m key validation, 2m key shifts from letters, 3m keeps case and wraps with % 26, 2m skips non-letters without using a key letter, 1m decrypt.",
      "testCode": "assert vigenere(\"ATTACK AT DAWN\", \"LEMON\") == \"LXFOPV EF RNHR\"\nassert vigenere(\"Attack at dawn!\", \"lemon\") == \"Lxfopv ef rnhr!\"\nassert vigenere(\"LXFOPV EF RNHR\", \"LEMON\", decrypt=True) == \"ATTACK AT DAWN\"\nmsg = \"Python 3.12, Kandy -> Colombo\"\nassert vigenere(vigenere(msg, \"Key\"), \"kEY\", decrypt=True) == msg\nassert vigenere(\"abc\", \"B\") == \"bcd\"\nfor bad in [\"\", \"k3y\", \"two words\"]:\n    try:\n        vigenere(\"x\", bad)\n        raise AssertionError(f\"accepted key {bad!r}\")\n    except ValueError:\n        pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h7-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Palindrome After At Most One Deletion",
      "prompt": "almost_palindrome(s) returns True when s reads the same both ways after removing AT MOST one character. Compare letters and digits only, ignoring case and everything else. It must run in linear time: use two indexes moving towards each other, and when they disagree try skipping the left character or the right one.",
      "starterCode": "def almost_palindrome(s):\n    return False\n\nfor s in [\"abca\", \"A man, a plan, a canal: Panama\", \"abc\"]:\n    print(repr(s), almost_palindrome(s))\n",
      "solutionCode": "def almost_palindrome(s):\n    chars = [c.lower() for c in s if c.isalnum()]\n\n    def is_pal(i, j):\n        while i < j:\n            if chars[i] != chars[j]:\n                return False\n            i += 1\n            j -= 1\n        return True\n\n    i, j = 0, len(chars) - 1\n    while i < j:\n        if chars[i] != chars[j]:\n            return is_pal(i + 1, j) or is_pal(i, j - 1)\n        i += 1\n        j -= 1\n    return True\n\nfor s in [\"abca\", \"A man, a plan, a canal: Panama\", \"abc\"]:\n    print(repr(s), almost_palindrome(s))\n",
      "expectedOutput": "'abca' True\n'A man, a plan, a canal: Panama' True\n'abc' False",
      "markScheme": "2m filters and lowercases, 3m two-pointer scan, 3m tries skipping left or right once, 2m linear time.",
      "testCode": "assert almost_palindrome(\"A man, a plan, a canal: Panama\")\nassert almost_palindrome(\"abca\")\nassert almost_palindrome(\"deeee\")\nassert almost_palindrome(\"\")\nassert almost_palindrome(\"raceacar\") is True\nassert almost_palindrome(\"abc\") is False\nassert almost_palindrome(\"abccbxa\") is True\nassert almost_palindrome(\"abcxycba\") is True\nassert almost_palindrome(\"abcxyzcba\") is False\nimport time as _t\n_start = _t.perf_counter()\nassert almost_palindrome(\"a\" * 25000 + \"b\" + \"a\" * 25000 + \"c\")\nassert _t.perf_counter() - _start < 0.3, \"too slow: rebuilding the string for every deletion is O(n^2), use two pointers\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "8": [
    {
      "id": "h8-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Rotate a Matrix In Place",
      "prompt": "rotate(matrix) turns an n x n list of lists 90 degrees clockwise IN PLACE and returns None. Do not build a new outer list: the caller's matrix object (and its row lists) must be the ones that change. Hint: transpose, then reverse each row.",
      "starterCode": "def rotate(matrix):\n    pass\n\nm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nrotate(m)\nprint(m)\n",
      "solutionCode": "def rotate(matrix):\n    n = len(matrix)\n    for i in range(n):\n        for j in range(i + 1, n):\n            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n    for row in matrix:\n        row.reverse()\n\nm = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nrotate(m)\nprint(m)\n",
      "expectedOutput": "[[7, 4, 1], [8, 5, 2], [9, 6, 3]]",
      "markScheme": "3m transpose with swaps, 3m reverses each row, 2m in place (no new lists), 2m returns None.",
      "testCode": "m = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]\nrows = [id(r) for r in m]\nouter = id(m)\nassert rotate(m) is None\nassert m == [[7, 4, 1], [8, 5, 2], [9, 6, 3]]\nassert id(m) == outer and [id(r) for r in m] == rows, \"rotate in place\"\nm4 = [[r * 4 + c for c in range(4)] for r in range(4)]\noriginal = [row[:] for row in m4]\nfor _ in range(4):\n    rotate(m4)\nassert m4 == original\none = [[5]]\nrotate(one)\nassert one == [[5]]\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h8-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Merge Overlapping Intervals",
      "prompt": "merge(intervals) takes a list of [start, end] pairs in any order and returns a new sorted list where overlapping or touching intervals are merged: [[1, 3], [2, 6], [8, 10], [15, 18]] becomes [[1, 6], [8, 10], [15, 18]], and [1, 4] with [4, 5] becomes [1, 5]. Do not change the caller's list or its pairs.",
      "starterCode": "def merge(intervals):\n    return []\n\nprint(merge([[8, 10], [1, 3], [2, 6], [15, 18]]))\n",
      "solutionCode": "def merge(intervals):\n    result = []\n    for start, end in sorted(intervals):\n        if result and start <= result[-1][1]:\n            result[-1][1] = max(result[-1][1], end)\n        else:\n            result.append([start, end])\n    return result\n\nprint(merge([[8, 10], [1, 3], [2, 6], [15, 18]]))\n",
      "expectedOutput": "[[1, 6], [8, 10], [15, 18]]",
      "markScheme": "2m sorts by start, 3m merges overlaps and touching ends, 2m keeps max end, 3m leaves the input untouched.",
      "testCode": "data = [[8, 10], [1, 3], [2, 6], [15, 18]]\nsnapshot = [pair[:] for pair in data]\nassert merge(data) == [[1, 6], [8, 10], [15, 18]]\nassert data == snapshot, \"the input was modified\"\nassert merge([[1, 4], [4, 5]]) == [[1, 5]]\nassert merge([[1, 10], [2, 3], [4, 5]]) == [[1, 10]]\nassert merge([]) == []\nassert merge([[5, 5]]) == [[5, 5]]\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "9": [
    {
      "id": "h9-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Group Anagrams",
      "prompt": "group_anagrams(words) groups words that are anagrams of each other, ignoring case. Return a list of groups. Groups appear in the order their first word appears, and words keep their input order inside a group. Use a dictionary keyed by the sorted letters.",
      "starterCode": "def group_anagrams(words):\n    return []\n\nprint(group_anagrams([\"listen\", \"Silent\", \"enlist\", \"google\", \"gooegl\", \"cat\", \"act\", \"tac\", \"dog\"]))\n",
      "solutionCode": "def group_anagrams(words):\n    groups = {}\n    for word in words:\n        key = \"\".join(sorted(word.lower()))\n        groups.setdefault(key, []).append(word)\n    return list(groups.values())\n\nprint(group_anagrams([\"listen\", \"Silent\", \"enlist\", \"google\", \"gooegl\", \"cat\", \"act\", \"tac\", \"dog\"]))\n",
      "expectedOutput": "[['listen', 'Silent', 'enlist'], ['google', 'gooegl'], ['cat', 'act', 'tac'], ['dog']]",
      "markScheme": "3m sorted-letter key, 2m ignores case, 3m dict of lists with setdefault or get, 2m keeps first-appearance order.",
      "testCode": "assert group_anagrams([\"listen\", \"Silent\", \"enlist\", \"google\", \"gooegl\", \"cat\", \"act\", \"tac\", \"dog\"]) == [\n    [\"listen\", \"Silent\", \"enlist\"], [\"google\", \"gooegl\"], [\"cat\", \"act\", \"tac\"], [\"dog\"]]\nassert group_anagrams([]) == []\nassert group_anagrams([\"a\", \"A\", \"b\"]) == [[\"a\", \"A\"], [\"b\"]]\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h9-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Inventory Ledger",
      "prompt": "apply(stock, transactions) returns (new_stock, rejected). stock maps item -> quantity. Each transaction is (action, item, qty) with action \"buy\" or \"sell\". Selling more than you have, a quantity that is not positive, or an unknown action is rejected: add (transaction, reason) to rejected, with reason \"insufficient stock\", \"bad quantity\" or \"bad action\". Items that reach 0 are removed. The caller's stock dict must not change.",
      "starterCode": "def apply(stock, transactions):\n    rejected = []\n    return stock, rejected\n\nprint(apply({\"pen\": 5}, [(\"sell\", \"pen\", 5), (\"buy\", \"ink\", 2), (\"sell\", \"ink\", 3)]))\n",
      "solutionCode": "def apply(stock, transactions):\n    new = dict(stock)\n    rejected = []\n    for t in transactions:\n        action, item, qty = t\n        if action not in (\"buy\", \"sell\"):\n            rejected.append((t, \"bad action\"))\n        elif qty <= 0:\n            rejected.append((t, \"bad quantity\"))\n        elif action == \"buy\":\n            new[item] = new.get(item, 0) + qty\n        elif new.get(item, 0) < qty:\n            rejected.append((t, \"insufficient stock\"))\n        else:\n            new[item] -= qty\n            if new[item] == 0:\n                del new[item]\n    return new, rejected\n\nprint(apply({\"pen\": 5}, [(\"sell\", \"pen\", 5), (\"buy\", \"ink\", 2), (\"sell\", \"ink\", 3)]))\n",
      "expectedOutput": "({'ink': 2}, [(('sell', 'ink', 3), 'insufficient stock')])",
      "markScheme": "2m copies the dict, 3m buy/sell with .get defaults, 2m rejection reasons in the right order, 2m removes items at zero, 1m returns a tuple.",
      "testCode": "start = {\"pen\": 5, \"pad\": 2}\nnew, bad = apply(start, [(\"sell\", \"pen\", 5), (\"buy\", \"ink\", 2), (\"sell\", \"ink\", 3),\n                         (\"buy\", \"pad\", 0), (\"steal\", \"pad\", 1), (\"sell\", \"pad\", 1)])\nassert new == {\"pad\": 1, \"ink\": 2}, new\nassert bad == [((\"sell\", \"ink\", 3), \"insufficient stock\"), ((\"buy\", \"pad\", 0), \"bad quantity\"),\n               ((\"steal\", \"pad\", 1), \"bad action\")], bad\nassert start == {\"pen\": 5, \"pad\": 2}, \"the caller's dict changed\"\nassert apply({}, []) == ({}, [])\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "10": [
    {
      "id": "h10-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Count Grid Paths with Memoisation",
      "prompt": "count_paths(rows, cols, blocked=frozenset()) counts the paths from the top-left cell (0, 0) to the bottom-right cell, moving only right or down and never entering a blocked (row, col) cell. Write it recursively and cache results in a dictionary so count_paths(18, 18) (2,333,606,220 paths) returns instantly. A blocked start or end gives 0.",
      "starterCode": "def count_paths(rows, cols, blocked=frozenset()):\n    # recursion + a dict cache\n    return 0\n\nprint(count_paths(3, 3))\nprint(count_paths(3, 3, {(1, 1)}))\n",
      "solutionCode": "def count_paths(rows, cols, blocked=frozenset()):\n    cache = {}\n\n    def paths(r, c):\n        if r >= rows or c >= cols or (r, c) in blocked:\n            return 0\n        if (r, c) == (rows - 1, cols - 1):\n            return 1\n        if (r, c) not in cache:\n            cache[(r, c)] = paths(r + 1, c) + paths(r, c + 1)\n        return cache[(r, c)]\n\n    return paths(0, 0)\n\nprint(count_paths(3, 3))\nprint(count_paths(3, 3, {(1, 1)}))\n",
      "expectedOutput": "6\n2",
      "markScheme": "2m base cases (outside, blocked, goal), 3m recursive sum of right and down, 3m dictionary cache, 2m correct counts with blocks.",
      "testCode": "assert count_paths(1, 1) == 1\nassert count_paths(3, 3) == 6\nassert count_paths(3, 3, {(1, 1)}) == 2\nassert count_paths(3, 3, {(0, 0)}) == 0\nassert count_paths(3, 3, {(2, 2)}) == 0\nassert count_paths(2, 4, {(0, 1), (1, 2)}) == 0\n# 18 x 18 has 2,333,606,220 paths. Without a cache that is billions of calls,\n# so the test stops your function once it has made 5,000 calls.\nimport sys as _sys\n_calls = 0\ndef _budget(frame, event, arg):\n    global _calls\n    _calls += 1\n    if _calls > 5000:\n        raise RuntimeError(\"more than 5,000 function calls: cache the results in a dict\")\n_sys.settrace(_budget)\ntry:\n    _big = count_paths(18, 18)\nfinally:\n    _sys.settrace(None)\nassert _big == 2333606220, _big\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h10-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Summarise Any Numbers",
      "prompt": "summarise(*numbers, ndigits=2) takes any number of positional values and returns a dict with \"count\", \"min\", \"max\", \"mean\" and \"median\" (mean and median rounded to ndigits; ndigits is keyword-only). No values raises ValueError. A value that is not an int or float raises TypeError, and bool counts as not a number (True is not a score).",
      "starterCode": "def summarise(*numbers, ndigits=2):\n    return {}\n\nprint(summarise(70, 85, 91, 62))\n",
      "solutionCode": "def summarise(*numbers, ndigits=2):\n    if not numbers:\n        raise ValueError(\"need at least one number\")\n    for n in numbers:\n        if isinstance(n, bool) or not isinstance(n, (int, float)):\n            raise TypeError(f\"not a number: {n!r}\")\n    data = sorted(numbers)\n    mid = len(data) // 2\n    median = data[mid] if len(data) % 2 else (data[mid - 1] + data[mid]) / 2\n    return {\n        \"count\": len(data),\n        \"min\": data[0],\n        \"max\": data[-1],\n        \"mean\": round(sum(data) / len(data), ndigits),\n        \"median\": round(median, ndigits),\n    }\n\nprint(summarise(70, 85, 91, 62))\n",
      "expectedOutput": "{'count': 4, 'min': 62, 'max': 91, 'mean': 77.0, 'median': 77.5}",
      "markScheme": "2m *numbers and keyword-only ndigits, 2m ValueError on no values, 2m TypeError including bool, 2m median for odd and even, 2m rounded mean and dict keys.",
      "testCode": "assert summarise(70, 85, 91, 62) == {\"count\": 4, \"min\": 62, \"max\": 91, \"mean\": 77.0, \"median\": 77.5}\nassert summarise(5) == {\"count\": 1, \"min\": 5, \"max\": 5, \"mean\": 5, \"median\": 5}\nassert summarise(1, 2, 2, ndigits=3)[\"mean\"] == 1.667\nassert summarise(-1.5, 2.25, 0)[\"median\"] == 0\nfor bad in [(), ]:\n    try:\n        summarise(*bad)\n        raise AssertionError(\"empty call accepted\")\n    except ValueError:\n        pass\nfor bad in [(1, \"2\"), (True, 3), (1, None)]:\n    try:\n        summarise(*bad)\n        raise AssertionError(f\"accepted {bad}\")\n    except TypeError:\n        pass\ntry:\n    summarise(1, 2, 3, 2)\nexcept TypeError:\n    raise AssertionError(\"ndigits must be keyword-only, extra positionals are numbers\")\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "11": [
    {
      "id": "h11-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Decomposed Grade Report",
      "prompt": "Write three small functions, each tested on its own. parse_line(\"Ana, 78, 91, 85\") returns (\"Ana\", [78, 91, 85]); a mark that is not a whole number or is outside 0-100, or a missing name or marks, raises ValueError. letter(avg) returns \"A\" (75+), \"B\" (65+), \"C\" (55+), \"S\" (35+) or \"F\". report(lines) skips blank lines and returns one line per student, best average first (ties by name): f\"{name:<8}{avg:6.1f}  {grade}\".",
      "starterCode": "def parse_line(line):\n    pass\n\ndef letter(avg):\n    pass\n\ndef report(lines):\n    return \"\"\n\nprint(report([\"Ana, 78, 91, 85\", \"\", \"Ben, 60, 70\", \"Cal, 40, 30, 35\"]))\n",
      "solutionCode": "def parse_line(line):\n    name, *raw = [part.strip() for part in line.split(\",\")]\n    if not name or not raw:\n        raise ValueError(f\"bad line: {line!r}\")\n    marks = []\n    for r in raw:\n        if not r.isdigit() or not 0 <= int(r) <= 100:\n            raise ValueError(f\"bad mark {r!r} in {line!r}\")\n        marks.append(int(r))\n    return name, marks\n\n\ndef letter(avg):\n    for cutoff, grade in ((75, \"A\"), (65, \"B\"), (55, \"C\"), (35, \"S\")):\n        if avg >= cutoff:\n            return grade\n    return \"F\"\n\n\ndef report(lines):\n    rows = []\n    for line in lines:\n        if line.strip():\n            name, marks = parse_line(line)\n            avg = sum(marks) / len(marks)\n            rows.append((-avg, name, avg))\n    return \"\\n\".join(f\"{name:<8}{avg:6.1f}  {letter(avg)}\" for _, name, avg in sorted(rows))\n\nprint(report([\"Ana, 78, 91, 85\", \"\", \"Ben, 60, 70\", \"Cal, 40, 30, 35\"]))\n",
      "expectedOutput": "Ana       84.7  A\nBen       65.0  B\nCal       35.0  S",
      "markScheme": "3m parse_line validation, 2m letter bands, 3m report sorts by average then name, 2m exact format.",
      "testCode": "assert parse_line(\" Ana , 78,91, 85 \") == (\"Ana\", [78, 91, 85])\nfor bad in [\"Ana\", \", 50\", \"Ana, 101\", \"Ana, -5\", \"Ana, 7.5\", \"Ana, x\"]:\n    try:\n        parse_line(bad)\n        raise AssertionError(f\"accepted {bad!r}\")\n    except ValueError:\n        pass\nassert [letter(a) for a in (75, 74.9, 65, 55, 35, 34.9)] == [\"A\", \"B\", \"B\", \"C\", \"S\", \"F\"]\nr = report([\"Ben, 60, 70\", \"Ana, 78, 91, 85\", \"\", \"Abe, 60, 70\"])\nassert r.split(\"\\n\") == [\"Ana       84.7  A\", \"Abe       65.0  B\", \"Ben       65.0  B\"], r\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h11-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Module Build Order",
      "prompt": "Modules must be loaded after the modules they import. build_order(deps) takes a dict like {\"app\": [\"db\", \"utils\"], \"db\": [\"utils\"], \"utils\": []} and returns a list where every module comes after all of its dependencies. When several modules are ready at once, take them in alphabetical order. A dependency that is not a key counts as a module with no dependencies. A cycle raises ValueError.",
      "starterCode": "def build_order(deps):\n    return []\n\nprint(build_order({\"app\": [\"db\", \"utils\"], \"db\": [\"utils\"], \"utils\": []}))\n",
      "solutionCode": "def build_order(deps):\n    graph = {name: set(needs) for name, needs in deps.items()}\n    for needs in list(graph.values()):\n        for n in needs:\n            graph.setdefault(n, set())\n    order = []\n    done = set()\n    while len(order) < len(graph):\n        ready = sorted(name for name, needs in graph.items() if name not in done and needs <= done)\n        if not ready:\n            raise ValueError(\"dependency cycle\")\n        order.append(ready[0])\n        done.add(ready[0])\n    return order\n\nprint(build_order({\"app\": [\"db\", \"utils\"], \"db\": [\"utils\"], \"utils\": []}))\n",
      "expectedOutput": "['utils', 'db', 'app']",
      "markScheme": "2m adds missing modules, 3m repeatedly picks a ready module, 2m alphabetical tie-break, 3m detects cycles.",
      "testCode": "assert build_order({\"app\": [\"db\", \"utils\"], \"db\": [\"utils\"], \"utils\": []}) == [\"utils\", \"db\", \"app\"]\nassert build_order({\"b\": [], \"a\": [], \"c\": [\"a\"]}) == [\"a\", \"b\", \"c\"]\nassert build_order({\"web\": [\"json\", \"http\"], \"http\": [\"socket\"]}) == [\"json\", \"socket\", \"http\", \"web\"]\nassert build_order({}) == []\nfor cyclic in [{\"a\": [\"b\"], \"b\": [\"a\"]}, {\"x\": [\"x\"]}, {\"a\": [\"b\"], \"b\": [\"c\"], \"c\": [\"a\"], \"d\": []}]:\n    try:\n        build_order(cyclic)\n        raise AssertionError(f\"missed the cycle in {cyclic}\")\n    except ValueError:\n        pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "12": [
    {
      "id": "h12-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Robust CSV Score Loader",
      "prompt": "load_scores(path) reads a CSV file whose first line is the header name,score. It returns (scores, errors): scores maps name -> int for good rows; errors is a list of (line_number, reason) with line numbers counted from 1 (the header is line 1). Skip blank lines silently. Reasons: \"wrong field count\", \"not a number\", \"out of range\" (0-100) and \"duplicate name\" (keep the first). Strip spaces around fields. Use with open(...).",
      "starterCode": "def load_scores(path):\n    scores, errors = {}, []\n    return scores, errors\n\nwith open(\"scores.csv\", \"w\") as f:\n    f.write(\"name,score\\nAna, 78\\n\\nBen,abc\\nCal,105\\nAna,90\\nDee,64,extra\\n\")\nprint(load_scores(\"scores.csv\"))\n",
      "solutionCode": "def load_scores(path):\n    scores, errors = {}, []\n    with open(path) as f:\n        for number, line in enumerate(f, start=1):\n            if number == 1 or not line.strip():\n                continue\n            fields = [part.strip() for part in line.split(\",\")]\n            if len(fields) != 2 or not fields[0]:\n                errors.append((number, \"wrong field count\"))\n                continue\n            name, raw = fields\n            if not raw.lstrip(\"-\").isdigit():\n                errors.append((number, \"not a number\"))\n            elif not 0 <= int(raw) <= 100:\n                errors.append((number, \"out of range\"))\n            elif name in scores:\n                errors.append((number, \"duplicate name\"))\n            else:\n                scores[name] = int(raw)\n    return scores, errors\n\nwith open(\"scores.csv\", \"w\") as f:\n    f.write(\"name,score\\nAna, 78\\n\\nBen,abc\\nCal,105\\nAna,90\\nDee,64,extra\\n\")\nprint(load_scores(\"scores.csv\"))\n",
      "expectedOutput": "({'Ana': 78}, [(4, 'not a number'), (5, 'out of range'), (6, 'duplicate name'), (7, 'wrong field count')])",
      "markScheme": "2m with open and line numbers, 2m skips header and blanks, 4m the four error reasons in the right order, 2m keeps the first duplicate.",
      "testCode": "with open(\"t1.csv\", \"w\") as f:\n    f.write(\"name,score\\nAna, 78\\n\\nBen,abc\\nCal,105\\nAna,90\\nDee,64,extra\\nEve,-3\\n Fay , 0 \\n\")\nscores, errors = load_scores(\"t1.csv\")\nassert scores == {\"Ana\": 78, \"Fay\": 0}, scores\nassert errors == [(4, \"not a number\"), (5, \"out of range\"), (6, \"duplicate name\"),\n                  (7, \"wrong field count\"), (8, \"out of range\")], errors\nwith open(\"t2.csv\", \"w\") as f:\n    f.write(\"name,score\\n\")\nassert load_scores(\"t2.csv\") == ({}, [])\ntry:\n    load_scores(\"missing.csv\")\n    raise AssertionError(\"a missing file should raise FileNotFoundError\")\nexcept FileNotFoundError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h12-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Append-Only Log with Rotation",
      "prompt": "log_event(path, message, keep=5) appends a numbered line \"N: message\" to a text file and returns N. N continues from the number on the file's last line (1 when the file is missing or empty). After appending, if the file has more than keep lines, rewrite it so only the last keep lines remain (numbers do not restart). A message containing a newline raises ValueError.",
      "starterCode": "def log_event(path, message, keep=5):\n    return 0\n\nimport os\nif os.path.exists(\"app.log\"):\n    os.remove(\"app.log\")\nfor event in [\"start\", \"load\", \"save\", \"quit\"]:\n    log_event(\"app.log\", event, keep=3)\nprint(open(\"app.log\").read())\n",
      "solutionCode": "def log_event(path, message, keep=5):\n    if \"\\n\" in message:\n        raise ValueError(\"one line per event\")\n    try:\n        with open(path) as f:\n            lines = [line.rstrip(\"\\n\") for line in f if line.strip()]\n    except FileNotFoundError:\n        lines = []\n    number = int(lines[-1].split(\":\", 1)[0]) + 1 if lines else 1\n    lines.append(f\"{number}: {message}\")\n    if len(lines) > keep:\n        with open(path, \"w\") as f:\n            f.write(\"\\n\".join(lines[-keep:]) + \"\\n\")\n    else:\n        with open(path, \"a\") as f:\n            f.write(lines[-1] + \"\\n\")\n    return number\n\nimport os\nif os.path.exists(\"app.log\"):\n    os.remove(\"app.log\")\nfor event in [\"start\", \"load\", \"save\", \"quit\"]:\n    log_event(\"app.log\", event, keep=3)\nprint(open(\"app.log\").read())\n",
      "expectedOutput": "2: load\n3: save\n4: quit",
      "markScheme": "2m handles a missing file, 2m continues numbering, 2m append mode, 3m rotation keeps the last lines, 1m ValueError.",
      "testCode": "import os\nfor _p in (\"u.log\",):\n    if os.path.exists(_p):\n        os.remove(_p)\nassert log_event(\"u.log\", \"first\") == 1\nassert log_event(\"u.log\", \"second\") == 2\nassert open(\"u.log\").read() == \"1: first\\n2: second\\n\"\nfor i in range(3, 9):\n    assert log_event(\"u.log\", f\"e{i}\", keep=4) == i\nassert open(\"u.log\").read() == \"5: e5\\n6: e6\\n7: e7\\n8: e8\\n\"\ntry:\n    log_event(\"u.log\", \"two\\nlines\")\n    raise AssertionError(\"newline accepted\")\nexcept ValueError:\n    pass\nassert open(\"u.log\").read().count(\"\\n\") == 4\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "13": [
    {
      "id": "h13-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Fix the Buggy median()",
      "prompt": "The median() below has four bugs: it changes the caller's list, uses a float as an index, computes the even-length median wrongly (both the index and the brackets), and crashes with IndexError on an empty list instead of raising ValueError. Fix it so it returns the median of any non-empty list of numbers without changing the list.",
      "starterCode": "def median(values):\n    values.sort()\n    mid = len(values) / 2\n    if len(values) % 2 == 0:\n        return values[mid] + values[mid + 1] / 2\n    return values[mid]\n\nprint(median([3, 1, 2]))\nprint(median([4, 1, 3, 2]))\n",
      "solutionCode": "def median(values):\n    if not values:\n        raise ValueError(\"median of an empty list\")\n    data = sorted(values)\n    mid = len(data) // 2\n    if len(data) % 2 == 0:\n        return (data[mid - 1] + data[mid]) / 2\n    return data[mid]\n\nprint(median([3, 1, 2]))\nprint(median([4, 1, 3, 2]))\n",
      "expectedOutput": "2\n2.5",
      "markScheme": "2m sorted() copy, 2m // index, 3m even median with correct indexes and brackets, 3m ValueError for empty.",
      "testCode": "nums = [3, 1, 2]\nassert median(nums) == 2\nassert nums == [3, 1, 2], \"median() changed the caller's list\"\nassert median([4, 1, 3, 2]) == 2.5\nassert median([1, 2]) == 1.5\nassert median([-5]) == -5\nassert median([2.5, 0.5, 1.5, 10]) == 2.0\ntry:\n    median([])\n    raise AssertionError(\"an empty list should raise ValueError\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h13-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Write Tests That Catch Bugs",
      "prompt": "The grader turns the tables: you write the tests. is_valid_password(pw) is correct (8-20 characters, at least one digit, one uppercase and one lowercase letter, no spaces). Fill TEST_CASES with (password, expected) pairs. Every case must agree with the real function, and the grader then runs your cases against seven subtly broken versions (off-by-one lengths, a missing check, spaces allowed). Each broken version must fail at least one of your cases. Think normal, boundary and erroneous data.",
      "starterCode": "def is_valid_password(pw):\n    return (8 <= len(pw) <= 20\n            and any(c.isdigit() for c in pw)\n            and any(c.isupper() for c in pw)\n            and any(c.islower() for c in pw)\n            and \" \" not in pw)\n\n\nTEST_CASES = [\n    (\"Abcdefg1\", True),\n]\n\nfor pw, expected in TEST_CASES:\n    print(f\"{pw!r:28} expected {expected}\")\n",
      "solutionCode": "def is_valid_password(pw):\n    return (8 <= len(pw) <= 20\n            and any(c.isdigit() for c in pw)\n            and any(c.isupper() for c in pw)\n            and any(c.islower() for c in pw)\n            and \" \" not in pw)\n\n\nTEST_CASES = [\n    (\"Abcdefg1\", True),              # boundary: exactly 8\n    (\"Abcdef1\", False),              # boundary: 7\n    (\"A\" + \"b\" * 18 + \"1\", True),    # boundary: exactly 20\n    (\"A\" + \"b\" * 19 + \"1\", False),   # boundary: 21\n    (\"abcdefg1\", False),             # no uppercase\n    (\"ABCDEFG1\", False),             # no lowercase\n    (\"Abcdefgh\", False),             # no digit\n    (\"Abc defg1\", False),            # contains a space\n]\n\nfor pw, expected in TEST_CASES:\n    print(f\"{pw!r:28} expected {expected}\")\n",
      "expectedOutput": "'Abcdefg1'                   expected True\n'Abcdef1'                    expected False\n'Abbbbbbbbbbbbbbbbbb1'       expected True\n'Abbbbbbbbbbbbbbbbbbb1'      expected False\n'abcdefg1'                   expected False\n'ABCDEFG1'                   expected False\n'Abcdefgh'                   expected False\n'Abc defg1'                  expected False",
      "markScheme": "4m boundary cases at 7, 8, 20 and 21 characters, 4m one case per missing rule, 2m every expected value agrees with the real function.",
      "testCode": "def _rules(lo=8, hi=20, digit=True, upper=True, lower=True, spaces=False):\n    def check(pw):\n        return (lo <= len(pw) <= hi\n                and (not digit or any(c.isdigit() for c in pw))\n                and (not upper or any(c.isupper() for c in pw))\n                and (not lower or any(c.islower() for c in pw))\n                and (spaces or \" \" not in pw))\n    return check\n\nfor pw, want in TEST_CASES:\n    assert is_valid_password(pw) == want, f\"case {pw!r}: the real function returns {not want}\"\n_mutants = {\n    \"minimum length 9 instead of 8\": _rules(lo=9),\n    \"minimum length 7 instead of 8\": _rules(lo=7),\n    \"maximum length 21 instead of 20\": _rules(hi=21),\n    \"digit check missing\": _rules(digit=False),\n    \"uppercase check missing\": _rules(upper=False),\n    \"lowercase check missing\": _rules(lower=False),\n    \"spaces allowed\": _rules(spaces=True),\n}\nfor name, broken in _mutants.items():\n    assert any(broken(pw) != want for pw, want in TEST_CASES), f\"no test case catches: {name}\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "14": [
    {
      "id": "h14-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "First and Last Position in O(log n)",
      "prompt": "search_range(nums, target) returns (first, last), the indexes of the first and last occurrence of target in the sorted sequence nums, or (-1, -1) if it is absent. It must use binary search: the grader passes a sequence that only supports len() and indexing and counts every read, allowing about 2 x log2(n) reads. Duplicates can be anywhere.",
      "starterCode": "def search_range(nums, target):\n    return (-1, -1)\n\nprint(search_range([1, 2, 2, 2, 5, 7], 2))\nprint(search_range([1, 2, 2, 2, 5, 7], 3))\n",
      "solutionCode": "def search_range(nums, target):\n    def boundary(find_first):\n        lo, hi, found = 0, len(nums) - 1, -1\n        while lo <= hi:\n            mid = (lo + hi) // 2\n            value = nums[mid]\n            if value < target:\n                lo = mid + 1\n            elif value > target:\n                hi = mid - 1\n            else:\n                found = mid\n                if find_first:\n                    hi = mid - 1\n                else:\n                    lo = mid + 1\n        return found\n\n    first = boundary(True)\n    if first == -1:\n        return (-1, -1)\n    return (first, boundary(False))\n\nprint(search_range([1, 2, 2, 2, 5, 7], 2))\nprint(search_range([1, 2, 2, 2, 5, 7], 3))\n",
      "expectedOutput": "(1, 3)\n(-1, -1)",
      "markScheme": "3m binary search loop, 3m keeps searching left for the first and right for the last, 2m absent target, 2m logarithmic number of reads.",
      "testCode": "import math as _m\n\n\nclass _Probe:\n    def __init__(self, data):\n        self._data = data\n        self.reads = 0\n\n    def __len__(self):\n        return len(self._data)\n\n    def __getitem__(self, i):\n        self.reads += 1\n        return self._data[i]\n\n\nassert search_range([1, 2, 2, 2, 5, 7], 2) == (1, 3)\nassert search_range([1, 2, 2, 2, 5, 7], 3) == (-1, -1)\nassert search_range([], 1) == (-1, -1)\nassert search_range([4], 4) == (0, 0)\nassert search_range([5, 5, 5, 5], 5) == (0, 3)\nassert search_range([1, 3, 5], 7) == (-1, -1) and search_range([1, 3, 5], 0) == (-1, -1)\n_big = [i // 3 for i in range(300000)]\n_p = _Probe(_big)\nassert search_range(_p, 41234) == (123702, 123704)\nassert _p.reads <= 2 * _m.ceil(_m.log2(len(_big))) + 4, f\"{_p.reads} reads: use binary search\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h14-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Merge Sort That Counts Inversions",
      "prompt": "An inversion is a pair i < j with a[i] > a[j]; it measures how unsorted a list is. sort_and_count(a) returns (sorted_copy, inversions) in O(n log n) with merge sort: while merging, every time you take an item from the right half, it jumps over all the items still waiting in the left half. Do not change the input list. The grader counts your comparisons: a reversed 2,000-item list (1,999,000 inversions) must need fewer than 40,000, so checking every pair (about 2 million comparisons) fails.",
      "starterCode": "def sort_and_count(a):\n    return sorted(a), 0\n\nprint(sort_and_count([2, 4, 1, 3, 5]))\n",
      "solutionCode": "def sort_and_count(a):\n    if len(a) <= 1:\n        return list(a), 0\n    mid = len(a) // 2\n    left, inv_left = sort_and_count(a[:mid])\n    right, inv_right = sort_and_count(a[mid:])\n    merged, inversions = [], inv_left + inv_right\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            merged.append(left[i])\n            i += 1\n        else:\n            merged.append(right[j])\n            inversions += len(left) - i\n            j += 1\n    merged.extend(left[i:])\n    merged.extend(right[j:])\n    return merged, inversions\n\nprint(sort_and_count([2, 4, 1, 3, 5]))\n",
      "expectedOutput": "([1, 2, 3, 4, 5], 3)",
      "markScheme": "3m recursive split, 3m merge with <= for stability, 3m adds len(left) - i on each right pick, 1m does not mutate the input.",
      "testCode": "import random as _r\nassert sort_and_count([]) == ([], 0)\nassert sort_and_count([2, 4, 1, 3, 5]) == ([1, 2, 3, 4, 5], 3)\nassert sort_and_count([1, 1, 1]) == ([1, 1, 1], 0)\n_r.seed(7)\nfor _ in range(200):\n    data = [_r.randint(-20, 20) for _ in range(_r.randint(0, 30))]\n    copy = data[:]\n    brute = sum(1 for i in range(len(data)) for j in range(i + 1, len(data)) if data[i] > data[j])\n    assert sort_and_count(data) == (sorted(data), brute), data\n    assert data == copy, \"the input list was modified\"\n\n\nclass _Counted:\n    \"\"\"A number that counts every <, <=, > and >= comparison made on it.\"\"\"\n    used = 0\n\n    def __init__(self, v):\n        self.v = v\n\n    def _tick(self):\n        _Counted.used += 1\n        if _Counted.used > 40000:\n            raise RuntimeError(\"more than 40,000 comparisons: count inversions during the merge, not pair by pair\")\n\n    def __lt__(self, other):\n        self._tick()\n        return self.v < other.v\n\n    def __le__(self, other):\n        self._tick()\n        return self.v <= other.v\n\n    def __gt__(self, other):\n        self._tick()\n        return self.v > other.v\n\n    def __ge__(self, other):\n        self._tick()\n        return self.v >= other.v\n\n\n_items = [_Counted(v) for v in range(2000, 0, -1)]\n_sorted, _inv = sort_and_count(_items)\nassert _inv == 1999000, _inv\nassert [x.v for x in _sorted] == list(range(1, 2001))\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "15": [
    {
      "id": "h15-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Build git status",
      "prompt": "Model Git's three areas as dicts of path -> content: head (last commit), index (staging area) and work (working folder). git_status(head, index, work) returns {\"staged\": [...], \"unstaged\": [...], \"untracked\": [...]}. staged compares index to head with (\"new\" | \"modified\" | \"deleted\", path) pairs; unstaged compares work to index for paths in the index with (\"modified\" | \"deleted\", path); untracked lists paths in work but not in the index. Sort every list by path.",
      "starterCode": "def git_status(head, index, work):\n    return {\"staged\": [], \"unstaged\": [], \"untracked\": []}\n\nhead = {\"app.py\": \"v1\", \"old.txt\": \"x\"}\nindex = {\"app.py\": \"v2\", \"new.py\": \"n\"}\nwork = {\"app.py\": \"v3\", \"new.py\": \"n\", \"notes.md\": \"todo\"}\nprint(git_status(head, index, work))\n",
      "solutionCode": "def git_status(head, index, work):\n    staged = []\n    for path in sorted(set(head) | set(index)):\n        if path not in head:\n            staged.append((\"new\", path))\n        elif path not in index:\n            staged.append((\"deleted\", path))\n        elif head[path] != index[path]:\n            staged.append((\"modified\", path))\n    unstaged = []\n    for path in sorted(index):\n        if path not in work:\n            unstaged.append((\"deleted\", path))\n        elif work[path] != index[path]:\n            unstaged.append((\"modified\", path))\n    untracked = sorted(p for p in work if p not in index)\n    return {\"staged\": staged, \"unstaged\": unstaged, \"untracked\": untracked}\n\nhead = {\"app.py\": \"v1\", \"old.txt\": \"x\"}\nindex = {\"app.py\": \"v2\", \"new.py\": \"n\"}\nwork = {\"app.py\": \"v3\", \"new.py\": \"n\", \"notes.md\": \"todo\"}\nprint(git_status(head, index, work))\n",
      "expectedOutput": "{'staged': [('modified', 'app.py'), ('new', 'new.py'), ('deleted', 'old.txt')], 'unstaged': [('modified', 'app.py')], 'untracked': ['notes.md']}",
      "markScheme": "4m staged new/modified/deleted from index vs head, 3m unstaged from work vs index, 2m untracked, 1m sorted output.",
      "testCode": "head = {\"app.py\": \"v1\", \"old.txt\": \"x\", \"same.py\": \"s\"}\nindex = {\"app.py\": \"v2\", \"new.py\": \"n\", \"same.py\": \"s\"}\nwork = {\"app.py\": \"v3\", \"new.py\": \"n\", \"notes.md\": \"todo\", \"old.txt\": \"x\"}\nassert git_status(head, index, work) == {\n    \"staged\": [(\"modified\", \"app.py\"), (\"new\", \"new.py\"), (\"deleted\", \"old.txt\")],\n    \"unstaged\": [(\"modified\", \"app.py\"), (\"deleted\", \"same.py\")],\n    \"untracked\": [\"notes.md\", \"old.txt\"],\n}\nclean = {\"a\": \"1\"}\nassert git_status(clean, dict(clean), dict(clean)) == {\"staged\": [], \"unstaged\": [], \"untracked\": []}\nassert git_status({}, {}, {\"z.py\": \"\", \"a.py\": \"\"})[\"untracked\"] == [\"a.py\", \"z.py\"]\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h15-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Find the Merge Base",
      "prompt": "Before merging, Git finds the best common ancestor of two commits. parents maps each commit id to a list of its parent ids (a root has []). merge_base(parents, a, b) returns a sorted list of the best common ancestors: commits that are ancestors of both a and b (a commit counts as its own ancestor) and that are not an ancestor of another common ancestor. Usually there is one; criss-cross merges can give two; unrelated histories give [].",
      "starterCode": "def merge_base(parents, a, b):\n    return []\n\nparents = {\"A\": [], \"B\": [\"A\"], \"C\": [\"B\"], \"D\": [\"B\"], \"E\": [\"D\"]}\nprint(merge_base(parents, \"C\", \"E\"))\n",
      "solutionCode": "def merge_base(parents, a, b):\n    def ancestors(commit):\n        seen, stack = set(), [commit]\n        while stack:\n            c = stack.pop()\n            if c not in seen:\n                seen.add(c)\n                stack.extend(parents.get(c, []))\n        return seen\n\n    common = ancestors(a) & ancestors(b)\n    best = []\n    for c in common:\n        if not any(c != d and c in ancestors(d) for d in common):\n            best.append(c)\n    return sorted(best)\n\nparents = {\"A\": [], \"B\": [\"A\"], \"C\": [\"B\"], \"D\": [\"B\"], \"E\": [\"D\"]}\nprint(merge_base(parents, \"C\", \"E\"))\n",
      "expectedOutput": "['B']",
      "markScheme": "3m ancestor walk without recursion limits, 2m intersection, 4m removes common ancestors that are ancestors of others, 1m sorted list.",
      "testCode": "linear = {\"A\": [], \"B\": [\"A\"], \"C\": [\"B\"]}\nassert merge_base(linear, \"C\", \"B\") == [\"B\"]\nassert merge_base(linear, \"C\", \"C\") == [\"C\"]\ng = {\"A\": [], \"B\": [\"A\"], \"C\": [\"B\"], \"D\": [\"B\"], \"E\": [\"D\"], \"M\": [\"C\", \"E\"], \"F\": [\"M\"], \"G\": [\"E\"]}\nassert merge_base(g, \"C\", \"E\") == [\"B\"]\nassert merge_base(g, \"F\", \"G\") == [\"E\"]\ncriss = {\"A\": [], \"B\": [\"A\"], \"C\": [\"A\"], \"D\": [\"B\", \"C\"], \"E\": [\"C\", \"B\"]}\nassert merge_base(criss, \"D\", \"E\") == [\"B\", \"C\"]\nassert merge_base({\"X\": [], \"Y\": []}, \"X\", \"Y\") == []\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "16": [
    {
      "id": "h16-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "A Safe Bank Account",
      "prompt": "Account(owner, balance=0) with a read-only balance property, deposit(amount), withdraw(amount) and transfer_to(other, amount). Amounts must be positive (ValueError); overdrawing raises ValueError(\"insufficient funds\"). A failed transfer changes neither account. Each account gets an id \"ACC-0001\", \"ACC-0002\", ... from a class-level counter. history returns a tuple of entries: (\"deposit\", amount), (\"withdraw\", amount), (\"transfer out\", amount, other_id), (\"transfer in\", amount, sender_id). repr is Account('Ana', balance=50.00). A negative opening balance raises ValueError.",
      "starterCode": "class Account:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n\nana = Account(\"Ana\", 100)\nben = Account(\"Ben\")\nana.transfer_to(ben, 30)\nprint(ana, ben, ana.history)\n",
      "solutionCode": "class Account:\n    _next_number = 1\n\n    def __init__(self, owner, balance=0):\n        if balance < 0:\n            raise ValueError(\"opening balance cannot be negative\")\n        self.owner = owner\n        self._balance = balance\n        self._history = []\n        self.id = f\"ACC-{Account._next_number:04d}\"\n        Account._next_number += 1\n\n    @property\n    def balance(self):\n        return self._balance\n\n    @property\n    def history(self):\n        return tuple(self._history)\n\n    @staticmethod\n    def _check(amount):\n        if amount <= 0:\n            raise ValueError(\"amount must be positive\")\n\n    def deposit(self, amount):\n        self._check(amount)\n        self._balance += amount\n        self._history.append((\"deposit\", amount))\n\n    def withdraw(self, amount):\n        self._check(amount)\n        if amount > self._balance:\n            raise ValueError(\"insufficient funds\")\n        self._balance -= amount\n        self._history.append((\"withdraw\", amount))\n\n    def transfer_to(self, other, amount):\n        self._check(amount)\n        if amount > self._balance:\n            raise ValueError(\"insufficient funds\")\n        self._balance -= amount\n        other._balance += amount\n        self._history.append((\"transfer out\", amount, other.id))\n        other._history.append((\"transfer in\", amount, self.id))\n\n    def __repr__(self):\n        return f\"Account({self.owner!r}, balance={self._balance:.2f})\"\n\nana = Account(\"Ana\", 100)\nben = Account(\"Ben\")\nana.transfer_to(ben, 30)\nprint(ana, ben, ana.history)\n",
      "expectedOutput": "Account('Ana', balance=70.00) Account('Ben', balance=30.00) (('transfer out', 30, 'ACC-0002'),)",
      "markScheme": "2m read-only property, 2m validation and insufficient funds, 2m atomic transfer, 2m class counter ids, 1m history tuple, 1m __repr__.",
      "testCode": "a = Account(\"Ana\", 100)\nb = Account(\"Ben\")\nassert int(b.id[4:]) == int(a.id[4:]) + 1 and a.id.startswith(\"ACC-\") and len(a.id) == 8\na.deposit(50)\na.withdraw(20)\na.transfer_to(b, 30)\nassert a.balance == 100 and b.balance == 30\nassert a.history == ((\"deposit\", 50), (\"withdraw\", 20), (\"transfer out\", 30, b.id))\nassert b.history == ((\"transfer in\", 30, a.id),)\nassert repr(a) == \"Account('Ana', balance=100.00)\"\nfor action in (lambda: a.withdraw(1000), lambda: a.transfer_to(b, 1000), lambda: a.deposit(0), lambda: a.deposit(-5)):\n    try:\n        action()\n        raise AssertionError(\"bad operation accepted\")\n    except ValueError:\n        pass\nassert a.balance == 100 and b.balance == 30, \"a failed operation changed a balance\"\ntry:\n    a.balance = 10 ** 6\n    raise AssertionError(\"balance must be read-only\")\nexcept AttributeError:\n    pass\ntry:\n    Account(\"Neg\", -1)\n    raise AssertionError(\"negative opening balance accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h16-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "An Immutable Vector Class",
      "prompt": "Vector(*components) needs at least one number (ValueError otherwise). Support repr (Vector(1, 2, 3)), len, iteration, indexing, == and hash, + and - (same length, else ValueError), multiplication by a number on either side (2 * v and v * 2), @ for the dot product, abs() for the length, and normalized() (ValueError for a zero vector). Vectors are immutable: v[0] = 5 must raise TypeError.",
      "starterCode": "class Vector:\n    def __init__(self, *components):\n        self.components = components\n\nv = Vector(3, 4)\nprint(v, abs(v), v.normalized(), 2 * v + Vector(1, 1), v @ Vector(1, 2))\n",
      "solutionCode": "import math\n\n\nclass Vector:\n    __slots__ = (\"_c\",)\n\n    def __init__(self, *components):\n        if not components:\n            raise ValueError(\"a vector needs at least one component\")\n        self._c = tuple(components)\n\n    def __repr__(self):\n        return f\"Vector({', '.join(map(repr, self._c))})\"\n\n    def __len__(self):\n        return len(self._c)\n\n    def __iter__(self):\n        return iter(self._c)\n\n    def __getitem__(self, i):\n        return self._c[i]\n\n    def __eq__(self, other):\n        return isinstance(other, Vector) and self._c == other._c\n\n    def __hash__(self):\n        return hash(self._c)\n\n    def _same_length(self, other):\n        if len(self) != len(other):\n            raise ValueError(\"vectors must have the same length\")\n\n    def __add__(self, other):\n        self._same_length(other)\n        return Vector(*(a + b for a, b in zip(self, other)))\n\n    def __sub__(self, other):\n        self._same_length(other)\n        return Vector(*(a - b for a, b in zip(self, other)))\n\n    def __mul__(self, k):\n        if not isinstance(k, (int, float)):\n            return NotImplemented\n        return Vector(*(a * k for a in self))\n\n    __rmul__ = __mul__\n\n    def __matmul__(self, other):\n        self._same_length(other)\n        return sum(a * b for a, b in zip(self, other))\n\n    def __abs__(self):\n        return math.hypot(*self._c)\n\n    def normalized(self):\n        length = abs(self)\n        if length == 0:\n            raise ValueError(\"cannot normalise a zero vector\")\n        return Vector(*(a / length for a in self))\n\nv = Vector(3, 4)\nprint(v, abs(v), v.normalized(), 2 * v + Vector(1, 1), v @ Vector(1, 2))\n",
      "expectedOutput": "Vector(3, 4) 5.0 Vector(0.6, 0.8) Vector(7, 9) 11",
      "markScheme": "2m storage and validation, 2m repr/len/iter/getitem, 2m == with hash, 2m + - * with __rmul__, 1m @ and abs, 1m normalized.",
      "testCode": "v = Vector(3, 4)\nassert repr(v) == \"Vector(3, 4)\" and len(v) == 2 and list(v) == [3, 4] and v[1] == 4\nassert v + Vector(1, 1) == Vector(4, 5) and v - Vector(1, 1) == Vector(2, 3)\nassert 2 * v == Vector(6, 8) and v * 2 == Vector(6, 8)\nassert v @ Vector(1, 2) == 11 and abs(v) == 5.0\nassert v.normalized() == Vector(0.6, 0.8)\nassert {Vector(1, 2), Vector(1, 2)} == {Vector(1, 2)}\nassert v != (3, 4) and Vector(1) != Vector(1, 0)\nfor bad in (lambda: Vector(), lambda: v + Vector(1, 2, 3), lambda: v @ Vector(1), lambda: Vector(0, 0).normalized()):\n    try:\n        bad()\n        raise AssertionError(\"expected ValueError\")\n    except ValueError:\n        pass\ntry:\n    v[0] = 5\n    raise AssertionError(\"vectors must be immutable\")\nexcept TypeError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "17": [
    {
      "id": "h17-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Lazy Sliding Windows",
      "prompt": "windows(iterable, size, step=1) is a generator that yields tuples of size consecutive items, moving the start by step each time: windows([1, 2, 3, 4, 5], 3) gives (1, 2, 3), (2, 3, 4), (3, 4, 5). An incomplete last window is not yielded. It must be lazy, so it works on endless iterators such as itertools.count(), and read only as many items as it needs. size or step below 1 raises ValueError.",
      "starterCode": "def windows(iterable, size, step=1):\n    yield ()\n\nprint(list(windows([1, 2, 3, 4, 5], 3)))\nprint(list(windows(range(10), 2, step=3)))\n",
      "solutionCode": "from collections import deque\n\n\ndef windows(iterable, size, step=1):\n    if size < 1 or step < 1:\n        raise ValueError(\"size and step must be at least 1\")\n    window = deque(maxlen=size)\n    for index, item in enumerate(iterable):\n        window.append(item)\n        start = index - size + 1\n        if start >= 0 and start % step == 0:\n            yield tuple(window)\n\nprint(list(windows([1, 2, 3, 4, 5], 3)))\nprint(list(windows(range(10), 2, step=3)))\n",
      "expectedOutput": "[(1, 2, 3), (2, 3, 4), (3, 4, 5)]\n[(0, 1), (3, 4), (6, 7)]",
      "markScheme": "3m generator with yield, 3m correct starts for any step, 2m lazy (works on endless input), 2m validation.",
      "testCode": "from itertools import islice as _islice\n_read = []\ndef _source():\n    for i in range(100):\n        _read.append(i)\n        yield i\n_w = windows(_source(), 3)\nassert next(_w) == (0, 1, 2) and len(_read) == 3, \"be lazy: read only the items you need\"\nassert list(windows([1, 2, 3, 4, 5], 3)) == [(1, 2, 3), (2, 3, 4), (3, 4, 5)]\nassert list(windows([1, 2, 3, 4, 5], 3, step=2)) == [(1, 2, 3), (3, 4, 5)]\nassert list(windows(range(10), 2, step=3)) == [(0, 1), (3, 4), (6, 7)]\nassert list(windows([1, 2], 3)) == []\ndef _endless():\n    \"\"\"Acts like an endless stream, but stops a non-lazy solution with a clear message.\"\"\"\n    for i in range(10000):\n        yield i\n    raise AssertionError(\"windows() read 10,000 items for 3 windows: it must be lazy\")\nassert list(_islice(windows(_endless(), 2, 5), 3)) == [(0, 1), (5, 6), (10, 11)]\nfor bad in [(0, 1), (2, 0)]:\n    try:\n        list(windows([1, 2, 3], *bad))\n        raise AssertionError(f\"accepted {bad}\")\n    except ValueError:\n        pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h17-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Flatten Deep Nesting Without Recursion",
      "prompt": "flatten(obj) is a generator that yields every leaf of nested lists and tuples in order: flatten([1, [2, (3, [4])], 'ab']) gives 1, 2, 3, 4, 'ab'. Strings, dicts and numbers are leaves; a leaf on its own yields just itself. It must handle nesting 5,000 levels deep, which is deeper than Python's recursion limit, so keep your own stack of iterators instead of calling flatten recursively.",
      "starterCode": "def flatten(obj):\n    yield obj\n\nprint(list(flatten([1, [2, (3, [4])], \"ab\", {\"k\": 1}])))\n",
      "solutionCode": "def flatten(obj):\n    if not isinstance(obj, (list, tuple)):\n        yield obj\n        return\n    stack = [iter(obj)]\n    while stack:\n        for item in stack[-1]:\n            if isinstance(item, (list, tuple)):\n                stack.append(iter(item))\n                break\n            yield item\n        else:\n            stack.pop()\n\nprint(list(flatten([1, [2, (3, [4])], \"ab\", {\"k\": 1}])))\n",
      "expectedOutput": "[1, 2, 3, 4, 'ab', {'k': 1}]",
      "markScheme": "3m explicit stack of iterators, 2m strings and dicts as leaves, 3m handles 5,000 levels, 2m lazy generator.",
      "testCode": "assert list(flatten([1, [2, (3, [4])], \"ab\", {\"k\": 1}])) == [1, 2, 3, 4, \"ab\", {\"k\": 1}]\nassert list(flatten(5)) == [5] and list(flatten(\"hi\")) == [\"hi\"]\nassert list(flatten([[], [[]], ()])) == []\ndeep = [0]\nfor _ in range(5000):\n    deep = [deep, 1]\nleaves = list(flatten(deep))\nassert leaves[0] == 0 and leaves.count(1) == 5000 and len(leaves) == 5001\ng = flatten([[1, 2], [3]])\nassert next(g) == 1, \"flatten must be a generator\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "18": [
    {
      "id": "h18-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "@retry with Exponential Backoff",
      "prompt": "retry(times=3, exceptions=(Exception,), base_delay=1.0, sleep=time.sleep) returns a decorator. The decorated function is called up to times times; after a failure with one of the listed exceptions it calls sleep(base_delay * 2 ** (attempt - 1)) and tries again, and after the last failure it re-raises that exception. Other exceptions propagate at once with no retry. Set wrapper.attempts to the number of attempts made by the latest call, keep the original __name__ with functools.wraps, and raise ValueError when times is below 1.",
      "starterCode": "import functools\nimport time\n\ndef retry(times=3, exceptions=(Exception,), base_delay=1.0, sleep=time.sleep):\n    def decorator(fn):\n        return fn\n    return decorator\n\nwaits = []\ncalls = iter([ConnectionError(\"down\"), ConnectionError(\"down\"), \"ok\"])\n\n@retry(times=4, exceptions=(ConnectionError,), sleep=waits.append)\ndef fetch():\n    result = next(calls)\n    if isinstance(result, Exception):\n        raise result\n    return result\n\nprint(fetch(), fetch.attempts, waits)\n",
      "solutionCode": "import functools\nimport time\n\n\ndef retry(times=3, exceptions=(Exception,), base_delay=1.0, sleep=time.sleep):\n    if times < 1:\n        raise ValueError(\"times must be at least 1\")\n\n    def decorator(fn):\n        @functools.wraps(fn)\n        def wrapper(*args, **kwargs):\n            for attempt in range(1, times + 1):\n                wrapper.attempts = attempt\n                try:\n                    return fn(*args, **kwargs)\n                except exceptions:\n                    if attempt == times:\n                        raise\n                    sleep(base_delay * 2 ** (attempt - 1))\n\n        wrapper.attempts = 0\n        return wrapper\n\n    return decorator\n\nwaits = []\ncalls = iter([ConnectionError(\"down\"), ConnectionError(\"down\"), \"ok\"])\n\n@retry(times=4, exceptions=(ConnectionError,), sleep=waits.append)\ndef fetch():\n    result = next(calls)\n    if isinstance(result, Exception):\n        raise result\n    return result\n\nprint(fetch(), fetch.attempts, waits)\n",
      "expectedOutput": "ok 3 [1.0, 2.0]",
      "markScheme": "2m decorator factory with closure, 3m retry loop with exponential delays, 2m only listed exceptions retried, 1m re-raises the last error, 1m attempts attribute, 1m functools.wraps.",
      "testCode": "_waits = []\n_plan = []\n@retry(times=3, exceptions=(ConnectionError,), base_delay=0.5, sleep=_waits.append)\ndef _flaky():\n    \"\"\"docstring kept\"\"\"\n    outcome = _plan.pop(0)\n    if isinstance(outcome, Exception):\n        raise outcome\n    return outcome\n\n_plan[:] = [ConnectionError(), ConnectionError(), 42]\nassert _flaky() == 42 and _flaky.attempts == 3 and _waits == [0.5, 1.0]\n_plan[:] = [ConnectionError(), ConnectionError(), ConnectionError()]\n_waits.clear()\ntry:\n    _flaky()\n    raise AssertionError(\"should re-raise after the last attempt\")\nexcept ConnectionError:\n    pass\nassert _flaky.attempts == 3 and _waits == [0.5, 1.0]\n_plan[:] = [KeyError(\"not retried\")]\n_waits.clear()\ntry:\n    _flaky()\n    raise AssertionError(\"KeyError should propagate\")\nexcept KeyError:\n    pass\nassert _flaky.attempts == 1 and _waits == []\nassert _flaky.__name__ == \"_flaky\" and _flaky.__doc__ == \"docstring kept\"\ntry:\n    retry(times=0)\n    raise AssertionError(\"times=0 accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h18-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Build Your Own LRU Cache Decorator",
      "prompt": "memoize(maxsize=128) caches results by positional arguments, like functools.lru_cache, which you may not use. Count wrapper.hits and wrapper.misses. When the cache holds more than maxsize results, drop the least recently USED one (a hit counts as a use). maxsize=None means no limit. wrapper.cache_clear() empties the cache and resets both counters. Keep the function's name with functools.wraps.",
      "starterCode": "import functools\n\ndef memoize(maxsize=128):\n    def decorator(fn):\n        return fn\n    return decorator\n\n@memoize(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(25), fib.hits, fib.misses)\n",
      "solutionCode": "import functools\nfrom collections import OrderedDict\n\n\ndef memoize(maxsize=128):\n    def decorator(fn):\n        cache = OrderedDict()\n\n        @functools.wraps(fn)\n        def wrapper(*args):\n            if args in cache:\n                cache.move_to_end(args)\n                wrapper.hits += 1\n                return cache[args]\n            wrapper.misses += 1\n            result = fn(*args)\n            cache[args] = result\n            if maxsize is not None and len(cache) > maxsize:\n                cache.popitem(last=False)\n            return result\n\n        def cache_clear():\n            cache.clear()\n            wrapper.hits = wrapper.misses = 0\n\n        wrapper.hits = wrapper.misses = 0\n        wrapper.cache_clear = cache_clear\n        return wrapper\n\n    return decorator\n\n@memoize(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n\nprint(fib(25), fib.hits, fib.misses)\n",
      "expectedOutput": "75025 23 26",
      "markScheme": "2m decorator factory, 2m cache keyed by args, 2m hit/miss counters, 3m least-recently-used eviction (hits count as use), 1m cache_clear and wraps.",
      "testCode": "_calls = []\n@memoize(maxsize=2)\ndef square(x):\n    _calls.append(x)\n    return x * x\n\nsquare(1); square(2); square(1)   # 1 is now the most recently used\nsquare(3)                          # evicts 2, not 1\nsquare(1)                          # still cached\nsquare(2)                          # recomputed\nassert _calls == [1, 2, 3, 2], _calls\nassert (square.hits, square.misses) == (2, 4)\nsquare.cache_clear()\nassert (square.hits, square.misses) == (0, 0)\nsquare(1)\nassert _calls[-1] == 1 and square.misses == 1\n\n@memoize(maxsize=None)\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\n# fib(90) with a working cache needs a few hundred calls; without one, billions.\nimport sys as _sys\n_calls = 0\ndef _budget(frame, event, arg):\n    global _calls\n    _calls += 1\n    if _calls > 3000:\n        raise RuntimeError(\"more than 3,000 calls: maxsize=None must cache without a limit\")\n_sys.settrace(_budget)\ntry:\n    _f90 = fib(90)\nfinally:\n    _sys.settrace(None)\nassert _f90 == 2880067194370816120 and fib.__name__ == \"fib\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "19": [
    {
      "id": "h19-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Shortest Path Through a Maze (BFS)",
      "prompt": "shortest_path(grid) gets a maze as a list of equal-length strings: \"S\" is the start, \"E\" the exit, \"#\" a wall and \".\" open floor. Moving up, down, left or right, return the shortest path as a list of (row, col) cells from S to E inclusive, or [] if E cannot be reached. Use breadth-first search with collections.deque and a dict that remembers each cell's parent, then walk the parents back from E. A maze without exactly one S and one E raises ValueError. It must handle a 200 x 200 open grid quickly.",
      "starterCode": "from collections import deque\n\ndef shortest_path(grid):\n    return []\n\nmaze = [\n    \"S.#.....\",\n    \".##.##.#\",\n    \"....#..E\",\n    \"##.#####\",\n    \"......#.\",\n]\npath = shortest_path(maze)\nprint(len(path) - 1, \"steps\")\nfor r, row in enumerate(maze):\n    print(\"\".join(\"*\" if (r, c) in path[1:-1] else ch for c, ch in enumerate(row)))\n",
      "solutionCode": "from collections import deque\n\n\ndef shortest_path(grid):\n    starts = [(r, c) for r, row in enumerate(grid) for c, ch in enumerate(row) if ch == \"S\"]\n    ends = [(r, c) for r, row in enumerate(grid) for c, ch in enumerate(row) if ch == \"E\"]\n    if len(starts) != 1 or len(ends) != 1:\n        raise ValueError(\"the maze needs exactly one S and one E\")\n    start, goal = starts[0], ends[0]\n    parent = {start: None}\n    queue = deque([start])\n    while queue:\n        cell = queue.popleft()\n        if cell == goal:\n            path = []\n            while cell is not None:\n                path.append(cell)\n                cell = parent[cell]\n            return path[::-1]\n        r, c = cell\n        for nr, nc in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):\n            if (0 <= nr < len(grid) and 0 <= nc < len(grid[nr])\n                    and grid[nr][nc] != \"#\" and (nr, nc) not in parent):\n                parent[(nr, nc)] = cell\n                queue.append((nr, nc))\n    return []\n\nmaze = [\n    \"S.#.....\",\n    \".##.##.#\",\n    \"....#..E\",\n    \"##.#####\",\n    \"......#.\",\n]\npath = shortest_path(maze)\nprint(len(path) - 1, \"steps\")\nfor r, row in enumerate(maze):\n    print(\"\".join(\"*\" if (r, c) in path[1:-1] else ch for c, ch in enumerate(row)))\n",
      "expectedOutput": "13 steps\nS.#****.\n*##*##*#\n****#.*E\n##.#####\n......#.",
      "markScheme": "2m finds S and E with validation, 3m BFS with a deque and a visited/parent dict, 3m rebuilds the path from parents, 2m returns [] when unreachable.",
      "testCode": "def _check(grid, steps):\n    path = shortest_path(grid)\n    if steps is None:\n        assert path == [], f\"E cannot be reached, expected [], got {path}\"\n        return\n    assert path, f\"no path found for {grid}\"\n    assert len(path) - 1 == steps, f\"expected {steps} steps, got {len(path) - 1}\"\n    (sr, sc), (er, ec) = path[0], path[-1]\n    assert grid[sr][sc] == \"S\" and grid[er][ec] == \"E\", \"the path must run from S to E\"\n    for (r1, c1), (r2, c2) in zip(path, path[1:]):\n        assert abs(r1 - r2) + abs(c1 - c2) == 1, \"each move goes to a neighbouring cell\"\n        assert grid[r2][c2] != \"#\", \"the path walks through a wall\"\n\n\n_check([\"SE\"], 1)\n_check([\"S#E\"], None)\n_check([\"S..\", \".#.\", \"..E\"], 4)\n_check([\"S.#.....\", \".##.##.#\", \"....#..E\", \"##.#####\", \"......#.\"], 13)\n_check([\"S....\", \"####.\", \"E....\", \".####\", \".....\"], 10)\n_big = [\"S\" + \".\" * 199] + [\".\" * 200] * 198 + [\".\" * 199 + \"E\"]\n_check(_big, 398)\nfor _bad in ([\"...\"], [\"SS.E\"], [\"S..\", \"...\"], [\"S.E\", \"..E\"]):\n    try:\n        shortest_path(_bad)\n        raise AssertionError(f\"accepted {_bad}\")\n    except ValueError:\n        pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h19-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Cheapest Route with Dijkstra",
      "prompt": "cheapest_route(roads, start, goal) gets a list of two-way roads (town_a, town_b, cost) with costs of 0 or more. Return (total_cost, [start, ..., goal]) for the cheapest route, or (None, []) if goal cannot be reached; start == goal gives (0, [start]). Use Dijkstra's algorithm with heapq, and skip stale heap entries. A negative cost raises ValueError. Careful: the route with the fewest roads is not always the cheapest.",
      "starterCode": "import heapq\n\ndef cheapest_route(roads, start, goal):\n    return (None, [])\n\nroads = [(\"Home\", \"Mall\", 4), (\"Home\", \"Park\", 1), (\"Park\", \"Mall\", 2),\n         (\"Mall\", \"School\", 5), (\"Park\", \"Lake\", 7), (\"Lake\", \"School\", 1)]\nprint(cheapest_route(roads, \"Home\", \"School\"))\n",
      "solutionCode": "import heapq\n\n\ndef cheapest_route(roads, start, goal):\n    graph = {}\n    for a, b, cost in roads:\n        if cost < 0:\n            raise ValueError(\"costs must not be negative\")\n        graph.setdefault(a, []).append((b, cost))\n        graph.setdefault(b, []).append((a, cost))\n    best = {start: 0}\n    parent = {start: None}\n    heap = [(0, start)]\n    while heap:\n        cost, town = heapq.heappop(heap)\n        if town == goal:\n            path = []\n            while town is not None:\n                path.append(town)\n                town = parent[town]\n            return cost, path[::-1]\n        if cost > best[town]:\n            continue  # stale entry: a cheaper way here was already found\n        for nxt, step in graph.get(town, []):\n            new_cost = cost + step\n            if new_cost < best.get(nxt, float(\"inf\")):\n                best[nxt] = new_cost\n                parent[nxt] = town\n                heapq.heappush(heap, (new_cost, nxt))\n    return None, []\n\nroads = [(\"Home\", \"Mall\", 4), (\"Home\", \"Park\", 1), (\"Park\", \"Mall\", 2),\n         (\"Mall\", \"School\", 5), (\"Park\", \"Lake\", 7), (\"Lake\", \"School\", 1)]\nprint(cheapest_route(roads, \"Home\", \"School\"))\n",
      "expectedOutput": "(8, ['Home', 'Park', 'Mall', 'School'])",
      "markScheme": "2m adjacency dict for two-way roads, 3m heapq loop that pops the cheapest town, 2m relaxes neighbours and skips stale entries, 2m rebuilds the path, 1m ValueError.",
      "testCode": "roads = [(\"Home\", \"Mall\", 4), (\"Home\", \"Park\", 1), (\"Park\", \"Mall\", 2),\n         (\"Mall\", \"School\", 5), (\"Park\", \"Lake\", 7), (\"Lake\", \"School\", 1)]\nassert cheapest_route(roads, \"Home\", \"School\") == (8, [\"Home\", \"Park\", \"Mall\", \"School\"])\nassert cheapest_route(roads, \"School\", \"Home\") == (8, [\"School\", \"Mall\", \"Park\", \"Home\"])\nassert cheapest_route(roads, \"Home\", \"Home\") == (0, [\"Home\"])\nassert cheapest_route(roads + [(\"Moon\", \"Mars\", 1)], \"Home\", \"Mars\") == (None, [])\n_fewest = [(\"A\", \"D\", 10), (\"A\", \"B\", 1), (\"B\", \"C\", 1), (\"C\", \"D\", 1)]\nassert cheapest_route(_fewest, \"A\", \"D\") == (3, [\"A\", \"B\", \"C\", \"D\"]), \"fewest roads is not cheapest\"\ntry:\n    cheapest_route([(\"A\", \"B\", -1)], \"A\", \"B\")\n    raise AssertionError(\"negative cost accepted\")\nexcept ValueError:\n    pass\n# 3,000 towns in a line plus expensive shortcuts: trying every route would never finish\n_line = [(i, i + 1, 1) for i in range(3000)] + [(i, i + 2, 5) for i in range(0, 2999, 2)]\n_cost, _path = cheapest_route(_line, 0, 3000)\nassert _cost == 3000 and _path == list(range(3001))\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "20": [
    {
      "id": "h20-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Simulate a Concurrency Limit",
      "prompt": "APIs limit how many requests you may send at once, so async code wraps each call in asyncio.Semaphore(limit). Simulate that, without asyncio or real waiting: schedule(durations, limit) starts one task per duration, in list order, never more than limit at the same time, each as soon as a slot is free. Return (total_time, starts), where starts[i] is when task i began. Keep the finish times of the running tasks in a heapq. limit below 1, or a negative duration, raises ValueError. Example: schedule([3, 1, 2, 4], 2) is (7, [0, 0, 1, 3]).",
      "starterCode": "import heapq\n\ndef schedule(durations, limit):\n    return (0, [])\n\ntotal, starts = schedule([3, 1, 2, 4], limit=2)\nfor i, (s, d) in enumerate(zip(starts, [3, 1, 2, 4])):\n    print(f\"task {i}: {s} -> {s + d}\")\nprint(\"all done at\", total)\n",
      "solutionCode": "import heapq\n\n\ndef schedule(durations, limit):\n    if limit < 1:\n        raise ValueError(\"limit must be at least 1\")\n    running = []  # finish times of the tasks that hold a slot\n    starts = []\n    for d in durations:\n        if d < 0:\n            raise ValueError(\"durations cannot be negative\")\n        start = heapq.heappop(running) if len(running) == limit else 0\n        if starts:\n            start = max(start, starts[-1])  # tasks start in list order\n        starts.append(start)\n        heapq.heappush(running, start + d)\n    return (max(running) if running else 0, starts)\n\ntotal, starts = schedule([3, 1, 2, 4], limit=2)\nfor i, (s, d) in enumerate(zip(starts, [3, 1, 2, 4])):\n    print(f\"task {i}: {s} -> {s + d}\")\nprint(\"all done at\", total)\n",
      "expectedOutput": "task 0: 0 -> 3\ntask 1: 0 -> 1\ntask 2: 1 -> 3\ntask 3: 3 -> 7\nall done at 7",
      "markScheme": "2m validation, 3m min-heap of finish times, 2m a new task starts when the earliest one finishes, 2m starts stay in list order, 1m total time.",
      "testCode": "assert schedule([3, 1, 2, 4], 2) == (7, [0, 0, 1, 3])\nassert schedule([3, 1, 2, 4], 1) == (10, [0, 3, 4, 6])\nassert schedule([3, 1, 2, 4], 10) == (4, [0, 0, 0, 0])\nassert schedule([], 3) == (0, [])\nassert schedule([2, 2, 2, 2, 2], 2) == (6, [0, 0, 2, 2, 4])\nassert schedule([0.5, 0.25, 0.25], 2) == (0.5, [0, 0, 0.25])\nassert schedule([5, 1, 1, 1], 2) == (5, [0, 0, 1, 2])\nfor _bad in [([1], 0), ([1, -1], 2)]:\n    try:\n        schedule(*_bad)\n        raise AssertionError(f\"accepted {_bad}\")\n    except ValueError:\n        pass\nimport random as _random\n_rng = _random.Random(3)\n_jobs = [_rng.randint(1, 9) for _ in range(20000)]\n_total, _starts = schedule(_jobs, 50)\nassert len(_starts) == 20000 and _starts == sorted(_starts), \"tasks start in list order\"\nassert _total == max(s + d for s, d in zip(_starts, _jobs))\n_busy = {}\nfor s, d in zip(_starts, _jobs):\n    for t in range(s, s + d):\n        _busy[t] = _busy.get(t, 0) + 1\nassert max(_busy.values()) == 50, \"never more than limit tasks at once\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h20-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Token-Bucket Rate Limiter",
      "prompt": "TokenBucket(rate, capacity, clock=time.monotonic) holds up to capacity tokens and refills continuously at rate tokens per second; it starts full. allow(cost=1) removes cost tokens and returns True if enough are available, otherwise it returns False and removes nothing. wait_time(cost=1) says how many seconds until allow(cost) would succeed (0 if it would succeed now). The clock is a function you can replace, so tests never really wait. rate or capacity of 0 or less raises ValueError, and so does a cost that is not positive or is larger than capacity.",
      "starterCode": "import time\n\nclass TokenBucket:\n    def __init__(self, rate, capacity, clock=time.monotonic):\n        pass\n\n    def allow(self, cost=1):\n        return True\n\n    def wait_time(self, cost=1):\n        return 0\n\nnow = [0.0]\nbucket = TokenBucket(rate=1, capacity=3, clock=lambda: now[0])\nfor second in range(5):\n    now[0] = second\n    sent = sum(bucket.allow() for _ in range(2))\n    print(f\"t={second}s: sent {sent} of 2 requests\")\n",
      "solutionCode": "import time\n\n\nclass TokenBucket:\n    def __init__(self, rate, capacity, clock=time.monotonic):\n        if rate <= 0 or capacity <= 0:\n            raise ValueError(\"rate and capacity must be positive\")\n        self.rate = rate\n        self.capacity = capacity\n        self._clock = clock\n        self._tokens = capacity\n        self._last = clock()\n\n    def _refill(self):\n        now = self._clock()\n        self._tokens = min(self.capacity, self._tokens + (now - self._last) * self.rate)\n        self._last = now\n\n    def _check(self, cost):\n        if cost <= 0 or cost > self.capacity:\n            raise ValueError(\"cost must be positive and at most the capacity\")\n\n    def allow(self, cost=1):\n        self._check(cost)\n        self._refill()\n        if self._tokens >= cost:\n            self._tokens -= cost\n            return True\n        return False\n\n    def wait_time(self, cost=1):\n        self._check(cost)\n        self._refill()\n        return max(0.0, (cost - self._tokens) / self.rate)\n\nnow = [0.0]\nbucket = TokenBucket(rate=1, capacity=3, clock=lambda: now[0])\nfor second in range(5):\n    now[0] = second\n    sent = sum(bucket.allow() for _ in range(2))\n    print(f\"t={second}s: sent {sent} of 2 requests\")\n",
      "expectedOutput": "t=0s: sent 2 of 2 requests\nt=1s: sent 2 of 2 requests\nt=2s: sent 1 of 2 requests\nt=3s: sent 1 of 2 requests\nt=4s: sent 1 of 2 requests",
      "markScheme": "2m validation, 3m refill from elapsed time capped at capacity, 2m allow() takes tokens only on success, 2m wait_time formula, 1m injectable clock.",
      "testCode": "class _Clock:\n    def __init__(self):\n        self.t = 100.0\n\n    def __call__(self):\n        return self.t\n\n\n_clock = _Clock()\n_b = TokenBucket(rate=2, capacity=5, clock=_clock)\nassert [_b.allow() for _ in range(6)] == [True] * 5 + [False], \"starts full, then runs out\"\nassert _b.wait_time() == 0.5\n_clock.t += 0.5\nassert _b.allow() and not _b.allow()\n_clock.t += 100\nassert _b.allow(5) and not _b.allow(), \"never refills above capacity\"\nassert _b.wait_time(3) == 1.5\n_clock.t += 1.5\nassert _b.wait_time(3) == 0 and _b.allow(3) and not _b.allow(1)\n_clock.t += 1\nassert not _b.allow(3), \"only 2 tokens\"\nassert _b.allow(2), \"a refused allow() must not remove tokens\"\nfor _bad in (lambda: TokenBucket(0, 5, _clock), lambda: TokenBucket(1, 0, _clock),\n             lambda: _b.allow(6), lambda: _b.allow(0), lambda: _b.wait_time(-1)):\n    try:\n        _bad()\n        raise AssertionError(\"expected ValueError\")\n    except ValueError:\n        pass\nassert TokenBucket(5, 5).allow(), \"the default clock must work too\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "21": [
    {
      "id": "h21-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Validate a Config and Report Every Problem",
      "prompt": "load_config(raw) turns a dict (for example from a JSON file) into the frozen Config dataclass below, but it checks EVERYTHING before giving up, so the user can fix all mistakes at once. Rules: host is required and must be a non-empty string; port is required and must be an int from 1 to 65535; debug must be a bool; mode must be \"dev\" or \"prod\"; workers must be an int of at least 1; any other key is unknown. True is an int in Python, so reject bools for port and workers. If anything is wrong, raise ConfigError(problems), where problems is a dict with one entry per bad key, such as {\"port\": \"must be an int from 1 to 65535\"}.",
      "starterCode": "from dataclasses import dataclass\nfrom typing import Literal\n\n\n@dataclass(frozen=True)\nclass Config:\n    host: str\n    port: int\n    debug: bool = False\n    mode: Literal[\"dev\", \"prod\"] = \"dev\"\n    workers: int = 1\n\n\nclass ConfigError(ValueError):\n    def __init__(self, problems):\n        super().__init__(\"; \".join(f\"{k}: {v}\" for k, v in problems.items()))\n        self.problems = problems\n\n\ndef load_config(raw):\n    # collect every problem in a dict, then raise ConfigError(problems) once\n    return Config(**raw)\n\nprint(load_config({\"host\": \"localhost\", \"port\": 8080}))\ntry:\n    load_config({\"host\": \"\", \"port\": \"80\", \"mode\": \"test\", \"colour\": \"red\"})\nexcept ConfigError as e:\n    for key in sorted(e.problems):\n        print(f\"{key}: {e.problems[key]}\")\n",
      "solutionCode": "from dataclasses import dataclass\nfrom typing import Literal\n\n\n@dataclass(frozen=True)\nclass Config:\n    host: str\n    port: int\n    debug: bool = False\n    mode: Literal[\"dev\", \"prod\"] = \"dev\"\n    workers: int = 1\n\n\nclass ConfigError(ValueError):\n    def __init__(self, problems):\n        super().__init__(\"; \".join(f\"{k}: {v}\" for k, v in problems.items()))\n        self.problems = problems\n\n\ndef _is_int(value):\n    return isinstance(value, int) and not isinstance(value, bool)\n\n\ndef load_config(raw):\n    problems = {}\n    for key in raw:\n        if key not in (\"host\", \"port\", \"debug\", \"mode\", \"workers\"):\n            problems[key] = \"unknown key\"\n    if \"host\" not in raw:\n        problems[\"host\"] = \"required\"\n    elif not (isinstance(raw[\"host\"], str) and raw[\"host\"].strip()):\n        problems[\"host\"] = \"must be a non-empty string\"\n    if \"port\" not in raw:\n        problems[\"port\"] = \"required\"\n    elif not (_is_int(raw[\"port\"]) and 1 <= raw[\"port\"] <= 65535):\n        problems[\"port\"] = \"must be an int from 1 to 65535\"\n    if \"debug\" in raw and not isinstance(raw[\"debug\"], bool):\n        problems[\"debug\"] = \"must be true or false\"\n    if \"mode\" in raw and raw[\"mode\"] not in (\"dev\", \"prod\"):\n        problems[\"mode\"] = 'must be \"dev\" or \"prod\"'\n    if \"workers\" in raw and not (_is_int(raw[\"workers\"]) and raw[\"workers\"] >= 1):\n        problems[\"workers\"] = \"must be an int of at least 1\"\n    if problems:\n        raise ConfigError(problems)\n    return Config(**raw)\n\nprint(load_config({\"host\": \"localhost\", \"port\": 8080}))\ntry:\n    load_config({\"host\": \"\", \"port\": \"80\", \"mode\": \"test\", \"colour\": \"red\"})\nexcept ConfigError as e:\n    for key in sorted(e.problems):\n        print(f\"{key}: {e.problems[key]}\")\n",
      "expectedOutput": "Config(host='localhost', port=8080, debug=False, mode='dev', workers=1)\ncolour: unknown key\nhost: must be a non-empty string\nmode: must be \"dev\" or \"prod\"\nport: must be an int from 1 to 65535",
      "markScheme": "2m required keys, 3m type and range checks (bools rejected), 2m unknown keys, 2m collects every problem before raising, 1m returns the frozen Config.",
      "testCode": "_c = load_config({\"host\": \"localhost\", \"port\": 8080})\nassert _c == Config(\"localhost\", 8080) and _c.mode == \"dev\" and _c.workers == 1 and _c.debug is False\n_c2 = load_config({\"host\": \"api.example.com\", \"port\": 443, \"debug\": True, \"mode\": \"prod\", \"workers\": 4})\nassert (_c2.mode, _c2.workers, _c2.debug) == (\"prod\", 4, True)\ntry:\n    _c.port = 1\n    raise AssertionError(\"Config must stay frozen\")\nexcept AttributeError:\n    pass\n\n\ndef _problems(raw):\n    try:\n        load_config(raw)\n    except ConfigError as e:\n        return set(e.problems)\n    raise AssertionError(f\"accepted {raw}\")\n\n\nassert _problems({}) == {\"host\", \"port\"}\nassert _problems({\"host\": \"\", \"port\": 0}) == {\"host\", \"port\"}\nassert _problems({\"host\": \"   \", \"port\": 80}) == {\"host\"}\nassert _problems({\"host\": \"h\", \"port\": True}) == {\"port\"}, \"True is not a port number\"\nassert _problems({\"host\": \"h\", \"port\": \"8080\"}) == {\"port\"}\nassert _problems({\"host\": \"h\", \"port\": 80, \"workers\": True}) == {\"workers\"}\nassert _problems({\"host\": \"h\", \"port\": 70000, \"debug\": \"yes\", \"mode\": \"test\", \"workers\": 0, \"colour\": \"red\"}) == {\n    \"port\", \"debug\", \"mode\", \"workers\", \"colour\"}, \"report every problem, not just the first\"\nassert issubclass(ConfigError, ValueError)\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h21-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Exact Money with Decimal",
      "prompt": "Money is a frozen dataclass with amount: Decimal and currency: str = \"USD\". In __post_init__ accept an int, a str such as \"19.99\" or a Decimal, and round to cents with ROUND_HALF_UP (Money(\"0.125\") is 0.13, while round(0.125, 2) gives 0.12). A float, bool or anything else raises TypeError: 0.1 cannot be stored exactly. Adding Money needs the same currency (ValueError otherwise); money * n and n * money work for an int n. split(n) returns n Money values that add up EXACTLY to the original, giving the leftover cents to the first parts: Money(\"10.00\").split(3) is 3.34, 3.33, 3.33. str(Money(5)) is \"USD 5.00\". Hint: a frozen dataclass changes a field with object.__setattr__.",
      "starterCode": "from dataclasses import dataclass\nfrom decimal import Decimal, ROUND_HALF_UP\n\n\n@dataclass(frozen=True)\nclass Money:\n    amount: Decimal\n    currency: str = \"USD\"\n\n    def __post_init__(self):\n        pass\n\nprint([str(part) for part in Money(\"100.00\").split(3)])\nprint(Money(\"0.125\"), round(0.125, 2))\nprint(Money(\"0.10\") + Money(\"0.20\"), 0.1 + 0.2)\n",
      "solutionCode": "from dataclasses import dataclass\nfrom decimal import Decimal, ROUND_HALF_UP\n\nCENT = Decimal(\"0.01\")\n\n\n@dataclass(frozen=True)\nclass Money:\n    amount: Decimal\n    currency: str = \"USD\"\n\n    def __post_init__(self):\n        if isinstance(self.amount, bool) or not isinstance(self.amount, (int, str, Decimal)):\n            raise TypeError(f\"use an int, str or Decimal, not {type(self.amount).__name__}\")\n        exact = Decimal(self.amount).quantize(CENT, rounding=ROUND_HALF_UP)\n        object.__setattr__(self, \"amount\", exact)\n\n    def __add__(self, other):\n        if not isinstance(other, Money):\n            return NotImplemented\n        if other.currency != self.currency:\n            raise ValueError(f\"cannot add {self.currency} and {other.currency}\")\n        return Money(self.amount + other.amount, self.currency)\n\n    def __mul__(self, n):\n        if isinstance(n, bool) or not isinstance(n, int):\n            return NotImplemented\n        return Money(self.amount * n, self.currency)\n\n    __rmul__ = __mul__\n\n    def split(self, n):\n        if n < 1:\n            raise ValueError(\"split into at least one part\")\n        base, extra = divmod(int(self.amount * 100), n)\n        return [Money(Decimal(base + (1 if i < extra else 0)) / 100, self.currency) for i in range(n)]\n\n    def __str__(self):\n        return f\"{self.currency} {self.amount:.2f}\"\n\nprint([str(part) for part in Money(\"100.00\").split(3)])\nprint(Money(\"0.125\"), round(0.125, 2))\nprint(Money(\"0.10\") + Money(\"0.20\"), 0.1 + 0.2)\n",
      "expectedOutput": "['USD 33.34', 'USD 33.33', 'USD 33.33']\nUSD 0.13 0.12\nUSD 0.30 0.30000000000000004",
      "markScheme": "2m rejects float and bool, 2m ROUND_HALF_UP to cents via object.__setattr__, 2m + with currency check, 1m * and reversed *, 2m split that sums exactly, 1m __str__.",
      "testCode": "from decimal import Decimal\nassert Money(\"19.99\").amount == Decimal(\"19.99\")\nassert Money(5).amount == Decimal(\"5.00\") and str(Money(5)) == \"USD 5.00\"\nassert Money(\"0.125\").amount == Decimal(\"0.13\"), \"use ROUND_HALF_UP\"\nassert Money(\"2.675\").amount == Decimal(\"2.68\")\nassert Money(Decimal(\"1.005\")).amount == Decimal(\"1.01\")\nfor _bad in (0.1, True, None, [1]):\n    try:\n        Money(_bad)\n        raise AssertionError(f\"accepted {_bad!r}\")\n    except TypeError:\n        pass\n_t = Money(\"0.10\") + Money(\"0.20\")\nassert _t == Money(\"0.30\") and str(_t) == \"USD 0.30\"\nassert Money(\"2.50\") * 3 == Money(\"7.50\") and 3 * Money(\"2.50\") == Money(\"7.50\")\ntry:\n    Money(1, \"USD\") + Money(1, \"EUR\")\n    raise AssertionError(\"added different currencies\")\nexcept ValueError:\n    pass\n_parts = Money(\"10.00\").split(3)\nassert [p.amount for p in _parts] == [Decimal(\"3.34\"), Decimal(\"3.33\"), Decimal(\"3.33\")]\nassert sum(_parts, Money(0)) == Money(\"10.00\")\nassert [str(p) for p in Money(\"0.05\", \"EUR\").split(4)] == [\"EUR 0.02\", \"EUR 0.01\", \"EUR 0.01\", \"EUR 0.01\"]\nassert len({Money(\"1.5\"), Money(\"1.50\")}) == 1, \"equal amounts must be equal and hash the same\"\ntry:\n    Money(1).amount = Decimal(2)\n    raise AssertionError(\"Money must stay frozen\")\nexcept AttributeError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "22": [
    {
      "id": "h22-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "fetch_json with Smart Retries",
      "prompt": "fetch_json(get, url, tries=4, base_delay=0.5, sleep=time.sleep) calls get(url), which returns a response dict {\"status\": int, \"headers\": dict, \"body\": str} or raises ConnectionError or TimeoutError. For a 2xx status return json.loads(body). Retry on 429, 500, 502, 503 and 504 and on those two network errors: before attempt k + 1 call sleep(base_delay * 2 ** (k - 1)), unless the response has a numeric \"Retry-After\" header (seconds), which wins. Any other status raises HTTPError (it has a .status) at once, with no retry. After the last attempt raise HTTPError for a bad status, or re-raise the network error, and never sleep after the final attempt. tries below 1 raises ValueError.",
      "starterCode": "import json\nimport time\n\n\nclass HTTPError(Exception):\n    def __init__(self, status, url):\n        super().__init__(f\"HTTP {status} for {url}\")\n        self.status = status\n\n\ndef fetch_json(get, url, tries=4, base_delay=0.5, sleep=time.sleep):\n    response = get(url)\n    return json.loads(response[\"body\"])\n\nreplies = iter([\n    {\"status\": 503, \"headers\": {}, \"body\": \"\"},\n    {\"status\": 429, \"headers\": {\"Retry-After\": \"2\"}, \"body\": \"\"},\n    {\"status\": 200, \"headers\": {}, \"body\": '{\"temp\": 21.5}'},\n])\n\ndef fake_get(url):\n    print(\"GET\", url)\n    return next(replies)\n\nprint(fetch_json(fake_get, \"https://api.example.com/weather\", sleep=lambda s: print(f\"  wait {s}s\")))\n",
      "solutionCode": "import json\nimport time\n\nRETRY_STATUSES = {429, 500, 502, 503, 504}\n\n\nclass HTTPError(Exception):\n    def __init__(self, status, url):\n        super().__init__(f\"HTTP {status} for {url}\")\n        self.status = status\n\n\ndef fetch_json(get, url, tries=4, base_delay=0.5, sleep=time.sleep):\n    if tries < 1:\n        raise ValueError(\"tries must be at least 1\")\n    for attempt in range(1, tries + 1):\n        last = attempt == tries\n        try:\n            response = get(url)\n        except (ConnectionError, TimeoutError):\n            if last:\n                raise\n            sleep(base_delay * 2 ** (attempt - 1))\n            continue\n        status = response[\"status\"]\n        if 200 <= status < 300:\n            return json.loads(response[\"body\"])\n        if status not in RETRY_STATUSES or last:\n            raise HTTPError(status, url)\n        retry_after = str(response.get(\"headers\", {}).get(\"Retry-After\", \"\"))\n        sleep(float(retry_after) if retry_after.isdigit() else base_delay * 2 ** (attempt - 1))\n\nreplies = iter([\n    {\"status\": 503, \"headers\": {}, \"body\": \"\"},\n    {\"status\": 429, \"headers\": {\"Retry-After\": \"2\"}, \"body\": \"\"},\n    {\"status\": 200, \"headers\": {}, \"body\": '{\"temp\": 21.5}'},\n])\n\ndef fake_get(url):\n    print(\"GET\", url)\n    return next(replies)\n\nprint(fetch_json(fake_get, \"https://api.example.com/weather\", sleep=lambda s: print(f\"  wait {s}s\")))\n",
      "expectedOutput": "GET https://api.example.com/weather\n  wait 0.5s\nGET https://api.example.com/weather\n  wait 2.0s\nGET https://api.example.com/weather\n{'temp': 21.5}",
      "markScheme": "2m returns parsed JSON for 2xx, 2m retries only temporary statuses and network errors, 2m exponential backoff, 1m Retry-After header, 2m HTTPError/re-raise with no final sleep, 1m validation.",
      "testCode": "class _Server:\n    \"\"\"A fake server that plays back replies and counts calls.\"\"\"\n\n    def __init__(self, *replies):\n        self.replies = list(replies)\n        self.calls = 0\n\n    def __call__(self, url):\n        self.calls += 1\n        reply = self.replies.pop(0)\n        if isinstance(reply, Exception):\n            raise reply\n        return reply\n\n\ndef _reply(status, body=\"\", **headers):\n    return {\"status\": status, \"headers\": headers, \"body\": body}\n\n\n_waits = []\n_srv = _Server(_reply(503), ConnectionError(\"reset\"), _reply(200, '{\"id\": 7}'))\nassert fetch_json(_srv, \"/u/7\", sleep=_waits.append) == {\"id\": 7}\nassert _srv.calls == 3 and _waits == [0.5, 1.0], _waits\n\n_waits = []\n_srv = _Server(_reply(429, **{\"Retry-After\": \"3\"}), _reply(200, \"[]\"))\nassert fetch_json(_srv, \"/x\", sleep=_waits.append) == [] and _waits == [3.0], \"Retry-After wins\"\n\n_waits = []\n_srv = _Server(_reply(404, \"missing\"), _reply(200, \"{}\"))\ntry:\n    fetch_json(_srv, \"/missing\", sleep=_waits.append)\n    raise AssertionError(\"404 must raise HTTPError\")\nexcept HTTPError as e:\n    assert e.status == 404\nassert _srv.calls == 1 and _waits == [], \"never retry a 404\"\n\n_waits = []\n_srv = _Server(_reply(500), _reply(500), _reply(500))\ntry:\n    fetch_json(_srv, \"/boom\", tries=3, base_delay=1, sleep=_waits.append)\n    raise AssertionError(\"should give up with HTTPError\")\nexcept HTTPError as e:\n    assert e.status == 500\nassert _srv.calls == 3 and _waits == [1, 2], \"no sleep after the last attempt\"\n\n_waits = []\n_srv = _Server(TimeoutError(), TimeoutError())\ntry:\n    fetch_json(_srv, \"/slow\", tries=2, sleep=_waits.append)\n    raise AssertionError(\"should re-raise the TimeoutError\")\nexcept TimeoutError:\n    pass\nassert _waits == [0.5]\ntry:\n    fetch_json(_Server(), \"/\", tries=0, sleep=_waits.append)\n    raise AssertionError(\"tries=0 accepted\")\nexcept ValueError:\n    pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h22-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Collect Every Page Safely",
      "prompt": "Big APIs return data a page at a time. fetch_all(get_page, max_pages=100) calls get_page(cursor), starting with cursor None; each page is {\"items\": [...], \"next\": cursor_or_None}. Collect the items in order, keeping only the first copy of each \"id\" (pages can overlap when data changes during the scan), and stop when \"next\" is None. Real APIs have bugs, so never loop forever: if a cursor comes back that you have already used, or more than max_pages pages would be needed, raise RuntimeError.",
      "starterCode": "def fetch_all(get_page, max_pages=100):\n    page = get_page(None)\n    return page[\"items\"]\n\npages = {\n    None: {\"items\": [{\"id\": 1, \"name\": \"Ana\"}, {\"id\": 2, \"name\": \"Ben\"}], \"next\": \"p2\"},\n    \"p2\": {\"items\": [{\"id\": 2, \"name\": \"Ben\"}, {\"id\": 3, \"name\": \"Cal\"}], \"next\": \"p3\"},\n    \"p3\": {\"items\": [{\"id\": 4, \"name\": \"Dee\"}], \"next\": None},\n}\n\ndef get_page(cursor):\n    print(\"fetching page\", cursor)\n    return pages[cursor]\n\nprint([user[\"name\"] for user in fetch_all(get_page)])\n",
      "solutionCode": "def fetch_all(get_page, max_pages=100):\n    items, seen_ids, used_cursors = [], set(), set()\n    cursor = None\n    for _ in range(max_pages):\n        page = get_page(cursor)\n        for item in page[\"items\"]:\n            if item[\"id\"] not in seen_ids:\n                seen_ids.add(item[\"id\"])\n                items.append(item)\n        cursor = page.get(\"next\")\n        if cursor is None:\n            return items\n        if cursor in used_cursors:\n            raise RuntimeError(f\"cursor {cursor!r} came back: the API is looping\")\n        used_cursors.add(cursor)\n    raise RuntimeError(f\"more than {max_pages} pages\")\n\npages = {\n    None: {\"items\": [{\"id\": 1, \"name\": \"Ana\"}, {\"id\": 2, \"name\": \"Ben\"}], \"next\": \"p2\"},\n    \"p2\": {\"items\": [{\"id\": 2, \"name\": \"Ben\"}, {\"id\": 3, \"name\": \"Cal\"}], \"next\": \"p3\"},\n    \"p3\": {\"items\": [{\"id\": 4, \"name\": \"Dee\"}], \"next\": None},\n}\n\ndef get_page(cursor):\n    print(\"fetching page\", cursor)\n    return pages[cursor]\n\nprint([user[\"name\"] for user in fetch_all(get_page)])\n",
      "expectedOutput": "fetching page None\nfetching page p2\nfetching page p3\n['Ana', 'Ben', 'Cal', 'Dee']",
      "markScheme": "2m follows next cursors until None, 2m keeps order and the first copy per id, 3m detects a repeated cursor, 2m max_pages guard, 1m never calls the API more than needed.",
      "testCode": "def _api(pages, limit=60):\n    calls = []\n\n    def get_page(cursor):\n        calls.append(cursor)\n        if len(calls) > limit:\n            raise AssertionError(\"fetch_all keeps calling the API: guard against loops\")\n        return pages[cursor]\n\n    return get_page, calls\n\n\n_get, _calls = _api({None: {\"items\": [{\"id\": 1}, {\"id\": 2}], \"next\": \"p2\"},\n                     \"p2\": {\"items\": [{\"id\": 2}, {\"id\": 3}], \"next\": \"p3\"},\n                     \"p3\": {\"items\": [{\"id\": 4}], \"next\": None}})\nassert [i[\"id\"] for i in fetch_all(_get)] == [1, 2, 3, 4]\nassert _calls == [None, \"p2\", \"p3\"]\n_get, _ = _api({None: {\"items\": [], \"next\": None}})\nassert fetch_all(_get) == []\n_get, _ = _api({None: {\"items\": [{\"id\": 1, \"v\": \"old\"}], \"next\": \"n\"}, \"n\": {\"items\": [{\"id\": 1, \"v\": \"new\"}], \"next\": None}})\nassert fetch_all(_get) == [{\"id\": 1, \"v\": \"old\"}], \"keep the first copy\"\n_get, _calls = _api({None: {\"items\": [{\"id\": \"a\"}], \"next\": \"x\"},\n                     \"x\": {\"items\": [{\"id\": \"b\"}], \"next\": \"y\"},\n                     \"y\": {\"items\": [], \"next\": \"x\"}})\ntry:\n    fetch_all(_get)\n    raise AssertionError(\"missed the cursor loop\")\nexcept RuntimeError:\n    pass\nassert _calls == [None, \"x\", \"y\"], \"stop as soon as a cursor repeats\"\n_get, _calls = _api({c: {\"items\": [{\"id\": c}], \"next\": (c or 0) + 1} for c in [None] + list(range(1, 60))})\ntry:\n    fetch_all(_get, max_pages=50)\n    raise AssertionError(\"an endless API must stop at max_pages\")\nexcept RuntimeError:\n    pass\nassert len(_calls) == 50, f\"made {len(_calls)} calls with max_pages=50\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "23": [
    {
      "id": "h23-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Numerically Stable Softmax and Cross-Entropy",
      "prompt": "Every classifier ends with these two functions. softmax(logits) turns scores into probabilities along the last axis: it must work for a 1-D array (one example) and a 2-D array (one row per example), every row must sum to 1, and it must not overflow: softmax([1000, 1000]) is [0.5, 0.5], not nan (subtract each row's maximum first; this does not change the answer). cross_entropy(logits, labels) is the mean of -log(probability of the correct class) over the rows of a 2-D array, where labels holds one class index per row. Use the log-sum-exp trick so huge logits still give a finite answer, and return a float. Use NumPy operations (axis=-1, keepdims=True), not Python loops over rows.",
      "starterCode": "import numpy as np\n\n\ndef softmax(logits):\n    e = np.exp(logits)\n    return e / e.sum()\n\n\ndef cross_entropy(logits, labels):\n    return 0.0\n\nscores = np.array([[2.0, 1.0, 0.1], [1000.0, 1001.0, 999.0]])\nprint(np.round(softmax(scores), 3))\nprint(round(cross_entropy(scores, [0, 1]), 4))\n",
      "solutionCode": "import numpy as np\n\n\ndef softmax(logits):\n    z = np.asarray(logits, dtype=float)\n    z = z - z.max(axis=-1, keepdims=True)\n    e = np.exp(z)\n    return e / e.sum(axis=-1, keepdims=True)\n\n\ndef cross_entropy(logits, labels):\n    z = np.asarray(logits, dtype=float)\n    z = z - z.max(axis=1, keepdims=True)\n    log_probs = z - np.log(np.exp(z).sum(axis=1, keepdims=True))\n    rows = np.arange(len(z))\n    return float(-log_probs[rows, np.asarray(labels)].mean())\n\nscores = np.array([[2.0, 1.0, 0.1], [1000.0, 1001.0, 999.0]])\nprint(np.round(softmax(scores), 3))\nprint(round(cross_entropy(scores, [0, 1]), 4))\n",
      "expectedOutput": "[[0.659 0.242 0.099]\n [0.245 0.665 0.09 ]]\n0.4123",
      "markScheme": "3m subtracts the row max with keepdims, 2m works on 1-D and 2-D input, 3m log-sum-exp cross-entropy, 1m picks each row's label with index arrays, 1m returns a float.",
      "testCode": "import numpy as np\n_p = softmax(np.array([1.0, 2.0, 3.0]))\nassert _p.shape == (3,) and np.isclose(_p.sum(), 1.0)\nassert np.allclose(_p, [0.09003057, 0.24472847, 0.66524096])\nassert np.allclose(softmax([1000, 1000]), [0.5, 0.5]), \"subtract the max first to avoid overflow\"\nassert np.allclose(softmax([-1000, 0]), [0.0, 1.0])\n_rows = softmax(np.array([[1, 2, 3], [5, 5, 5], [0, 0, 1000]]))\nassert _rows.shape == (3, 3), \"softmax each row of a 2-D array\"\nassert np.allclose(_rows.sum(axis=1), 1) and np.allclose(_rows[1], 1 / 3) and np.allclose(_rows[2], [0, 0, 1])\nassert np.allclose(softmax([3.0, 1.0]), softmax([103.0, 101.0])), \"adding a constant must not change softmax\"\n_ce = cross_entropy(np.array([[2.0, 1.0, 0.1], [0.5, 2.5, 0.3]]), [0, 1])\nassert isinstance(_ce, float) and abs(_ce - 0.31853) < 1e-4, _ce\nassert np.isclose(cross_entropy([[0.0, 0.0]], [0]), np.log(2))\nassert np.isclose(cross_entropy([[1000.0, 0.0]], [1]), 1000.0), \"use the log-sum-exp trick\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h23-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Clean and Summarise Messy Sales Data",
      "prompt": "region_report(df) gets a DataFrame with columns region, units and price, straight from a messy spreadsheet. Clean it: strip spaces from region and title-case it (\"  north\" becomes \"North\"); turn units into numbers with pd.to_numeric(..., errors=\"coerce\"); drop rows whose units are missing, not a number, or not positive. Then revenue = units * price. Return a dict {region: {\"orders\": rows, \"revenue\": total rounded to 2}} ordered from the highest revenue to the lowest, using plain Python int and float values. Do not change the DataFrame you were given.",
      "starterCode": "import pandas as pd\n\n\ndef region_report(df):\n    return {}\n\nsales = pd.DataFrame({\n    \"region\": [\"  north\", \"South\", \"north \", \"EAST\", \"south\", \"North\", \"east \"],\n    \"units\": [\"3\", 2, \"x\", 5, None, 1, \"2\"],\n    \"price\": [10.0, 25.5, 99.0, 4.0, 10.0, 12.25, 3.0],\n})\nfor region, info in region_report(sales).items():\n    print(f\"{region:<6}{info['orders']:>2} orders {info['revenue']:>8.2f}\")\n",
      "solutionCode": "import pandas as pd\n\n\ndef region_report(df):\n    clean = df.assign(\n        region=df[\"region\"].str.strip().str.title(),\n        units=pd.to_numeric(df[\"units\"], errors=\"coerce\"),\n    )\n    clean = clean[clean[\"units\"] > 0]\n    clean = clean.assign(revenue=clean[\"units\"] * clean[\"price\"])\n    summary = (\n        clean.groupby(\"region\")\n        .agg(orders=(\"revenue\", \"size\"), revenue=(\"revenue\", \"sum\"))\n        .sort_values(\"revenue\", ascending=False, kind=\"stable\")\n    )\n    return {\n        region: {\"orders\": int(row[\"orders\"]), \"revenue\": round(float(row[\"revenue\"]), 2)}\n        for region, row in summary.iterrows()\n    }\n\nsales = pd.DataFrame({\n    \"region\": [\"  north\", \"South\", \"north \", \"EAST\", \"south\", \"North\", \"east \"],\n    \"units\": [\"3\", 2, \"x\", 5, None, 1, \"2\"],\n    \"price\": [10.0, 25.5, 99.0, 4.0, 10.0, 12.25, 3.0],\n})\nfor region, info in region_report(sales).items():\n    print(f\"{region:<6}{info['orders']:>2} orders {info['revenue']:>8.2f}\")\n",
      "expectedOutput": "South  1 orders    51.00\nNorth  2 orders    42.25\nEast   2 orders    26.00",
      "markScheme": "2m cleans region with .str methods, 2m to_numeric with errors='coerce', 2m filters bad rows without changing the input, 2m groupby with count and sum, 2m sorted dict of plain Python values.",
      "testCode": "import pandas as pd\n_sales = pd.DataFrame({\n    \"region\": [\"  north\", \"South\", \"north \", \"EAST\", \"south\", \"North\", \"east \", \"West\", \"west\"],\n    \"units\": [\"3\", 2, \"x\", 5, None, 1, \"2\", \"-1\", 4],\n    \"price\": [10.0, 25.5, 99.0, 4.0, 10.0, 12.25, 3.0, 7.0, 0.5],\n})\n_report = region_report(_sales)\nassert list(_report) == [\"South\", \"North\", \"East\", \"West\"], list(_report)\nassert _report == {\n    \"South\": {\"orders\": 1, \"revenue\": 51.0},\n    \"North\": {\"orders\": 2, \"revenue\": 42.25},\n    \"East\": {\"orders\": 2, \"revenue\": 26.0},\n    \"West\": {\"orders\": 1, \"revenue\": 2.0},\n}, _report\nfor _region, _info in _report.items():\n    assert type(_region) is str and type(_info[\"orders\"]) is int and type(_info[\"revenue\"]) is float, \\\n        \"return plain Python str, int and float values, not NumPy types\"\nassert _sales[\"region\"][0] == \"  north\" and _sales[\"units\"][0] == \"3\", \"do not change the caller's DataFrame\"\n_tiny = pd.DataFrame({\"region\": [\"a\", \"a\", \"a\"], \"units\": [1, 1, 1], \"price\": [0.1, 0.2, 0.004]})\nassert region_report(_tiny) == {\"A\": {\"orders\": 3, \"revenue\": 0.3}}\n_junk = pd.DataFrame({\"region\": [\"x\"], \"units\": [\"none\"], \"price\": [1.0]})\nassert region_report(_junk) == {}\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "24": [
    {
      "id": "h24-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Trim a Chat to Fit the Context Window",
      "prompt": "Each request must fit in the model's context window. trim_history(messages, budget, count=estimate_tokens) gets messages like {\"role\": \"user\" or \"assistant\", \"content\": \"...\"} that alternate and end with the newest user message (the system prompt is sent separately). Return the longest run of the NEWEST messages whose token total (the sum of count(content)) is at most budget, and which starts with a \"user\" message, because the conversation must start with the user. The newest message is always needed: if it alone is over budget, raise ValueError. Do not change the input list. estimate_tokens(text) is len(text) // 4 + 1, a rough rule of thumb.",
      "starterCode": "def estimate_tokens(text):\n    return len(text) // 4 + 1\n\n\ndef trim_history(messages, budget, count=estimate_tokens):\n    return messages\n\nchat = [\n    {\"role\": \"user\", \"content\": \"Hi! I'm Ana and I'm learning Python.\"},\n    {\"role\": \"assistant\", \"content\": \"Welcome, Ana! What would you like to learn first?\"},\n    {\"role\": \"user\", \"content\": \"Explain list comprehensions with an example, please.\"},\n    {\"role\": \"assistant\", \"content\": \"A list comprehension builds a list in one line: [n * n for n in range(5)] gives [0, 1, 4, 9, 16].\"},\n    {\"role\": \"user\", \"content\": \"Great. And what is my name?\"},\n]\nkept = trim_history(chat, budget=60)\nprint(len(kept), \"of\", len(chat), \"messages kept:\", [m[\"role\"] for m in kept])\nprint(\"Does the model still know the name?\", any(\"Ana\" in m[\"content\"] for m in kept))\n",
      "solutionCode": "def estimate_tokens(text):\n    return len(text) // 4 + 1\n\n\ndef trim_history(messages, budget, count=estimate_tokens):\n    if not messages:\n        return []\n    kept, used = [], 0\n    for message in reversed(messages):\n        cost = count(message[\"content\"])\n        if used + cost > budget:\n            break\n        kept.append(message)\n        used += cost\n    if not kept:\n        raise ValueError(\"the newest message alone is over the budget\")\n    kept.reverse()\n    while kept[0][\"role\"] != \"user\":\n        kept.pop(0)\n    return kept\n\nchat = [\n    {\"role\": \"user\", \"content\": \"Hi! I'm Ana and I'm learning Python.\"},\n    {\"role\": \"assistant\", \"content\": \"Welcome, Ana! What would you like to learn first?\"},\n    {\"role\": \"user\", \"content\": \"Explain list comprehensions with an example, please.\"},\n    {\"role\": \"assistant\", \"content\": \"A list comprehension builds a list in one line: [n * n for n in range(5)] gives [0, 1, 4, 9, 16].\"},\n    {\"role\": \"user\", \"content\": \"Great. And what is my name?\"},\n]\nkept = trim_history(chat, budget=60)\nprint(len(kept), \"of\", len(chat), \"messages kept:\", [m[\"role\"] for m in kept])\nprint(\"Does the model still know the name?\", any(\"Ana\" in m[\"content\"] for m in kept))\n",
      "expectedOutput": "3 of 5 messages kept: ['user', 'assistant', 'user']\nDoes the model still know the name? False",
      "markScheme": "3m walks from the newest message and stops at the budget, 2m drops a leading assistant message, 2m ValueError when the newest message does not fit, 2m uses the count function, 1m leaves the input unchanged.",
      "testCode": "_msgs = [\n    {\"role\": \"user\", \"content\": \"a\" * 40},        # 11 tokens\n    {\"role\": \"assistant\", \"content\": \"b\" * 80},   # 21 tokens\n    {\"role\": \"user\", \"content\": \"c\" * 20},        # 6 tokens\n    {\"role\": \"assistant\", \"content\": \"d\" * 60},   # 16 tokens\n    {\"role\": \"user\", \"content\": \"e\" * 8},         # 3 tokens\n]\n_copy = [dict(m) for m in _msgs]\nassert trim_history(_msgs, 1000) == _msgs\nassert trim_history(_msgs, 25) == _msgs[2:], \"3 + 16 + 6 = 25 fits exactly\"\nassert trim_history(_msgs, 24) == _msgs[4:], \"do not start with an assistant message\"\nassert trim_history(_msgs, 3) == _msgs[4:]\nassert _msgs == _copy and len(_msgs) == 5, \"do not change the input\"\ntry:\n    trim_history(_msgs, 2)\n    raise AssertionError(\"the newest message does not fit: raise ValueError\")\nexcept ValueError:\n    pass\n_words = lambda text: len(text.split())\n_chat = [{\"role\": \"user\", \"content\": \"one two three\"}, {\"role\": \"assistant\", \"content\": \"four five\"},\n         {\"role\": \"user\", \"content\": \"six\"}]\nassert trim_history(_chat, 6, count=_words) == _chat\nassert trim_history(_chat, 5, count=_words) == _chat[2:]\nassert trim_history([], 10) == []\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h24-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Rebuild a Streamed Reply",
      "prompt": "With streaming, a reply arrives as a series of events, shaped like those of the Claude API. collect_stream(events, on_text=None) rebuilds the message: message_start carries {\"message\": {\"usage\": {\"input_tokens\": N}}}; content_block_start opens block \"index\" (only \"text\" blocks matter here); content_block_delta adds {\"delta\": {\"type\": \"text_delta\", \"text\": ...}} to its block (ignore other delta types); message_delta carries {\"delta\": {\"stop_reason\": ...}, \"usage\": {\"output_tokens\": N}}; message_stop ends the stream; ignore ping and any event type you do not know, because APIs add new ones. Call on_text(piece) for every text delta as it arrives; that is how apps show a reply live. Return {\"text\": the text blocks joined in index order, \"stop_reason\": ..., \"input_tokens\": ..., \"output_tokens\": ...}. An \"error\" event raises RuntimeError with its error message, and a stream that ends without message_stop raises ConnectionError.",
      "starterCode": "def collect_stream(events, on_text=None):\n    text = \"\"\n    for event in events:\n        pass  # look at event[\"type\"]\n    return {\"text\": text, \"stop_reason\": None, \"input_tokens\": 0, \"output_tokens\": 0}\n\nevents = [\n    {\"type\": \"message_start\", \"message\": {\"usage\": {\"input_tokens\": 25}}},\n    {\"type\": \"content_block_start\", \"index\": 0, \"content_block\": {\"type\": \"text\", \"text\": \"\"}},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"Python \"}},\n    {\"type\": \"ping\"},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"is \"}},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"fun!\"}},\n    {\"type\": \"content_block_stop\", \"index\": 0},\n    {\"type\": \"message_delta\", \"delta\": {\"stop_reason\": \"end_turn\"}, \"usage\": {\"output_tokens\": 4}},\n    {\"type\": \"message_stop\"},\n]\nreply = collect_stream(events, on_text=lambda piece: print(piece, end=\"|\"))\nprint()\nprint(reply)\n",
      "solutionCode": "def collect_stream(events, on_text=None):\n    blocks = {}\n    result = {\"text\": \"\", \"stop_reason\": None, \"input_tokens\": 0, \"output_tokens\": 0}\n    for event in events:\n        kind = event.get(\"type\")\n        if kind == \"message_start\":\n            result[\"input_tokens\"] = event[\"message\"][\"usage\"][\"input_tokens\"]\n        elif kind == \"content_block_start\":\n            block = event[\"content_block\"]\n            if block[\"type\"] == \"text\":\n                blocks[event[\"index\"]] = block.get(\"text\", \"\")\n        elif kind == \"content_block_delta\":\n            delta = event[\"delta\"]\n            if delta.get(\"type\") == \"text_delta\" and event[\"index\"] in blocks:\n                blocks[event[\"index\"]] += delta[\"text\"]\n                if on_text is not None:\n                    on_text(delta[\"text\"])\n        elif kind == \"message_delta\":\n            result[\"stop_reason\"] = event[\"delta\"].get(\"stop_reason\")\n            result[\"output_tokens\"] = event.get(\"usage\", {}).get(\"output_tokens\", 0)\n        elif kind == \"error\":\n            raise RuntimeError(event[\"error\"][\"message\"])\n        elif kind == \"message_stop\":\n            result[\"text\"] = \"\".join(blocks[i] for i in sorted(blocks))\n            return result\n    raise ConnectionError(\"the stream ended before message_stop\")\n\nevents = [\n    {\"type\": \"message_start\", \"message\": {\"usage\": {\"input_tokens\": 25}}},\n    {\"type\": \"content_block_start\", \"index\": 0, \"content_block\": {\"type\": \"text\", \"text\": \"\"}},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"Python \"}},\n    {\"type\": \"ping\"},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"is \"}},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"fun!\"}},\n    {\"type\": \"content_block_stop\", \"index\": 0},\n    {\"type\": \"message_delta\", \"delta\": {\"stop_reason\": \"end_turn\"}, \"usage\": {\"output_tokens\": 4}},\n    {\"type\": \"message_stop\"},\n]\nreply = collect_stream(events, on_text=lambda piece: print(piece, end=\"|\"))\nprint()\nprint(reply)\n",
      "expectedOutput": "Python |is |fun!|\n{'text': 'Python is fun!', 'stop_reason': 'end_turn', 'input_tokens': 25, 'output_tokens': 4}",
      "markScheme": "2m reads token usage from message_start and message_delta, 3m joins text deltas per block in index order, 1m on_text callback, 2m ignores tool_use, ping and unknown events, 2m error event and early end.",
      "testCode": "def _events(*pieces, stop=\"end_turn\"):\n    yield {\"type\": \"message_start\", \"message\": {\"usage\": {\"input_tokens\": 12}}}\n    yield {\"type\": \"content_block_start\", \"index\": 0, \"content_block\": {\"type\": \"text\", \"text\": \"\"}}\n    yield {\"type\": \"ping\"}\n    for piece in pieces:\n        yield {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": piece}}\n    yield {\"type\": \"content_block_stop\", \"index\": 0}\n    yield {\"type\": \"message_delta\", \"delta\": {\"stop_reason\": stop}, \"usage\": {\"output_tokens\": 5}}\n    yield {\"type\": \"message_stop\"}\n\n\n_seen = []\nassert collect_stream(_events(\"Hel\", \"lo\", \" world\"), on_text=_seen.append) == {\n    \"text\": \"Hello world\", \"stop_reason\": \"end_turn\", \"input_tokens\": 12, \"output_tokens\": 5}\nassert _seen == [\"Hel\", \"lo\", \" world\"], \"call on_text for each piece, in order\"\nassert collect_stream(_events(\"cut\", stop=\"max_tokens\"))[\"stop_reason\"] == \"max_tokens\"\n_mixed = [\n    {\"type\": \"message_start\", \"message\": {\"usage\": {\"input_tokens\": 3}}},\n    {\"type\": \"content_block_start\", \"index\": 0, \"content_block\": {\"type\": \"text\", \"text\": \"\"}},\n    {\"type\": \"content_block_delta\", \"index\": 0, \"delta\": {\"type\": \"text_delta\", \"text\": \"Let me check. \"}},\n    {\"type\": \"content_block_stop\", \"index\": 0},\n    {\"type\": \"content_block_start\", \"index\": 1, \"content_block\": {\"type\": \"tool_use\", \"id\": \"toolu_1\", \"name\": \"get_price\", \"input\": {}}},\n    {\"type\": \"content_block_delta\", \"index\": 1, \"delta\": {\"type\": \"input_json_delta\", \"partial_json\": \"{\\\"item\\\": \\\"apple\\\"}\"}},\n    {\"type\": \"content_block_stop\", \"index\": 1},\n    {\"type\": \"brand_new_event\", \"data\": 42},\n    {\"type\": \"content_block_start\", \"index\": 2, \"content_block\": {\"type\": \"text\", \"text\": \"\"}},\n    {\"type\": \"content_block_delta\", \"index\": 2, \"delta\": {\"type\": \"text_delta\", \"text\": \"Done.\"}},\n    {\"type\": \"content_block_stop\", \"index\": 2},\n    {\"type\": \"message_delta\", \"delta\": {\"stop_reason\": \"tool_use\"}, \"usage\": {\"output_tokens\": 30}},\n    {\"type\": \"message_stop\"},\n]\nassert collect_stream(_mixed) == {\"text\": \"Let me check. Done.\", \"stop_reason\": \"tool_use\", \"input_tokens\": 3, \"output_tokens\": 30}\ntry:\n    collect_stream(list(_events(\"x\"))[:-1])\n    raise AssertionError(\"a stream without message_stop must raise ConnectionError\")\nexcept ConnectionError:\n    pass\ntry:\n    collect_stream([{\"type\": \"message_start\", \"message\": {\"usage\": {\"input_tokens\": 1}}},\n                    {\"type\": \"error\", \"error\": {\"type\": \"overloaded_error\", \"message\": \"Overloaded\"}}])\n    raise AssertionError(\"an error event must raise RuntimeError\")\nexcept RuntimeError as e:\n    assert \"Overloaded\" in str(e)\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ],
  "25": [
    {
      "id": "h25-c1",
      "number": "H1",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Write the Agent Loop",
      "prompt": "run_agent(create, tools, question, max_turns=5) runs the tool-use loop. create(messages) stands in for client.messages.create: it gets the full message list and returns {\"stop_reason\": ..., \"content\": [blocks]}, where a block is {\"type\": \"text\", \"text\": ...} or {\"type\": \"tool_use\", \"id\": ..., \"name\": ..., \"input\": {...}}. Start with [{\"role\": \"user\", \"content\": question}] and append {\"role\": \"assistant\", \"content\": response[\"content\"]} after every response. If stop_reason is \"tool_use\", run EVERY tool_use block with tools[name](**input) and send ALL the results back in ONE user message whose content is a list of {\"type\": \"tool_result\", \"tool_use_id\": id, \"content\": str(result)}. An unknown tool, or a tool that raises, gives \"content\": \"Error: ...\" plus \"is_error\": True instead of crashing the agent. Any other stop_reason ends the loop: return the text blocks joined together. If the model still wants tools after max_turns responses, raise RuntimeError.",
      "starterCode": "def run_agent(create, tools, question, max_turns=5):\n    messages = [{\"role\": \"user\", \"content\": question}]\n    response = create(messages)\n    # loop while response[\"stop_reason\"] == \"tool_use\"\n    return \"\"\n\ndef get_weather(city):\n    return {\"Paris\": \"18C, sunny\", \"Oslo\": \"4C, rain\"}[city]\n\nscript = iter([\n    {\"stop_reason\": \"tool_use\", \"content\": [\n        {\"type\": \"tool_use\", \"id\": \"toolu_a\", \"name\": \"get_weather\", \"input\": {\"city\": \"Paris\"}},\n        {\"type\": \"tool_use\", \"id\": \"toolu_b\", \"name\": \"get_weather\", \"input\": {\"city\": \"Oslo\"}},\n    ]},\n    {\"stop_reason\": \"end_turn\", \"content\": [{\"type\": \"text\", \"text\": \"Paris is warmer (18C against 4C).\"}]},\n])\n\ndef fake_create(messages):\n    print(\"model called with\", len(messages), \"messages\")\n    return next(script)\n\nprint(run_agent(fake_create, {\"get_weather\": get_weather}, \"Which is warmer, Paris or Oslo?\"))\n",
      "solutionCode": "def run_agent(create, tools, question, max_turns=5):\n    messages = [{\"role\": \"user\", \"content\": question}]\n    for _ in range(max_turns):\n        response = create(messages)\n        messages.append({\"role\": \"assistant\", \"content\": response[\"content\"]})\n        if response[\"stop_reason\"] != \"tool_use\":\n            return \"\".join(b[\"text\"] for b in response[\"content\"] if b[\"type\"] == \"text\")\n        results = []\n        for block in response[\"content\"]:\n            if block[\"type\"] != \"tool_use\":\n                continue\n            result = {\"type\": \"tool_result\", \"tool_use_id\": block[\"id\"]}\n            name = block[\"name\"]\n            if name not in tools:\n                result.update(content=f\"Error: unknown tool {name!r}\", is_error=True)\n            else:\n                try:\n                    result[\"content\"] = str(tools[name](**block[\"input\"]))\n                except Exception as exc:\n                    result.update(content=f\"Error: {type(exc).__name__}: {exc}\", is_error=True)\n            results.append(result)\n        messages.append({\"role\": \"user\", \"content\": results})\n    raise RuntimeError(f\"no final answer after {max_turns} model calls\")\n\ndef get_weather(city):\n    return {\"Paris\": \"18C, sunny\", \"Oslo\": \"4C, rain\"}[city]\n\nscript = iter([\n    {\"stop_reason\": \"tool_use\", \"content\": [\n        {\"type\": \"tool_use\", \"id\": \"toolu_a\", \"name\": \"get_weather\", \"input\": {\"city\": \"Paris\"}},\n        {\"type\": \"tool_use\", \"id\": \"toolu_b\", \"name\": \"get_weather\", \"input\": {\"city\": \"Oslo\"}},\n    ]},\n    {\"stop_reason\": \"end_turn\", \"content\": [{\"type\": \"text\", \"text\": \"Paris is warmer (18C against 4C).\"}]},\n])\n\ndef fake_create(messages):\n    print(\"model called with\", len(messages), \"messages\")\n    return next(script)\n\nprint(run_agent(fake_create, {\"get_weather\": get_weather}, \"Which is warmer, Paris or Oslo?\"))\n",
      "expectedOutput": "model called with 1 messages\nmodel called with 3 messages\nParis is warmer (18C against 4C).",
      "markScheme": "2m keeps the full message history, 3m runs every tool_use block and returns all results in one user message, 2m matching tool_use_id, 2m is_error results instead of crashes, 1m max_turns guard.",
      "testCode": "import copy as _copy\n\n\nclass _FakeModel:\n    \"\"\"Plays back scripted responses and records exactly what it was sent.\"\"\"\n\n    def __init__(self, *responses):\n        self.responses = list(responses)\n        self.sent = []\n\n    def __call__(self, messages):\n        self.sent.append(_copy.deepcopy(messages))\n        return self.responses.pop(0)\n\n\ndef _tool_use(*calls, text=None):\n    content = [{\"type\": \"text\", \"text\": text}] if text else []\n    content += [{\"type\": \"tool_use\", \"id\": f\"toolu_{i}\", \"name\": n, \"input\": a} for i, (n, a) in enumerate(calls, 1)]\n    return {\"stop_reason\": \"tool_use\", \"content\": content}\n\n\ndef _answer(text):\n    return {\"stop_reason\": \"end_turn\", \"content\": [{\"type\": \"text\", \"text\": text}]}\n\n\n_prices = {\"apple\": 0.5, \"bread\": 2.25}\n_tools = {\"get_price\": lambda item: _prices[item], \"add\": lambda a, b: a + b}\n\n_m = _FakeModel(_tool_use((\"get_price\", {\"item\": \"apple\"}), (\"get_price\", {\"item\": \"bread\"}), text=\"Checking.\"),\n                _tool_use((\"add\", {\"a\": 1.5, \"b\": 2.25})),\n                _answer(\"Total: $3.75\"))\nassert run_agent(_m, _tools, \"3 apples and 1 bread?\") == \"Total: $3.75\"\nassert len(_m.sent) == 3\n_first, _second, _third = _m.sent\nassert _first == [{\"role\": \"user\", \"content\": \"3 apples and 1 bread?\"}]\nassert len(_second) == 3 and _second[1][\"role\"] == \"assistant\", \"append the assistant turn, then ONE user turn\"\nassert _second[1][\"content\"][0] == {\"type\": \"text\", \"text\": \"Checking.\"}\nassert _second[2] == {\"role\": \"user\", \"content\": [\n    {\"type\": \"tool_result\", \"tool_use_id\": \"toolu_1\", \"content\": \"0.5\"},\n    {\"type\": \"tool_result\", \"tool_use_id\": \"toolu_2\", \"content\": \"2.25\"},\n]}, _second[2]\nassert len(_third) == 5 and _third[-1][\"content\"][0][\"content\"] == \"3.75\"\n\n_m = _FakeModel(_tool_use((\"get_price\", {\"item\": \"caviar\"}), (\"launch\", {})), _answer(\"Sorry.\"))\nassert run_agent(_m, _tools, \"?\") == \"Sorry.\"\n_errors = _m.sent[1][-1][\"content\"]\nassert [r.get(\"is_error\") for r in _errors] == [True, True], \"failed tools must be marked is_error\"\nassert [r[\"tool_use_id\"] for r in _errors] == [\"toolu_1\", \"toolu_2\"]\nassert all(r[\"content\"].startswith(\"Error\") for r in _errors)\n\n_looping = _FakeModel(*[_tool_use((\"add\", {\"a\": 1, \"b\": 1}))] * 10)\ntry:\n    run_agent(_looping, _tools, \"loop\", max_turns=3)\n    raise AssertionError(\"max_turns must stop the loop\")\nexcept RuntimeError:\n    pass\nassert len(_looping.sent) == 3, \"make at most max_turns model calls\"\n\n_m = _FakeModel({\"stop_reason\": \"end_turn\", \"content\": [{\"type\": \"text\", \"text\": \"A\"}, {\"type\": \"text\", \"text\": \"B\"}]})\nassert run_agent(_m, {}, \"hi\") == \"AB\"\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    },
    {
      "id": "h25-c2",
      "number": "H2",
      "level": "hard",
      "stars": 3,
      "marks": 10,
      "title": "Diverse Retrieval with MMR",
      "prompt": "Plain top-k retrieval often returns near-duplicates, which wastes the model's context. Maximal Marginal Relevance (MMR) balances relevance and variety. mmr(query, docs, k, lam=0.7): docs maps a name to an embedding (a list of floats). Pick k names one at a time; each time choose the unpicked doc with the highest score = lam * cos(query, doc) - (1 - lam) * (its largest cos with a doc already picked, or 0 when nothing is picked yet). Break ties alphabetically by name. Return the names in the order picked; if k is larger than len(docs), return them all. cosine() is given, and treats a zero vector as similarity 0. lam outside 0 to 1 raises ValueError. With lam = 1, MMR is plain top-k.",
      "starterCode": "import math\n\n\ndef cosine(a, b):\n    na, nb = math.hypot(*a), math.hypot(*b)\n    if na == 0 or nb == 0:\n        return 0.0\n    return sum(x * y for x, y in zip(a, b)) / (na * nb)\n\n\ndef mmr(query, docs, k, lam=0.7):\n    # plain top-k: relevant, but full of near-duplicates\n    return sorted(docs, key=lambda name: -cosine(query, docs[name]))[:k]\n\ndocs = {\n    \"py-intro\":  [0.9, 0.1, 0.0],\n    \"py-basics\": [0.88, 0.12, 0.0],   # almost the same text as py-intro\n    \"py-loops\":  [0.7, 0.0, 0.7],\n    \"cooking\":   [0.0, 1.0, 0.0],\n}\nquery = [1.0, 0.0, 0.2]\nprint(\"top-k:\", mmr(query, docs, 2, lam=1.0))\nprint(\"mmr:  \", mmr(query, docs, 2, lam=0.5))\n",
      "solutionCode": "import math\n\n\ndef cosine(a, b):\n    na, nb = math.hypot(*a), math.hypot(*b)\n    if na == 0 or nb == 0:\n        return 0.0\n    return sum(x * y for x, y in zip(a, b)) / (na * nb)\n\n\ndef mmr(query, docs, k, lam=0.7):\n    if not 0 <= lam <= 1:\n        raise ValueError(\"lam must be between 0 and 1\")\n    relevance = {name: cosine(query, vec) for name, vec in docs.items()}\n    picked = []\n\n    def score(name):\n        redundancy = max((cosine(docs[name], docs[p]) for p in picked), default=0.0)\n        return lam * relevance[name] - (1 - lam) * redundancy\n\n    while len(picked) < min(k, len(docs)):\n        best = min((n for n in docs if n not in picked), key=lambda n: (-score(n), n))\n        picked.append(best)\n    return picked\n\ndocs = {\n    \"py-intro\":  [0.9, 0.1, 0.0],\n    \"py-basics\": [0.88, 0.12, 0.0],   # almost the same text as py-intro\n    \"py-loops\":  [0.7, 0.0, 0.7],\n    \"cooking\":   [0.0, 1.0, 0.0],\n}\nquery = [1.0, 0.0, 0.2]\nprint(\"top-k:\", mmr(query, docs, 2, lam=1.0))\nprint(\"mmr:  \", mmr(query, docs, 2, lam=0.5))\n",
      "expectedOutput": "top-k: ['py-intro', 'py-basics']\nmmr:   ['py-intro', 'py-loops']",
      "markScheme": "3m greedy loop picking one doc at a time, 3m MMR score with the largest similarity to picked docs, 2m tie-break by name and k larger than the docs, 1m lam validation, 1m lam = 1 equals top-k.",
      "testCode": "_docs = {\n    \"py-intro\": [0.9, 0.1, 0.0],\n    \"py-basics\": [0.88, 0.12, 0.0],\n    \"py-loops\": [0.7, 0.0, 0.7],\n    \"cooking\": [0.0, 1.0, 0.0],\n}\n_q = [1.0, 0.0, 0.2]\nassert mmr(_q, _docs, 2, lam=1.0) == [\"py-intro\", \"py-basics\"], \"lam = 1 is plain top-k\"\nassert mmr(_q, _docs, 2, lam=0.5) == [\"py-intro\", \"py-loops\"], \"lam = 0.5 must skip the near-duplicate\"\nassert mmr(_q, _docs, 2, lam=0.0) == [\"cooking\", \"py-loops\"], \"lam = 0: pure variety, ties broken by name\"\n_all = mmr(_q, _docs, 10)\nassert sorted(_all) == sorted(_docs) and _all[0] == \"py-intro\"\nassert mmr(_q, {}, 3) == [] and mmr(_q, _docs, 0) == []\nassert mmr(_q, {\"zero\": [0, 0, 0], \"x\": [1, 0, 0]}, 2) == [\"x\", \"zero\"]\nfor _bad in (-0.1, 1.5):\n    try:\n        mmr(_q, _docs, 2, lam=_bad)\n        raise AssertionError(f\"lam={_bad} accepted\")\n    except ValueError:\n        pass\nprint(\"ALL UNIT TESTS PASSED!\")\n"
    }
  ]
};
