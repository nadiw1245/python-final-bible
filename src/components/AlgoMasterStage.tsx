import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from 'lucide-react';

export type AlgoSimId = 'binary-search' | 'move-zeroes' | 'bubble-sort' | 'two-sum';

interface PointerTag {
  label: string;
  index: number;
  position: 'top' | 'bottom';
  color?: 'amber' | 'emerald' | 'sky';
}

interface SimFrame {
  array: number[];
  activeIndices: number[];
  matchedIndices: number[];
  dimmedIndices: number[];
  pointers: PointerTag[];
  hashMap?: [string, string][];
  hashHighlightKey?: string;
  activeLines: number[];
  contextLines?: number[];
  narration: string;
  headerBadge: string;
}

const SIM_CODE: Record<AlgoSimId, string[]> = {
  'binary-search': [
    'def binary_search(nums, target):',
    '    left = 0',
    '    right = len(nums) - 1',
    '',
    '    while left <= right:',
    '        mid = (left + right) // 2',
    '',
    '        if nums[mid] == target:',
    '            return mid',
    '        elif nums[mid] < target:',
    '            left = mid + 1',
    '        else:',
    '            right = mid - 1',
    '    return -1',
  ],
  'move-zeroes': [
    'def move_zeroes(nums):',
    '    write = 0',
    '    for read in range(len(nums)):',
    '        if nums[read] != 0:',
    '            nums[write], nums[read] = nums[read], nums[write]',
    '            write += 1',
    '    return nums',
  ],
  'bubble-sort': [
    'def bubble_sort(nums):',
    '    n = len(nums)',
    '    for i in range(n - 1):',
    '        swapped = False',
    '        for j in range(n - 1 - i):',
    '            if nums[j] > nums[j + 1]:',
    '                nums[j], nums[j + 1] = nums[j + 1], nums[j]',
    '                swapped = True',
    '        if not swapped:',
    '            break',
    '    return nums',
  ],
  'two-sum': [
    'def two_sum(nums, target):',
    '    seen = {}',
    '    for i, val in enumerate(nums):',
    '        need = target - val',
    '        if need in seen:',
    '            return seen[need], i',
    '        seen[val] = i',
    '    return -1, -1',
  ],
};

