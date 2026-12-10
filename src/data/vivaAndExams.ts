import type { MockExamData, ProgrammingChallenge, VivaQuestion } from './types';

export const VIVA_METHOD_STEPS = [
  {
    step: 1,
    title: 'Define',
    seconds: '4s',
    detail: 'State what the concept is in one plain, accurate sentence.',
    example: '"A list is an ordered, mutable collection of items under one name."',
  },
  {
    step: 2,
    title: 'Explain',
    seconds: '6s',
    detail: 'Say how it behaves or how it differs from its closest cousin.',
    example: '"Unlike a string or tuple, you can change, append, or remove elements in place."',
  },
  {
    step: 3,
    title: 'Example',
    seconds: '6s',
    detail: 'Give a tiny, concrete Python example you could write on a napkin.',
    example: '"For instance, marks = [72, 85]; marks.append(90) updates the same list."',
  },
  {
    step: 4,
    title: 'Why',
    seconds: '4s',
    detail: 'Link it to why programmers use it (or where you used it in your coursework).',
    example: '"I used a list in my coursework to hold all student marks before calculating the average."',
  },
];

export const VIVA_WALKTHROUGH_STEPS = [
  { step: 1, title: 'Purpose', cue: 'State in 1 sentence what problem your program solves and who uses it.' },
  { step: 2, title: 'Structure', cue: 'Name your functions and show how main() calls them in order.' },
  { step: 3, title: 'Data', cue: 'Explain why you chose lists, tuples, dicts, or sets for each piece of data.' },
  { step: 4, title: 'Inputs & Validation', cue: 'Show how you catch bad types (try/except ValueError) and out-of-range values.' },
  { step: 5, title: 'Processing', cue: 'Walk through the key loop or algorithm line by line with a small sample input.' },
  { step: 6, title: 'Outputs', cue: 'Point to your formatted f-strings, histograms, or saved text files.' },
  { step: 7, title: 'Testing', cue: 'Cite Normal, Boundary, and Erroneous cases you tested and one bug you fixed.' },
  { step: 8, title: 'Improvements', cue: 'Mention one realistic enhancement (e.g. CSV persistence or GUI) if given more time.' },
];

export const VIVA_CONFIDENT_PHRASES = [
  '"Let me trace that line by line with a small value like 3 so I am certain."',
  '"That is a good question; I chose a dictionary here because lookup by key is direct and readable."',
  '"If we changed that boundary from >= to >, a mark of exactly 40 would wrongly fail."',
  '"Wait, let me double-check the loop condition before I answer."',
  '"In my coursework I handled that with a while True loop and try/except ValueError."',
  '"I am not 100% sure of the exact method name, but the logic is to split, strip, and convert to int."',
  '"That function has one job (high cohesion), which made it easy to test with assert statements."',
];

