import { useState } from 'react';
import { Terminal } from 'lucide-react';
import { CodeRunnerBox } from './CodeRunnerBox';

const PRESETS: { id: string; label: string; code: string; stdin?: string[] }[] = [
  {
    id: 'hello',
    label: 'Ch 1: Welcome & Swap',
    code: `name = "Nadiw"
a, b = 10, 20
a, b = b, a
print(f"Welcome to PyBible, {name}!")
print(f"After Pythonic swap: a={a}, b={b}")`,
  },
  {
    id: 'caesar',
    label: 'Ch 7: Caesar Cipher',
    code: `text = "HELLO, PYTHON WORLD"
shift = 3
cipher = ""
for ch in text:
    if "A" <= ch <= "Z":
        cipher += chr((ord(ch) - 65 + shift) % 26 + 65)
    else:
        cipher += ch
print("Plain: ", text)
print("Cipher:", cipher)`,
  },
  {
    id: 'wordfreq',
    label: 'Ch 9: Word Frequency Dict',
    code: `sentence = "Python builds logic and Python builds joy"
counts = {}
for w in sentence.lower().split():
    counts[w] = counts.get(w, 0) + 1

for word, freq in sorted(counts.items(), key=lambda x: x[1], reverse=True):
    print(f"{word:<10} {'#' * freq} ({freq})")`,
  },
  {
    id: 'files',
    label: 'Ch 12: Virtual File I/O',
    code: `with open("cities.txt", "w") as f:
    for city, temp in [("Colombo", 31), ("Kandy", 25), ("Galle", 29)]:
        f.write(f"{city},{temp}\\n")

with open("cities.txt", "r") as f:
    for line in f:
        city, t = line.strip().split(",")
        print(f"{city}: {t} C")`,
  },
  {
    id: 'bsearch',
    label: 'Ch 14: Binary Search',
    code: `def binary_search(nums, target):
    low, high, steps = 0, len(nums) - 1, 0
    while low <= high:
        steps += 1
        mid = (low + high) // 2
        if nums[mid] == target:
            return mid, steps
        elif target < nums[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return -1, steps

data = list(range(1, 101))
idx, checks = binary_search(data, 73)
print(f"Found 73 at index {idx} in just {checks} checks (out of 100 items)!")`,
  },
  {
    id: 'input-demo',
    label: 'Interactive input() Demo',
    code: `name = input("Your name: ")
mark = int(input("Your CM1601 mark: "))
grade = "A (First!)" if mark >= 70 else "Pass" if mark >= 40 else "Keep Practicing"
print(f"{name} -> {mark} -> {grade}")`,
    stdin: ['Nadiw', '94'],
  },
  {
    id: 'ai-cosine',
    label: 'Ch 20: AI Vector Similarity',
    code: `import math

def cosine(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    return dot / (math.sqrt(sum(x*x for x in a)) * math.sqrt(sum(y*y for y in b)))

docs = {
    "Asyncio Event Loop": [0.92, 0.85, 0.08],
    "Banana Smoothie":    [0.04, 0.12, 0.99],
    "PyTorch Tensors":    [0.86, 0.74, 0.22],
}
query = [0.90, 0.88, 0.05]
for title, vec in docs.items():
    print(f"{title:<20} similarity = {cosine(query, vec):.3f}")`,
  },
  {
    id: 'dataclass-cache',
    label: 'Ch 16-18: @dataclass + @lru_cache',
    code: `from dataclasses import dataclass
from functools import lru_cache

@dataclass(frozen=True)
class Point:
    x: float
    y: float

@lru_cache(maxsize=None)
def fib(n: int) -> int:
    return n if n <= 1 else fib(n - 1) + fib(n - 2)

print("Immutable Point:", Point(3, 4))
print("fib(45) =", fib(45), "(instant: each fib(n) is computed once, then cached)")`,
  },
];

export function SandboxPlayground({ onRunXp }: { onRunXp: () => void }) {
  const [preset, setPreset] = useState(PRESETS[0]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-6">
      <div className="rounded-3xl bg-[#0F172A] text-white p-6 sm:p-8 shadow-md space-y-2">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F5C518]">
          <Terminal className="w-4 h-4" /> Real Python 3.12 in WebAssembly (Pyodide)
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold">Python Sandbox Studio</h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl">
          Run any Python 3 script directly in your browser with zero setup, including input() queues, math, random, recursion, and virtual text files!
        </p>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPreset(p)}
            className={`btn-quest px-3.5 py-2 text-xs rounded-xl ${
              preset.id === p.id ? 'btn-quest-cobalt' : 'btn-quest-white'
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <CodeRunnerBox
        key={preset.id}
        title={`Sandbox: ${preset.label}`}
        initialCode={preset.code}
        sampleInputs={preset.stdin}
        onRunSuccess={onRunXp}
      />
    </div>
  );
}