function generateFrames(algo: AlgoSimId, inputArr: number[], target: number): SimFrame[] {
  const frames: SimFrame[] = [];

  if (algo === 'binary-search') {
    const arr = [...inputArr].sort((a, b) => a - b);
    const badge = `target = ${target}`;
    frames.push({
      array: arr,
      activeIndices: [],
      matchedIndices: [],
      dimmedIndices: [],
      pointers: [],
      activeLines: [1],
      narration: `Start: Search for target ${target} in sorted array of length ${arr.length}`,
      headerBadge: badge,
    });

    let left = 0;
    let right = arr.length - 1;
    frames.push({
      array: arr,
      activeIndices: left === right ? [left] : [left, right],
      matchedIndices: [],
      dimmedIndices: [],
      pointers: [
        { label: 'left', index: left, position: 'bottom' },
        { label: 'right', index: right, position: 'bottom' },
      ],
      activeLines: [2, 3],
      narration: `Initialize left = ${left}, right = ${right}`,
      headerBadge: badge,
    });

    while (left <= right) {
      const dimmed = arr.map((_, i) => i).filter((i) => i < left || i > right);
      const mid = Math.floor((left + right) / 2);
      frames.push({
        array: arr,
        activeIndices: [left, mid, right],
        matchedIndices: [],
        dimmedIndices: dimmed,
        pointers: [
          { label: 'mid', index: mid, position: 'top' },
          { label: 'left', index: left, position: 'bottom' },
          { label: 'right', index: right, position: 'bottom' },
        ],
        activeLines: [6],
        contextLines: [5],
        narration: `Calculate mid = (${left} + ${right}) // 2 = ${mid}, nums[mid] = ${arr[mid]}`,
        headerBadge: badge,
      });

      if (arr[mid] === target) {
        frames.push({
          array: arr,
          activeIndices: [],
          matchedIndices: [mid],
          dimmedIndices: dimmed,
          pointers: [
            { label: 'mid', index: mid, position: 'top', color: 'emerald' },
            { label: 'left', index: left, position: 'bottom' },
            { label: 'right', index: right, position: 'bottom' },
          ],
          activeLines: [9],
          contextLines: [8],
          narration: `Found target ${target} at index ${mid}! Return ${mid}.`,
          headerBadge: badge,
        });
        return frames;
      } else if (arr[mid] < target) {
        const nextLeft = mid + 1;
        frames.push({
          array: arr,
          activeIndices: [mid],
          matchedIndices: [],
          dimmedIndices: arr.map((_, i) => i).filter((i) => i < nextLeft || i > right),
          pointers: [
            { label: 'mid', index: mid, position: 'top' },
            { label: 'left', index: Math.min(nextLeft, arr.length - 1), position: 'bottom', color: 'sky' },
            { label: 'right', index: right, position: 'bottom' },
          ],
          activeLines: [11],
          contextLines: [10],
          narration: `nums[${mid}] (${arr[mid]}) < ${target} -> discard left half, move left = ${nextLeft}`,
          headerBadge: badge,
        });
        left = nextLeft;
      } else {
        const nextRight = mid - 1;
        frames.push({
          array: arr,
          activeIndices: [mid],
          matchedIndices: [],
          dimmedIndices: arr.map((_, i) => i).filter((i) => i < left || i > nextRight),
          pointers: [
            { label: 'mid', index: mid, position: 'top' },
            { label: 'left', index: left, position: 'bottom' },
            { label: 'right', index: Math.max(nextRight, 0), position: 'bottom', color: 'sky' },
          ],
          activeLines: [13],
          contextLines: [12],
          narration: `nums[${mid}] (${arr[mid]}) > ${target} -> discard right half, move right = ${nextRight}`,
          headerBadge: badge,
        });
        right = nextRight;
      }
    }

    frames.push({
      array: arr,
      activeIndices: [],
      matchedIndices: [],
      dimmedIndices: arr.map((_, i) => i),
      pointers: [],
      activeLines: [14],
      narration: `Window empty (left ${left} > right ${right}). Target ${target} not found -> return -1.`,
      headerBadge: badge,
    });
    return frames;
  }

  if (algo === 'move-zeroes') {
    const arr = [...inputArr];
    let write = 0;
    frames.push({
      array: [...arr],
      activeIndices: [0],
      matchedIndices: [],
      dimmedIndices: [],
      pointers: [{ label: 'write', index: 0, position: 'bottom' }],
      activeLines: [2],
      narration: 'Start: Initialize write = 0 (next slot for a non-zero value)',
      headerBadge: 'In-Place Two Pointers',
    });

    for (let read = 0; read < arr.length; read++) {
      frames.push({
        array: [...arr],
        activeIndices: [read],
        matchedIndices: Array.from({ length: write }, (_, k) => k),
        dimmedIndices: [],
        pointers: [
          { label: 'read', index: read, position: 'top' },
          { label: 'write', index: Math.min(write, arr.length - 1), position: 'bottom', color: 'sky' },
        ],
        activeLines: [4],
        contextLines: [3],
        narration:
          arr[read] !== 0
            ? `nums[${read}] = ${arr[read]} is non-zero -> swap into write slot ${write}`
            : `nums[${read}] == 0 -> skip zero, keep write at ${write}`,
        headerBadge: `write = ${write}, read = ${read}`,
      });

      if (arr[read] !== 0) {
        [arr[write], arr[read]] = [arr[read], arr[write]];
        frames.push({
          array: [...arr],
          activeIndices: [write, read],
          matchedIndices: [write],
          dimmedIndices: [],
          pointers: [
            { label: 'read', index: read, position: 'top' },
            { label: 'write', index: write, position: 'bottom', color: 'emerald' },
          ],
          activeLines: [5, 6],
          contextLines: [4],
          narration: `Swapped index ${write} and ${read}, advancing write to ${write + 1}`,
          headerBadge: `write = ${write + 1}, read = ${read}`,
        });
        write++;
      }
    }

    frames.push({
      array: [...arr],
      activeIndices: [],
      matchedIndices: Array.from({ length: write }, (_, k) => k),
      dimmedIndices: Array.from({ length: arr.length - write }, (_, k) => write + k),
      pointers: [],
      activeLines: [7],
      narration: `Done! All ${write} non-zero values packed left in O(n) time and O(1) extra space.`,
      headerBadge: 'Complete',
    });
    return frames;
  }

  if (algo === 'bubble-sort') {
    const arr = [...inputArr];
    const n = arr.length;
    frames.push({
      array: [...arr],
      activeIndices: [],
      matchedIndices: [],
      dimmedIndices: [],
      pointers: [],
      activeLines: [1, 2],
      narration: `Start Bubble Sort on ${n} elements`,
      headerBadge: 'Ascending Bubble Sort',
    });

    for (let i = 0; i < n - 1; i++) {
      let swapped = false;
      const locked = Array.from({ length: i }, (_, k) => n - 1 - k);
      for (let j = 0; j < n - 1 - i; j++) {
        const shouldSwap = arr[j] > arr[j + 1];
        frames.push({
          array: [...arr],
          activeIndices: [j, j + 1],
          matchedIndices: locked,
          dimmedIndices: [],
          pointers: [
            { label: 'j', index: j, position: 'bottom' },
            { label: 'j+1', index: j + 1, position: 'top' },
          ],
          activeLines: [6],
          contextLines: [5],
          narration: shouldSwap
            ? `Pass ${i + 1}: ${arr[j]} > ${arr[j + 1]} -> swap neighbours!`
            : `Pass ${i + 1}: ${arr[j]} <= ${arr[j + 1]} -> already ordered`,
          headerBadge: `Pass ${i + 1}`,
        });
        if (shouldSwap) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
          frames.push({
            array: [...arr],
            activeIndices: [j, j + 1],
            matchedIndices: locked,
            dimmedIndices: [],
            pointers: [
              { label: 'j', index: j, position: 'bottom', color: 'emerald' },
              { label: 'j+1', index: j + 1, position: 'top', color: 'emerald' },
            ],
            activeLines: [7, 8],
            contextLines: [6],
            narration: `Swapped -> [${arr.join(', ')}]`,
            headerBadge: `Pass ${i + 1}`,
          });
        }
      }
      if (!swapped) {
        frames.push({
          array: [...arr],
          activeIndices: [],
          matchedIndices: arr.map((_, k) => k),
          dimmedIndices: [],
          pointers: [],
          activeLines: [9, 10],
          narration: `Early stop! Zero swaps in Pass ${i + 1} means the list is already sorted.`,
          headerBadge: 'Early Stop!',
        });
        return frames;
      }
    }

    frames.push({
      array: [...arr],
      activeIndices: [],
      matchedIndices: arr.map((_, k) => k),
      dimmedIndices: [],
      pointers: [],
      activeLines: [11],
      narration: `Sorted cleanly: [${arr.join(', ')}]`,
      headerBadge: 'Sorted!',
    });
    return frames;
  }

  // two-sum O(n) Hash Map
  const arr = [...inputArr];
  const seen = new Map<number, number>();
  const badge = `target = ${target}`;
  frames.push({
    array: arr,
    activeIndices: [],
    matchedIndices: [],
    dimmedIndices: [],
    pointers: [],
    hashMap: [],
    activeLines: [2],
    narration: `Initialize empty hash map seen = {} to find two numbers summing to ${target} in O(n)`,
    headerBadge: badge,
  });

  for (let i = 0; i < arr.length; i++) {
    const val = arr[i];
    const need = target - val;
    const entries = Array.from(seen.entries()).map(([k, v]) => [String(k), String(v)] as [string, string]);
    frames.push({
      array: arr,
      activeIndices: [i],
      matchedIndices: [],
      dimmedIndices: [],
      pointers: [{ label: 'i', index: i, position: 'top' }],
      hashMap: entries,
      activeLines: [4, 5],
      contextLines: [3],
      narration: `i = ${i}, val = ${val}: need ${target} - ${val} = ${need}. Is ${need} in seen?`,
      headerBadge: `need = ${need}`,
    });

    if (seen.has(need)) {
      const pairIdx = seen.get(need)!;
      frames.push({
        array: arr,
        activeIndices: [],
        matchedIndices: [pairIdx, i],
        dimmedIndices: arr.map((_, idx) => idx).filter((idx) => idx !== pairIdx && idx !== i),
        pointers: [
          { label: 'seen[need]', index: pairIdx, position: 'bottom', color: 'emerald' },
          { label: 'i', index: i, position: 'top', color: 'emerald' },
        ],
        hashMap: entries,
        hashHighlightKey: String(need),
        activeLines: [6],
        contextLines: [5],
        narration: `O(1) Hash Hit! ${need} was seen at index ${pairIdx} -> ${arr[pairIdx]} + ${val} = ${target}. Return (${pairIdx}, ${i})!`,
        headerBadge: `Found (${pairIdx}, ${i})!`,
      });
      return frames;
    }

    seen.set(val, i);
    const nextEntries = Array.from(seen.entries()).map(([k, v]) => [String(k), String(v)] as [string, string]);
    frames.push({
      array: arr,
      activeIndices: [i],
      matchedIndices: [],
      dimmedIndices: [],
      pointers: [{ label: 'i', index: i, position: 'top' }],
      hashMap: nextEntries,
      hashHighlightKey: String(val),
      activeLines: [7],
      contextLines: [3],
      narration: `${need} not yet seen -> store seen[${val}] = ${i} in hash map`,
      headerBadge: badge,
    });
  }

  frames.push({
    array: arr,
    activeIndices: [],
    matchedIndices: [],
    dimmedIndices: arr.map((_, i) => i),
    pointers: [],
    hashMap: Array.from(seen.entries()).map(([k, v]) => [String(k), String(v)]),
    activeLines: [8],
    narration: `No pair sums to ${target} -> return (-1, -1).`,
    headerBadge: 'Not Found',
  });
  return frames;
}