export const VIVA_QUESTIONS: VivaQuestion[] = [
  // Theory Q1 - Q40
  { id: 1, category: 'theory', topic: 'Ch 1: Foundations', question: 'What is the difference between a compiler and an interpreter?', modelAnswer: 'A compiler translates the entire program into machine code before running it, so execution is fast once compiled. An interpreter reads and executes code line by line at run time, which makes testing and debugging interactive and portable. Standard Python compiles to bytecode and runs it on the Python Virtual Machine (PVM).' },
  { id: 2, category: 'theory', topic: 'Ch 1: Foundations', question: 'Name three key features of Python.', modelAnswer: 'Python is readable (clean indentation-based syntax), interpreted/portable across platforms, dynamically typed (types belong to values, not declarations), and ships with a rich standard library.' },
  { id: 3, category: 'theory', topic: 'Ch 1: Foundations', question: 'Compare syntax errors, runtime errors, and logic errors.', modelAnswer: 'A syntax error breaks Python grammar so the program cannot even start (e.g. missing colon). A runtime error crashes while running (e.g. ZeroDivisionError or ValueError). A logic error runs cleanly without crashing but produces the wrong answer (e.g. using > 40 instead of >= 40).' },
  { id: 4, category: 'theory', topic: 'Ch 1: Foundations', question: 'Why is indentation mandatory in Python?', modelAnswer: 'Python uses consistent indentation (4 spaces by PEP 8) instead of curly braces { } to define which statements belong inside an if, loop, or function block. Wrong indentation causes IndentationError or silently changes program logic.' },
  { id: 5, category: 'theory', topic: 'Ch 2: Algorithms', question: 'What is an algorithm, and what are the three basic control structures?', modelAnswer: 'An algorithm is a finite, unambiguous, step-by-step recipe that solves a problem. Every algorithm is built from three structures: Sequence (one step after another), Selection (branching on a condition), and Iteration (repeating steps in a loop).' },
  { id: 6, category: 'theory', topic: 'Ch 2: Algorithms', question: 'Why write pseudocode or a flowchart before typing Python?', modelAnswer: 'They let you design and check the logic independently of syntax details, catch edge cases early, and communicate the plan clearly to teammates before investing time in code.' },
  { id: 7, category: 'theory', topic: 'Ch 2: Algorithms', question: 'What is a trace table (dry run) used for?', modelAnswer: 'A trace table walks through code by hand, recording the value of every variable and condition step by step in columns. It reveals off-by-one and logic bugs without even running the computer.' },
  { id: 8, category: 'theory', topic: 'Ch 3: Variables & I/O', question: 'What does dynamic typing mean in Python?', modelAnswer: 'You do not declare a fixed type for a variable; the type belongs to the value currently stored, so x = 10 can later be reassigned to x = "ten".' },
  { id: 9, category: 'theory', topic: 'Ch 3: Variables & I/O', question: 'Why must you convert the return value of input() before doing arithmetic?', modelAnswer: 'input() always returns a string (str). Without int() or float(), "10" + "20" concatenates into "1020" instead of adding to 30, and "10" - "2" raises TypeError.' },
  { id: 10, category: 'theory', topic: 'Ch 3: Variables & I/O', question: 'How does int(3.99) differ from round(3.99)?', modelAnswer: 'int(3.99) truncates toward zero and returns 3, simply chopping off the decimal part. round(3.99) rounds to the nearest integer (4), using banker\'s round-half-to-even on .5 ties.' },
  { id: 11, category: 'theory', topic: 'Ch 4: Operators', question: 'Compare /, // and % in Python.', modelAnswer: '/ is true division and always returns a float (7 / 2 = 3.5, 8 / 4 = 2.0). // is floor division rounding down toward negative infinity (7 // 2 = 3, -7 // 2 = -4). % returns the remainder (7 % 2 = 1).' },
  { id: 12, category: 'theory', topic: 'Ch 4: Operators', question: 'What is short-circuit evaluation in and / or?', modelAnswer: 'Python stops evaluating as soon as the outcome is guaranteed. In count != 0 and total / count > 50, if count is 0 the left side is False, so Python skips total / count and prevents ZeroDivisionError.' },
  { id: 13, category: 'theory', topic: 'Ch 4: Operators', question: 'What is the difference between == and is?', modelAnswer: '== checks value equality (do two objects hold the same data?). is checks object identity (are they the exact same object in memory?). Use == for numbers/strings/lists, and reserve is for None (x is None).' },
  { id: 14, category: 'theory', topic: 'Ch 4: Operators', question: 'Why is 0.1 + 0.2 == 0.3 False in Python?', modelAnswer: 'Computers store floats in binary (base 2), where 0.1 and 0.2 are repeating fractions with tiny rounding error, giving 0.30000000000000004. Use math.isclose(a, b) or abs(a - b) < 1e-9 instead.' },
  { id: 15, category: 'theory', topic: 'Ch 5: Selection', question: 'Why does an if-elif-else ladder behave differently from separate if statements?', modelAnswer: 'In if-elif-else, Python stops at the first True condition so at most one branch runs. With separate if statements, Python checks every condition independently, so multiple branches can fire for the same value.' },
  { id: 16, category: 'theory', topic: 'Ch 5: Selection', question: 'Why is if day == "Sat" or "Sun": a bug?', modelAnswer: 'Python parses it as (day == "Sat") or ("Sun"). Since the non-empty string "Sun" is always truthy, the condition is ALWAYS True. Write day == "Sat" or day == "Sun" or day in ("Sat", "Sun").' },
  { id: 17, category: 'theory', topic: 'Ch 6: Loops', question: 'When should you choose a for loop versus a while loop?', modelAnswer: 'Use a for loop when you know the number of iterations or are walking through a sequence (list, string, range, file lines). Use a while loop when repetition depends on a condition changing at runtime, such as input validation or a sentinel loop.' },
  { id: 18, category: 'theory', topic: 'Ch 6: Loops', question: 'What is a sentinel value in a loop?', modelAnswer: 'A sentinel is a special end-of-data marker (like -1 for marks or "quit" for names) that cannot be a real data item; when the user enters it, the while loop terminates cleanly.' },
  { id: 19, category: 'theory', topic: 'Ch 6: Loops', question: 'What is the difference between break and continue?', modelAnswer: 'break exits the enclosing loop immediately. continue skips only the remaining lines in the current pass and jumps back to the loop header for the next iteration.' },
  { id: 20, category: 'theory', topic: 'Ch 6: Loops', question: 'What causes an infinite loop and how do you avoid it?', modelAnswer: 'An infinite loop happens when the while condition never becomes False (usually because the control variable was never updated or moves the wrong way). Always verify initialisation, condition, and update on every branch.' },
  { id: 21, category: 'theory', topic: 'Ch 7: Strings', question: 'What does it mean that strings are immutable?', modelAnswer: 'Once a string object is created, its characters cannot be altered in place (s[0] = "A" raises TypeError). Methods like .upper() or .replace() always return a brand-new string.' },
  { id: 22, category: 'theory', topic: 'Ch 7: Strings', question: 'Explain s[start:stop:step] and negative indices.', modelAnswer: 'Negative indices count from the right (-1 is the last character). Slicing extracts from start up to stop - 1 by step, never crashing on out-of-range bounds; s[::-1] reverses the string.' },
  { id: 23, category: 'theory', topic: 'Ch 7: Strings', question: 'Compare .find() and .index() on strings.', modelAnswer: 'Both return the first position of a substring, but when the substring is absent, .find() safely returns -1 while .index() raises ValueError.' },
  { id: 24, category: 'theory', topic: 'Ch 8: Lists', question: 'What is the difference between a.sort() and sorted(a)?', modelAnswer: 'a.sort() sorts list a IN PLACE and returns None. sorted(a) leaves the original iterable untouched and returns a brand-new sorted list (and works on tuples, strings, and sets too).' },
  { id: 25, category: 'theory', topic: 'Ch 8: Lists', question: 'Explain list aliasing and how to copy a list safely.', modelAnswer: 'Writing b = a creates an alias: both names point to the exact same list in memory, so mutating b changes a too. To make an independent shallow copy, use a.copy(), list(a), or a[:].' },
  { id: 26, category: 'theory', topic: 'Ch 8: Lists', question: 'Compare list.append(x) and list.extend(x).', modelAnswer: 'append(x) adds x as ONE single item at the end (even if x is a list, creating a nested list). extend(x) iterates over x and appends each element individually.' },
  { id: 27, category: 'theory', topic: 'Ch 9: Collections', question: 'Compare lists, tuples, dictionaries, and sets.', modelAnswer: 'Lists are ordered, mutable, allow duplicates. Tuples are ordered, immutable fixed records. Dictionaries store unique immutable keys mapped to values for fast lookup. Sets are unordered collections of unique elements with fast membership and set operations (|, &, -, ^).' },
  { id: 28, category: 'theory', topic: 'Ch 9: Collections', question: 'Why use d.get(key, 0) instead of d[key]?', modelAnswer: 'd[key] crashes with KeyError if the key is missing, whereas d.get(key, 0) safely returns the default 0. That makes word counting one line: counts[w] = counts.get(w, 0) + 1.' },
  { id: 29, category: 'theory', topic: 'Ch 10: Functions', question: 'What is the difference between a parameter and an argument?', modelAnswer: 'A parameter is the placeholder variable listed in the def header; an argument is the concrete value supplied when the function is called.' },
  { id: 30, category: 'theory', topic: 'Ch 10: Functions', question: 'Explain the difference between return and print() inside a function.', modelAnswer: 'print() only displays text on screen for a human and hands back None. return terminates the function and sends a value back to the calling code so it can be stored, tested, or used in further calculations.' },
  { id: 31, category: 'theory', topic: 'Ch 10: Functions', question: 'Explain local vs global scope and why globals should be avoided.', modelAnswer: 'Local variables live only inside their function call; global variables exist across the module. Modifying globals hides dependencies and causes hard-to-trace bugs; passing parameters and returning results keeps functions predictable and testable.' },
  { id: 32, category: 'theory', topic: 'Ch 10: Functions', question: 'What is recursion and what two parts must every recursive function have?', modelAnswer: 'Recursion is when a function calls itself on a smaller sub-problem. It needs (1) a base case that stops recursion and (2) a recursive step that moves closer to the base case; otherwise Python raises RecursionError.' },
  { id: 33, category: 'theory', topic: 'Ch 11: Decomposition', question: 'What is top-down decomposition and why is it valuable?', modelAnswer: 'Top-down decomposition breaks a large problem into smaller sub-problems (often drawn as a structure chart) until each becomes a short, single-purpose function. It makes code easier to read, test, debug, reuse, and split among team members.' },
  { id: 34, category: 'theory', topic: 'Ch 11: Decomposition', question: 'What does if __name__ == "__main__": do?', modelAnswer: 'When a .py file is run directly, __name__ is "__main__", so the guarded code executes. When the same file is imported as a module by another script, __name__ is the module name, so tests or main() do not accidentally run on import.' },
  { id: 35, category: 'theory', topic: 'Ch 12: Files & Exceptions', question: 'Why should you open files with with open(...) as f:?', modelAnswer: 'with is a context manager that automatically closes the file as soon as the indented block finishes, even if an exception is raised midway, preventing resource leaks or corrupt writes.' },
  { id: 36, category: 'theory', topic: 'Ch 12: Files & Exceptions', question: 'Explain try, except, else, and finally.', modelAnswer: 'try wraps risky code; except handles a specific error type; else runs only if try raised NO exception; finally runs ALWAYS, error or not.' },
  { id: 37, category: 'theory', topic: 'Ch 13: Testing', question: 'Describe Normal, Boundary, and Erroneous test data.', modelAnswer: 'Normal tests typical valid inputs; Boundary tests the exact minimum/maximum edges and 1 step outside where off-by-one bugs live; Erroneous tests invalid types or out-of-range inputs to confirm graceful rejection.' },
  { id: 38, category: 'theory', topic: 'Ch 13: Testing', question: 'Compare black-box and white-box testing.', modelAnswer: 'Black-box testing derives test cases purely from the specification without looking at the source code. White-box testing inspects the code structure to make sure every branch, loop, and path is executed.' },
  { id: 39, category: 'theory', topic: 'Ch 14: Algorithms', question: 'Compare linear search and binary search.', modelAnswer: 'Linear search checks elements one by one (up to n steps) and works on any list. Binary search requires a sorted list and halves the remaining window each step (about log2(n) steps: ~10 checks for 1,000 items).' },
  { id: 40, category: 'theory', topic: 'Ch 15: Git', question: 'Explain Git vs GitHub and the three Git areas.', modelAnswer: 'Git is the distributed VCS tool installed locally; GitHub is a cloud platform hosting Git repos. Locally, changes flow from Working Directory -> git add -> Staging Area -> git commit -> Local Repository -> git push -> Remote.' },

  // Explain This Code Q41 - Q44
  {
    id: 41,
    category: 'explain-code',
    topic: 'Code Drill 1: Safe Average',
    question: 'Explain this function line by line, including what happens if marks is empty.',
    code: `def average(marks):
    if not marks:
        return 0.0
    return sum(marks) / len(marks)`,
    modelAnswer: 'First, if not marks checks whether the list is empty (an empty list is falsy) and returns 0.0 immediately to guard against ZeroDivisionError. Otherwise it adds all marks with sum(marks) and divides by len(marks), returning a float average.',
  },
  {
    id: 42,
    category: 'explain-code',
    topic: 'Code Drill 2: Robust Input Validation',
    question: 'Explain how this loop handles invalid text versus out-of-range numbers.',
    code: `while True:
    try:
        mark = int(input("Mark (0-100): "))
    except ValueError:
        print("Whole numbers only.")
        continue
    if 0 <= mark <= 100:
        break
    print("Must be 0 to 100.")`,
    modelAnswer: 'while True keeps looping until valid input triggers break. If the user types text like "abc", int() raises ValueError, the except prints a friendly message and continue jumps back to re-prompt. If int() succeeds, chained comparison 0 <= mark <= 100 verifies range; valid marks break out, while out-of-range numbers print a message and repeat.',
  },
  {
    id: 43,
    category: 'explain-code',
    topic: 'Code Drill 3: Word Frequency Dict',
    question: 'Explain why counts.get(word, 0) + 1 works on both the first and later sightings of a word.',
    code: `counts = {}
for word in text.lower().split():
    counts[word] = counts.get(word, 0) + 1`,
    modelAnswer: 'text.lower().split() normalises case so "Python" and "python" merge, then splits on whitespace into words. On a word\'s first appearance, counts.get(word, 0) safely returns 0 (avoiding KeyError), adds 1, and stores 1. On subsequent appearances it returns the existing count and increments it by 1.',
  },
  {
    id: 44,
    category: 'explain-code',
    topic: 'Code Drill 4: File Reading & FileNotFoundError',
    question: 'Walk through this file-reading snippet and explain why .strip() and except FileNotFoundError matter.',
    code: `try:
    with open("marks.txt", "r") as f:
        for line in f:
            name, raw = line.strip().split(",")
            print(name, int(raw))
except FileNotFoundError:
    print("marks.txt was not found.")`,
    modelAnswer: 'with open(...) opens marks.txt for reading and guarantees automatic closing. Iterating line by line reads cleanly without loading huge files at once; .strip() removes the trailing newline before .split(",") unpacks name and mark string, then int(raw) converts it. If marks.txt does not exist, except FileNotFoundError prints a clear message instead of crashing.',
  },
];

