<div align="center">

# PyBible: Master Python from Zero to Principal Engineer

**An interactive, studio-grade Python 3 mastery platform combining Brilliant.org-style visual manipulation, Duolingo gamification, real in-browser WebAssembly execution with automated unit-test grading, and every theory from *The Python Final Bible* through Principal/AI-Era Python Engineering.**

[![React 19](https://img.shields.io/badge/React-19-0B1220?style=for-the-badge&logo=react&logoColor=38BDF8)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-1D5B8A?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0D9488?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Pyodide Python 3](https://img.shields.io/badge/Python_3-WASM_Auto--Grader-F5C518?style=for-the-badge&logo=python&logoColor=0B1220)](https://pyodide.org/)
[![MIT License](https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge)](./LICENSE)

<br />

<img src="./docs/screenshots/hero-landing.png" alt="PyBible home page: Master Python from Zero to Principal Engineer, with a live animation of a Python loop building a list of squares" width="920" />

</div>

---

## What Makes PyBible Different

- **Manipulate Python Live on Page One:** Drag Big-O input size sliders (`n = 4` to `1,000`), race `asyncio.gather()` against blocking code, and slice strings right on the landing page before opening a single chapter.
- **Zero to Principal Engineer (25 Chapters Across 6 Worlds):** Opens with **Chapter 0: Start from Zero**, a gentle first lesson for complete beginners (what programming is, how to use the site, `print()`, variables, `input()` and reading error messages, with Easy / Medium / Hard questions and auto-graded first exercises). Then it covers every single concept, example, common mistake, and exercise from all 263 pages of ***The Python Final Bible (CM1601)*** (Chapters 1–15), **plus** a 5-chapter **Pro Python Track** (Chapters 16–20: OOP & `@dataclass`, Lazy Generators & `O(1)` RAM Streams, `@decorator` Stacks & `match/case`, Big-O / Hash Maps / Heaps / BFS, and `asyncio` + AI Cosine Similarity Vectors) and a 5-chapter **AI-Era Track** (Chapters 21–25: type hints & data validation, JSON & HTTP APIs, NumPy & pandas, calling the Claude API, and embeddings, RAG & agents).
- **Live Code-Drawn Scenes, No Stock Art:** Every world banner and the home page hero is a tiny Python program animating in real time (a flowchart deciding even/odd, a dict counting letters, `try/except` skipping a bad line in a file, a lazy generator, embeddings picking context for Claude, and an exam being auto-graded). They pause off-screen and hold still for readers who prefer reduced motion.
- **14 Bespoke Interactive Visual Labs:** Custom SVG & animated micro-labs built from scratch for flowcharts, floor division, `range()`, string indices, list memory aliasing, set Venn diagrams, structure charts, sorting & binary search races, Git 3-area commits, OOP blueprints, generator RAM pipelines, `@decorator` onions, Big-O growth curves, and `asyncio` concurrency races.
- **In-Browser Python 3 Studio + Automated Unit-Test Grader:** Lazy-loaded Pyodide WebAssembly engine with custom syntax highlighting, editable `input()` queues, virtual POSIX file I/O (`marks.txt`, `contacts.txt`), and a **`Run & Auto-Grade`** test suite runner. Python runs in a Web Worker, so the page never freezes: output streams in live, a **Stop** button ends any program, an endless loop is stopped after 15 seconds, and `asyncio.run(main())` works just as it does on a laptop.
- **Hard Mode in Every Chapter (50 Questions + 50 Challenges):** Each chapter ends with two tricky predict-the-output questions and two auto-graded three-star challenges that go beyond the book: BFS mazes, Dijkstra, inversion counting, a token-bucket rate limiter, paginated API clients with retries, numerically stable softmax, Claude-style streaming and tool-use loops, and RAG with MMR re-ranking. Many of their tests use big inputs and call budgets, so a slow solution fails. Every answer and expected output came from running the code in real Python, and the plain-Python items were re-run in the browser's own Pyodide.
- **Duolingo + Linear-Grade UX Polish:** Combo streak multipliers (`2x`, `3x`, `4x COMBO`), optional Web Audio tactile sound chimes, 5 refillable hearts, 9 achievement badges, Try 1 / Try 2 Score Tracker, and a global **`Ctrl+K` Command Palette** to jump instantly to any chapter, lab, Viva card, or project.

---

## Visual Tour

### 1. AlgoMaster-Grade 3D Synchronized Code Simulation Cinema (Fullscreen Split View)
<img src="./docs/screenshots/cinema-fullscreen-split.png" alt="PyBible 3D Code Simulation Cinema Fullscreen Split View with lifting amber cubes, cyan rail, and synced Python line highlighting" width="900" />

### 2. Universal Live Python `sys.settrace()` Simulator on Every Question & Editor
<img src="./docs/screenshots/live-python-tracer.png" alt="Live Python sys.settrace Step-by-Step Simulator tracing Mock Exam Q24 with 3D list cubes, glowing variables, and synced code line" width="900" />

### 3. Pattern Lab: Watch Classic Algorithms Run Step by Step
<img src="./docs/screenshots/pattern-lab.png" alt="Pattern Lab reversing a linked list step by step, with prev, curr and nxt pointers and the synced Python line" width="900" />

### 4. Live Interactive Big-O Growth Curve Lab Right on the Homepage
<img src="./docs/screenshots/homepage-bigo-lab.png" alt="Interactive Big-O Asymptotic Complexity Growth Curve Lab on Homepage" width="900" />

### 5. Part IV: Pro & AI-Era Python Engineering World (Chapters 16–20)
<img src="./docs/screenshots/world4-pro-track.png" alt="Part IV Pro and AI-Era Python Engineering, with a live animation of a lazy generator pipeline" width="900" />

### 6. Part VI: AI-Era Python Engineering (Chapters 21–25)
<img src="./docs/screenshots/ai-world.png" alt="Part VI AI-Era Python Engineering world with Chapters 21 and 22" width="900" />

### 7. Pro Lab: Interactive `@decorator` Call-Stack Onion & `@lru_cache` Cache Hit Tracer
<img src="./docs/screenshots/pro-decorator-lab.png" alt="Interactive Decorator Call-Stack Onion Visualizer showing lru_cache Cache Hit" width="900" />

### 8. Global `Ctrl+K` Command Palette, String Slicer, Duolingo Quests & Mock Exam Arena
<details>
<summary>Click to view Ctrl+K Search, String Slicer Lab, Duolingo Quest Quiz & Mock Exam Arena screenshots</summary>
<br />
<img src="./docs/screenshots/command-palette.png" alt="Ctrl+K Global Command Palette searching asyncio across 25 chapters" width="880" />
<br /><br />
<img src="./docs/screenshots/string-slicer-lab.png" alt="Chapter 7 Interactive String Positive and Negative Slicer Lab" width="880" />
<br /><br />
<img src="./docs/screenshots/duolingo-quiz.png" alt="Chapter 7 Duolingo Quest Quiz with Instant Green Feedback and XP" width="880" />
<br /><br />
<img src="./docs/screenshots/mock-exam-arena.png" alt="Mock Exam 1 Arena with 2-Hour Timer and Auto-Graded Section A" width="880" />
</details>

### 9. Hard Mode: Trick Questions and Interview-Level Challenges in Every Chapter
<img src="./docs/screenshots/hard-mode-quiz.png" alt="Chapter 10 Hard Mode question about a mutable default argument, answered correctly with a 7x combo" width="900" />
<br /><br />
<img src="./docs/screenshots/hard-mode-challenge.png" alt="Chapter 10 Hard Mode banner and the Count Grid Paths with Memoisation challenge, ready to auto-grade" width="900" />

---

## Complete 25-Chapter Zero-to-Principal Curriculum

| World | Ch | Chapter Title | Embedded Interactive Visual Lab |
| :--- | :---: | :--- | :--- |
| **Part I: Algorithmic Thinking** | 1 | How Programs Run | Live Pyodide Python Runner |
| | 2 | Algorithms, Flowcharts and Pseudocode | Flowchart Symbols & Live Trace Table Stepper |
| **Part II: Core Python** | 3 | Variables, Data Types, Input and Output | Interactive `input()` & Receipt Studio |
| | 4 | Operators and Expressions | Arithmetic, Floor Division (`-7 // 2`) & `%` Lab |
| | 5 | Selection: `if`, `elif` and `else` | Live Leap Year & Ticket Pricer Exercises |
| | 6 | Loops: `while` and `for` | `range(start, stop, step)` Block Stepper |
| | 7 | Strings | Positive & Negative Index Slicer (`s[a:b:c]`) |
| | 8 | Lists | List Aliasing (`b = a`) vs `.copy()` Memory Lab |
| | 9 | Tuples, Dictionaries and Sets | Interactive Set Operations Venn Diagram (`\| & - ^`) |
| **Part III: Real Programs** | 10 | Functions | Multi-Return Tuple & Recursion Exercises |
| | 11 | Decomposition and Modules | Top-Down Structure Chart Module Explorer |
| | 12 | Files and Exceptions | Live Virtual File I/O (`marks.txt` -> `results.txt`) |
| | 13 | Testing and Debugging | Automated `assert` Unit-Test Debugger |
| | 14 | Searching and Sorting *(Extra)* | Linear vs Binary Search Race & Sort Bar Animator |
| | 15 | Version Control with Git | Clickable 3-Area Git Time Machine Simulator |
| **Part IV: Pro & AI-Era Python** | 16 | Object-Oriented Programming & `@dataclass` | Class Blueprint vs Independent Instances Inspector |
| | 17 | Comprehensions, Generators & Iterators | Lazy Generator `O(1)` RAM vs Eager List Pipeline |
| | 18 | Decorators, Closures, Types & `match/case` | Interactive `@decorator` Call-Stack Onion & Cache Hit |
| | 19 | Big-O Complexity, Hash Maps, Heaps & BFS | Interactive Big-O Asymptotic Complexity SVG Graph |
| | 20 | Asyncio, JSON, APIs & AI-Ready Python | Sync Blocking vs `asyncio.gather()` Event Loop Race |
| **Part VI: AI-Era Python** | 21 | Type Hints, Dataclasses and Data Validation | Self-validating `@dataclass` + Pydantic |
| | 22 | JSON, HTTP APIs and Robust Network Code | Exponential-backoff retry simulator |
| | 23 | NumPy and pandas: Data for AI | Live NumPy & pandas in the browser |
| | 24 | Calling LLMs from Python: the Claude API | Token & cost estimator, prompt templates |
| | 25 | Embeddings, RAG and AI Agents | Toy retriever, agent loop, eval harness |
| **Part V: Championship Arena** | Viva | **The Viva Dojo (44 Oral Flashcards)** | 30s Mock Drill Timer + 4-Step Spoken Formula |
| | M1–M2 | **Mock Exam 1 & Mock Exam 2 (200 marks)** | 2-Hour Timer + Auto-Graded MCQs + Self-Rubrics |
| | C1–C10 | **10 Coursework Programming Projects** | Progression Histogram, Tic-Tac-Toe, Contacts Persistence |

---

## Quick Start Locally

```bash
git clone https://github.com/nadiw1245/python-final-bible.git
cd python-final-bible
npm install
npm run dev
```

Open `http://localhost:5173/` and press `Ctrl+K` anytime to search across all 25 chapters, 14 visual labs, 44 Viva cards, and 10 projects.

```bash
# Production build
npm run build
npm run preview
```

---

## Deploy on Vercel

The repo includes a `vercel.json`, so Vercel needs no extra settings:

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. Click **Add New → Project** and import `python-final-bible`.
3. Leave the detected settings (Vite, `npm run build`, output `dist`) and click **Deploy**.

After that, every push to `main` redeploys the live site, and every pull request gets its own preview URL.

The in-browser Python (Pyodide 0.26.4) loads from the jsDelivr CDN. To serve it yourself instead, copy Pyodide 0.26.4's files into `public/pyodide/` and build with `VITE_PYODIDE_INDEX_URL=/pyodide/`.

---

## Credits & License

Built by **Nadiw Nethmaka** (BEng AI & Data Science) from ***The Python Final Bible: Theory, Practice, Viva & Mock Exams (CM1601)*** and extended into a global Zero-to-Principal Python Mastery Studio.

Released under the [MIT License](./LICENSE).
