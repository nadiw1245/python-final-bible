import type { ChapterData } from './types';

export const PART2_CHAPTERS: ChapterData[] = [
  // =========================================================================
  // CHAPTER 3: VARIABLES, DATA TYPES, INPUT AND OUTPUT
  // =========================================================================
  {
    id: 3,
    worldId: 'part-2',
    title: 'Variables, Data Types, Input and Output',
    shortTitle: 'Variables & I/O',
    bookQuestions: 18,
    bookMarks: 48,
    covers: [
      'Variables, assignment & swapping',
      'Naming rules & PEP 8 conventions',
      'int, float, str, bool & dynamic typing',
      'Strings, escape sequences & formatting',
      'print(), f-strings & input()',
      'Explicit & implicit type conversion',
    ],
    bigIdea:
      'A variable is a name for a value. Every value has a type, and the type decides what you can do with it. input() always gives you text, so numbers typed by the user must be converted before you calculate with them.',
    accent: '#16A34A',
    accentDark: '#117A37',
    sections: [
      {
        id: '3.1',
        number: '3.1',
        title: 'Variables and Assignment',
        paragraphs: [
          'A variable is a labelled place in memory where a program stores a value. You create one by writing its name, an equals sign (=), and a value.',
          'The equals sign in Python does not mean "is equal to" as in maths. It means "work out the right-hand side and store the result in the name on the left". That is why mark = mark + 5 makes perfect sense in Python.',
        ],
        codeExamples: [
          {
            title: 'Assignment, updating and Pythonic swapping',
            code: `name = "Nadiw"
age = 19
mark = 70
mark = mark + 5   # right-hand side works out to 75, then replaces mark
print(name, age, mark)

# Swap two variables cleanly in one line
a, b = 10, 20
a, b = b, a
print("After swap:", a, b)`,
            output: `Nadiw 19 75
After swap: 20 10`,
            runnable: true,
          },
        ],
        watchOut:
          'Writing 75 = mark causes a SyntaxError. The variable name must always stand on the left of =.',
      },
      {
        id: '3.2',
        number: '3.2',
        title: 'Naming Rules and PEP 8 Conventions',
        paragraphs: [
          'Python enforces strict rules for identifier names: they can contain letters, digits and underscores (_), must not start with a digit, cannot contain spaces, and cannot be a reserved keyword like if, for, while, class or True. Names are case-sensitive (Mark and mark are different).',
          'Beyond the rules, PEP 8 style recommends meaningful snake_case names for variables and ALL_CAPS for constants like PASS_MARK = 40.',
        ],
        table: {
          headers: ['Name', 'Valid?', 'Reason'],
          rows: [
            ['total_marks', 'Valid', 'Lowercase letters and underscore (PEP 8 snake_case)'],
            ['_count', 'Valid', 'Can start with an underscore'],
            ['PASS_MARK', 'Valid', 'ALL_CAPS convention signals a constant'],
            ['1mark', 'Invalid', 'Cannot start with a digit'],
            ['total-marks', 'Invalid', 'Hyphen is read as subtraction'],
            ['class', 'Invalid', 'Reserved Python keyword'],
          ],
        },
      },
      {
        id: '3.3',
        number: '3.3',
        title: 'The Four Built-in Data Types and Dynamic Typing',
        paragraphs: [
          'Every value in Python has a data type. The four core types are int (whole numbers), float (numbers with a decimal point), str (text in quotes), and bool (True or False). Use type(value) to inspect any value.',
          'Python is dynamically typed: a variable can point to an int now and a str later, because the type belongs to the value, not the variable name.',
        ],
        table: {
          headers: ['Type', 'Meaning', 'Examples'],
          rows: [
            ['int', 'Whole number (unlimited size)', '0, 42, -17, 1000000'],
            ['float', 'Decimal number', '3.14, -0.5, 8.0'],
            ['str', 'Sequence of text characters', '"Colombo", \'42\', ""'],
            ['bool', 'Truth value (capital T or F)', 'True, False'],
          ],
        },
        codeExamples: [
          {
            title: 'Inspecting types',
            code: `print(type(42))
print(type(42.0))
print(type("42"))
print(type(True))`,
            output: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>`,
            runnable: true,
          },
        ],
      },
      {
        id: '3.4',
        number: '3.4',
        title: 'Strings and Escape Sequences',
        paragraphs: [
          'Strings can be enclosed in single quotes or double quotes. Triple quotes allow multi-line text. Joining strings with + is concatenation; repeating with * duplicates text.',
          'Escape sequences begin with a backslash (\\) to insert special characters such as newlines (\\n), tabs (\\t), literal backslashes (\\\\), and quotes inside quotes.',
        ],
        codeExamples: [
          {
            title: 'Escape sequences and string repetition',
            code: `print("Line 1\\nLine 2")
print("Name:\\tNadiw\\nCity:\\tColombo")
print("He said, \\"Python is clear!\\"")
print("-" * 24)`,
            output: `Line 1
Line 2
Name:	Nadiw
City:	Colombo
He said, "Python is clear!"
------------------------`,
            runnable: true,
          },
        ],
      },
      {
        id: '3.5',
        number: '3.5',
        title: 'Output with print() and f-strings',
        paragraphs: [
          'print() accepts multiple values separated by commas, using a space between items (sep=" ") and ending with a newline (end="\\n") by default. You can customise both.',
          'An f-string starts with f before the opening quote and embeds expressions inside { }. Format specifiers after a colon control decimals (.2f), alignment (>8), and thousands commas (,).',
        ],
        codeExamples: [
          {
            title: 'Custom sep, end and formatted f-strings',
            code: `print("A", "B", "C", sep="-", end="!\\n")

average = 78.66667
fee = 1250000
name = "Ann"
print(f"Average: {average:.2f}")
print(f"Course fee: Rs. {fee:,}")
print(f"|{name:>8}|")`,
            output: `A-B-C!
Average: 78.67
Course fee: Rs. 1,250,000
|     Ann|`,
            runnable: true,
          },
        ],
      },
      {
        id: '3.6',
        number: '3.6',
        title: 'Input with input()',
        paragraphs: [
          'input(prompt) displays a prompt, waits for the user to press Enter, and ALWAYS returns a string (str), even when the user types 42.',
          'If you forget to convert the string with int() or float(), adding two inputs joins them as text ("10" + "20" gives "1020") instead of adding numbers.',
        ],
        codeExamples: [
          {
            title: 'Converting input() before arithmetic',
            code: `name = input("Your name: ")
mark1 = int(input("First mark: "))
mark2 = int(input("Second mark: "))
average = (mark1 + mark2) / 2
print(f"{name}, your average is {average:.1f}")`,
            stdinSample: ['Nadiw', '74', '89'],
            output: `Your name: Nadiw
First mark: 74
Second mark: 89
Nadiw, your average is 81.5`,
            runnable: true,
          },
        ],
      },
      {
        id: '3.7',
        number: '3.7',
        title: 'Type Conversion and Truthiness',
        isExtra: true,
        paragraphs: [
          'Explicit conversion (casting) calls int(), float(), str() or bool(). int(3.99) truncates toward zero and gives 3 (it does not round). int("3.5") raises ValueError because "3.5" is not a whole-number literal.',
          'Implicit conversion happens automatically in mixed arithmetic: 3 + 2.0 produces 5.0 (float). Python round() uses banker\'s rounding (round-half-to-even), so round(2.5) is 2 and round(3.5) is 4.',
          'In bool(), 0, 0.0, "", [], {}, and None are falsy (False). Almost everything else is truthy, including the non-empty string bool("0") which is True!',
        ],
        codeExamples: [
          {
            title: 'Casting subtleties and truthiness',
            code: `print("int(3.99) =", int(3.99))
print("round(2.5) =", round(2.5), "| round(3.5) =", round(3.5))
print("3 + 2.0 =", 3 + 2.0, type(3 + 2.0))
print('bool("") =', bool(""), '| bool("0") =', bool("0"))`,
            output: `int(3.99) = 3
round(2.5) = 2 | round(3.5) = 4
3 + 2.0 = 5.0 <class 'float'>
bool("") = False | bool("0") = True`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Forgetting to convert input() to int or float',
        whatHappens: 'x = input(); y = input(); print(x + y) prints "1020" instead of 30.',
        fix: 'Wrap immediately: x = int(input("Enter x: ")).',
      },
      {
        mistake: 'Writing int("3.5") directly',
        whatHappens: 'Raises ValueError because the decimal point is invalid inside an integer string.',
        fix: 'Convert to float first: int(float("3.5")) gives 3.',
      },
      {
        mistake: 'Expecting bool("False") or bool("0") to be False',
        whatHappens: 'Both evaluate to True because any non-empty string is truthy.',
        fix: 'Compare strings explicitly: answer.lower() == "false".',
      },
      {
        mistake: 'Using reserved keywords or hyphens in variable names',
        whatHappens: 'class = "A" or total-marks = 50 triggers a SyntaxError.',
        fix: 'Use valid snake_case identifiers like student_class and total_marks.',
      },
    ],
    questQuestions: [
      {
        id: 'ch3-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which of the following is a valid Python variable name?',
        options: ['2nd_place', 'second_place', 'second-place', 'class'],
        correctIndex: 1,
        explanation: 'second_place uses only letters and an underscore and does not start with a digit or collide with a keyword.',
      },
      {
        id: 'ch3-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'What data type does input("Enter age: ") ALWAYS return when the user types 19?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 2,
        explanation: 'input() always returns a string (str), even when the user types digits.',
      },
      {
        id: 'ch3-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'What does print("A", "B", "C", sep="") output?',
        options: ['A B C', 'A,B,C', 'ABC', 'A-B-C'],
        correctIndex: 2,
        explanation: 'sep="" puts an empty string between the three arguments, printing ABC with no spaces.',
      },
      {
        id: 'ch3-q4',
        kind: 'predict',
        marks: 1,
        prompt: 'What is the value of int(9.8)?',
        options: ['10', '9', '9.0', 'ValueError'],
        correctIndex: 1,
        explanation: 'int() on a float truncates toward zero by dropping the fractional part, returning 9.',
      },
      {
        id: 'ch3-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which f-string formats price = 245.5 to display exactly two decimal places (245.50)?',
        options: ['f"{price:2f}"', 'f"{price:.2f}"', 'f"{price:.2}"', '"{price:.2f}"'],
        correctIndex: 1,
        explanation: 'The format specifier :.2f fixes a floating-point number to 2 decimal places inside an f-string.',
      },
      {
        id: 'ch3-q6',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print?',
        code: `x = input("A: ")  # user types 4
y = input("B: ")  # user types 5
print(x + y, int(x) + int(y))`,
        options: ['9 9', '45 9', '45 45', 'TypeError'],
        correctIndex: 1,
        explanation: 'x + y joins the strings "4" and "5" into "45", while int(x) + int(y) adds the integers to produce 9.',
      },
    ],
    codeExercises: [
      {
        id: 'ch3-ex1',
        number: 'Q14',
        stars: 1,
        marks: 4,
        title: 'Seconds to Hours, Minutes and Seconds',
        prompt:
          'Ask the user for a total number of seconds (e.g. 7384) and display it as hours, minutes and remaining seconds using // and %.',
        starterCode: `total_sec = int(input("Total seconds: "))
# Calculate hours, minutes and remaining seconds
`,
        sampleInputs: ['7384'],
        solutionCode: `total_sec = int(input("Total seconds: "))
hours = total_sec // 3600
remaining = total_sec % 3600
minutes = remaining // 60
seconds = remaining % 60
print(f"{hours} h {minutes} min {seconds} s")`,
        expectedOutput: `Total seconds: 7384
2 h 3 min 4 s`,
        markScheme: '1m int(input), 1m hours via // 3600, 1m minutes & seconds via % 3600 then // 60 and % 60, 1m formatted output.',
      },
      {
        id: 'ch3-ex2',
        number: 'Q15',
        stars: 2,
        marks: 5,
        title: 'Shop Item Receipt Formatter',
        prompt:
          'Read an item name, its unit price (float), and quantity (int). Print a clean receipt line with Rs. and 2 decimal places (e.g. Notebook x 3 = Rs. 736.50).',
        starterCode: `item = input("Item: ")
price = float(input("Unit price (Rs.): "))
qty = int(input("Quantity: "))
# Compute total and print formatted receipt
`,
        sampleInputs: ['Notebook', '245.5', '3'],
        solutionCode: `item = input("Item: ")
price = float(input("Unit price (Rs.): "))
qty = int(input("Quantity: "))
total = price * qty
print(f"{item} x {qty} = Rs. {total:,.2f}")`,
        expectedOutput: `Item: Notebook
Unit price (Rs.): 245.5
Quantity: 3
Notebook x 3 = Rs. 736.50`,
        markScheme: '1m float price, 1m int qty, 1m total calculation, 2m f-string with Rs. and .2f.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 4: OPERATORS AND EXPRESSIONS
  // =========================================================================
  {
    id: 4,
    worldId: 'part-2',
    title: 'Operators and Expressions',
    shortTitle: 'Operators',
    bookQuestions: 16,
    bookMarks: 44,
    covers: [
      'Arithmetic: + - * / // % **',
      '9-level operator precedence',
      'Augmented assignment (+=, -=, ...)',
      'Comparisons & chained comparisons',
      'Logical and, or, not & short-circuiting',
      'in, is, math functions & float quirks',
    ],
    bigIdea:
      'An expression is anything Python can work out to a single value, such as 2 + 3 * 4 or mark >= 40. To predict a result you need two things: what each operator does, and the order in which Python applies them.',
    accent: '#16A34A',
    accentDark: '#117A37',
    visualizer: 'operators-lab',
    sections: [
      {
        id: '4.1',
        number: '4.1',
        title: 'Arithmetic Operators',
        paragraphs: [
          'Python has seven arithmetic operators. Regular division / ALWAYS returns a float (even 8 / 4 gives 2.0). Floor division // rounds down toward negative infinity, and modulo % returns the remainder.',
          'Three everyday % and // tricks show up constantly in exams: n % 2 == 0 tests evenness, n % 10 extracts the last digit, and n // 10 drops the last digit.',
        ],
        table: {
          headers: ['Operator', 'Meaning', 'Example', 'Result'],
          rows: [
            ['+', 'Addition', '7 + 2', '9'],
            ['-', 'Subtraction', '7 - 2', '5'],
            ['*', 'Multiplication', '7 * 2', '14'],
            ['/', 'True division (always float)', '7 / 2', '3.5'],
            ['//', 'Floor division', '7 // 2  and  -7 // 2', '3  and  -4'],
            ['%', 'Remainder (modulo)', '7 % 2', '1'],
            ['**', 'Exponentiation (power)', '2 ** 3', '8'],
          ],
        },
        watchOut:
          'EXTRA: Floor division rounds down toward minus infinity, not toward zero. That is why -7 // 2 is -4, not -3.',
      },
      {
        id: '4.2',
        number: '4.2',
        title: 'Operator Precedence (9 Levels)',
        paragraphs: [
          'When several operators appear in one expression, Python evaluates higher-precedence operators first. Exponentiation ** binds right-to-left (so 2 ** 3 ** 2 is 2 ** 9 = 512), and ** binds tighter than unary minus (so -2 ** 2 is -(2**2) = -4).',
          'Whenever an expression looks busy, add parentheses ( ) to make your intent unmistakable.',
        ],
        table: {
          headers: ['Level', 'Operators', 'Notes'],
          rows: [
            ['1 (highest)', '( )', 'Parentheses first'],
            ['2', '**', 'Right-to-left: 2 ** 3 ** 2 == 512'],
            ['3', '+x, -x', 'Unary sign: -2 ** 2 == -4'],
            ['4', '*, /, //, %', 'Left-to-right'],
            ['5', '+, -', 'Left-to-right'],
            ['6', '==, !=, <, <=, >, >=, in, is', 'Comparisons & membership'],
            ['7', 'not', 'Logical NOT'],
            ['8', 'and', 'Logical AND'],
            ['9 (lowest)', 'or', 'Logical OR'],
          ],
        },
        codeExamples: [
          {
            title: 'Precedence traps in action',
            code: `print("2 + 3 * 4 =", 2 + 3 * 4)
print("2 ** 3 ** 2 =", 2 ** 3 ** 2)
print("-2 ** 2 =", -2 ** 2)
print("(-2) ** 2 =", (-2) ** 2)`,
            output: `2 + 3 * 4 = 14
2 ** 3 ** 2 = 512
-2 ** 2 = -4
(-2) ** 2 = 4`,
            runnable: true,
          },
        ],
      },
      {
        id: '4.3',
        number: '4.3',
        title: 'Augmented Assignment',
        paragraphs: [
          'Instead of writing total = total + mark, you can write total += mark. The same shorthand exists for -=, *=, /=, //=, %= and **=.',
        ],
        codeExamples: [
          {
            title: 'Shorthand updates',
            code: `score = 10
score += 5
score *= 2
score -= 4
print("Final score:", score)`,
            output: `Final score: 26`,
            runnable: true,
          },
        ],
      },
      {
        id: '4.4',
        number: '4.4',
        title: 'Comparison and Chained Comparisons',
        paragraphs: [
          'Comparison operators (==, !=, <, <=, >, >=) always evaluate to True or False. Python uniquely supports chained comparisons like 0 <= mark <= 100, which means 0 <= mark and mark <= 100.',
          'Strings compare lexicographically by character code: uppercase letters come before lowercase letters, so "Zebra" < "apple" is True!',
        ],
        codeExamples: [
          {
            title: 'Chained comparisons and string ordering',
            code: `mark = 85
print("Valid mark?", 0 <= mark <= 100)
print('"Zebra" < "apple":', "Zebra" < "apple")`,
            output: `Valid mark? True
"Zebra" < "apple": True`,
            runnable: true,
          },
        ],
      },
      {
        id: '4.5',
        number: '4.5',
        title: 'Logical Operators and Short-Circuiting',
        paragraphs: [
          'and is True only when both sides are True. or is True when at least one side is True. not flips True to False and False to True.',
          'EXTRA: Python short-circuits and and or. In count != 0 and total / count > 50, if count is 0, Python stops immediately and never divides by zero!',
        ],
        codeExamples: [
          {
            title: 'Safe guard using short-circuiting',
            code: `count = 0
total = 250
# Never crashes because count != 0 is False so the right side is skipped
passed = count != 0 and total / count >= 50
print("Passed:", passed)`,
            output: `Passed: False`,
            runnable: true,
          },
        ],
      },
      {
        id: '4.6',
        number: '4.6',
        title: 'Membership (in), Identity (is), Built-ins and Float Precision',
        isExtra: true,
        paragraphs: [
          'Use in / not in to test membership inside strings, lists, tuples, dicts or sets. Use is ONLY to test against None (value is None), never to compare numbers or strings (use == for equality).',
          'Useful built-ins include abs(), round(), max(), min(), and the math module provides math.sqrt(), math.pi, math.ceil() and math.floor().',
          'EXTRA: Binary floating-point cannot represent 0.1 or 0.2 exactly, so 0.1 + 0.2 evaluates to 0.30000000000000004. Compare floats with abs(a - b) < 1e-9 or math.isclose(a, b).',
        ],
        codeExamples: [
          {
            title: 'Math helpers and floating-point precision',
            code: `import math
print("ceil(4.1):", math.ceil(4.1), "| floor(4.9):", math.floor(4.9))
print("0.1 + 0.2 == 0.3:", 0.1 + 0.2 == 0.3)
print("math.isclose(0.1 + 0.2, 0.3):", math.isclose(0.1 + 0.2, 0.3))`,
            output: `ceil(4.1): 5 | floor(4.9): 4
0.1 + 0.2 == 0.3: False
math.isclose(0.1 + 0.2, 0.3): True`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Using = instead of == in a comparison',
        whatHappens: 'if mark = 50: raises a SyntaxError.',
        fix: 'Single = assigns; double == compares.',
      },
      {
        mistake: 'Assuming 8 / 4 returns an int',
        whatHappens: '8 / 4 returns 2.0 (float), not 2 (int).',
        fix: 'Use // when you specifically want integer floor division.',
      },
      {
        mistake: 'Testing float equality directly with ==',
        whatHappens: '0.1 + 0.2 == 0.3 is unexpectedly False.',
        fix: 'Use math.isclose(a, b) or compare abs(a - b) < 1e-9.',
      },
    ],
    questQuestions: [
      {
        id: 'ch4-q1',
        kind: 'predict',
        marks: 1,
        prompt: 'What is the value of 15 // 4?',
        options: ['3.75', '3', '4', '3.0'],
        correctIndex: 1,
        explanation: 'Floor division // gives the whole-number quotient: 4 fits into 15 three times.',
      },
      {
        id: 'ch4-q2',
        kind: 'predict',
        marks: 1,
        prompt: 'What is the value of 2 + 3 ** 2?',
        options: ['25', '11', '8', '13'],
        correctIndex: 1,
        explanation: '** has higher precedence than +, so 3 ** 2 = 9 first, then 2 + 9 = 11.',
      },
      {
        id: 'ch4-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'If x = 15, what does 10 <= x <= 20 evaluate to?',
        options: ['True', 'False', '15', 'SyntaxError'],
        correctIndex: 0,
        explanation: 'Chained comparisons check both 10 <= 15 (True) and 15 <= 20 (True), returning True.',
      },
      {
        id: 'ch4-q4',
        kind: 'predict',
        marks: 1,
        prompt: 'After running n = 10 followed by n -= 3, what is n?',
        options: ['13', '7', '-7', '3'],
        correctIndex: 1,
        explanation: 'n -= 3 is shorthand for n = n - 3, so 10 - 3 = 7.',
      },
      {
        id: 'ch4-q5',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does type(8 / 4) return?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'bool'>"],
        correctIndex: 1,
        explanation: 'True division / always returns a float, even when there is no remainder (2.0).',
      },
      {
        id: 'ch4-q6',
        kind: 'predict',
        marks: 2,
        prompt: 'What is the value of 2 + 10 % 4 * 2?',
        options: ['6', '8', '4', '0'],
        correctIndex: 0,
        explanation: '% and * share level 4 left-to-right: 10 % 4 = 2, then 2 * 2 = 4, then 2 + 4 = 6.',
      },
    ],
    codeExercises: [
      {
        id: 'ch4-ex1',
        number: 'Q14',
        stars: 2,
        marks: 4,
        title: 'Sum of Digits of a 3-Digit Number',
        prompt: 'Read a 3-digit integer (like 472) and compute the sum of its digits (4 + 7 + 2 = 13) using only // and %.',
        starterCode: `n = int(input("Enter a 3-digit number: "))
# Extract hundreds, tens and units with // and %
`,
        sampleInputs: ['472'],
        solutionCode: `n = int(input("Enter a 3-digit number: "))
hundreds = n // 100
tens = (n // 10) % 10
units = n % 10
print("Digit sum:", hundreds + tens + units)`,
        expectedOutput: `Enter a 3-digit number: 472
Digit sum: 13`,
        markScheme: '1m hundreds, 1m tens, 1m units, 1m sum output.',
      },
      {
        id: 'ch4-ex2',
        number: 'Q16',
        stars: 2,
        marks: 5,
        title: 'Sri Lankan Rupee ATM Note Breakdown',
        prompt:
          'Given an amount in Rupees (e.g. 3850), output how many Rs. 1000, Rs. 500 and Rs. 100 notes are dispensed and the remaining balance.',
        starterCode: `amount = int(input("Amount (Rs.): "))
# Break down into 1000, 500, 100 notes and remainder
`,
        sampleInputs: ['3850'],
        solutionCode: `amount = int(input("Amount (Rs.): "))
n1000 = amount // 1000
rem = amount % 1000
n500 = rem // 500
rem %= 500
n100 = rem // 100
left = rem % 100
print(f"Rs.1000 x {n1000}, Rs.500 x {n500}, Rs.100 x {n100}, Left: Rs.{left}")`,
        expectedOutput: `Amount (Rs.): 3850
Rs.1000 x 3, Rs.500 x 1, Rs.100 x 3, Left: Rs.50`,
        markScheme: '1m each denomination using // and updating remainder with %, 1m clear formatted line.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 5: SELECTION: IF, ELIF AND ELSE
  // =========================================================================
  {
    id: 5,
    worldId: 'part-2',
    title: 'Selection: if, elif and else',
    shortTitle: 'Selection',
    bookQuestions: 20,
    bookMarks: 56,
    covers: [
      'if, if-else, if-elif-else ladders',
      'Branch order & separate-if bug',
      'Nested if vs logical and',
      'Combining conditions safely',
      'Input validation with isdigit()',
      'Conditional expressions & pass',
    ],
    bigIdea:
      'Selection lets a program make decisions. Python checks a condition; if it is True, one block runs, otherwise another block (or nothing) runs. The colon and the indentation mark exactly which statements belong to each branch.',
    accent: '#16A34A',
    accentDark: '#117A37',
    sections: [
      {
        id: '5.1',
        number: '5.1',
        title: 'if, if-else and if-elif-else',
        paragraphs: [
          'An if statement runs its indented block only when the condition is True. Adding else handles the alternative case. When there are three or more mutually exclusive cases, chain them with elif.',
          'Python checks an if-elif-else ladder from top to bottom and stops at the VERY FIRST branch that is True. For numerical grades, always order boundaries from highest to lowest (or lowest to highest).',
        ],
        codeExamples: [
          {
            title: 'Grade classifier with top-to-bottom boundaries',
            code: `mark = int(input("Enter mark (0-100): "))

if mark < 0 or mark > 100:
    print("Invalid mark")
elif mark >= 70:
    print("Grade: A (First)")
elif mark >= 60:
    print("Grade: B")
elif mark >= 50:
    print("Grade: C")
elif mark >= 40:
    print("Grade: D (Pass)")
else:
    print("Grade: F (Fail)")`,
            stdinSample: ['74'],
            output: `Enter mark (0-100): 74
Grade: A (First)`,
            runnable: true,
          },
        ],
        watchOut:
          'Never replace elif with separate if statements for mutually exclusive ranges! With separate ifs, mark = 85 would match >= 70, >= 60, >= 50 AND >= 40, printing four grades.',
      },
      {
        id: '5.2',
        number: '5.2',
        title: 'Nested if vs Logical and',
        paragraphs: [
          'You can place one if inside another (nested selection), especially when the second question only makes sense if the first succeeded. When both tests happen together, combining them with and keeps indentation flat and readable.',
        ],
        codeExamples: [
          {
            title: 'Flattening nested checks with and',
            code: `age = 20
has_id = True

if age >= 18 and has_id:
    print("Entry granted")
else:
    print("Entry denied")`,
            output: `Entry granted`,
            runnable: true,
          },
        ],
      },
      {
        id: '5.3',
        number: '5.3',
        title: 'The Classic "or" Condition Trap',
        paragraphs: [
          'Beginners often write if day == "Sat" or "Sun": thinking Python checks day against both strings. Python actually reads (day == "Sat") or ("Sun"). Since "Sun" is a non-empty string, it is ALWAYS True!',
          'Always repeat the variable on each side (day == "Sat" or day == "Sun"), or even cleaner, check membership: day in ("Sat", "Sun").',
        ],
        codeExamples: [
          {
            title: 'Correct weekend test',
            code: `day = "Mon"
# Right way:
if day in ("Sat", "Sun"):
    print("Weekend")
else:
    print("Weekday")`,
            output: `Weekday`,
            runnable: true,
          },
        ],
      },
      {
        id: '5.4',
        number: '5.4',
        title: 'Validating Text Input with isdigit(), Ternary Expressions and pass',
        isExtra: true,
        paragraphs: [
          'Before calling int(raw), raw.isdigit() checks whether every character is a digit 0 to 9 (no spaces, signs or decimals). That prevents crashes on non-numeric input like "abc".',
          'EXTRA: A conditional expression picks between two values on one line: status = "Pass" if mark >= 40 else "Fail". The pass keyword is a legal empty placeholder while you draft a branch.',
        ],
        codeExamples: [
          {
            title: 'isdigit() guard and ternary expression',
            code: `raw = input("Enter whole number mark: ")
if raw.isdigit():
    mark = int(raw)
    status = "Pass" if mark >= 40 else "Fail"
    print(f"Mark {mark}: {status}")
else:
    print("Digits only please!")`,
            stdinSample: ['62'],
            output: `Enter whole number mark: 62
Mark 62: Pass`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing if day == "Sat" or "Sun":',
        whatHappens: 'Always enters the if block even for "Mon", because "Sun" is truthy.',
        fix: 'Write if day == "Sat" or day == "Sun": or if day in ("Sat", "Sun"):.',
      },
      {
        mistake: 'Using separate if blocks instead of elif for grades',
        whatHappens: 'High marks trigger multiple lower branches too.',
        fix: 'Chain mutually exclusive conditions with if / elif / else.',
      },
      {
        mistake: 'Putting lowest threshold first in an elif chain',
        whatHappens: 'If mark >= 40 comes before mark >= 70, a score of 95 gets Grade D!',
        fix: 'Order thresholds strictly from highest to lowest.',
      },
    ],
    questQuestions: [
      {
        id: 'ch5-q1',
        kind: 'mcq',
        marks: 1,
        prompt: 'In an if-elif-elif-else ladder, how many branches can execute on one run?',
        options: ['Zero or more', 'Exactly one', 'At least two', 'All that are True'],
        correctIndex: 1,
        explanation: 'Because an else catch-all is present and elif stops at the first match, exactly one branch always runs.',
      },
      {
        id: 'ch5-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which condition correctly checks whether mark is between 50 and 59 inclusive?',
        options: ['50 < mark < 59', '50 <= mark <= 59', 'mark >= 50 or mark <= 59', 'mark == 50..59'],
        correctIndex: 1,
        explanation: '50 <= mark <= 59 includes both boundary values 50 and 59.',
      },
      {
        id: 'ch5-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'What does the pass statement do inside an if branch?',
        options: ['Skips the rest of the program', 'Exits a loop', 'Does nothing (acts as a placeholder)', 'Returns True'],
        correctIndex: 2,
        explanation: 'pass is a no-op placeholder so an empty indented block does not trigger an IndentationError.',
      },
      {
        id: 'ch5-q4',
        kind: 'predict',
        marks: 1,
        prompt: 'What does "abc".isdigit() evaluate to?',
        options: ['True', 'False', 'None', 'ValueError'],
        correctIndex: 1,
        explanation: 'isdigit() returns True only if the string is non-empty and every character is a digit.',
      },
      {
        id: 'ch5-q5',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print?',
        code: `x = 7
if x > 5:
    print("a", end="")
if x > 6:
    print("b", end="")
else:
    print("c", end="")`,
        options: ['a', 'ab', 'abc', 'b'],
        correctIndex: 1,
        explanation: 'These are two separate if statements! Both x > 5 and x > 6 are True, so it prints "a" then "b" -> "ab".',
      },
      {
        id: 'ch5-q6',
        kind: 'fix',
        marks: 2,
        prompt: 'Which condition accurately tests if year y is a leap year?',
        options: [
          'y % 4 == 0',
          '(y % 4 == 0 and y % 100 != 0) or y % 400 == 0',
          'y % 4 == 0 or y % 400 == 0',
          'y % 4 == 0 and y % 100 == 0',
        ],
        correctIndex: 1,
        explanation: 'Century years like 1900 are NOT leap years unless divisible by 400 (like 2000).',
      },
    ],
    codeExercises: [
      {
        id: 'ch5-ex1',
        number: 'Q17',
        stars: 2,
        marks: 5,
        title: 'Leap Year Checker',
        prompt:
          'Ask the user for a year and print "Leap year" or "Not a leap year". Remember: divisible by 4, except centuries unless divisible by 400.',
        starterCode: `year = int(input("Enter year: "))
# Check leap year rule
`,
        sampleInputs: ['2024'],
        solutionCode: `year = int(input("Enter year: "))
if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print(f"{year} is a Leap year")
else:
    print(f"{year} is Not a leap year")`,
        expectedOutput: `Enter year: 2024
2024 is a Leap year`,
        markScheme: '1m input, 3m complete leap year boolean expression, 1m both branches printed.',
      },
      {
        id: 'ch5-ex2',
        number: 'Q18',
        stars: 3,
        marks: 6,
        title: 'Colombo Cinema Ticket Pricer',
        prompt:
          'Prices: under 12 = Rs. 400; 60 or over = Rs. 600; everyone else = Rs. 900. If a customer aged 12 to 25 is a student ("y"), give Rs. 200 off.',
        starterCode: `age = int(input("Age: "))
student = input("Student (y/n)? ").strip().lower()
# Compute ticket price
`,
        sampleInputs: ['20', 'y'],
        solutionCode: `age = int(input("Age: "))
student = input("Student (y/n)? ").strip().lower()

if age < 12:
    price = 400
elif age >= 60:
    price = 600
else:
    price = 900
    if 12 <= age <= 25 and student == "y":
        price -= 200

print(f"Ticket price: Rs. {price}")`,
        expectedOutput: `Age: 20
Student (y/n)? y
Ticket price: Rs. 700`,
        markScheme: '2m age tiers, 2m student discount only for 12..25, 2m accurate Rs. output.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 6: LOOPS: WHILE AND FOR
  // =========================================================================
  {
    id: 6,
    worldId: 'part-2',
    title: 'Loops: while and for',
    shortTitle: 'Loops',
    bookQuestions: 24,
    bookMarks: 69,
    covers: [
      'while loops (initialise, test, update)',
      'for loops & range(start, stop, step)',
      'Counters & accumulators',
      'Sentinel loops & priming read',
      'Validation loops',
      'break, continue, while True & nested loops',
    ],
    bigIdea:
      'A loop repeats a block of code. A while loop repeats as long as a condition is True, so use it when you do not know how many times it will run. A for loop repeats once for each item in a sequence, so use it when you do.',
    accent: '#16A34A',
    accentDark: '#117A37',
    visualizer: 'loop-range',
    sections: [
      {
        id: '6.1',
        number: '6.1',
        title: 'while Loops (Pre-Test)',
        paragraphs: [
          'Every working while loop needs three parts: Initialise the control variable before the loop, Test it in the while header, and Update it inside the body. Forget the update and you get an infinite loop.',
          'Because the condition is tested BEFORE every iteration, a while loop can run zero times if the condition starts out False.',
        ],
        codeExamples: [
          {
            title: 'Countdown with while',
            code: `count = 5          # 1. Initialise
while count > 0:   # 2. Test
    print(count, end=" ")
    count -= 1     # 3. Update
print("Go!")`,
            output: `5 4 3 2 1 Go!`,
            runnable: true,
          },
        ],
      },
      {
        id: '6.2',
        number: '6.2',
        title: 'for Loops and range()',
        paragraphs: [
          'for iterates directly over any sequence (string, list, range). range(stop) generates 0 up to stop - 1. range(start, stop, step) starts at start, moves by step, and ALWAYS stops strictly before stop.',
          'Use a negative step such as range(10, 0, -1) to count downwards from 10 to 1.',
        ],
        codeExamples: [
          {
            title: 'Three forms of range()',
            code: `print("range(5):", list(range(5)))
print("range(2, 11, 3):", list(range(2, 11, 3)))
print("range(5, 0, -1):", list(range(5, 0, -1)))`,
            output: `range(5): [0, 1, 2, 3, 4]
range(2, 11, 3): [2, 5, 8]
range(5, 0, -1): [5, 4, 3, 2, 1]`,
            runnable: true,
          },
        ],
      },
      {
        id: '6.3',
        number: '6.3',
        title: 'Counters, Accumulators, Sentinels and Validation Loops',
        paragraphs: [
          'A counter increases by 1 each time an event occurs (count += 1). An accumulator keeps a running total (total += value). Always initialise both to 0 BEFORE the loop starts.',
          'A sentinel loop keeps asking for data until a special stop value (such as -1) is entered. A validation loop repeats while input is invalid until the user enters a legal value.',
        ],
        codeExamples: [
          {
            title: 'Sentinel loop with priming read',
            code: `total = 0
count = 0
mark = int(input("Mark (-1 to stop): "))

while mark != -1:
    total += mark
    count += 1
    mark = int(input("Mark (-1 to stop): "))

if count > 0:
    print(f"Count: {count}, Average: {total / count:.1f}")
else:
    print("No marks entered")`,
            stdinSample: ['72', '85', '68', '-1'],
            output: `Mark (-1 to stop): 72
Mark (-1 to stop): 85
Mark (-1 to stop): 68
Mark (-1 to stop): -1
Count: 3, Average: 75.0`,
            runnable: true,
          },
        ],
      },
      {
        id: '6.4',
        number: '6.4',
        title: 'break, continue, Nested Loops and Choosing for vs while',
        paragraphs: [
          'break exits the nearest enclosing loop immediately. continue skips the rest of the current iteration and jumps straight to the next check. Nested loops put one loop inside another, ideal for grids and patterns.',
          'EXTRA: A loop can have an else clause that runs ONLY if the loop finished normally without hitting break.',
        ],
        codeExamples: [
          {
            title: 'Nested star triangle and prime check with break',
            code: `for row in range(1, 5):
    print("*" * row)

n = 91
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        print(f"{n} is divisible by {d} (not prime)")
        break
else:
    print(f"{n} is prime")`,
            output: `*
**
***
****
91 is divisible by 7 (not prime)`,
            runnable: true,
          },
        ],
      },
    ],
    commonMistakes: [
      {
        mistake: 'Resetting total = 0 or count = 0 INSIDE the loop',
        whatHappens: 'Every iteration wipes out the previous total, leaving only the last item.',
        fix: 'Initialise accumulators and counters once BEFORE the loop.',
      },
      {
        mistake: 'Off-by-one stop value in range(1, 10)',
        whatHappens: 'Stops at 9 instead of 10 because range excludes its stop value.',
        fix: 'Write range(1, 11) to include 10.',
      },
      {
        mistake: 'Forgetting to update the loop variable inside while',
        whatHappens: 'Creates an infinite loop that hangs the program.',
        fix: 'Ensure every path inside while moves the variable closer to ending the condition.',
      },
    ],
    questQuestions: [
      {
        id: 'ch6-q1',
        kind: 'predict',
        marks: 1,
        prompt: 'What numbers does range(2, 11, 3) produce?',
        options: ['2, 5, 8, 11', '2, 5, 8', '3, 6, 9', '2, 4, 6, 8, 10'],
        correctIndex: 1,
        explanation: 'Starting at 2 and stepping by 3 gives 2, 5, 8. Next would be 11, which is excluded.',
      },
      {
        id: 'ch6-q2',
        kind: 'mcq',
        marks: 1,
        prompt: 'How many times does for i in range(10): run?',
        options: ['9', '10', '11', '0'],
        correctIndex: 1,
        explanation: 'range(10) produces 0, 1, 2, 3, 4, 5, 6, 7, 8, 9: exactly 10 iterations.',
      },
      {
        id: 'ch6-q3',
        kind: 'mcq',
        marks: 1,
        prompt: 'When is a while loop condition checked?',
        options: ['Only once at the start', 'After each repetition', 'Before every repetition', 'Only when break runs'],
        correctIndex: 2,
        explanation: 'Python while is a pre-test loop: it checks its condition before entering every single pass.',
      },
      {
        id: 'ch6-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which range prints 10 down to 1 inclusive?',
        options: ['range(10, 1, -1)', 'range(10, 0, -1)', 'range(1, 10, -1)', 'range(10, -1, -1)'],
        correctIndex: 1,
        explanation: 'With step -1, stopping at 0 stops just before 0, ending at 1.',
      },
      {
        id: 'ch6-q5',
        kind: 'trace',
        marks: 3,
        prompt: 'Trace this loop (Book Ch 6 Q15). What does it print?',
        code: `x = 1
y = 0
while x < 20:
    y += x
    x *= 3
print(x, y)`,
        options: ['9 13', '27 13', '27 40', '20 13'],
        correctIndex: 1,
        explanation: 'Pass 1: y=1, x=3. Pass 2: y=4, x=9. Pass 3: y=13, x=27. Now 27 < 20 is False -> prints 27 13.',
      },
      {
        id: 'ch6-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'What is the difference between break and continue?',
        options: [
          'break skips one turn; continue exits the loop',
          'break exits the loop immediately; continue skips to the next iteration',
          'Both exit the whole program',
          'continue only works in while loops',
        ],
        correctIndex: 1,
        explanation: 'break terminates the loop completely; continue skips only the remainder of the current pass.',
      },
    ],
    codeExercises: [
      {
        id: 'ch6-ex1',
        number: 'Q22',
        stars: 2,
        marks: 5,
        title: 'Reverse the Digits of an Integer',
        prompt: 'Read a positive integer (e.g. 4071) and build its reversed integer (1704) using a while loop with % 10 and // 10.',
        starterCode: `n = int(input("Positive integer: "))
rev = 0
# Use a while loop to reverse the digits
`,
        sampleInputs: ['4071'],
        solutionCode: `n = int(input("Positive integer: "))
rev = 0
while n > 0:
    digit = n % 10
    rev = rev * 10 + digit
    n //= 10
print("Reversed:", rev)`,
        expectedOutput: `Positive integer: 4071
Reversed: 1704`,
        markScheme: '1m init rev=0, 1m while n > 0, 1m n % 10, 1m rev = rev * 10 + digit, 1m n //= 10.',
      },
      {
        id: 'ch6-ex2',
        number: 'Q23',
        stars: 2,
        marks: 5,
        title: 'Prime Number Checker',
        prompt: 'Ask for an integer n >= 2 and print whether it is prime or composite (test with 91, which is 7 x 13).',
        starterCode: `n = int(input("Enter integer >= 2: "))
# Test divisors from 2 up to sqrt(n)
`,
        sampleInputs: ['91'],
        solutionCode: `n = int(input("Enter integer >= 2: "))
is_prime = True
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        is_prime = False
        print(f"{n} is NOT prime (divisible by {d})")
        break
if is_prime:
    print(f"{n} is PRIME")`,
        expectedOutput: `Enter integer >= 2: 91
91 is NOT prime (divisible by 7)`,
        markScheme: '1m flag init, 2m loop checking n % d == 0 with break, 2m accurate output for prime & composite.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 7: STRINGS
  // =========================================================================
  {
    id: 7,
    worldId: 'part-2',
    title: 'Strings',
    shortTitle: 'Strings',
    bookQuestions: 17,
    bookMarks: 52,
    covers: [
      '0-based & negative indexing',
      'Slicing s[start:stop:step]',
      'Immutability (new strings)',
      'Looping & in membership',
      'Essential string methods & split/join',
      'ASCII codes: ord() & chr()',
    ],
    bigIdea:
      'A string is an ordered sequence of characters. Each character has a position, called its index, starting from 0. You can read characters and slices, but you can never change a string in place: every method that seems to change a string actually returns a new one.',
    accent: '#16A34A',
    accentDark: '#117A37',
    visualizer: 'string-slicer',
    sections: [
      {
        id: '7.1',
        number: '7.1',
        title: 'Indexing (Positive and Negative)',
        paragraphs: [
          'Every character in a string has two indices: a positive index counting from the left starting at 0, and a negative index counting from the right starting at -1 (the last character).',
          'Accessing an index past either end raises an IndexError. len(s) returns the number of characters.',
        ],
        table: {
          headers: ['Character', 'P', 'Y', 'T', 'H', 'O', 'N'],
          rows: [
            ['Positive index', '0', '1', '2', '3', '4', '5'],
            ['Negative index', '-6', '-5', '-4', '-3', '-2', '-1'],
          ],
        },
      },
      {
        id: '7.2',
        number: '7.2',
        title: 'Slicing s[start:stop:step]',
        paragraphs: [
          'A slice extracts a substring from start up to (but not including) stop, moving by step. Omitting start defaults to 0; omitting stop goes to the end. Unlike indexing, slicing NEVER raises an IndexError if bounds go past the end.',
          's[::-1] is the standard Python idiom to reverse a string.',
        ],
        codeExamples: [
          {
            title: 'Slicing patterns',
            code: `word = "COMPUTER"
print("word[0:4]  ->", word[0:4])
print("word[2:5]  ->", word[2:5])
print("word[-3:]  ->", word[-3:])
print("word[::2]  ->", word[::2])
print("word[::-1] ->", word[::-1])`,
            output: `word[0:4]  -> COMP
word[2:5]  -> MPU
word[-3:]  -> TER
word[::2]  -> CMUE
word[::-1] -> RETUPMOC`,
            runnable: true,
          },
        ],
      },
      {
        id: '7.3',
        number: '7.3',
        title: 'Immutability and String Methods',
        paragraphs: [
          'Strings are immutable: attempting s[0] = "J" raises a TypeError. Calling s.upper() does NOT modify s; it returns a brand-new uppercase string, so you must store the return value (s = s.upper()).',
          'split() turns a string into a list of words; sep.join(list) stitches a list of strings back into one string.',
        ],
        table: {
          headers: ['Method', 'What it returns'],
          rows: [
            ['.upper() / .lower() / .title()', 'Case-converted copy of the string'],
            ['.strip()', 'Copy with leading & trailing whitespace removed'],
            ['.replace(old, new)', 'Copy with every old substring replaced by new'],
            ['.find(sub)', 'First index of sub, or -1 if not found (safe!)'],
            ['.count(sub)', 'Number of non-overlapping occurrences of sub'],
            ['.startswith(p) / .endswith(s)', 'True/False prefix or suffix test'],
            ['.split(sep)', 'List of pieces split on sep (whitespace by default)'],
            ['sep.join(items)', 'Single string joining string items with sep'],
          ],
        },
        codeExamples: [
          {
            title: 'Cleaning text, split and join',
            code: `raw = "  Ada King Lovelace  "
words = raw.strip().split()
initials = ".".join(w[0].upper() for w in words) + "."
print("Words:", words)
print("Initials:", initials)`,
            output: `Words: ['Ada', 'King', 'Lovelace']
Initials: A.K.L.`,
            runnable: true,
          },
        ],
      },
      {
        id: '7.4',
        number: '7.4',
        title: 'Character Codes: ord() and chr()',
        isExtra: true,
        paragraphs: [
          'EXTRA: Computers store characters as integer codes. ord(ch) returns the Unicode/ASCII number of a single character ("A" is 65, "Z" is 90, "a" is 97, "z" is 122). chr(code) turns a code back into its character.',
          'Caesar ciphers shift letters using (ord(ch) - 65 + shift) % 26 + 65 so Z wraps neatly back around to A.',
        ],
        codeExamples: [
          {
            title: 'Caesar cipher with ord() and chr()',
            code: `text = "HELLO, WORLD"
shift = 3
result = ""
for ch in text:
    if "A" <= ch <= "Z":
        result += chr((ord(ch) - 65 + shift) % 26 + 65)
    else:
        result += ch
print(result)`,
            output: `KHOOR, ZRUOG`,
            runnable: true,
          },
        ],
      },
      {
        "id": "7.5",
        "number": "7.5",
        "title": "String Methods: upper, strip, replace, find, split and join",
        "paragraphs": [
          "A method is a function that belongs to a value, and you call it with a dot: name.upper(). None of the string methods change the original string. They return a NEW string, a number or a Boolean, because strings are immutable.",
          "Calls can be chained, as in name.strip().title(), because each method returns a new string. split() with no argument splits on any run of spaces. index(sub) is like find(sub) but raises ValueError instead of returning -1."
        ],
        "table": {
          "headers": [
            "Method",
            "Example",
            "Result"
          ],
          "rows": [
            [
              "upper(), lower()",
              "\"Hi\".upper()",
              "'HI'"
            ],
            [
              "title(), capitalize()",
              "\"ada lovelace\".title()",
              "'Ada Lovelace'"
            ],
            [
              "strip()",
              "\" hi \".strip()",
              "'hi'"
            ],
            [
              "replace(old, new)",
              "\"2026-12-08\".replace(\"-\", \"/\")",
              "'2026/12/08'"
            ],
            [
              "find(sub)",
              "\"banana\".find(\"n\")",
              "2, or -1 if not found"
            ],
            [
              "count(sub)",
              "\"banana\".count(\"a\")",
              "3"
            ],
            [
              "startswith(), endswith()",
              "\"report.pdf\".endswith(\".pdf\")",
              "True"
            ],
            [
              "isdigit(), isalpha(), isalnum()",
              "\"2026\".isdigit()",
              "True"
            ],
            [
              "isupper(), islower()",
              "\"ABC\".isupper()",
              "True"
            ],
            [
              "split(sep)",
              "\"a,b,c\".split(\",\")",
              "['a', 'b', 'c']"
            ],
            [
              "sep.join(list)",
              "\"-\".join([\"a\", \"b\", \"c\"])",
              "'a-b-c'"
            ]
          ]
        },
        "codeExamples": [
          {
            "title": "Methods return new strings; the original never changes",
            "code": "name = \" nadiw \"\nprint(repr(name.strip().title()))\nprint(repr(name))\nprint(\"the quick brown fox\".split())\nprint(\" \".join([\"Python\", \"is\", \"fun\"]))\nprint(\"banana\".find(\"n\"), \"banana\".count(\"a\"))",
            "runnable": true,
            "output": "'Nadiw'\n' nadiw '\n['the', 'quick', 'brown', 'fox']\nPython is fun\n2 3"
          }
        ],
        "watchOut": "name.upper() on its own line does nothing useful: the new string is thrown away. Write name = name.upper() to keep it."
      },
    ],
    commonMistakes: [
      {
        mistake: 'Calling s.upper() without assigning the result',
        whatHappens: 'Strings are immutable, so s stays unchanged.',
        fix: 'Store the new string: s = s.upper().',
      },
      {
        mistake: 'Trying s[0] = "A" to edit a character in place',
        whatHappens: 'Raises TypeError: str object does not support item assignment.',
        fix: 'Build a new string with slicing: s = "A" + s[1:].',
      },
      {
        mistake: 'Using .index() instead of .find() when the substring might be missing',
        whatHappens: '.index() crashes with ValueError; .find() safely returns -1.',
        fix: 'Prefer .find() or check sub in s first.',
      },
    ],
    questQuestions: [
      {
        id: 'ch7-q1',
        kind: 'predict',
        marks: 1,
        prompt: 'What is "COMPUTER"[-3]?',
        options: ['"U"', '"T"', '"E"', '"R"'],
        correctIndex: 1,
        explanation: 'Counting from the right: R=-1, E=-2, T=-3.',
      },
      {
        id: 'ch7-q2',
        kind: 'predict',
        marks: 1,
        prompt: 'What is "COMPUTER"[2:5]?',
        options: ['"OMPU"', '"MPU"', '"MPUT"', '"COM"'],
        correctIndex: 1,
        explanation: 'Indices 2, 3, 4 are M, P, U (stop index 5 is excluded).',
      },
      {
        id: 'ch7-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'What does "Hello".find("z") return?',
        options: ['0', 'False', '-1', 'ValueError'],
        correctIndex: 2,
        explanation: 'find() returns -1 whenever the substring is not present.',
      },
      {
        id: 'ch7-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which expression reverses a string s?',
        options: ['s.reverse()', 's[::-1]', 's[-1:0]', 's[0:-1]'],
        correctIndex: 1,
        explanation: 'A step of -1 with omitted start and stop walks the entire string backwards.',
      },
      {
        id: 'ch7-q5',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print?',
        code: `s = "python"
s.upper()
print(s)`,
        options: ['PYTHON', 'python', 'Python', 'None'],
        correctIndex: 1,
        explanation: 's.upper() returns a new string that was discarded; s itself is immutable and stays "python".',
      },
      {
        id: 'ch7-q6',
        kind: 'predict',
        marks: 1,
        prompt: 'What does "-".join(["P", "m", "c", "f"]) evaluate to?',
        options: ['"Pmcf"', '"P-m-c-f"', '"-P-m-c-f-"', '["P-m-c-f"]'],
        correctIndex: 1,
        explanation: 'join() places the separator "-" strictly between adjacent items.',
      },
    ],
    codeExercises: [
      {
        id: 'ch7-ex1',
        number: 'Q14',
        stars: 2,
        marks: 4,
        title: 'Case-Insensitive Palindrome Checker',
        prompt: 'Read a word (e.g. Racecar) and check if it reads the same forwards and backwards, ignoring case and spaces.',
        starterCode: `word = input("Word: ")
# Clean and test palindrome
`,
        sampleInputs: ['Racecar'],
        solutionCode: `word = input("Word: ")
clean = word.strip().lower()
if clean == clean[::-1]:
    print(f"{word} is a palindrome!")
else:
    print(f"{word} is NOT a palindrome.")`,
        expectedOutput: `Word: Racecar
Racecar is a palindrome!`,
        markScheme: '1m strip/lower, 2m compare with reversed slice [::-1], 1m both messages.',
      },
      {
        id: 'ch7-ex2',
        number: 'Q16',
        stars: 2,
        marks: 5,
        title: 'Password Strength Checker',
        prompt:
          'Check if a password has length >= 8, at least one uppercase letter, one lowercase letter, and one digit. Report Strong or Weak.',
        starterCode: `pw = input("Password: ")
# Check length, upper, lower, digit
`,
        sampleInputs: ['Python2026'],
        solutionCode: `pw = input("Password: ")
has_upper = any(c.isupper() for c in pw)
has_lower = any(c.islower() for c in pw)
has_digit = any(c.isdigit() for c in pw)

if len(pw) >= 8 and has_upper and has_lower and has_digit:
    print("Strong password")
else:
    print("Weak password")`,
        expectedOutput: `Password: Python2026
Strong password`,
        markScheme: '1m length check, 3m character checks, 1m combined condition and output.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 8: LISTS
  // =========================================================================
  {
    id: 8,
    worldId: 'part-2',
    title: 'Lists',
    shortTitle: 'Lists',
    bookQuestions: 19,
    bookMarks: 60,
    covers: [
      'Creating, indexing & slicing lists',
      'Mutating: append, insert, extend, remove, pop, del',
      'sort() returns None vs sorted()',
      'Looping, enumerate() & filtering',
      'Aliasing (b = a) vs copying (a.copy())',
      '2D lists & list comprehensions',
    ],
    bigIdea:
      'A list stores many values under one name, in order. Like a string it is indexed from 0, but unlike a string it is mutable: you can change, add and remove items in place. Most programs that handle "many marks" or "many students" are built on lists.',
    accent: '#16A34A',
    accentDark: '#117A37',
    visualizer: 'list-aliasing',
    sections: [
      {
        id: '8.1',
        number: '8.1',
        title: 'Creating, Indexing and Mutating Lists',
        paragraphs: [
          'Lists use square brackets [ ] and support the same 0-based indexing and slicing as strings. Unlike strings, you can assign directly to an index (marks[0] = 90) or call methods that mutate the list in place.',
          'Know the crucial difference between append(x) (adds one item at the end), extend(iterable) (appends every element), remove(val) (deletes first matching value), and pop(i) (removes AND returns item at index i, defaulting to the last item).',
        ],
        table: {
          headers: ['Method', 'Action', 'Return value'],
          rows: [
            ['a.append(x)', 'Add x to end', 'None'],
            ['a.insert(i, x)', 'Insert x before index i', 'None'],
            ['a.extend(b)', 'Append every item of b', 'None'],
            ['a.remove(val)', 'Remove first item == val (ValueError if absent)', 'None'],
            ['a.pop(i)', 'Remove item at i (default last)', 'The removed item'],
            ['a.sort()', 'Sort list IN PLACE', 'None!'],
            ['sorted(a)', 'Build a NEW sorted list (original untouched)', 'New sorted list'],
          ],
        },
        watchOut:
          'Never write marks = marks.sort() or marks = marks.append(50)! Both methods mutate the list in place and return None, which overwrites your variable with None.',
      },
      {
        id: '8.2',
        number: '8.2',
        title: 'Aliasing vs Copying',
        paragraphs: [
          'Writing b = a does NOT copy the list. Both names point to the exact same list object in memory, so b.append(99) changes a as well! This is called aliasing.',
          'To make an independent shallow copy, use a.copy(), list(a), or a[:]. Try the interactive Memory Aliasing Lab below to watch this live.',
        ],
        codeExamples: [
          {
            title: 'Aliasing vs independent copy',
            code: `a = [10, 20, 30]
alias = a           # same list object!
clone = a.copy()    # separate copy

alias.append(99)
clone.append(55)
print("a:    ", a)
print("alias:", alias)
print("clone:", clone)`,
            output: `a:     [10, 20, 30, 99]
alias: [10, 20, 30, 99]
clone: [10, 20, 30, 55]`,
            runnable: true,
          },
        ],
      },
      {
        id: '8.3',
        number: '8.3',
        title: '2D Lists, enumerate() and List Comprehensions',
        isExtra: true,
        paragraphs: [
          'A 2D list is a list of lists (a table of rows). Access cell (row, col) with table[row][col]. len(table) gives the number of rows.',
          'EXTRA: enumerate(items, start=1) yields (index, value) pairs while looping. List comprehensions build filtered or transformed lists cleanly in one line: passes = [m for m in marks if m >= 40].',
        ],
        codeExamples: [
          {
            title: '2D list, enumerate and comprehension',
            code: `grid = [[10, 20], [30, 40], [50, 60]]
print("Rows:", len(grid), "| Cell [1][0]:", grid[1][0])

marks = [35, 72, 48, 29, 88]
passes = [m for m in marks if m >= 40]
print("Passing marks:", passes)
for rank, m in enumerate(sorted(passes, reverse=True), start=1):
    print(f"#{rank}: {m}")`,
            output: `Rows: 3 | Cell [1][0]: 30
Passing marks: [72, 48, 88]
#1: 88
#2: 72
#3: 48`,
            runnable: true,
          },
        ],
      },
      {
        "id": "8.4",
        "number": "8.4",
        "title": "Searching, Counting and Statistics",
        "paragraphs": [
          "in tells you whether a value is in a list, index() gives the position of its first occurrence, and count() says how many times it appears.",
          "sum(), min() and max() work on any list of numbers, and the average is sum(list) / len(list)."
        ],
        "codeExamples": [
          {
            "title": "Search, count and summarise a list of marks",
            "code": "marks = [72, 58, 91, 40, 58]\nprint(91 in marks, marks.index(58), marks.count(58))\nprint(sum(marks), min(marks), max(marks))\nprint(sum(marks) / len(marks))",
            "runnable": true,
            "output": "True 1 2\n319 40 91\n63.8"
          }
        ],
        "watchOut": "marks.index(99) raises ValueError when 99 is not in the list. Check with 99 in marks first."
      },
      {
        "id": "8.5",
        "number": "8.5",
        "title": "Sorting: list.sort() vs sorted()",
        "paragraphs": [
          "list.sort() sorts the list IN PLACE and returns None. sorted(list) returns a NEW sorted list and leaves the original alone. Both accept reverse=True.",
          "key= tells Python what to compare: sorted(names, key=str.lower) ignores capital letters. list.reverse() reverses a list in place."
        ],
        "codeExamples": [
          {
            "title": "sorted() makes a copy, sort() changes the list",
            "code": "marks = [72, 58, 91, 40]\nranked = sorted(marks, reverse=True)\nprint(ranked, marks)\nmarks.sort()\nprint(marks)\nnames = [\"bob\", \"Ann\", \"carl\"]\nprint(sorted(names), sorted(names, key=str.lower))",
            "runnable": true,
            "output": "[91, 72, 58, 40] [72, 58, 91, 40]\n[40, 58, 72, 91]\n['Ann', 'bob', 'carl'] ['Ann', 'bob', 'carl']"
          }
        ],
        "watchOut": "marks = marks.sort() sets marks to None. Call marks.sort() on its own line, or use marks = sorted(marks)."
      },
      {
        "id": "8.6",
        "number": "8.6",
        "title": "Looping Over Lists, Building and Filtering",
        "paragraphs": [
          "Use for item in list when you only need the values, and for i in range(len(list)) when you need the positions too, for example to change items. enumerate(list) gives the index and the value together.",
          "Building a list starts with an empty list and appends inside a loop. Filtering appends only the items that pass a test."
        ],
        "codeExamples": [
          {
            "title": "Each value, then each index",
            "code": "marks = [72, 58, 91, 40]\nfor mark in marks:                 # each value\n    print(mark, end=\" \")\nprint()\nfor i in range(len(marks)):        # each index\n    print(f\"Student {i + 1}: {marks[i]}\")",
            "runnable": true,
            "output": "72 58 91 40 \nStudent 1: 72\nStudent 2: 58\nStudent 3: 91\nStudent 4: 40"
          },
          {
            "title": "Build a list from input, then filter it",
            "code": "marks = []\nmark = int(input(\"Mark (0 to stop): \"))\nwhile mark != 0:\n    marks.append(mark)\n    mark = int(input(\"Mark (0 to stop): \"))\npassed = []\nfor m in marks:\n    if m >= 40:\n        passed.append(m)\nprint(\"All:\", marks)\nprint(\"Passed:\", passed)",
            "stdinSample": [
              "64",
              "38",
              "85",
              "0"
            ],
            "runnable": true,
            "output": "Mark (0 to stop): 64\nMark (0 to stop): 38\nMark (0 to stop): 85\nMark (0 to stop): 0\nAll: [64, 38, 85]\nPassed: [64, 85]"
          }
        ]
      },
      {
        "id": "8.7",
        "number": "8.7",
        "title": "Lists and Strings Compared",
        "paragraphs": [
          "Strings and lists are both sequences, so indexing, slicing, len(), in and for work the same way on both. The big difference is that a list is mutable and a string is not.",
          "Convert between them with list(\"abc\"), which gives ['a', 'b', 'c'], and \"\".join([\"a\", \"b\"]), which gives 'ab'."
        ],
        "table": {
          "headers": [
            "",
            "String",
            "List"
          ],
          "rows": [
            [
              "holds",
              "characters only",
              "any values"
            ],
            [
              "written",
              "\"abc\"",
              "[\"a\", \"b\", \"c\"]"
            ],
            [
              "mutable?",
              "no",
              "yes"
            ],
            [
              "indexing, slicing, len, in, for",
              "yes",
              "yes"
            ],
            [
              "convert",
              "list(\"abc\") gives ['a', 'b', 'c']",
              "\"\".join([\"a\", \"b\"]) gives 'ab'"
            ]
          ]
        },
        "codeExamples": [
          {
            "title": "Change one letter by going through a list",
            "code": "word = \"cat\"\nletters = list(word)\nletters[0] = \"b\"\nword = \"\".join(letters)\nprint(word)",
            "runnable": true,
            "output": "bat"
          }
        ]
      },
    ],
    commonMistakes: [
      {
        mistake: 'Assigning the result of list.sort() or list.append()',
        whatHappens: 'x = x.sort() sets x to None because sort() mutates in place and returns None.',
        fix: 'Call x.sort() on its own line, OR use y = sorted(x).',
      },
      {
        mistake: 'Using b = a expecting an independent backup copy',
        whatHappens: 'Editing b silently mutates a too (aliasing).',
        fix: 'Copy with b = a.copy() or b = a[:].',
      },
      {
        mistake: 'Removing items from a list while iterating over that exact list',
        whatHappens: 'Items shift left and every second matching item gets skipped.',
        fix: 'Build a new filtered list instead: [x for x in items if keep(x)].',
      },
    ],
    questQuestions: [
      {
        id: 'ch8-q1',
        kind: 'predict',
        marks: 1,
        prompt: 'What does [10, 20, 30, 40][1:3] evaluate to?',
        options: ['[10, 20]', '[20, 30]', '[20, 30, 40]', '[10, 20, 30]'],
        correctIndex: 1,
        explanation: 'Indices 1 and 2 are 20 and 30 (stop index 3 is excluded).',
      },
      {
        id: 'ch8-q2',
        kind: 'predict',
        marks: 1,
        prompt: 'What value does [3, 1, 2].pop() return?',
        options: ['3', '1', '2', 'None'],
        correctIndex: 2,
        explanation: 'pop() with no argument removes and returns the last element, which is 2.',
      },
      {
        id: 'ch8-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'What is len([[1, 2], [3, 4], [5]])?',
        options: ['5', '3', '2', '6'],
        correctIndex: 1,
        explanation: 'The outer list contains 3 inner lists (rows), so its length is 3.',
      },
      {
        id: 'ch8-q4',
        kind: 'mcq',
        marks: 1,
        prompt: 'Which statement inserts 99 at the very start of list x?',
        options: ['x.append(99)', 'x.insert(0, 99)', 'x.add(0, 99)', 'x[0] = 99'],
        correctIndex: 1,
        explanation: 'insert(0, 99) inserts 99 at index 0 and shifts existing elements right (x[0] = 99 overwrites).',
      },
      {
        id: 'ch8-q5',
        kind: 'predict',
        marks: 2,
        prompt: 'What does this code print?',
        code: `a = [1, 2]
b = a
b.append(3)
print(a)`,
        options: ['[1, 2]', '[1, 2, 3]', '[3]', 'Error'],
        correctIndex: 1,
        explanation: 'b = a creates an alias to the same list, so mutating b also changes a.',
      },
      {
        id: 'ch8-q6',
        kind: 'predict',
        marks: 1,
        prompt: 'What is printed by x = [4, 2, 9]; y = x.sort(); print(y)?',
        options: ['[2, 4, 9]', '[4, 2, 9]', 'None', '[9, 4, 2]'],
        correctIndex: 2,
        explanation: 'list.sort() sorts x in place and returns None.',
      },
    ],
    codeExercises: [
      {
        id: 'ch8-ex1',
        number: 'Q16',
        stars: 2,
        marks: 5,
        title: 'Unique Values Preserving Order',
        prompt: 'Given nums = [4, 2, 4, 9, 2, 1, 9], build a new list containing each number once in its original order.',
        starterCode: `nums = [4, 2, 4, 9, 2, 1, 9]
unique = []
# Append only items not already in unique
`,
        solutionCode: `nums = [4, 2, 4, 9, 2, 1, 9]
unique = []
for n in nums:
    if n not in unique:
        unique.append(n)
print("Unique:", unique)`,
        expectedOutput: `Unique: [4, 2, 9, 1]`,
        markScheme: '1m empty list, 2m loop + not in check, 1m append, 1m output.',
      },
      {
        id: 'ch8-ex2',
        number: 'Q17',
        stars: 3,
        marks: 6,
        title: 'Second Largest Distinct Value (Without Sorting)',
        prompt: 'Find the second largest distinct number in [12, 45, 7, 45, 30, 22] without calling sort() or sorted(). Answer should be 30.',
        starterCode: `nums = [12, 45, 7, 45, 30, 22]
# Track largest and second_largest in one pass
`,
        solutionCode: `nums = [12, 45, 7, 45, 30, 22]
largest = second = float("-inf")
for n in nums:
    if n > largest:
        second = largest
        largest = n
    elif largest > n > second:
        second = n
print("Second largest:", second)`,
        expectedOutput: `Second largest: 30`,
        markScheme: '2m track largest & second, 2m handle duplicate 45 cleanly (strictly < largest), 2m exact output 30.',
      },
    ],
  },

  // =========================================================================
  // CHAPTER 9: TUPLES, DICTIONARIES AND SETS
  // =========================================================================
  {
    id: 9,
    worldId: 'part-2',
    title: 'Tuples, Dictionaries and Sets',
    shortTitle: 'Tuples, Dicts & Sets',
    bookQuestions: 16,
    bookMarks: 48,
    covers: [
      'Tuples, single-item comma & unpacking',
      'Dictionaries, .get(), .items() & word frequency',
      'Nested dictionary records',
      'Sets, set() vs {}, union/intersection/difference',
      'Choosing the right data structure',
    ],
    bigIdea:
      'Lists are not the only way to group data. A tuple is a list that can never change. A dictionary finds values by a key, such as a student ID, instead of by position. A set keeps only unique values and answers "is it in there?" very fast.',
    accent: '#16A34A',
    accentDark: '#117A37',
    visualizer: 'set-venn',
    sections: [
      {
        id: '9.1',
        number: '9.1',
        title: 'Tuples: Fixed Records and Unpacking',
        paragraphs: [
          'A tuple is an ordered, immutable sequence written with parentheses ( ). To make a 1-item tuple you MUST include a trailing comma: (5,) is a tuple, whereas (5) is just the integer 5.',
          'Tuple unpacking assigns all items into separate variables in one crisp line: name, mark = ("Nadiw", 88). Functions returning multiple values automatically return a tuple.',
        ],
        codeExamples: [
          {
            title: 'Single-item tuple and unpacking',
            code: `single = (7,)
not_tuple = (7)
print(type(single), type(not_tuple))

student = ("Nadiw", "CM1601", 92)
name, module, mark = student
print(f"{name} scored {mark} in {module}")`,
            output: `<class 'tuple'> <class 'int'>
Nadiw scored 92 in CM1601`,
            runnable: true,
          },
        ],
      },
      {
        id: '9.2',
        number: '9.2',
        title: 'Dictionaries: Key-Value Lookups and Counting',
        paragraphs: [
          'A dictionary stores unique, immutable keys mapped to values: {"Ann": 78, "Ravi": 85}. Looking up d[missing_key] raises a KeyError; d.get(key, default) safely returns the default instead.',
          'The word-frequency idiom counts[w] = counts.get(w, 0) + 1 is one of the highest-yield patterns in both exams and viva.',
        ],
        codeExamples: [
          {
            title: 'Word frequency counter using .get() and .items()',
            code: `sentence = "to be or not to be"
counts = {}
for word in sentence.split():
    counts[word] = counts.get(word, 0) + 1

for word, freq in counts.items():
    print(f"{word}: {freq}")`,
            output: `to: 2
be: 2
or: 1
not: 1`,
            runnable: true,
          },
        ],
      },
      {
        id: '9.3',
        number: '9.3',
        title: 'Sets and Set Operations',
        paragraphs: [
          'A set is an unordered collection of unique elements. Duplicates are removed automatically. To create an EMPTY set you must write set() because {} creates an empty dictionary!',
          'Sets support fast membership (x in s) and mathematical operations: union (|), intersection (&), difference (-), and symmetric difference (^).',
        ],
        codeExamples: [
          {
            title: 'Two student clubs with set operators',
            code: `ai_club = {"Ann", "Ravi", "Nadiw", "Mei"}
chess = {"Ravi", "Tom", "Mei"}

print("Either club (|):", sorted(ai_club | chess))
print("Both clubs (&): ", sorted(ai_club & chess))
print("AI only (-):    ", sorted(ai_club - chess))
print("One only (^):   ", sorted(ai_club ^ chess))`,
            output: `Either club (|): ['Ann', 'Mei', 'Nadiw', 'Ravi', 'Tom']
Both clubs (&):  ['Mei', 'Ravi']
AI only (-):     ['Ann', 'Nadiw']
One only (^):    ['Ann', 'Nadiw', 'Tom']`,
            runnable: true,
          },
        ],
      },
      {
        id: '9.4',
        number: '9.4',
        title: 'Choosing the Right Data Structure',
        paragraphs: [
          'Examiners love asking "Which structure would you choose and why?" Memorise these four crisp distinctions.',
        ],
        table: {
          headers: ['Structure', 'Ordered?', 'Mutable?', 'Duplicates?', 'Best used when'],
          rows: [
            ['list [ ]', 'Yes', 'Yes', 'Allowed', 'Items can grow, shrink, or be reordered'],
            ['tuple ( )', 'Yes', 'No', 'Allowed', 'Fixed record like (x, y) or RGB colour'],
            ['dict {k: v}', 'Insertion order', 'Yes', 'Keys unique', 'Fast lookup by key (ID -> student, word -> count)'],
            ['set { }', 'No', 'Yes', 'Unique only', 'Removing duplicates & fast membership / Venn ops'],
          ],
        },
      },
    ],
    commonMistakes: [
      {
        mistake: 'Writing s = {} expecting an empty set',
        whatHappens: 'Creates an empty dict, so s.add(1) raises AttributeError.',
        fix: 'Always write s = set() for an empty set.',
      },
      {
        mistake: 'Writing (7) expecting a 1-element tuple',
        whatHappens: 'Parentheses alone group the expression, producing int 7.',
        fix: 'Add the trailing comma: (7,).',
      },
      {
        mistake: 'Testing value in my_dict expecting to search values',
        whatHappens: 'in checks dictionary KEYS, not values.',
        fix: 'Use value in my_dict.values() when searching values.',
      },
    ],
    questQuestions: [
      {
        id: 'ch9-q1',
        kind: 'predict',
        marks: 1,
        prompt: 'What does type((7,)) return?',
        options: ["<class 'int'>", "<class 'tuple'>", "<class 'list'>", "<class 'set'>"],
        correctIndex: 1,
        explanation: 'The trailing comma makes (7,) a single-element tuple.',
      },
      {
        id: 'ch9-q2',
        kind: 'predict',
        marks: 1,
        prompt: 'What does "b" in {"a": 1, "b": 2} evaluate to?',
        options: ['True', 'False', '2', 'KeyError'],
        correctIndex: 0,
        explanation: 'in tests whether "b" is one of the dictionary keys, which is True.',
      },
      {
        id: 'ch9-q3',
        kind: 'predict',
        marks: 1,
        prompt: 'What is len({1, 1, 2, 2, 3})?',
        options: ['5', '3', '2', 'Error'],
        correctIndex: 1,
        explanation: 'Sets automatically discard duplicates, storing only {1, 2, 3} (length 3).',
      },
      {
        id: 'ch9-q4',
        kind: 'predict',
        marks: 1,
        prompt: 'What is {1, 2, 3} & {2, 3, 4}?',
        options: ['{1, 2, 3, 4}', '{2, 3}', '{1}', '{1, 4}'],
        correctIndex: 1,
        explanation: '& is set intersection: elements present in BOTH sets -> {2, 3}.',
      },
      {
        id: 'ch9-q5',
        kind: 'predict',
        marks: 1,
        prompt: 'What is d.get("c", 5) when d = {"a": 1, "b": 2}?',
        options: ['None', 'KeyError', '5', '0'],
        correctIndex: 2,
        explanation: '"c" is not in d, so .get() safely returns the supplied default 5.',
      },
      {
        id: 'ch9-q6',
        kind: 'mcq',
        marks: 1,
        prompt: 'How do you create an empty set in Python?',
        options: ['{}', 'set()', '[]', '()'],
        correctIndex: 1,
        explanation: '{} creates an empty dictionary; set() is required for an empty set.',
      },
    ],
    codeExercises: [
      {
        id: 'ch9-ex1',
        number: 'Q14',
        stars: 2,
        marks: 5,
        title: 'Word Frequency Counter',
        prompt: 'Count how many times each lowercase word appears in "Python is fun and Python is clear" using .get().',
        starterCode: `text = "Python is fun and Python is clear"
counts = {}
# Count each lowercase word
`,
        solutionCode: `text = "Python is fun and Python is clear"
counts = {}
for word in text.lower().split():
    counts[word] = counts.get(word, 0) + 1
for w, c in counts.items():
    print(f"{w}: {c}")`,
        expectedOutput: `python: 2
is: 2
fun: 1
and: 1
clear: 1`,
        markScheme: '1m lower().split(), 2m counts.get(word, 0) + 1, 2m .items() output.',
      },
      {
        id: 'ch9-ex2',
        number: 'Q16',
        stars: 3,
        marks: 6,
        title: 'Student Averages and Top Performer',
        prompt:
          'Given students = {"Ann": [70, 80, 90], "Ravi": [85, 88, 91], "Mei": [60, 75, 72]}, print each student average and the top student.',
        starterCode: `students = {"Ann": [70, 80, 90], "Ravi": [85, 88, 91], "Mei": [60, 75, 72]}
# Compute averages and identify top student
`,
        solutionCode: `students = {"Ann": [70, 80, 90], "Ravi": [85, 88, 91], "Mei": [60, 75, 72]}
best_name = ""
best_avg = -1
for name, marks in students.items():
    avg = sum(marks) / len(marks)
    print(f"{name}: {avg:.1f}")
    if avg > best_avg:
        best_avg = avg
        best_name = name
print(f"Top student: {best_name} ({best_avg:.1f})")`,
        expectedOutput: `Ann: 80.0
Ravi: 88.0
Mei: 69.0
Top student: Ravi (88.0)`,
        markScheme: '2m .items() loop & avg, 2m tracking best_name/best_avg, 2m formatted output.',
      },
    ],
  },
];