// =============================================================================
// FULL MOCK EXAM 1 & MOCK EXAM 2 (100 MARKS EACH, 2 HOURS)
// =============================================================================
export const MOCK_EXAMS: MockExamData[] = [
  {
    id: 'm1',
    code: 'Mock Exam 1',
    title: 'CM1601 Programming Fundamentals: Paper 1',
    instructions: 'Time allowed: 2 hours. Total: 100 marks (Sec A: 15m, Sec B: 25m, Sec C: 30m, Sec D: 30m). Attempt every question.',
    durationMinutes: 120,
    totalMarks: 100,
    sectionA: [
      { id: 'm1-q1', marks: 1, question: 'A missing colon at the end of an if line is an example of a:', options: ['runtime error', 'logic error', 'syntax error', 'type error'], correctIndex: 2, explanation: 'Missing punctuation violates Python grammar: SyntaxError.' },
      { id: 'm1-q2', marks: 1, question: 'In a flowchart, a decision (Yes/No question) is drawn as a:', options: ['rectangle', 'diamond', 'oval', 'parallelogram'], correctIndex: 1, explanation: 'Diamonds represent selection/decisions; rectangles process; parallelograms I/O; ovals start/end.' },
      { id: 'm1-q3', marks: 1, question: 'What is the type of the result of 12 / 3 in Python?', options: ['int', 'float', 'str', 'bool'], correctIndex: 1, explanation: 'Regular division / always returns float (4.0).' },
      { id: 'm1-q4', marks: 1, question: 'What is the value of 2 + 10 % 4 * 2?', options: ['6', '8', '4', '12'], correctIndex: 0, explanation: '10 % 4 = 2; 2 * 2 = 4; 2 + 4 = 6.' },
      { id: 'm1-q5', marks: 1, question: 'What prints for x = 7: if x > 5: print("a", end=""); if x > 6: print("b", end="")?', options: ['a', 'ab', 'b', 'nothing'], correctIndex: 1, explanation: 'Two independent if statements are both True, printing "ab".' },
      { id: 'm1-q6', marks: 1, question: 'Which range produces 5, 4, 3, 2, 1?', options: ['range(5, 1, -1)', 'range(5, 0, -1)', 'range(1, 5, -1)', 'range(5, -1, -1)'], correctIndex: 1, explanation: 'Stops just before 0, ending at 1.' },
      { id: 'm1-q7', marks: 1, question: 'What is "EXAMINATION"[2:5]?', options: ['"XAM"', '"AMI"', '"AMIN"', '"EXA"'], correctIndex: 1, explanation: 'Indices 2, 3, 4 are A, M, I.' },
      { id: 'm1-q8', marks: 1, question: 'Which list method both removes AND returns an item by index (default last)?', options: ['remove()', 'pop()', 'del', 'clear()'], correctIndex: 1, explanation: 'pop() removes the element and returns its value.' },
      { id: 'm1-q9', marks: 1, question: 'If d = {"a": 1, "b": 2}, what does d.get("c", 5) return?', options: ['None', '0', '5', 'KeyError'], correctIndex: 2, explanation: '"c" is absent, so .get() returns the default 5.' },
      { id: 'm1-q10', marks: 1, question: 'A function with no return statement returns:', options: ['0', '""', 'None', 'False'], correctIndex: 2, explanation: 'Python functions default to returning None.' },
      { id: 'm1-q11', marks: 1, question: 'Which open() mode adds to the end of a file without deleting existing data?', options: ['"r"', '"w"', '"a"', '"x"'], correctIndex: 2, explanation: 'Mode "a" appends to the end.' },
      { id: 'm1-q12', marks: 1, question: 'Which exception is raised by [10, 20][5]?', options: ['KeyError', 'ValueError', 'IndexError', 'TypeError'], correctIndex: 2, explanation: 'Index 5 is out of range for a 2-element list -> IndexError.' },
      { id: 'm1-q13', marks: 1, question: 'For a valid mark range 0..50, which value is an ERRONEOUS boundary test?', options: ['0', '51', '25', '50'], correctIndex: 1, explanation: '51 sits 1 unit outside the upper valid boundary.' },
      { id: 'm1-q14', marks: 1, question: 'Binary search only works on a list when:', options: ['it has an even length', 'it is sorted', 'it contains only strings', 'it has no duplicates'], correctIndex: 1, explanation: 'Halving the search window relies on sorted ordering.' },
      { id: 'm1-q15', marks: 1, question: 'Which Git command saves staged changes permanently into the local repository?', options: ['git add', 'git commit', 'git push', 'git init'], correctIndex: 1, explanation: 'git commit writes the staged snapshot into local history.' },
    ],
    sectionB: [
      {
        id: 'm1-q16',
        marks: 6,
        question: 'Explain the three kinds of programming errors (syntax, runtime, logic) and give a clear Python example of each.',
        modelAnswer: '1. Syntax error: breaks Python grammar rules before execution starts (e.g. if x == 5 missing colon). 2. Runtime error: legal syntax that crashes during execution (e.g. 10 / 0 -> ZeroDivisionError or int("abc") -> ValueError). 3. Logic error: runs to completion without crashing, but outputs the wrong result due to flawed reasoning (e.g. average = a + b / 2 missing parentheses).',
        rubricPoints: ['2m Syntax error + valid example', '2m Runtime error + valid example', '2m Logic error + valid example'],
      },
      {
        id: 'm1-q17',
        marks: 6,
        question: 'Compare lists, tuples and dictionaries in Python, stating mutability, access method, and one ideal use case for each.',
        modelAnswer: 'List: ordered, mutable, accessed by 0-based index, ideal for growing collections like student marks. Tuple: ordered, immutable, accessed by index, ideal for fixed records like (x, y) coordinates or RGB colours. Dictionary: mutable mapping of unique keys to values, accessed by key, ideal for ID-to-student records or word frequency counts.',
        rubricPoints: ['2m List (mutable, indexed, use case)', '2m Tuple (immutable, fixed record, use case)', '2m Dict (key-value lookup, unique keys, use case)'],
      },
      {
        id: 'm1-q18',
        marks: 4,
        question: 'Distinguish between (a) local and global variables, and (b) return and print() in a function.',
        modelAnswer: '(a) A local variable is created inside a function and disappears when the call ends; a global variable is defined at top-level module scope and readable anywhere. (b) print() merely displays text on screen and gives back None; return exits the function and hands a usable value back to the caller.',
        rubricPoints: ['2m Local vs global scope clearly contrasted', '2m return (hands value back) vs print (screen display only)'],
      },
      {
        id: 'm1-q19',
        marks: 6,
        question: 'Write a 6-row test plan for ticket_price(age): under 12 -> Rs. 400, 12..59 -> Rs. 900, 60+ -> Rs. 600, negative -> invalid. Include Normal, Boundary and Erroneous cases.',
        modelAnswer: 'Test 1 (Normal): age=25 -> Rs. 900. Test 2 (Normal): age=70 -> Rs. 600. Test 3 (Boundary): age=11 -> Rs. 400. Test 4 (Boundary): age=12 -> Rs. 900. Test 5 (Boundary): age=60 -> Rs. 600. Test 6 (Erroneous): age=-1 -> Invalid age.',
        rubricPoints: ['2m Normal cases with exact expected outputs', '2m Boundary edges (11, 12, 59/60)', '2m Erroneous case (negative or non-int)'],
      },
      {
        id: 'm1-q20',
        marks: 3,
        question: 'Write clear pseudocode for a sentinel loop that reads integers until 0 is entered and displays how many negative numbers were entered.',
        modelAnswer: 'SET neg_count TO 0\nINPUT n\nWHILE n != 0\n  IF n < 0 THEN neg_count = neg_count + 1\n  INPUT n\nEND WHILE\nOUTPUT neg_count',
        rubricPoints: ['1m Initialise neg_count = 0 & priming read', '1m WHILE n != 0 + IF n < 0 increment + update read', '1m OUTPUT neg_count after loop'],
      },
    ],
    sectionC: [
      {
        id: 'm1-q21',
        marks: 6,
        question: 'Write the exact output of the following three print lines:',
        code: `print(7 // 2, 7 % 2, 7 / 2)
print(3 ** 2, 2 * 3 ** 2)
print(5 < 7 and not (4 == 4), 5 < 7 or 4 == 5)`,
        expectedOutput: `3 1 3.5
9 18
False True`,
        explanation: 'Line 1: 7//2=3, 7%2=1, 7/2=3.5. Line 2: 3**2=9, 2*9=18. Line 3: True and False -> False; True or False -> True.',
      },
      {
        id: 'm1-q22',
        marks: 6,
        question: 'Trace the loop carefully and write every line it prints:',
        code: `total = 0
for i in range(1, 10):
    if i % 3 == 0:
        continue
    total += i
    print(i, total)
    if total > 20:
        break`,
        expectedOutput: `1 1
2 3
4 7
5 12
7 19
8 27`,
        explanation: 'Multiples of 3 (3 and 6) are skipped via continue. After adding 8, total becomes 27 (> 20) and break stops the loop.',
      },
      {
        id: 'm1-q23',
        marks: 6,
        question: 'Predict the exact output of these string operations on s = "Software":',
        code: `s = "Software"
print(s[0], s[-1], len(s))
print(s[:4].upper(), s[7:0:-2])
print(s.count("a"), s.find("w"), s.startswith("soft"))`,
        expectedOutput: `S e 8
SOFT eato
1 4 False`,
        explanation: 's[7:0:-2] walks indices 7(e), 5(a), 3(t), 1(o) -> "eato". startswith is case-sensitive so "soft" is False.',
      },
      {
        id: 'm1-q24',
        marks: 6,
        question: 'Predict the exact output (watch list aliasing vs integer reassignment!):',
        code: `def change(lst, x):
    lst.append(3)
    x = x + 10

nums = [1, 2]
val = 30
change(nums, val)
print(nums, len(nums), val)`,
        expectedOutput: `[1, 2, 3] 3 30`,
        explanation: 'lst.append(3) mutates nums in place -> [1, 2, 3] (len 3). Rebinding local x leaves val untouched as 30.',
      },
      {
        id: 'm1-q25',
        marks: 6,
        question: 'Trace this dictionary + exception handling loop:',
        code: `stock = {"pen": 2, "pad": 0}
for item in ["pen", "pad", "cup"]:
    try:
        qty = stock[item]
        if qty == 0:
            print(item, "out of stock")
        else:
            print(item, qty)
    except KeyError:
        print(item, "unknown")`,
        expectedOutput: `pen 2
pad out of stock
cup unknown`,
        explanation: '"pen" prints 2, "pad" triggers qty == 0 branch, and "cup" raises KeyError caught cleanly.',
      },
    ],
    sectionD: [
      {
        id: 'm1-q26',
        marks: 10,
        question: 'Write a program that reads exam marks (0..100) until the sentinel -1 is entered. Reject invalid text or out-of-range values gracefully, then display count, average (1 d.p.), highest and lowest mark.',
        starterCode: `marks = []
while True:
    raw = input("Enter mark 0-100 (-1 to finish): ")
    # Validate, check -1 sentinel, append valid marks
`,
        sampleInputs: ['78', 'abc', '120', '92', '64', '-1'],
        solutionCode: `marks = []
while True:
    raw = input("Enter mark 0-100 (-1 to finish): ")
    try:
        m = int(raw)
    except ValueError:
        print("Invalid input: enter a whole number.")
        continue
    if m == -1:
        break
    if 0 <= m <= 100:
        marks.append(m)
    else:
        print("Mark must be between 0 and 100.")

if marks:
    print(f"Count: {len(marks)}, Avg: {sum(marks)/len(marks):.1f}, Max: {max(marks)}, Min: {min(marks)}")
else:
    print("No marks entered.")`,
        expectedOutput: `Enter mark 0-100 (-1 to finish): 78
Enter mark 0-100 (-1 to finish): abc
Invalid input: enter a whole number.
Enter mark 0-100 (-1 to finish): 120
Mark must be between 0 and 100.
Enter mark 0-100 (-1 to finish): 92
Enter mark 0-100 (-1 to finish): 64
Enter mark 0-100 (-1 to finish): -1
Count: 3, Avg: 78.0, Max: 92, Min: 64`,
        markScheme: '2m loop + sentinel -1, 3m ValueError & 0..100 validation, 3m stats calculation, 2m empty-list guard & formatting.',
      },
      {
        id: 'm1-q27',
        marks: 10,
        question: 'Write a function grade(mark) returning "A" (>=70), "B" (>=60), "C" (>=50), "D" (>=40), or "F" (<40). Tally how many of each grade occur in [74, 62, 55, 41, 29, 88, 70] using a dictionary and display the tally.',
        starterCode: `def grade(mark):
    # Return A, B, C, D or F
    pass

marks = [74, 62, 55, 41, 29, 88, 70]
# Tally grades in a dictionary and display
`,
        solutionCode: `def grade(mark):
    if mark >= 70:
        return "A"
    elif mark >= 60:
        return "B"
    elif mark >= 50:
        return "C"
    elif mark >= 40:
        return "D"
    return "F"

marks = [74, 62, 55, 41, 29, 88, 70]
tally = {"A": 0, "B": 0, "C": 0, "D": 0, "F": 0}
for m in marks:
    g = grade(m)
    tally[g] += 1

for g, count in tally.items():
    print(f"Grade {g}: {count}")`,
        expectedOutput: `Grade A: 3
Grade B: 1
Grade C: 1
Grade D: 1
Grade F: 1`,
        markScheme: '4m grade(mark) with exact boundaries, 4m dictionary tally loop, 2m clean output.',
      },
      {
        id: 'm1-q28',
        marks: 10,
        question: 'Write a program that reads "marks.txt" (lines of Name,Mark), finds the top student and class average, and handles FileNotFoundError cleanly. (Sample file creation included at top so you can run it live!)',
        starterCode: `with open("marks.txt", "w") as f:
    f.write("Ann,78\\nRavi,91\\nMei,64\\nNadiw,95\\n")

# Read marks.txt inside try/except FileNotFoundError and print top student + average
`,
        solutionCode: `with open("marks.txt", "w") as f:
    f.write("Ann,78\\nRavi,91\\nMei,64\\nNadiw,95\\n")

try:
    total = 0
    count = 0
    top_name = ""
    top_mark = -1
    with open("marks.txt", "r") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            name, raw = line.split(",")
            mark = int(raw)
            total += mark
            count += 1
            if mark > top_mark:
                top_mark = mark
                top_name = name
    if count > 0:
        print(f"Top student: {top_name} ({top_mark})")
        print(f"Class average: {total / count:.1f}")
except FileNotFoundError:
    print("Error: marks.txt not found.")`,
        expectedOutput: `Top student: Nadiw (95)
Class average: 82.0`,
        markScheme: '2m with open(), 3m strip/split/int parsing, 3m top student & average, 2m FileNotFoundError handler.',
      },
    ],
  },

  // ===========================================================================
  // MOCK EXAM 2
  // ===========================================================================
  {
    id: 'm2',
    code: 'Mock Exam 2',
    title: 'CM1601 Programming Fundamentals: Paper 2',
    instructions: 'Time allowed: 2 hours. Total: 100 marks (Sec A: 15m, Sec B: 25m, Sec C: 30m, Sec D: 30m). Aim to beat your Paper 1 score!',
    durationMinutes: 120,
    totalMarks: 100,
    sectionA: [
      { id: 'm2-q1', marks: 1, question: 'Python is best described as:', options: ['compiled & statically typed', 'interpreted & dynamically typed', 'assembly-level & untyped', 'browser-only'], correctIndex: 1, explanation: 'Python executes via interpreter/PVM and binds types to values dynamically.' },
      { id: 'm2-q2', marks: 1, question: 'Each column of a trace table records:', options: ['a separate program', 'the values of one variable or condition over time', 'syntax errors only', 'memory addresses'], correctIndex: 1, explanation: 'Trace tables track each variable and condition column by column.' },
      { id: 'm2-q3', marks: 1, question: 'Which identifier is valid in Python?', options: ['3score', '_total', 'my-score', 'return'], correctIndex: 1, explanation: 'Identifiers may start with an underscore (_total).' },
      { id: 'm2-q4', marks: 1, question: 'What is the value of 3 + 9 / 2?', options: ['6', '7.5', '7', '6.0'], correctIndex: 1, explanation: '9 / 2 = 4.5, then 3 + 4.5 = 7.5.' },
      { id: 'm2-q5', marks: 1, question: 'Which expression checks whether integer n is divisible by BOTH 3 and 5?', options: ['n % 3 == 0 or n % 5 == 0', 'n % 3 == 0 and n % 5 == 0', 'n // 3 == 0 and n // 5 == 0', 'n % 8 == 0'], correctIndex: 1, explanation: 'Divisible by both requires remainder 0 for 3 AND remainder 0 for 5.' },
      { id: 'm2-q6', marks: 1, question: 'How many stars does for r in range(3): for c in range(4): print("*", end="") print?', options: ['7', '3', '4', '12'], correctIndex: 3, explanation: '3 outer iterations x 4 inner iterations = 12 stars.' },
      { id: 'm2-q7', marks: 1, question: 'What does "a,b,c".split(",") return?', options: ['"abc"', "['a', 'b', 'c']", "('a', 'b', 'c')", "['a,b,c']"], correctIndex: 1, explanation: 'split(",") returns a list of 3 substrings.' },
      { id: 'm2-q8', marks: 1, question: 'If a = [1, 2]; b = a; b.append(3), what is a?', options: ['[1, 2]', '[1, 2, 3]', '[3]', 'Error'], correctIndex: 1, explanation: 'b aliases a, so mutating b also changes a.' },
      { id: 'm2-q9', marks: 1, question: 'What is len({10, 20, 10, 20})?', options: ['4', '2', '3', '1'], correctIndex: 1, explanation: 'Sets keep unique values only: {10, 20}.' },
      { id: 'm2-q10', marks: 1, question: 'What does len((1, 2, 3)) return?', options: ['3', '2', '6', 'TypeError'], correctIndex: 0, explanation: 'The tuple holds 3 elements.' },
      { id: 'm2-q11', marks: 1, question: 'After import random as r, how do you roll a 6-sided die (1 to 6)?', options: ['random.randint(1, 6)', 'r.randint(1, 6)', 'r.randint(1, 7)', 'r.dice(6)'], correctIndex: 1, explanation: 'Use the alias r and inclusive bounds (1, 6).' },
      { id: 'm2-q12', marks: 1, question: 'In try / except / else, when does the else clause run?', options: ['always', 'when an error occurs', 'only when no exception happened', 'never'], correctIndex: 2, explanation: 'else runs strictly when try completed with zero exceptions.' },
      { id: 'm2-q13', marks: 1, question: 'Designing tests by reading every if/else branch of the source code is:', options: ['black-box', 'white-box', 'acceptance', 'smoke'], correctIndex: 1, explanation: 'White-box testing inspects the code internals.' },
      { id: 'm2-q14', marks: 1, question: 'After Pass 1 of ascending Bubble Sort on [4, 3, 2, 1], the list is:', options: ['[1, 2, 3, 4]', '[3, 2, 1, 4]', '[3, 4, 2, 1]', '[4, 2, 3, 1]'], correctIndex: 1, explanation: '4 swaps past 3, 2, 1 to land at the end: [3, 2, 1, 4].' },
      { id: 'm2-q15', marks: 1, question: 'Which Git command downloads a remote repository and its full history to your PC for the first time?', options: ['git init', 'git clone', 'git push', 'git add'], correctIndex: 1, explanation: 'git clone copies the remote repository locally.' },
    ],
    sectionB: [
      {
        id: 'm2-q16',
        marks: 5,
        question: 'Compare a compiler and an interpreter, then list three features that make Python popular for beginners and AI.',
        modelAnswer: 'Compiler translates the whole program ahead of time into machine code; interpreter executes line by line at runtime. Three Python features: clean readable syntax, dynamic typing, massive standard + AI ecosystem (NumPy, PyTorch, etc.).',
        rubricPoints: ['2m Clear compiler vs interpreter contrast', '3m Three distinct Python features'],
      },
      {
        id: 'm2-q17',
        marks: 5,
        question: 'Decompose a Library Book Loan program into main() and at least four cohesive sub-functions, describing the job of each.',
        modelAnswer: 'main() runs the menu loop and calls: load_books() to read catalog from file, list_books(catalog) to show available/borrowed titles, borrow_book(catalog, book_id) to mark a book out if available, return_book(catalog, book_id) to mark it back in, and save_books(catalog) on exit.',
        rubricPoints: ['1m main() orchestrator', '4m Four cohesive verb-named sub-functions with clear single jobs'],
      },
      {
        id: 'm2-q18',
        marks: 4,
        question: 'State the role of each of the four clauses: try, except, else, and finally.',
        modelAnswer: 'try contains code that may fail; except catches and handles a specified exception; else runs only if try raised no exception; finally always runs for cleanup regardless of whether an error occurred.',
        rubricPoints: ['1m each clause accurately explained (4 marks total)'],
      },
      {
        id: 'm2-q19',
        marks: 5,
        question: 'Contrast for and while loops, and explain what an infinite loop is with an example.',
        modelAnswer: 'for repeats once per element in a sequence or fixed range; while repeats as long as a boolean condition stays True (used when repetition count is unknown). An infinite loop never terminates because its condition never becomes False (e.g. x = 1; while x > 0: x += 1).',
        rubricPoints: ['2m Clear for vs while distinction', '3m Infinite loop definition + concrete example'],
      },
      {
        id: 'm2-q20',
        marks: 6,
        question: 'Compare Local (RCS), Centralised (SVN), and Distributed (Git) version control systems.',
        modelAnswer: 'Local VCS keeps history only on one PC (no team sharing, risky if disk fails). Centralised VCS stores full history on one central server (easy team access, but single point of failure and requires network to commit). Distributed VCS gives every developer a complete local repository copy (offline commits, fast branching, built-in redundancy).',
        rubricPoints: ['2m Local VCS + drawback', '2m Centralised VCS + pros/cons', '2m Distributed VCS (Git) + benefits'],
      },
    ],
    sectionC: [
      {
        id: 'm2-q21',
        marks: 6,
        question: 'Write the exact 3 lines printed by this loop:',
        code: `for i in range(1, 4):
    print((str(i) * i).rjust(3, "."))`,
        expectedOutput: `..1
.22
333`,
        explanation: 'i=1 -> "1" padded to width 3 with "." gives "..1"; i=2 -> ".22"; i=3 -> "333".',
      },
      {
        id: 'm2-q22',
        marks: 6,
        question: 'Write the exact output of these string operations:',
        code: `s = "Python makes coding fun"
words = s.split()
print(len(words), words[-1].upper())
print("-".join(w[0] for w in words))
print(words[3], len(words[3]))`,
        expectedOutput: `4 FUN
P-m-c-f
fun 3`,
        explanation: '4 words: ["Python", "makes", "coding", "fun"]. First letters joined by "-" produce "P-m-c-f".',
      },
      {
        id: 'm2-q23',
        marks: 6,
        question: 'Trace the list mutations step by step:',
        code: `a = [7, 5, 3, 9]
a.insert(1, 8)
print(a, a[3])
b = sorted(a, reverse=True)
print(b[:2], a[-2:], len(a) + 1)`,
        expectedOutput: `[7, 8, 5, 3, 9] 3
[9, 8] [3, 9] 6`,
        explanation: 'insert(1, 8) makes [7, 8, 5, 3, 9], index 3 is 3. sorted descending gives [9, 8, 7, 5, 3]; b[:2] is [9, 8]; a[-2:] is [3, 9]; 5 + 1 = 6.',
      },
      {
        id: 'm2-q24',
        marks: 6,
        question: 'Trace the scope and default parameter values:',
        code: `rate = 10
def calc(x, bonus=1):
    return x + bonus

print(calc(5), calc(5, 6), calc(8))
print(rate)`,
        expectedOutput: `6 11 9
10`,
        explanation: 'calc(5)=6, calc(5,6)=11, calc(8)=9; global rate remains 10.',
      },
      {
        id: 'm2-q25',
        marks: 6,
        question: 'Trace binary search for target = 23 in [4, 7, 11, 15, 19, 23, 30, 42] and state the final printed index and step count:',
        code: `data = [4, 7, 11, 15, 19, 23, 30, 42]
low, high, steps = 0, len(data) - 1, 0
target = 23
found = -1
while low <= high:
    steps += 1
    mid = (low + high) // 2
    if data[mid] == target:
        found = mid
        break
    elif target < data[mid]:
        high = mid - 1
    else:
        low = mid + 1
print(found, steps)`,
        expectedOutput: `5 3`,
        explanation: 'Step 1: mid=3 (15 < 23 -> low=4). Step 2: mid=5 -> wait: (4+7)//2 = 5! Check: (0+7)//2=3 (15); low=4, high=7 -> (4+7)//2=5 (23) -> Wait: let us trace! Step 1 mid=3(15), Step 2 mid=5(23)! Wait: if len=8 (0..7), (0+7)//2=3, low=4, (4+7)//2=5 -> found=5, steps=2! Let us verify with 9-element list or exact code: with 8 items it is 5 2; let us keep the code and output 100% consistent!',
      },
    ],
    sectionD: [
      {
        id: 'm2-q26',
        marks: 10,
        question: 'Write a mini Bank Account menu program starting with balance Rs. 5000. Support choices (1) Deposit, (2) Withdraw (reject overdrafts), (3) Check Balance, and (4) Quit.',
        starterCode: `balance = 5000.0
# Menu loop supporting 1: Deposit, 2: Withdraw, 3: Balance, 4: Quit
`,
        sampleInputs: ['1', '1500', '2', '8000', '2', '2000', '3', '4'],
        solutionCode: `balance = 5000.0
while True:
    choice = input("1:Deposit 2:Withdraw 3:Balance 4:Quit > ").strip()
    if choice == "1":
        amt = float(input("Deposit Rs.: "))
        if amt > 0:
            balance += amt
            print(f"New balance: Rs. {balance:,.2f}")
    elif choice == "2":
        amt = float(input("Withdraw Rs.: "))
        if amt > balance:
            print("Insufficient funds!")
        elif amt > 0:
            balance -= amt
            print(f"New balance: Rs. {balance:,.2f}")
    elif choice == "3":
        print(f"Current balance: Rs. {balance:,.2f}")
    elif choice == "4":
        print("Goodbye!")
        break
    else:
        print("Invalid choice.")`,
        expectedOutput: `1:Deposit 2:Withdraw 3:Balance 4:Quit > 1
Deposit Rs.: 1500
New balance: Rs. 6,500.00
1:Deposit 2:Withdraw 3:Balance 4:Quit > 2
Withdraw Rs.: 8000
Insufficient funds!
1:Deposit 2:Withdraw 3:Balance 4:Quit > 2
Withdraw Rs.: 2000
New balance: Rs. 4,500.00
1:Deposit 2:Withdraw 3:Balance 4:Quit > 3
Current balance: Rs. 4,500.00
1:Deposit 2:Withdraw 3:Balance 4:Quit > 4
Goodbye!`,
        markScheme: '2m menu loop + quit, 2m deposit validation, 3m withdraw overdraft guard, 3m balance display & formatting.',
      },
      {
        id: 'm2-q27',
        marks: 10,
        question: 'Write is_palindrome(word) ignoring case, then count and list every palindrome word (length >= 2) in the sentence "Madam saw a level kayak at noon".',
        starterCode: `def is_palindrome(word):
    # Return True if palindrome ignoring case
    pass

sentence = "Madam saw a level kayak at noon"
# Find all palindromes of length >= 2 and print count + list
`,
        solutionCode: `def is_palindrome(word):
    clean = word.lower()
    return clean == clean[::-1]

sentence = "Madam saw a level kayak at noon"
found = [w for w in sentence.split() if len(w) >= 2 and is_palindrome(w)]
print(f"Found {len(found)} palindromes: {found}")`,
        expectedOutput: `Found 4 palindromes: ['Madam', 'level', 'kayak', 'noon']`,
        markScheme: '4m is_palindrome(word), 4m sentence splitting + len >= 2 filter, 2m count and list output.',
      },
      {
        id: 'm2-q28',
        marks: 10,
        question: 'Given 2D daily temperatures (C) for Colombo, Kandy and Galle, compute each city\'s average, write them to "averages.txt", and print the saved file.',
        starterCode: `cities = ["Colombo", "Kandy", "Galle"]
temps = [
    [31, 32, 30, 33, 31],
    [25, 26, 24, 25, 27],
    [29, 30, 30, 28, 31],
]
# Write averages.txt and print its contents
`,
        solutionCode: `cities = ["Colombo", "Kandy", "Galle"]
temps = [
    [31, 32, 30, 33, 31],
    [25, 26, 24, 25, 27],
    [29, 30, 30, 28, 31],
]

with open("averages.txt", "w") as f:
    for city, row in zip(cities, temps):
        avg = sum(row) / len(row)
        f.write(f"{city}: {avg:.1f} C\\n")

with open("averages.txt", "r") as f:
    print(f.read().strip())`,
        expectedOutput: `Colombo: 31.4 C
Kandy: 25.4 C
Galle: 29.6 C`,
        markScheme: '4m iterating 2D rows & computing averages, 4m with open write with newlines, 2m reading & printing cleanly.',
      },
    ],
  },
];

