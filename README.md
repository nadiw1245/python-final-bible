<div align="center">

# PyBible: The Python Final Bible Interactive Quest

**From Zero to Python Hero: A sunlit, richly illustrated, Duolingo-style interactive Python 3 learning platform built from all 263 pages of *The Python Final Bible (CM1601)*.**

[![React 19](https://img.shields.io/badge/React-19-1D5B8A?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-0D9488?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Pyodide Python 3](https://img.shields.io/badge/Python_3-In--Browser_WASM-F5C518?style=for-the-badge&logo=python&logoColor=0F172A)](https://pyodide.org/)
[![MIT License](https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge)](./LICENSE)

<br />

<img src="./docs/screenshots/hero-landing.png" alt="PyBible Hero Landing Screen" width="900" />

</div>

---

## Why PyBible Exists

Most Python tutorials are walls of static text. **PyBible** turns the entire 263-page ***The Python Final Bible: Theory, Practice, Viva & Mock Exams (CM1601 Programming Fundamentals)*** into a joyful, colorful, game-loop learning journey you can run right inside your browser with zero setup:

- **Winding Duolingo-Style Quest Map** across **4 Custom-Illustrated Worlds** and all **15 Chapters** with XP, daily streaks, 5 refillable hearts, golden crowns, rank progression (`Zero` -> `Python Hero A+`), and 8 unlockable achievement badges.
- **Real In-Browser Python 3 Execution (Pyodide WebAssembly)** with interactive `input()` line queues and virtual file I/O (`open("marks.txt", "w")` and `contacts.txt` work live right in the browser!).
- **9 Hands-On Interactive Visual Labs** embedded inside their chapters (Flowchart & Trace Table stepper, Floor Division lab, `range()` animator, String Positive/Negative Slicer, List Aliasing Memory Visualizer, Set Venn Diagram, Structure Chart tree, Linear vs Binary Search Race + Bubble/Selection Sort Bar Animator, and a clickable 3-Area Git Time Machine).
- **The Viva Dojo (44 Oral Exam Flashcards)** featuring the 20-second spoken formula (*Define -> Explain -> Example -> Why*), 8-step coursework walkthrough, 7 confident phrases, and a live 30-second countdown drill timer.
- **2 Full 100-Mark Mock Exam Papers** with a 2-hour exam timer, auto-graded Section A MCQs, interactive self-marking rubrics for Sections B/C/D, and live Try 1 / Try 2 persistence in the **Score Tracker**.
- **All 10 Coursework-Grade Programming Challenges** with runnable starter templates, sample test inputs, Viva talking points, and official solutions.

---

## Visual Tour

### 1. Winding S-Curve Quest Map & 4 Illustrated Worlds
<img src="./docs/screenshots/quest-map-worlds.png" alt="PyBible Winding S-Curve Quest Map and World Banners" width="880" />

### 2. Interactive Visual Micro-Labs Inside Every Key Chapter
<img src="./docs/screenshots/string-slicer-lab.png" alt="Chapter 7 Interactive String Positive and Negative Slicer Lab" width="880" />

### 3. Gamified Duolingo-Style Quests with Instant Feedback & Live XP
<img src="./docs/screenshots/duolingo-quiz.png" alt="Chapter 7 Duolingo Quest Quiz with Instant Green Feedback and XP" width="880" />

### 4. Two Complete 100-Mark Mock Exams with Auto-Grading & Live Timer
<img src="./docs/screenshots/mock-exam-arena.png" alt="Mock Exam 1 Arena with 2-Hour Timer and Auto-Graded Section A" width="880" />

---

## Full 15-Chapter Curriculum & Interactive Labs

| World | Ch | Chapter Title | Syllabus Weight | Embedded Interactive Visual Lab |
| :--- | :---: | :--- | :---: | :--- |
| **Part I: Thinking Like a Programmer** | 1 | How Programs Run | 18 Qs / 45m | Live Pyodide Python Runner |
| | 2 | Algorithms, Flowcharts and Pseudocode | 17 Qs / 60m | Flowchart Symbols & Live Trace Table Stepper |
| **Part II: Core Python** | 3 | Variables, Data Types, Input and Output | 18 Qs / 48m | Interactive `input()` & Receipt Studio |
| | 4 | Operators and Expressions | 16 Qs / 44m | Arithmetic, Floor Division (`-7 // 2`) & `%` Lab |
| | 5 | Selection: `if`, `elif` and `else` | 20 Qs / 56m | Live Leap Year & Ticket Pricer Exercises |
| | 6 | Loops: `while` and `for` | 24 Qs / 69m | `range(start, stop, step)` Block Stepper |
| | 7 | Strings | 17 Qs / 52m | Positive & Negative Index Slicer (`s[a:b:c]`) |
| | 8 | Lists | 19 Qs / 60m | List Aliasing (`b = a`) vs `.copy()` Memory Lab |
| | 9 | Tuples, Dictionaries and Sets | 16 Qs / 48m | Interactive Set Operations Venn Diagram (`\| & - ^`) |
| **Part III: Building Real Programs** | 10 | Functions | 20 Qs / 60m | Multi-Return Tuple & Recursion Exercises |
| | 11 | Decomposition and Modules | 15 Qs / 45m | Top-Down Structure Chart Module Explorer |
| | 12 | Files and Exceptions | 17 Qs / 54m | Live Virtual File I/O (`marks.txt` -> `results.txt`) |
| | 13 | Testing and Debugging | 14 Qs / 45m | Automated `assert` Unit-Test Debugger |
| | 14 | Searching and Sorting *(Extra)* | 13 Qs / 40m | Linear vs Binary Search Race & Sort Bar Animator |
| | 15 | Version Control with Git | 13 Qs / 42m | Clickable 3-Area Git Time Machine Simulator |
| **Part IV & V: Arena** | Viva | **The Viva Dojo** | **44 Qs** | 30s Mock Drill Timer + 4-Step Spoken Formula |
| | M1–M2 | **Mock Exam 1 & Mock Exam 2** | **200 marks** | 2-Hour Timer + Auto-Graded MCQs + Self-Rubric |
| | C1–C10 | **10 Programming Challenges** | **10 Projects** | Progression Histogram, Tic-Tac-Toe, Contacts File I/O |

---

## Tech Stack & Architecture

- **Frontend:** React 19 + TypeScript 5 + Vite 8 + Tailwind CSS v4
- **In-Browser Python Engine:** Lazy-loaded [Pyodide v0.26.4](https://pyodide.org/) WebAssembly runtime with mocked multi-line `builtins.input()` echo and virtual POSIX filesystem support
- **Gamification & Persistence:** Custom `useProgress` store persisted in `localStorage` (`pybible_progress_v1`) + `canvas-confetti` celebrations + custom SVG & 3D-editorial illustrations
- **Responsive Design:** Verified at `1440x900` desktop and `390x844` mobile with zero horizontal overflow and `prefers-reduced-motion` accessibility support

```text
python-final-bible/
├── public/illustrations/         # 5 custom sunlit 3D-editorial hero & world banners
├── docs/screenshots/             # Verified desktop UI screenshots
├── src/
│   ├── data/
│   │   ├── types.ts              # Strict TypeScript curriculum & progress schemas
│   │   ├── chaptersPart1.ts      # Worlds, 5-week plan & Chapters 1-2
│   │   ├── chaptersPart2.ts      # Core Python Chapters 3-9
│   │   ├── chaptersPart3.ts      # Real Programs Chapters 10-15
│   │   ├── vivaAndExams.ts       # 44 Viva Qs, Mock Exam 1 & 2, 10 Challenges
│   │   └── index.ts              # Combined syllabus, rank ladder & 8 badges
│   ├── lib/pyodideRunner.ts      # Lazy WebAssembly Python 3 execution engine
│   ├── store/useProgress.ts      # XP, streak, hearts, Try 1/2 tracker & badges
│   └── components/
│       ├── Navbar.tsx            # Sticky header with live streak, XP & hearts
│       ├── HeroLanding.tsx       # Sunlit centered hero with mascot
│       ├── QuestPath.tsx         # Winding S-curve World Quest Map
│       ├── ChapterLesson.tsx     # 4-mode lesson studio + Duolingo Quiz runner
│       ├── InteractiveVisualizers.tsx  # All 9 interactive SVG & animation labs
│       ├── CodeRunnerBox.tsx     # Live Python 3 editor + stdin queue + output
│       ├── VivaDojo.tsx          # Spoken Viva trainer + 30s spotlight drill
│       ├── MockExamArena.tsx     # Full 100-mark Paper 1 & Paper 2 simulator
│       ├── ChallengesHub.tsx     # All 10 coursework programming challenges
│       ├── SandboxPlayground.tsx # Freeform Python 3 studio with 6 book presets
│       └── ScoreboardModal.tsx   # Rank ladder, 8 badges & Try 1/2 tracker
└── package.json
```

---

## Quick Start Locally

```bash
git clone https://github.com/nadiw1245/python-final-bible.git
cd python-final-bible
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser. To build for production:

```bash
npm run build
npm run preview
```

---

## Credits & License

Curriculum, examples, Viva guide, Mock Exams, and 10 Programming Challenges adapted from ***The Python Final Bible: Theory, Practice, Viva & Mock Exams (CM1601 Programming Fundamentals)*** by **Nadiw Nethmaka** (BEng AI & Data Science).

Released under the [MIT License](./LICENSE).