const PRESETS: Record<AlgoSimId, { label: string; arr: number[]; target: number }[]> = {
  'binary-search': [
    { label: 'Target found (9)', arr: [-1, 0, 3, 5, 9, 12], target: 9 },
    { label: 'Not found (7)', arr: [-1, 0, 3, 5, 9, 12], target: 7 },
    { label: 'First element (-1)', arr: [-1, 0, 3, 5, 9, 12], target: -1 },
  ],
  'move-zeroes': [
    { label: 'Mixed zeroes', arr: [0, 1, 0, 3, 12], target: 0 },
    { label: 'Leading zeroes', arr: [0, 0, 4, 0, 7, 2], target: 0 },
  ],
  'bubble-sort': [
    { label: 'Unsorted (6)', arr: [38, 14, 52, 21, 9, 44], target: 0 },
    { label: 'Nearly sorted', arr: [5, 10, 20, 15, 30], target: 0 },
  ],
  'two-sum': [
    { label: 'Target 9', arr: [2, 11, 7, 15], target: 9 },
    { label: 'Target 13', arr: [4, 1, 8, 5, 9], target: 13 },
  ],
};

interface AlgoMasterStageProps {
  defaultAlgo?: AlgoSimId;
  allowAlgoSwitch?: boolean;
}

export function AlgoMasterStage({
  defaultAlgo = 'binary-search',
  allowAlgoSwitch = true,
}: AlgoMasterStageProps) {
  const [algo, setAlgo] = useState<AlgoSimId>(defaultAlgo);
  const [inputArr, setInputArr] = useState<number[]>(PRESETS[defaultAlgo][0].arr);
  const [target, setTarget] = useState<number>(PRESETS[defaultAlgo][0].target);

  const [inputOpen, setInputOpen] = useState(false);
  const [arrDraft, setArrDraft] = useState(PRESETS[defaultAlgo][0].arr.join(', '));
  const [targetDraft, setTargetDraft] = useState(String(PRESETS[defaultAlgo][0].target));

  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState(false);

  const frames = useMemo(() => generateFrames(algo, inputArr, target), [algo, inputArr, target]);
  const codeLines = SIM_CODE[algo];
  const clampedStep = Math.min(step, frames.length - 1);
  const frame = frames[clampedStep];

  useEffect(() => {
    if (!playing) return;
    if (clampedStep >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const delay = Math.round(1050 / speed);
    const id = window.setTimeout(() => setStep((s) => Math.min(frames.length - 1, s + 1)), delay);
    return () => window.clearTimeout(id);
  }, [playing, clampedStep, frames.length, speed]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && fullscreen) setFullscreen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen]);

  function selectAlgo(next: AlgoSimId) {
    const p = PRESETS[next][0];
    setAlgo(next);
    setInputArr(p.arr);
    setTarget(p.target);
    setArrDraft(p.arr.join(', '));
    setTargetDraft(String(p.target));
    setStep(0);
    setPlaying(false);
  }

  function applyCustomInput() {
    const parsed = arrDraft
      .split(/[,\s]+/)
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n))
      .slice(0, 9);
    if (parsed.length >= 2) {
      setInputArr(parsed);
      setArrDraft(parsed.join(', '));
    }
    const t = Number(targetDraft);
    if (!Number.isNaN(t)) setTarget(t);
    setStep(0);
    setPlaying(false);
    setInputOpen(false);
  }

  const needsTarget = algo === 'binary-search' || algo === 'two-sum';

  const stageCanvas = (
    <div className="space-y-3">
      {/* Expandable Input Accordion */}
      <div className="rounded-xl bg-[#111827] border border-slate-700/80 overflow-hidden">
        <button
          type="button"
          onClick={() => setInputOpen((o) => !o)}
          className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-200 hover:bg-slate-800/60 cursor-pointer"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#38BDF8]" />
            Input: [{inputArr.join(', ')}]{needsTarget ? ` | target = ${target}` : ''}
          </span>
          {inputOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
        </button>

        {inputOpen && (
          <div className="px-4 pb-3.5 pt-2 border-t border-slate-800 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {PRESETS[algo].map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setInputArr(p.arr);
                    setTarget(p.target);
                    setArrDraft(p.arr.join(', '));
                    setTargetDraft(String(p.target));
                    setStep(0);
                    setPlaying(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                value={arrDraft}
                onChange={(e) => setArrDraft(e.target.value)}
                aria-label="Custom array numbers"
                placeholder="e.g. -1, 0, 3, 5, 9, 12"
                className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg bg-[#080C16] border border-slate-700 font-mono text-xs text-white focus:outline-none focus:border-[#38BDF8]"
              />
              {needsTarget && (
                <label className="flex items-center gap-1.5 text-xs font-bold text-slate-300">
                  target:
                  <input
                    type="number"
                    value={targetDraft}
                    onChange={(e) => setTargetDraft(e.target.value)}
                    className="w-16 px-2 py-1.5 rounded-lg bg-[#080C16] border border-slate-700 font-mono text-xs text-white text-center"
                  />
                </label>
              )}
              <button
                type="button"
                onClick={applyCustomInput}
                className="btn-quest btn-quest-emerald px-3.5 py-1.5 text-xs rounded-xl"
              >
                Apply &amp; Run
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 3D Cinema Stage */}
      <div className="rounded-2xl bg-[radial-gradient(ellipse_at_top,#131D33_0%,#070B14_75%)] border border-slate-700/80 px-4 py-6 sm:px-8 sm:py-8 overflow-x-auto">
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-xs font-extrabold text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/30 px-3 py-1 rounded-lg">
            {frame.headerBadge}
          </span>
          <span className="font-mono text-[11px] font-bold text-slate-400">
            PyBible 3D Code Cinema
          </span>
        </div>

        {/* 3D Lifting Cubes + Cyan Rail + Pointer Badges */}
        <div className="flex flex-col items-center min-w-max mx-auto py-2">
          {/* Top Pointer Row */}
          <div className="flex items-end gap-2.5 sm:gap-3.5 h-10 mb-1">
            {frame.array.map((_, idx) => {
              const topTags = frame.pointers.filter((p) => p.index === idx && p.position === 'top');
              return (
                <div key={idx} className="w-12 sm:w-14 flex flex-col items-center justify-end">
                  {topTags.map((t) => (
                    <div key={t.label} className="flex flex-col items-center">
                      <span
                        className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-extrabold shadow-md ${
                          t.color === 'emerald'
                            ? 'bg-[#10B981] text-[#052E16]'
                            : 'bg-[#F59E0B] text-[#0B1220]'
                        }`}
                      >
                        {t.label}
                      </span>
                      <div
                        className={`w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent ${
                          t.color === 'emerald' ? 'border-t-[#10B981]' : 'border-t-[#F59E0B]'
                        }`}
                      />
                    </div>
                  ))}
                </div>
              );
            })}
          </div>

          {/* 3D Cubes */}
          <div className="flex items-end gap-2.5 sm:gap-3.5 pt-3 pb-1">
            {frame.array.map((val, idx) => {
              const isMatched = frame.matchedIndices.includes(idx);
              const isActive = frame.activeIndices.includes(idx);
              const isDimmed = frame.dimmedIndices.includes(idx);

              let cubeCls =
                'bg-gradient-to-b from-[#64748B] to-[#334155] border-t-white/30 border-b-[#1E293B] text-white';
              if (isMatched) {
                cubeCls =
                  'bg-gradient-to-b from-[#34D399] to-[#059669] border-t-[#A7F3D0] border-b-[#065F46] text-[#022C22] -translate-y-4 shadow-[0_12px_28px_rgba(16,185,129,0.5)]';
              } else if (isActive) {
                cubeCls =
                  'bg-gradient-to-b from-[#FCD34D] to-[#D97706] border-t-[#FEF3C7] border-b-[#92400E] text-[#0B1220] -translate-y-4 shadow-[0_12px_26px_rgba(245,158,11,0.45)]';
              } else if (isDimmed) {
                cubeCls =
                  'bg-[#131B2B] border-t-slate-700/40 border-b-[#0B101B] text-slate-600 opacity-50';
              }

              return (
                <div
                  key={idx}
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-t-2 border-b-[6px] flex items-center justify-center font-mono text-base sm:text-lg font-extrabold transition-[transform,background-color,opacity,box-shadow] duration-300 ${cubeCls}`}
                >
                  {val}
                </div>
              );
            })}
          </div>

          {/* Luminous Cyan Index Track */}
          <div className="w-full h-2 rounded-full bg-gradient-to-r from-[#0EA5E9] via-[#67E8F9] to-[#0EA5E9] shadow-[0_0_16px_rgba(56,189,248,0.55)]" />

          {/* Index Numbers */}
          <div className="flex items-start gap-2.5 sm:gap-3.5 mt-1.5">
            {frame.array.map((_, idx) => {
              const isDimmed = frame.dimmedIndices.includes(idx);
              return (
                <div
                  key={idx}
                  className={`w-12 sm:w-14 text-center font-mono text-xs font-extrabold ${
                    isDimmed ? 'text-slate-600' : 'text-[#38BDF8]'
                  }`}
                >
                  {idx}
                </div>
              );
            })}
          </div>

          {/* Bottom Pointer Row */}
          <div className="flex items-start gap-2.5 sm:gap-3.5 min-h-12 mt-1">
            {frame.array.map((_, idx) => {
              const botTags = frame.pointers.filter((p) => p.index === idx && p.position === 'bottom');
              return (
                <div key={idx} className="w-12 sm:w-14 flex flex-col items-center gap-1">
                  {botTags.map((t) => (
                    <div key={t.label} className="flex flex-col items-center">
                      <div
                        className={`w-0 h-0 border-l-[5px] border-r-[5px] border-b-[6px] border-l-transparent border-r-transparent ${
                          t.color === 'emerald'
                            ? 'border-b-[#10B981]'
                            : t.color === 'sky'
                              ? 'border-b-[#38BDF8]'
                              : 'border-b-[#F59E0B]'
                        }`}
                      />
                      <span
                        className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-extrabold whitespace-nowrap shadow-md ${
                          t.color === 'emerald'
                            ? 'bg-[#10B981] text-[#052E16]'
                            : t.color === 'sky'
                              ? 'bg-[#38BDF8] text-[#082F49]'
                              : 'bg-[#D97706] text-white'
                        }`}
                      >
                        {t.label}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* Optional Hash Map Shelf for Two-Sum */}
        {frame.hashMap !== undefined && (
          <div className="mt-4 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-center gap-2">
            <span className="font-mono text-xs font-extrabold text-slate-400 mr-1">seen dict:</span>
            {frame.hashMap.length === 0 ? (
              <span className="font-mono text-xs text-slate-500">{'{ } empty'}</span>
            ) : (
              frame.hashMap.map(([k, v]) => {
                const hi = frame.hashHighlightKey === k;
                return (
                  <div
                    key={k}
                    className={`px-3 py-1 rounded-lg font-mono text-xs font-extrabold border ${
                      hi
                        ? 'bg-[#10B981]/20 border-[#10B981] text-[#4ADE80]'
                        : 'bg-slate-800/90 border-slate-700 text-slate-200'
                    }`}
                  >
                    {k} : <span className="text-[#38BDF8]">idx {v}</span>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Green-Accented Narration Bar */}
      <div className="rounded-xl bg-[#101827] border border-slate-700/80 border-l-4 border-l-[#22C55E] px-4 py-3 text-sm font-semibold text-slate-100">
        <span className="text-[#4ADE80] font-extrabold mr-1.5">Step:</span>
        {frame.narration}
      </div>

      {/* AlgoMaster Cinema Playback Controls */}
      <div className="rounded-xl bg-[#111827] border border-slate-700/80 px-3.5 py-2.5 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              if (clampedStep >= frames.length - 1) setStep(0);
              setPlaying((p) => !p);
            }}
            aria-label={playing ? 'Pause simulation' : 'Play simulation'}
            className="w-9 h-9 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            {playing ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
          <button
            type="button"
            disabled={clampedStep <= 0}
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.max(0, s - 1));
            }}
            aria-label="Previous step"
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={clampedStep >= frames.length - 1}
            onClick={() => {
              setPlaying(false);
              setStep((s) => Math.min(frames.length - 1, s + 1));
            }}
            aria-label="Next step"
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-slate-200 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStep(0);
            }}
            aria-label="Reset simulation"
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Emerald Draggable Progress Scrubber */}
        <div className="flex-1 min-w-[120px] flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={Math.max(0, frames.length - 1)}
            value={clampedStep}
            onChange={(e) => {
              setPlaying(false);
              setStep(Number(e.target.value));
            }}
            aria-label="Simulation step scrubber"
            className="w-full accent-[#22C55E] cursor-pointer"
          />
          <span className="font-mono text-xs font-extrabold text-slate-300 whitespace-nowrap">
            {clampedStep} / {frames.length - 1}
          </span>
        </div>

        {/* Speed & Fullscreen */}
        <div className="flex items-center gap-1.5">
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            aria-label="Playback speed"
            className="px-2 py-1.5 rounded-lg bg-slate-800 border border-slate-700 font-mono text-xs font-bold text-slate-200 cursor-pointer"
          >
            <option value={0.5}>0.5x</option>
            <option value={1}>1x</option>
            <option value={2}>2x</option>
            <option value={4}>4x</option>
          </select>
          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? 'Exit fullscreen split view' : 'Enter fullscreen split view'}
            title={fullscreen ? 'Exit Fullscreen (Esc)' : 'Fullscreen Split View'}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
          >
            {fullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  const syncedCodePanel = (
    <div className="rounded-2xl bg-[#0B1220] border border-slate-700/80 overflow-hidden">
      <div className="px-4 py-2 bg-[#141E33] border-b border-slate-700/80 flex items-center justify-between text-xs font-bold text-slate-300">
        <span className="font-mono text-[#F5C518]">Python 3 (Synchronized Execution)</span>
        <span className="text-slate-400">Active line highlighted in real time</span>
      </div>
      <div className="py-2 font-mono text-[13px] leading-6 overflow-x-auto">
        {codeLines.map((line, i) => {
          const lineNo = i + 1;
          const isActive = frame.activeLines.includes(lineNo);
          const isCtx = frame.contextLines?.includes(lineNo);
          return (
            <div
              key={lineNo}
              className={`flex items-start px-3 transition-colors duration-200 ${
                isActive
                  ? 'bg-slate-700/70 border-l-4 border-l-white text-white font-bold'
                  : isCtx
                    ? 'bg-[#16A34A]/15 border-l-4 border-l-[#22C55E] text-[#DCFCE7]'
                    : 'border-l-4 border-l-transparent text-slate-300'
              }`}
            >
              <span className="w-7 select-none text-right pr-3 text-slate-500 text-xs">{lineNo}</span>
              <span className="whitespace-pre">{line || ' '}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  const content = (
    <div className="space-y-4">
      {allowAlgoSwitch && (
        <div className="flex flex-wrap gap-2">
          {(
            [
              ['binary-search', 'Binary Search'],
              ['move-zeroes', 'Two Pointers: Move Zeroes'],
              ['bubble-sort', 'Bubble Sort'],
              ['two-sum', 'Two-Sum Hash Map O(n)'],
            ] as [AlgoSimId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => selectAlgo(id)}
              className={`btn-quest px-3.5 py-2 text-xs rounded-xl ${
                algo === id ? 'btn-quest-cobalt' : 'btn-quest-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {fullscreen ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5">{syncedCodePanel}</div>
          <div className="lg:col-span-7">{stageCanvas}</div>
        </div>
      ) : (
        <div className="space-y-4">
          {stageCanvas}
          {syncedCodePanel}
        </div>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div
        className="fixed inset-0 z-50 bg-[#050811]/95 backdrop-blur-sm p-4 sm:p-8 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-label="Fullscreen Algorithm Simulation"
      >
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-white">
            <h3 className="text-lg font-extrabold">PyBible 3D Simulation Cinema (Split View)</h3>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="btn-quest btn-quest-white px-3.5 py-1.5 text-xs rounded-xl"
            >
              <Minimize2 className="w-3.5 h-3.5" />
              Exit Fullscreen (Esc)
            </button>
          </div>
          {content}
        </div>
      </div>
    );
  }

  return content;
}