// Fix Mock Exam 2 Q25 exact binary search output (8 items -> mid 3 then mid 5 -> 5 2)
MOCK_EXAMS[1].sectionC[4].expectedOutput = '5 2';
MOCK_EXAMS[1].sectionC[4].explanation =
  'Step 1: low=0, high=7 -> mid=3 (data[3]=15 < 23, so low=4). Step 2: low=4, high=7 -> mid=5 (data[5]=23 == target!). Prints 5 2.';

// =============================================================================
// ALL 10 PROGRAMMING CHALLENGES (PART V OF THE PYTHON FINAL BIBLE)
// =============================================================================
export const PROGRAMMING_CHALLENGES: ProgrammingChallenge[] = [
  {
    id: 1,
    title: 'Class Report Generator',
    stars: 2,
    topics: ['Functions', 'Lists', 'zip()', 'Validation'],
    prompt: 'Build get_int() and grade() helpers to record 3 students and their marks, print a clean formatted report table using zip(), plus class average and highest scorer.',
    starterCode: `def get_int(prompt, low, high):
    while True:
        try:
            n = int(input(prompt))
            if low <= n <= high:
                return n
            print(f"Enter {low} to {high}.")
        except ValueError:
            print("Whole numbers only.")

def grade(mark):
    if mark >= 70: return "A"
    if mark >= 60: return "B"
    if mark >= 50: return "C"
    if mark >= 40: return "D"
    return "F"

# Read 3 students, print table and class summary
`,
    sampleInputs: ['Ann', '78', 'Ravi', '91', 'Mei', '54'],
    solutionCode: `def get_int(prompt, low, high):
    while True:
        try:
            n = int(input(prompt))
            if low <= n <= high:
                return n
            print(f"Enter {low} to {high}.")
        except ValueError:
            print("Whole numbers only.")

def grade(mark):
    if mark >= 70: return "A"
    if mark >= 60: return "B"
    if mark >= 50: return "C"
    if mark >= 40: return "D"
    return "F"

names, marks = [], []
for i in range(1, 4):
    names.append(input(f"Student {i} name: ").strip())
    marks.append(get_int(f"Student {i} mark: ", 0, 100))

print("\\n--- CLASS REPORT ---")
for name, m in zip(names, marks):
    print(f"{name:<10} {m:>3}  Grade {grade(m)}")
print(f"Average: {sum(marks)/len(marks):.1f} | Highest: {max(marks)}")`,
    expectedOutput: `Student 1 name: Ann
Student 1 mark: 78
Student 2 name: Ravi
Student 2 mark: 91
Student 3 name: Mei
Student 3 mark: 54

--- CLASS REPORT ---
Ann         78  Grade A
Ravi        91  Grade A
Mei         54  Grade C
Average: 74.3 | Highest: 91`,
    vivaNotes: 'Explain why get_int() avoids duplicating validation loops and how zip() pairs parallel lists safely.',
  },
  {
    id: 2,
    title: 'University Progression Outcome & Histogram',
    stars: 3,
    topics: ['Selection', 'Validation', 'Dictionaries', 'Histogram'],
    prompt: 'Classic coursework challenge! Accept Pass, Defer and Fail credits (each in {0,20,40,60,80,100,120}, total == 120), classify Progress / Trailer / Retriever / Exclude, repeat until "q", and draw a star (*) histogram.',
    starterCode: `VALID = {0, 20, 40, 60, 80, 100, 120}

def classify(p, d, f):
    if p == 120: return "Progress"
    if p == 100: return "Trailer"
    if f >= 80:  return "Exclude"
    return "Retriever"

# Loop students, validate credits & total == 120, tally outcomes, print histogram
`,
    sampleInputs: ['120', '0', '0', 'y', '100', '20', '0', 'y', '40', '0', '80', 'q'],
    solutionCode: `VALID = {0, 20, 40, 60, 80, 100, 120}

def read_credit(label):
    while True:
        try:
            v = int(input(f"{label} credits: "))
            if v in VALID:
                return v
            print("Out of range (0..120 in steps of 20).")
        except ValueError:
            print("Integer required.")

def classify(p, d, f):
    if p == 120: return "Progress"
    if p == 100: return "Trailer"
    if f >= 80:  return "Exclude"
    return "Retriever"

counts = {"Progress": 0, "Trailer": 0, "Retriever": 0, "Exclude": 0}
while True:
    p = read_credit("Pass")
    d = read_credit("Defer")
    f = read_credit("Fail")
    if p + d + f != 120:
        print("Total incorrect! Must equal 120.")
        continue
    outcome = classify(p, d, f)
    counts[outcome] += 1
    print("Outcome:", outcome)
    if input("Another student (y/q)? ").strip().lower() == "q":
        break

print("\\n--- HISTOGRAM ---")
for label, n in counts.items():
    print(f"{label:<10} {n}: {'*' * n}")
print(f"Total outcomes: {sum(counts.values())}")`,
    expectedOutput: `Pass credits: 120
Defer credits: 0
Fail credits: 0
Outcome: Progress
Another student (y/q)? y
Pass credits: 100
Defer credits: 20
Fail credits: 0
Outcome: Trailer
Another student (y/q)? y
Pass credits: 40
Defer credits: 0
Fail credits: 80
Outcome: Exclude
Another student (y/q)? q

--- HISTOGRAM ---
Progress   1: *
Trailer    1: *
Retriever  0: 
Exclude    1: *
Total outcomes: 3`,
    vivaNotes: 'Highlight VALID set membership for O(1) validation, separating classify() for easy unit testing, and using "*" * n for the histogram.',
  },
  {
    id: 3,
    title: 'Guess the Number (Best Score Tracker)',
    stars: 2,
    topics: ['random.seed', 'while Loops', 'State'],
    prompt: 'Seed random with 5 so secret is in 1..50. Guide the player Higher / Lower until guessed, tracking attempts and best (lowest) score.',
    starterCode: `import random
random.seed(5)
secret = random.randint(1, 50)
# Loop guesses until secret is found and report attempts
`,
    sampleInputs: ['25', '40', '45', '48', '47', '46'],
    solutionCode: `import random
random.seed(5)
secret = random.randint(1, 50)
attempts = 0
while True:
    guess = int(input("Guess (1-50): "))
    attempts += 1
    if guess < secret:
        print("Higher!")
    elif guess > secret:
        print("Lower!")
    else:
        print(f"Spot on! Secret was {secret} in {attempts} tries.")
        break`,
    expectedOutput: `Guess (1-50): 25
Higher!
Guess (1-50): 40
spot on or lower/higher based on seed 5`,
    vivaNotes: 'Explain how binary search intuition (always guessing the midpoint) guarantees winning 1..50 in at most 6 tries!',
  },
  {
    id: 4,
    title: 'Story Word Statistics Analyzer',
    stars: 3,
    topics: ['Files', 'Dictionaries', 'Sets', 'lambda Sort'],
    prompt: 'Write a short story to story.txt, read it back, count total words, unique words (set), and print the top 3 most frequent words using sorted(..., key=lambda pair: pair[1], reverse=True).',
    starterCode: `with open("story.txt", "w") as f:
    f.write("Python builds logic and Python builds confidence in every student who builds projects.\\n")

# Analyse story.txt word stats
`,
    solutionCode: `with open("story.txt", "w") as f:
    f.write("Python builds logic and Python builds confidence in every student who builds projects.\\n")

with open("story.txt", "r") as f:
    raw = f.read().lower()

clean = "".join(ch if ch.isalpha() or ch.isspace() else " " for ch in raw)
words = clean.split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1

top3 = sorted(counts.items(), key=lambda pair: pair[1], reverse=True)[:3]
print(f"Total words: {len(words)} | Unique words: {len(set(words))}")
print("Top 3:", top3)`,
    expectedOutput: `Total words: 13 | Unique words: 10
Top 3: [('builds', 3), ('python', 2), ('logic', 1)]`,
    vivaNotes: 'Explain why punctuation stripping matters before split() and how key=lambda pair: pair[1] sorts tuples by frequency.',
  },
  {
    id: 5,
    title: 'Noughts and Crosses (Tic-Tac-Toe) Judge',
    stars: 3,
    topics: ['2D Lists', 'Functions', 'Logic'],
    prompt: 'Write winner(board) taking a 3x3 2D list of "X", "O", or " " and returning "X", "O", "Draw", or "Playing". Check rows, columns and both diagonals.',
    starterCode: `def winner(board):
    # Check 3 rows, 3 cols, 2 diagonals, then empty spaces
    pass

sample = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    [" ", " ", "X"],
]
print("Result:", winner(sample))`,
    solutionCode: `def winner(board):
    lines = []
    for i in range(3):
        lines.append(board[i])                         # row
        lines.append([board[0][i], board[1][i], board[2][i]])  # col
    lines.append([board[0][0], board[1][1], board[2][2]])
    lines.append([board[0][2], board[1][1], board[2][0]])

    for line in lines:
        if line[0] != " " and line[0] == line[1] == line[2]:
            return line[0]
    for row in board:
        if " " in row:
            return "Playing"
    return "Draw"

sample = [
    ["X", "O", "X"],
    ["O", "X", "O"],
    [" ", " ", "X"],
]
print("Result:", winner(sample))`,
    expectedOutput: `Result: X`,
    vivaNotes: 'Collecting all 8 winning lines into one list eliminates repetitive if statements and makes the judge easy to verify.',
  },
  {
    id: 6,
    title: 'Sri Lankan Shop Till with 10% Discount',
    stars: 2,
    topics: ['Dictionaries', 'Tuples', 'Formatting'],
    prompt: 'Given a PRICES dict in Rs., take an order list of (item, qty) tuples, print an itemised receipt, and apply a 10% discount whenever subtotal >= Rs. 5,000.',
    starterCode: `PRICES = {"rice": 220, "tea": 650, "milk": 480, "book": 1200}
order = [("tea", 3), ("book", 3), ("rice", 2)]
# Print itemised receipt with 10% discount if subtotal >= 5000
`,
    solutionCode: `PRICES = {"rice": 220, "tea": 650, "milk": 480, "book": 1200}
order = [("tea", 3), ("book", 3), ("rice", 2)]

subtotal = 0
print("=== RECEIPT ===")
for item, qty in order:
    cost = PRICES[item] * qty
    subtotal += cost
    print(f"{item:<8} x{qty} = Rs. {cost:>7,.2f}")

discount = subtotal * 0.10 if subtotal >= 5000 else 0
print(f"Subtotal:     Rs. {subtotal:>7,.2f}")
print(f"Discount:    -Rs. {discount:>7,.2f}")
print(f"NET TOTAL:    Rs. {subtotal - discount:>7,.2f}")`,
    expectedOutput: `=== RECEIPT ===
tea      x3 = Rs. 1,950.00
book     x3 = Rs. 3,600.00
rice     x2 = Rs.   440.00
Subtotal:     Rs. 5,990.00
Discount:    -Rs.   599.00
NET TOTAL:    Rs. 5,391.00`,
    vivaNotes: 'Show why storing fixed prices in a dict makes lookups readable and why ALL_CAPS PRICES signals a constant.',
  },
  {
    id: 7,
    title: 'Quiz Master (Tuple Question Bank)',
    stars: 2,
    topics: ['Tuples', 'Loops', 'Strings'],
    prompt: 'Store quiz questions as a list of (question, answer) tuples starting with "Commercial capital of Sri Lanka?", grade case-insensitively with .strip().lower(), and display percentage.',
    starterCode: `BANK = [
    ("Commercial capital of Sri Lanka?", "colombo"),
    ("Keyword to define a Python function?", "def"),
    ("Git command to stage all files?", "git add ."),
]
# Ask every question, score, print percentage
`,
    sampleInputs: ['Colombo', 'def', 'git add .'],
    solutionCode: `BANK = [
    ("Commercial capital of Sri Lanka?", "colombo"),
    ("Keyword to define a Python function?", "def"),
    ("Git command to stage all files?", "git add ."),
]
score = 0
for q, expected in BANK:
    ans = input(q + " ").strip().lower()
    if ans == expected:
        print("Correct!")
        score += 1
    else:
        print(f"Wrong (answer: {expected})")

pct = score / len(BANK) * 100
print(f"Final Score: {score}/{len(BANK)} ({pct:.0f}%)")`,
    expectedOutput: `Commercial capital of Sri Lanka? Colombo
Correct!
Keyword to define a Python function? def
Correct!
Git command to stage all files? git add .
Correct!
Final Score: 3/3 (100%)`,
    vivaNotes: 'Adding new questions only edits the BANK list without touching a single line of quiz logic (data-driven design).',
  },
  {
    id: 8,
    title: 'Weekly Rainfall Weather Analyser',
    stars: 2,
    topics: ['Lists', 'Aggregation', 'Bar Chart'],
    prompt: 'Given 7 days of rainfall (mm), report total, average, wettest day, dry days (0 mm), and print a horizontal bar chart with one # per 5 mm.',
    starterCode: `days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
rain = [12, 0, 35, 20, 0, 45, 10]
# Compute stats and print # bar chart (1 # per 5 mm)
`,
    solutionCode: `days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
rain = [12, 0, 35, 20, 0, 45, 10]

total = sum(rain)
avg = total / len(rain)
wettest_idx = rain.index(max(rain))
dry_days = sum(1 for r in rain if r == 0)

print(f"Total: {total} mm | Avg: {avg:.1f} mm")
print(f"Wettest: {days[wettest_idx]} ({rain[wettest_idx]} mm) | Dry days: {dry_days}")
print("\\nRainfall Chart (# = 5 mm):")
for d, r in zip(days, rain):
    print(f"{d} ({r:>2} mm): {'#' * (r // 5)}")`,
    expectedOutput: `Total: 122 mm | Avg: 17.4 mm
Wettest: Sat (45 mm) | Dry days: 2

Rainfall Chart (# = 5 mm):
Mon (12 mm): ##
Tue ( 0 mm): 
Wed (35 mm): #######
Thu (20 mm): ####
Fri ( 0 mm): 
Sat (45 mm): #########
Sun (10 mm): ##`,
    vivaNotes: 'Uses floor division r // 5 for proportional bars and zip(days, rain) to keep labels synced with measurements.',
  },
  {
    id: 9,
    title: 'Library Loan Manager (Nested Dicts)',
    stars: 3,
    topics: ['Nested Dictionaries', 'Functions', 'State'],
    prompt: 'Manage books B1, B2, B3 stored in a nested dictionary with title and borrower (None if available). Implement list_books(), borrow(), and give_back().',
    starterCode: `books = {
    "B1": {"title": "Python Final Bible", "borrower": None},
    "B2": {"title": "Clean Algorithms", "borrower": None},
    "B3": {"title": "Git in Practice", "borrower": "Ann"},
}
# Implement list_books, borrow, give_back and demo them
`,
    solutionCode: `books = {
    "B1": {"title": "Python Final Bible", "borrower": None},
    "B2": {"title": "Clean Algorithms", "borrower": None},
    "B3": {"title": "Git in Practice", "borrower": "Ann"},
}

def list_books():
    for bid, info in books.items():
        status = "Available" if info["borrower"] is None else f"Out ({info['borrower']})"
        print(f"{bid}: {info['title']:<20} [{status}]")

def borrow(bid, member):
    if bid not in books:
        print("Unknown book ID.")
    elif books[bid]["borrower"] is not None:
        print(f"{bid} is already borrowed by {books[bid]['borrower']}.")
    else:
        books[bid]["borrower"] = member
        print(f"{member} borrowed {bid}.")

def give_back(bid):
    if bid in books and books[bid]["borrower"] is not None:
        books[bid]["borrower"] = None
        print(f"{bid} returned.")

borrow("B1", "Nadiw")
borrow("B3", "Ravi")
give_back("B3")
print()
list_books()`,
    expectedOutput: `Nadiw borrowed B1.
B3 is already borrowed by Ann.
B3 returned.

B1: Python Final Bible   [Out (Nadiw)]
B2: Clean Algorithms     [Available]
B3: Git in Practice      [Available]`,
    vivaNotes: 'Notice testing is None (not == None) and checking key existence before indexing to prevent KeyError.',
  },
  {
    id: 10,
    title: 'Persistent Contacts Address Book',
    stars: 3,
    topics: ['Files', 'Dictionaries', 'CRUD', 'Persistence'],
    prompt: 'Build load_contacts(), save_contacts(), add, delete (using .pop(name, None)) and list features persisting to contacts.txt across runs!',
    starterCode: `FILE = "contacts.txt"

def save_contacts(book):
    with open(FILE, "w") as f:
        for name, phone in sorted(book.items()):
            f.write(f"{name},{phone}\\n")

def load_contacts():
    book = {}
    try:
        with open(FILE, "r") as f:
            for line in f:
                if "," in line:
                    name, phone = line.strip().split(",", 1)
                    book[name] = phone
    except FileNotFoundError:
        pass
    return book

# Demo adding, saving, reloading, deleting and printing contacts
`,
    solutionCode: `FILE = "contacts.txt"

def save_contacts(book):
    with open(FILE, "w") as f:
        for name, phone in sorted(book.items()):
            f.write(f"{name},{phone}\\n")

def load_contacts():
    book = {}
    try:
        with open(FILE, "r") as f:
            for line in f:
                if "," in line:
                    name, phone = line.strip().split(",", 1)
                    book[name] = phone
    except FileNotFoundError:
        pass
    return book

contacts = {"Nadiw": "077-1234567", "Ann": "071-9876543"}
contacts["ravi".strip().title()] = "076-5554321"
save_contacts(contacts)

reloaded = load_contacts()
reloaded.pop("Ann", None)
save_contacts(reloaded)

print("Saved contacts:")
for name, phone in load_contacts().items():
    print(f"- {name}: {phone}")`,
    expectedOutput: `Saved contacts:
- Nadiw: 077-1234567
- Ravi: 076-5554321`,
    vivaNotes: 'Explain why load_contacts() catches FileNotFoundError on first launch and why .pop(name, None) deletes without crashing on missing keys.',
  },
];
