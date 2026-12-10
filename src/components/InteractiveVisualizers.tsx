import { useEffect, useState } from 'react';
import {
  Play,
  RotateCcw,
  StepForward,
  Sparkles,
  GitBranch,
  GitCommitHorizontal,
  UploadCloud,
  Plus,
  Trash2,
} from 'lucide-react';
import type { VisualizerId } from '../data/types';
import {
  OopBlueprintLab,
  GeneratorPipelineLab,
  DecoratorStackLab,
  BigOCurvesLab,
  AsyncioRaceLab,
} from './ProVisualizers';
import { AlgoMasterStage } from './AlgoMasterStage';

// ============================================================================
// 1. CH 2: FLOWCHART + TRACE TABLE STEPPER
// ============================================================================
function FlowchartTraceLab() {
  const [nVal, setNVal] = useState(4);
  const [step, setStep] = useState(0);

  // Build trace rows for Sum 1..n
  const rows: { line: string; i: number | string; total: number; cond: string; note: string }[] = [
    { line: 'total = 0; i = 1', i: 1, total: 0, cond: 'init', note: 'Initialise accumulator & counter' },
  ];
  let total = 0;
  for (let i = 1; i <= nVal; i++) {
    total += i;
    rows.push({
      line: `while i <= ${nVal}: total += ${i}; i += 1`,
      i: i + 1,
      total,
      cond: `${i} <= ${nVal} (True)`,
      note: `Added ${i}, total is now ${total}`,
    });
  }
  rows.push({
    line: `while i <= ${nVal} exits -> print(total)`,
    i: nVal + 1,
    total,
    cond: `${nVal + 1} <= ${nVal} (False)`,
    note: `Loop terminates! Output = ${total}`,
  });

  const clampedStep = Math.min(step, rows.length - 1);

  return (
    <div className="space-y-5">
      {/* Flowchart Symbols Visual Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-slate-200">
          <svg viewBox="0 0 120 46" className="w-28 h-11">
            <rect x="8" y="6" width="104" height="34" rx="17" fill="#EFF6FF" stroke="#1D5B8A" strokeWidth="2.5" />
            <text x="60" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1D5B8A">Start / End</text>
          </svg>
          <span className="text-xs font-bold text-slate-600">Terminator (Oval)</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-slate-200">
          <svg viewBox="0 0 120 46" className="w-28 h-11">
            <polygon points="20,6 112,6 100,40 8,40" fill="#FEFCE8" stroke="#CA8A04" strokeWidth="2.5" />
            <text x="60" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#854D0E">Input / Out</text>
          </svg>
          <span className="text-xs font-bold text-slate-600">Parallelogram</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-slate-200">
          <svg viewBox="0 0 120 46" className="w-28 h-11">
            <rect x="10" y="6" width="100" height="34" rx="4" fill="#F0FDF4" stroke="#16A34A" strokeWidth="2.5" />
            <text x="60" y="27" textAnchor="middle" fontSize="12" fontWeight="700" fill="#166534">Process</text>
          </svg>
          <span className="text-xs font-bold text-slate-600">Rectangle</span>
        </div>
        <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white border border-slate-200">
          <svg viewBox="0 0 120 46" className="w-28 h-11">
            <polygon points="60,3 114,23 60,43 6,23" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
            <text x="60" y="27" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3730A3">Decision?</text>
          </svg>
          <span className="text-xs font-bold text-slate-600">Diamond (Yes/No)</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex items-center gap-3">
          <label className="text-sm font-bold text-slate-700">
            Sum 1 to n (n = <span className="text-[#1D5B8A]">{nVal}</span>)
          </label>
          <input
            type="range"
            min={2}
            max={6}
            value={nVal}
            onChange={(e) => {
              setNVal(Number(e.target.value));
              setStep(0);
            }}
            className="w-28 accent-[#1D5B8A]"
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep(0)}
            className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            disabled={clampedStep >= rows.length - 1}
            onClick={() => setStep((s) => Math.min(rows.length - 1, s + 1))}
            className="btn-quest btn-quest-cobalt px-4 py-1.5 text-xs rounded-xl"
          >
            <StepForward className="w-3.5 h-3.5" />
            Next Dry-Run Step ({clampedStep + 1}/{rows.length})
          </button>
        </div>
      </div>

      {/* Trace Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#1D5B8A] text-white">
            <tr>
              <th className="px-3.5 py-2.5 font-bold">Step</th>
              <th className="px-3.5 py-2.5 font-bold">Condition i &lt;= n</th>
              <th className="px-3.5 py-2.5 font-bold font-mono">total</th>
              <th className="px-3.5 py-2.5 font-bold font-mono">i (after)</th>
              <th className="px-3.5 py-2.5 font-bold">What Happened</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.slice(0, clampedStep + 1).map((r, idx) => {
              const isCurrent = idx === clampedStep;
              return (
                <tr key={idx} className={isCurrent ? 'bg-[#FEFCE8] font-semibold' : 'bg-white'}>
                  <td className="px-3.5 py-2 font-bold text-[#1D5B8A]">{idx}</td>
                  <td className="px-3.5 py-2 font-mono text-xs">{r.cond}</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-[#16A34A]">{r.total}</td>
                  <td className="px-3.5 py-2 font-mono font-bold text-[#4F46E5]">{r.i}</td>
                  <td className="px-3.5 py-2 text-slate-700">{r.note}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// 2. CH 4: OPERATORS & FLOOR DIVISION LAB
// ============================================================================
function OperatorsLab() {
  const [a, setA] = useState(7);
  const [b, setB] = useState(2);

  // Python floor division rounds toward -infinity (unlike JS Math.trunc)
  const pyFloorDiv = Math.floor(a / b);
  const pyMod = ((a % b) + b) % b;
  const trueDiv = (a / b).toFixed(3).replace(/\.?0+$/, '');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[#1D5B8A]">a = {a}</span>
            <input
              type="range"
              min={-15}
              max={25}
              value={a}
              onChange={(e) => setA(Number(e.target.value))}
              className="w-32 accent-[#1D5B8A]"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-sm font-bold text-[#16A34A]">b = {b}</span>
            <input
              type="range"
              min={1}
              max={10}
              value={b}
              onChange={(e) => setB(Number(e.target.value))}
              className="w-28 accent-[#16A34A]"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setA(-7);
              setB(2);
            }}
            className="btn-quest btn-quest-gold px-3 py-1.5 text-xs rounded-xl"
          >
            Try Exam Trap: -7 // 2
          </button>
          <button
            type="button"
            onClick={() => {
              setA(15);
              setB(4);
            }}
            className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
          >
            Try 15 &amp; 4
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-4 rounded-xl bg-white border-2 border-[#BFDBFE]">
          <div className="text-xs font-bold text-slate-500">True Division (/)</div>
          <div className="font-mono text-lg font-extrabold text-[#1D5B8A] mt-1">
            {a} / {b} = {trueDiv.includes('.') ? trueDiv : `${trueDiv}.0`}
          </div>
          <div className="text-xs text-slate-600 mt-1">Always returns float</div>
        </div>
        <div className="p-4 rounded-xl bg-white border-2 border-[#BBF7D0]">
          <div className="text-xs font-bold text-slate-500">Floor Division (//)</div>
          <div className="font-mono text-lg font-extrabold text-[#16A34A] mt-1">
            {a} // {b} = {pyFloorDiv}
          </div>
          <div className="text-xs text-slate-600 mt-1">
            {a < 0 ? 'Rounds down toward -infinity!' : 'Whole quotient'}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white border-2 border-[#FDE68A]">
          <div className="text-xs font-bold text-slate-500">Remainder (%)</div>
          <div className="font-mono text-lg font-extrabold text-[#B45309] mt-1">
            {a} % {b} = {pyMod}
          </div>
          <div className="text-xs text-slate-600 mt-1">
            Check: ({pyFloorDiv} * {b}) + {pyMod} = {pyFloorDiv * b + pyMod}
          </div>
        </div>
        <div className="p-4 rounded-xl bg-white border-2 border-[#C7D2FE]">
          <div className="text-xs font-bold text-slate-500">Even / Odd Check</div>
          <div className="font-mono text-lg font-extrabold text-[#4F46E5] mt-1">
            {a} % 2 == {Math.abs(a % 2)}
          </div>
          <div className="text-xs text-slate-600 mt-1">
            {a % 2 === 0 ? `${a} is EVEN` : `${a} is ODD`}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. CH 6: RANGE() & LOOP BLOCK ANIMATOR
// ============================================================================
function LoopRangeLab() {
  const [start, setStart] = useState(2);
  const [stop, setStop] = useState(11);
  const [stepVal, setStepVal] = useState(3);
  const [activeIdx, setActiveIdx] = useState<number>(-1);

  const sequence: number[] = [];
  if (stepVal !== 0) {
    if (stepVal > 0) {
      for (let x = start; x < stop && sequence.length < 18; x += stepVal) sequence.push(x);
    } else {
      for (let x = start; x > stop && sequence.length < 18; x += stepVal) sequence.push(x);
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-3 font-mono text-sm">
          <span className="font-extrabold text-[#1D5B8A]">range(</span>
          <label className="flex items-center gap-1">
            <span className="text-xs text-slate-500 font-sans">start</span>
            <input
              type="number"
              value={start}
              onChange={(e) => {
                setStart(Number(e.target.value));
                setActiveIdx(-1);
              }}
              className="w-16 px-2 py-1 rounded-lg border border-slate-300 text-center font-bold"
            />
          </label>
          <span>,</span>
          <label className="flex items-center gap-1">
            <span className="text-xs text-slate-500 font-sans">stop</span>
            <input
              type="number"
              value={stop}
              onChange={(e) => {
                setStop(Number(e.target.value));
                setActiveIdx(-1);
              }}
              className="w-16 px-2 py-1 rounded-lg border border-slate-300 text-center font-bold"
            />
          </label>
          <span>,</span>
          <label className="flex items-center gap-1">
            <span className="text-xs text-slate-500 font-sans">step</span>
            <input
              type="number"
              value={stepVal}
              onChange={(e) => {
                const v = Number(e.target.value);
                setStepVal(v === 0 ? 1 : v);
                setActiveIdx(-1);
              }}
              className="w-16 px-2 py-1 rounded-lg border border-slate-300 text-center font-bold"
            />
          </label>
          <span className="font-extrabold text-[#1D5B8A]">)</span>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setStart(0);
              setStop(6);
              setStepVal(1);
              setActiveIdx(-1);
            }}
            className="btn-quest btn-quest-white px-2.5 py-1 text-xs rounded-xl"
          >
            range(0, 6, 1)
          </button>
          <button
            type="button"
            onClick={() => {
              setStart(10);
              setStop(0);
              setStepVal(-1);
              setActiveIdx(-1);
            }}
            className="btn-quest btn-quest-white px-2.5 py-1 text-xs rounded-xl"
          >
            Countdown 10..1
          </button>
          <button
            type="button"
            disabled={sequence.length === 0}
            onClick={() => setActiveIdx((i) => (i + 1 >= sequence.length ? 0 : i + 1))}
            className="btn-quest btn-quest-emerald px-3.5 py-1 text-xs rounded-xl"
          >
            <StepForward className="w-3.5 h-3.5" />
            Step Loop
          </button>
        </div>
      </div>

      {/* Generated Tiles */}
      <div className="bg-white p-4 rounded-xl border border-slate-200">
        <div className="text-xs font-bold text-slate-500 mb-3">
          Produces {sequence.length} iteration{sequence.length === 1 ? '' : 's'} (stop = {stop} is strictly excluded):
        </div>
        {sequence.length === 0 ? (
          <div className="text-sm font-bold text-[#EF4444]">
            Empty sequence! With step {stepVal}, starting at {start} never moves toward {stop}.
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {sequence.map((val, idx) => {
              const isActive = idx === activeIdx;
              const isVisited = idx < activeIdx;
              return (
                <button
                  key={`${val}-${idx}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`min-w-12 px-3 py-2.5 rounded-xl font-mono text-base font-extrabold border-2 cursor-pointer transition-transform ${
                    isActive
                      ? 'bg-[#16A34A] text-white border-[#117A37] scale-110 shadow-md'
                      : isVisited
                        ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#1D5B8A]'
                  }`}
                >
                  {val}
                </button>
              );
            })}
            <div className="px-3 py-2.5 rounded-xl font-mono text-sm font-bold border-2 border-dashed border-rose-300 text-rose-500 bg-rose-50">
              stop: {stop}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 4. CH 7: STRING POSITIVE/NEGATIVE INDEX & SLICER LAB
// ============================================================================
function StringSlicerLab() {
  const [word, setWord] = useState('PYTHON');
  const [startStr, setStartStr] = useState('1');
  const [stopStr, setStopStr] = useState('5');
  const [stepStr, setStepStr] = useState('1');

  const chars = Array.from(word);
  const len = chars.length;

  // Emulate exact Python slice indices
  const step = stepStr.trim() === '' ? 1 : Number(stepStr) || 1;
  const parseBound = (raw: string, fallback: number) => {
    if (raw.trim() === '') return fallback;
    let v = Number(raw);
    if (Number.isNaN(v)) return fallback;
    if (v < 0) v = len + v;
    return v;
  };

  const selectedIndices: number[] = [];
  if (len > 0 && step !== 0) {
    if (step > 0) {
      const s = Math.max(0, Math.min(len, parseBound(startStr, 0)));
      const e = Math.max(0, Math.min(len, parseBound(stopStr, len)));
      for (let i = s; i < e; i += step) selectedIndices.push(i);
    } else {
      const s = Math.max(-1, Math.min(len - 1, parseBound(startStr, len - 1)));
      const e = Math.max(-1, Math.min(len - 1, parseBound(stopStr, -1)));
      for (let i = s; i > e; i += step) selectedIndices.push(i);
    }
  }
  const slicedWord = selectedIndices.map((i) => chars[i]).join('');
  const expr = `s[${startStr}:${stopStr}${stepStr === '1' || stepStr === '' ? '' : `:${stepStr}`}]`;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm font-bold text-slate-700">
            s =
            <input
              type="text"
              maxLength={14}
              value={word}
              onChange={(e) => setWord(e.target.value || 'PYTHON')}
              className="w-36 px-3 py-1.5 rounded-lg border-2 border-slate-300 font-mono font-bold text-[#1D5B8A]"
            />
          </label>
          <div className="flex items-center gap-1.5 font-mono text-sm">
            <span className="font-bold text-slate-500">s[</span>
            <input
              type="text"
              value={startStr}
              onChange={(e) => setStartStr(e.target.value)}
              placeholder="start"
              className="w-12 px-1.5 py-1 rounded border border-slate-300 text-center font-bold"
            />
            <span>:</span>
            <input
              type="text"
              value={stopStr}
              onChange={(e) => setStopStr(e.target.value)}
              placeholder="stop"
              className="w-12 px-1.5 py-1 rounded border border-slate-300 text-center font-bold"
            />
            <span>:</span>
            <input
              type="text"
              value={stepStr}
              onChange={(e) => setStepStr(e.target.value)}
              placeholder="1"
              className="w-12 px-1.5 py-1 rounded border border-slate-300 text-center font-bold"
            />
            <span className="font-bold text-slate-500">]</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setWord('COMPUTER');
              setStartStr('2');
              setStopStr('5');
              setStepStr('1');
            }}
            className="btn-quest btn-quest-white px-2.5 py-1 text-xs rounded-xl"
          >
            "COMPUTER"[2:5]
          </button>
          <button
            type="button"
            onClick={() => {
              setStartStr('');
              setStopStr('');
              setStepStr('-1');
            }}
            className="btn-quest btn-quest-gold px-2.5 py-1 text-xs rounded-xl"
          >
            Reverse [::-1]
          </button>
        </div>
      </div>

      {/* Character Tiles */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 overflow-x-auto">
        <div className="flex items-center gap-2 min-w-max py-2">
          {chars.map((ch, idx) => {
            const neg = idx - len;
            const orderPos = selectedIndices.indexOf(idx);
            const isSelected = orderPos !== -1;
            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <span className="font-mono text-xs font-bold text-[#1D5B8A]">{idx}</span>
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono text-xl font-extrabold border-2 transition-transform ${
                    isSelected
                      ? 'bg-[#16A34A] text-white border-[#117A37] scale-105 shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {ch === ' ' ? '␣' : ch}
                </div>
                <span className="font-mono text-xs font-bold text-[#EF4444]">{neg}</span>
              </div>
            );
          })}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono text-sm">
            <span className="text-slate-500">Expression: </span>
            <span className="font-extrabold text-[#1D5B8A]">{expr}</span>
          </div>
          <div className="px-4 py-1.5 rounded-xl bg-[#0F172A] text-[#4ADE80] font-mono text-base font-extrabold">
            "{slicedWord}"
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. CH 8: LIST ALIASING VS COPY MEMORY VISUALIZER
// ============================================================================
function ListAliasingLab() {
  const [sharedList, setSharedList] = useState<number[]>([10, 20, 30]);
  const [cloneList, setCloneList] = useState<number[]>([10, 20, 30]);
  const [lastAction, setLastAction] = useState('Initialised: a = [10, 20, 30]; alias = a; clone = a.copy()');

  function appendAlias() {
    const nextVal = sharedList.length ? sharedList[sharedList.length - 1] + 10 : 10;
    setSharedList((prev) => [...prev, nextVal]);
    setLastAction(`alias.append(${nextVal}) -> BOTH a and alias changed because they point to the SAME list!`);
  }

  function appendClone() {
    const nextVal = cloneList.length ? cloneList[cloneList.length - 1] + 5 : 5;
    setCloneList((prev) => [...prev, nextVal]);
    setLastAction(`clone.append(${nextVal}) -> ONLY clone changed; a and alias stayed untouched!`);
  }

  function popA() {
    if (sharedList.length === 0) return;
    const removed = sharedList[sharedList.length - 1];
    setSharedList((prev) => prev.slice(0, -1));
    setLastAction(`a.pop() removed ${removed} -> alias lost ${removed} too!`);
  }

  function reset() {
    setSharedList([10, 20, 30]);
    setCloneList([10, 20, 30]);
    setLastAction('Reset to initial lists.');
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={appendAlias} className="btn-quest btn-quest-cobalt px-3.5 py-2 text-xs rounded-xl">
          <Plus className="w-3.5 h-3.5" />
          alias.append()
        </button>
        <button type="button" onClick={popA} className="btn-quest btn-quest-coral px-3.5 py-2 text-xs rounded-xl">
          <Trash2 className="w-3.5 h-3.5" />
          a.pop()
        </button>
        <button type="button" onClick={appendClone} className="btn-quest btn-quest-emerald px-3.5 py-2 text-xs rounded-xl">
          <Plus className="w-3.5 h-3.5" />
          clone.append()
        </button>
        <button type="button" onClick={reset} className="btn-quest btn-quest-white px-3.5 py-2 text-xs rounded-xl">
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Memory Pointer Diagram */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-[#EFF6FF] border-2 border-[#93C5FD]">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#1D5B8A] text-white font-mono text-xs font-extrabold">a</span>
            <span className="text-xs font-bold text-[#1D5B8A]">AND</span>
            <span className="px-2.5 py-1 rounded-lg bg-[#4F46E5] text-white font-mono text-xs font-extrabold">alias = a</span>
            <span className="text-xs font-bold text-slate-600 ml-auto">id: 0x7A01 (SHARED!)</span>
          </div>
          <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-white border border-[#BFDBFE] min-h-14 items-center">
            {sharedList.length === 0 ? (
              <span className="font-mono text-sm text-slate-400">[ ] empty</span>
            ) : (
              sharedList.map((v, idx) => (
                <div key={idx} className="px-3 py-1.5 rounded-lg bg-[#DBEAFE] text-[#1E3A8A] font-mono text-sm font-extrabold">
                  {v}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#F0FDF4] border-2 border-[#86EFAC]">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#16A34A] text-white font-mono text-xs font-extrabold">
              clone = a.copy()
            </span>
            <span className="text-xs font-bold text-slate-600 ml-auto">id: 0x9F44 (SEPARATE!)</span>
          </div>
          <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-white border border-[#BBF7D0] min-h-14 items-center">
            {cloneList.map((v, idx) => (
              <div key={idx} className="px-3 py-1.5 rounded-lg bg-[#DCFCE7] text-[#166534] font-mono text-sm font-extrabold">
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 rounded-xl bg-[#0F172A] text-[#F5C518] font-mono text-xs font-semibold">
        {lastAction}
      </div>
    </div>
  );
}

// ============================================================================
// 6. CH 9: INTERACTIVE SET VENN DIAGRAM LAB
// ============================================================================
function SetVennLab() {
  type OpKey = 'union' | 'intersection' | 'diffAB' | 'symDiff';
  const [op, setOp] = useState<OpKey>('intersection');

  const onlyA = ['Ann', 'Nadiw'];
  const both = ['Mei', 'Ravi'];
  const onlyB = ['Tom'];

  const meta: Record<
    OpKey,
    { symbol: string; expr: string; label: string; result: string[]; fillLeft: string; fillMid: string; fillRight: string }
  > = {
    union: {
      symbol: '|',
      expr: 'ai_club | chess',
      label: 'Union (in EITHER club)',
      result: [...onlyA, ...both, ...onlyB],
      fillLeft: '#3B82F6',
      fillMid: '#2563EB',
      fillRight: '#3B82F6',
    },
    intersection: {
      symbol: '&',
      expr: 'ai_club & chess',
      label: 'Intersection (in BOTH clubs)',
      result: both,
      fillLeft: '#E2E8F0',
      fillMid: '#16A34A',
      fillRight: '#E2E8F0',
    },
    diffAB: {
      symbol: '-',
      expr: 'ai_club - chess',
      label: 'Difference (AI club ONLY)',
      result: onlyA,
      fillLeft: '#F59E0B',
      fillMid: '#E2E8F0',
      fillRight: '#E2E8F0',
    },
    symDiff: {
      symbol: '^',
      expr: 'ai_club ^ chess',
      label: 'Symmetric Diff (in ONE club, not both)',
      result: [...onlyA, ...onlyB],
      fillLeft: '#4F46E5',
      fillMid: '#E2E8F0',
      fillRight: '#4F46E5',
    },
  };

  const cur = meta[op];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ['union', 'Union ( | )'],
            ['intersection', 'Intersection ( & )'],
            ['diffAB', 'Difference ( - )'],
            ['symDiff', 'Symmetric Diff ( ^ )'],
          ] as [OpKey, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setOp(key)}
            className={`btn-quest px-3.5 py-2 text-xs rounded-xl ${
              op === key ? 'btn-quest-cobalt' : 'btn-quest-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-white p-4 rounded-xl border border-slate-200">
        <svg viewBox="0 0 360 190" className="w-full max-w-sm mx-auto">
          <defs>
            <clipPath id="clipRight">
              <circle cx="220" cy="100" r="72" />
            </clipPath>
          </defs>
          {/* Left Circle */}
          <circle cx="140" cy="100" r="72" fill={cur.fillLeft} fillOpacity="0.4" stroke="#1D5B8A" strokeWidth="3" />
          {/* Right Circle */}
          <circle cx="220" cy="100" r="72" fill={cur.fillRight} fillOpacity="0.4" stroke="#0D9488" strokeWidth="3" />
          {/* Intersection Lens */}
          <circle cx="140" cy="100" r="72" clipPath="url(#clipRight)" fill={cur.fillMid} fillOpacity="0.72" />

          <text x="108" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1D5B8A">ai_club</text>
          <text x="252" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0D9488">chess</text>

          <text x="105" y="95" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Ann</text>
          <text x="105" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Nadiw</text>

          <text x="180" y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill={cur.fillMid === '#E2E8F0' ? '#475569' : '#FFFFFF'}>Mei</text>
          <text x="180" y="114" textAnchor="middle" fontSize="12" fontWeight="800" fill={cur.fillMid === '#E2E8F0' ? '#475569' : '#FFFFFF'}>Ravi</text>

          <text x="255" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">Tom</text>
        </svg>

        <div className="space-y-3">
          <div className="text-sm font-extrabold text-slate-800">{cur.label}</div>
          <div className="p-3 rounded-xl bg-[#0F172A] text-white font-mono text-sm">
            <div className="text-slate-400 text-xs mb-1">&gt;&gt;&gt; {cur.expr}</div>
            <div className="text-[#4ADE80] font-bold">{`{${cur.result.map((x) => `'${x}'`).join(', ')}}`}</div>
          </div>
          <div className="text-xs text-slate-600">
            Sets automatically keep items unique and check membership in O(1) average time.
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. CH 11: INTERACTIVE STRUCTURE CHART DECOMPOSITION TREE
// ============================================================================
function StructureChartLab() {
  const nodes = [
    {
      id: 'main',
      label: 'main()',
      role: 'Top-level coordinator',
      params: 'None',
      returns: 'None',
      stub: 'def main():\n    marks = read_marks()\n    avg, hi = calc_stats(marks)\n    print_report(marks, avg, hi)',
    },
    {
      id: 'read',
      label: 'read_marks()',
      role: 'Validated input loop until -1',
      params: 'None',
      returns: 'list[int] (validated marks)',
      stub: 'def read_marks():\n    # sentinel -1 loop with try/except\n    return marks',
    },
    {
      id: 'stats',
      label: 'calc_stats(marks)',
      role: 'Pure calculation (easy to unit test!)',
      params: 'marks: list[int]',
      returns: 'tuple (avg, highest)',
      stub: 'def calc_stats(marks):\n    return sum(marks)/len(marks), max(marks)',
    },
    {
      id: 'grade',
      label: 'grade(mark)',
      role: 'Maps 0..100 score to A/B/C/D/F',
      params: 'mark: int',
      returns: 'str ("A".."F")',
      stub: 'def grade(mark):\n    if mark >= 70: return "A"\n    ...',
    },
    {
      id: 'report',
      label: 'print_report(...)',
      role: 'Formatted display output only',
      params: 'marks, avg, hi',
      returns: 'None',
      stub: 'def print_report(marks, avg, hi):\n    for m in marks:\n        print(m, grade(m))',
    },
  ];
  const [selected, setSelected] = useState(nodes[0]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200">
        <div className="text-xs font-bold text-slate-500 mb-3">
          Click any module box in the Structure Chart to inspect its parameters, return value &amp; single cohesive job:
        </div>
        {/* Tree visual */}
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setSelected(nodes[0])}
            className={`px-5 py-2.5 rounded-xl font-mono text-sm font-extrabold border-2 cursor-pointer transition-colors ${
              selected.id === 'main'
                ? 'bg-[#1D5B8A] text-white border-[#133E5F]'
                : 'bg-[#EFF6FF] text-[#1D5B8A] border-[#93C5FD] hover:bg-[#DBEAFE]'
            }`}
          >
            main()
          </button>

          <div className="w-3/4 h-0.5 bg-slate-300" />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
            {nodes.slice(1).map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelected(n)}
                className={`px-3 py-2.5 rounded-xl font-mono text-xs font-extrabold border-2 cursor-pointer transition-colors ${
                  selected.id === n.id
                    ? 'bg-[#0D9488] text-white border-[#0A6E65]'
                    : 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4] hover:bg-[#CCFBF1]'
                }`}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-xl border border-slate-200">
        <div className="space-y-2 text-sm">
          <div className="font-mono font-extrabold text-base text-[#1D5B8A]">{selected.label}</div>
          <div>
            <span className="font-bold text-slate-600">Single Job: </span>
            <span className="text-slate-800">{selected.role}</span>
          </div>
          <div>
            <span className="font-bold text-slate-600">Inputs (Parameters): </span>
            <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded">{selected.params}</span>
          </div>
          <div>
            <span className="font-bold text-slate-600">Output (Return): </span>
            <span className="font-mono text-xs bg-[#DCFCE7] text-[#166534] px-2 py-0.5 rounded">{selected.returns}</span>
          </div>
        </div>
        <pre className="p-3 rounded-xl bg-[#0F172A] text-[#E2E8F0] font-mono text-xs leading-5 overflow-x-auto">
          {selected.stub}
        </pre>
      </div>
    </div>
  );
}

// ============================================================================
// 8. CH 14: SEARCHING RACE & SORTING BAR ANIMATOR
// ============================================================================
function AlgoArenaLab() {
  const [mode, setMode] = useState<'search' | 'sort'>('search');

  // Search state
  const sortedData = [4, 7, 11, 15, 19, 23, 30, 42];
  const [target, setTarget] = useState(23);
  const [searchStep, setSearchStep] = useState(0);

  // Precompute Binary Search trace
  const binTrace: { low: number; high: number; mid: number; found: boolean }[] = [];
  {
    let l = 0;
    let h = sortedData.length - 1;
    while (l <= h) {
      const m = Math.floor((l + h) / 2);
      const found = sortedData[m] === target;
      binTrace.push({ low: l, high: h, mid: m, found });
      if (found) break;
      if (target < sortedData[m]) h = m - 1;
      else l = m + 1;
    }
  }
  const linIndex = sortedData.indexOf(target);
  const linTotal = linIndex === -1 ? sortedData.length : linIndex + 1;
  const currentBin = binTrace[Math.min(searchStep, binTrace.length - 1)];
  const currentLinPos = Math.min(searchStep, linTotal - 1);

  // Sort state (Bubble Sort steps)
  const initialBars = [38, 14, 52, 21, 9, 44];
  const [sortAlgo, setSortAlgo] = useState<'bubble' | 'selection'>('bubble');
  const [sortFrameIdx, setSortFrameIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);

  const sortFrames: { arr: number[]; active: number[]; sortedFrom: number; swaps: number; note: string }[] = [];
  {
    const arr = [...initialBars];
    let swaps = 0;
    sortFrames.push({ arr: [...arr], active: [], sortedFrom: arr.length, swaps: 0, note: 'Initial unsorted list' });
    if (sortAlgo === 'bubble') {
      for (let i = 0; i < arr.length - 1; i++) {
        let swapped = false;
        for (let j = 0; j < arr.length - 1 - i; j++) {
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            swaps++;
            swapped = true;
            sortFrames.push({
              arr: [...arr],
              active: [j, j + 1],
              sortedFrom: arr.length - i,
              swaps,
              note: `Swapped ${arr[j + 1]} and ${arr[j]} (Pass ${i + 1})`,
            });
          } else {
            sortFrames.push({
              arr: [...arr],
              active: [j, j + 1],
              sortedFrom: arr.length - i,
              swaps,
              note: `Compared ${arr[j]} <= ${arr[j + 1]} (no swap)`,
            });
          }
        }
        if (!swapped) break;
      }
      sortFrames.push({ arr: [...arr], active: [], sortedFrom: 0, swaps, note: `Sorted! Total swaps: ${swaps}` });
    } else {
      for (let i = 0; i < arr.length - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < arr.length; j++) {
          if (arr[j] < arr[minIdx]) minIdx = j;
        }
        if (minIdx !== i) {
          [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
          swaps++;
        }
        sortFrames.push({
          arr: [...arr],
          active: [i, minIdx],
          sortedFrom: i + 1,
          swaps,
          note: `Placed smallest (${arr[i]}) at index ${i} (swaps so far: ${swaps})`,
        });
      }
      sortFrames.push({ arr: [...arr], active: [], sortedFrom: arr.length, swaps, note: `Selection sort done! Only ${swaps} swaps total.` });
    }
  }

  useEffect(() => {
    if (!autoPlay || mode !== 'sort') return;
    if (sortFrameIdx >= sortFrames.length - 1) {
      setAutoPlay(false);
      return;
    }
    const timer = window.setTimeout(() => setSortFrameIdx((i) => i + 1), 450);
    return () => window.clearTimeout(timer);
  }, [autoPlay, mode, sortFrameIdx, sortFrames.length]);

  const currentSort = sortFrames[Math.min(sortFrameIdx, sortFrames.length - 1)];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setMode('search');
            setAutoPlay(false);
          }}
          className={`btn-quest px-4 py-2 text-xs rounded-xl ${mode === 'search' ? 'btn-quest-cobalt' : 'btn-quest-white'}`}
        >
          Linear vs Binary Search Race
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('sort');
            setSortFrameIdx(0);
          }}
          className={`btn-quest px-4 py-2 text-xs rounded-xl ${mode === 'sort' ? 'btn-quest-emerald' : 'btn-quest-white'}`}
        >
          Bubble vs Selection Sort Animator
        </button>
      </div>

      {mode === 'search' ? (
        <div className="space-y-4 bg-white p-4 rounded-xl border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-600">Pick Target:</span>
              {sortedData.map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setTarget(val);
                    setSearchStep(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold cursor-pointer ${
                    target === val ? 'bg-[#1D5B8A] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSearchStep(0)}
                className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setSearchStep((s) => Math.min(Math.max(binTrace.length, linTotal) - 1, s + 1))}
                className="btn-quest btn-quest-cobalt px-3.5 py-1.5 text-xs rounded-xl"
              >
                <StepForward className="w-3.5 h-3.5" />
                Step Race
              </button>
            </div>
          </div>

          {/* Binary Search Row */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-[#16A34A]">Binary Search (Halves window each step)</span>
              <span className="font-mono text-[#16A34A]">
                Checks: {Math.min(searchStep + 1, binTrace.length)} / {binTrace.length}
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {sortedData.map((v, idx) => {
                const inRange = currentBin && idx >= currentBin.low && idx <= currentBin.high;
                const isMid = currentBin && idx === currentBin.mid;
                return (
                  <div
                    key={v}
                    className={`p-2 rounded-lg text-center font-mono text-sm font-extrabold border-2 ${
                      isMid && currentBin.found
                        ? 'bg-[#16A34A] text-white border-[#117A37]'
                        : isMid
                          ? 'bg-[#F5C518] text-[#0F172A] border-[#C89B05]'
                          : inRange
                            ? 'bg-[#EFF6FF] text-[#1D5B8A] border-[#93C5FD]'
                            : 'bg-slate-100 text-slate-400 border-slate-200'
                    }`}
                  >
                    <div>{v}</div>
                    <div className="text-[10px] font-bold">{isMid ? 'MID' : idx}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Linear Search Row */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold mb-2">
              <span className="text-[#4F46E5]">Linear Search (Checks left-to-right one by one)</span>
              <span className="font-mono text-[#4F46E5]">
                Checks: {Math.min(searchStep + 1, linTotal)} / {linTotal}
              </span>
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {sortedData.map((v, idx) => {
                const isHere = idx === currentLinPos;
                const found = isHere && v === target;
                return (
                  <div
                    key={v}
                    className={`p-2 rounded-lg text-center font-mono text-sm font-extrabold border-2 ${
                      found
                        ? 'bg-[#16A34A] text-white border-[#117A37]'
                        : isHere
                          ? 'bg-[#4F46E5] text-white border-[#3730A3]'
                          : idx < currentLinPos
                            ? 'bg-slate-100 text-slate-400 border-slate-200'
                            : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <div>{v}</div>
                    <div className="text-[10px]">{idx}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4 bg-white p-4 rounded-xl border border-slate-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setSortAlgo('bubble');
                  setSortFrameIdx(0);
                  setAutoPlay(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  sortAlgo === 'bubble' ? 'bg-[#1D5B8A] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                Bubble Sort
              </button>
              <button
                type="button"
                onClick={() => {
                  setSortAlgo('selection');
                  setSortFrameIdx(0);
                  setAutoPlay(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                  sortAlgo === 'selection' ? 'bg-[#0D9488] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                Selection Sort
              </button>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setSortFrameIdx(0);
                  setAutoPlay(false);
                }}
                className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => setSortFrameIdx((i) => Math.min(sortFrames.length - 1, i + 1))}
                className="btn-quest btn-quest-cobalt px-3 py-1.5 text-xs rounded-xl"
              >
                <StepForward className="w-3.5 h-3.5" />
                Step
              </button>
              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="btn-quest btn-quest-emerald px-3.5 py-1.5 text-xs rounded-xl"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {autoPlay ? 'Pause' : 'Auto Play'}
              </button>
            </div>
          </div>

          {/* Animated Bars */}
          <div className="flex items-end justify-center gap-3 h-44 pt-4 px-2 bg-slate-50 rounded-xl border border-slate-100">
            {currentSort.arr.map((val, idx) => {
              const isActive = currentSort.active.includes(idx);
              const heightPct = Math.round((val / 56) * 100);
              return (
                <div key={idx} className="flex flex-col items-center gap-1.5 flex-1 max-w-16 h-full justify-end">
                  <span className="font-mono text-xs font-extrabold text-slate-800">{val}</span>
                  <div
                    style={{ height: `${heightPct}%` }}
                    className={`w-full rounded-t-xl transition-[height,background-color] duration-300 ${
                      isActive ? 'bg-[#F5C518] border-2 border-[#B45309]' : 'bg-[#1D5B8A]'
                    }`}
                  />
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
            <span className="text-slate-700">{currentSort.note}</span>
            <span className="font-mono px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E]">
              Swaps: {currentSort.swaps} | Step {sortFrameIdx + 1}/{sortFrames.length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 9. CH 15: INTERACTIVE 3-AREA GIT TIME MACHINE SIMULATOR
// ============================================================================
function GitTimeMachineLab() {
  const [workingFiles, setWorkingFiles] = useState<string[]>(['greetings.txt (edited)']);
  const [stagedFiles, setStagedFiles] = useState<string[]>([]);
  const [commits, setCommits] = useState<{ id: string; msg: string; branch: string }[]>([
    { id: 'a1b2c3', msg: 'Initial commit', branch: 'main' },
  ]);
  const [remoteCount, setRemoteCount] = useState(1);
  const [branch, setBranch] = useState('main');
  const [logLine, setLogLine] = useState('Ready: try git add . -> git commit -> git push!');

  function editFile() {
    const f = `lesson_${commits.length + 1}.py (modified)`;
    setWorkingFiles((prev) => (prev.includes(f) ? prev : [...prev, f]));
    setLogLine(`Edited ${f} in Working Directory.`);
  }

  function gitAdd() {
    if (workingFiles.length === 0) {
      setLogLine('Working tree clean: nothing to stage.');
      return;
    }
    setStagedFiles((prev) => [...prev, ...workingFiles.map((w) => w.replace(' (edited)', '').replace(' (modified)', ''))]);
    setWorkingFiles([]);
    setLogLine('$ git add .  -> Moved changes into Staging Area!');
  }

  function gitCommit() {
    if (stagedFiles.length === 0) {
      setLogLine('$ git commit -> Nothing staged! Run git add . first.');
      return;
    }
    const id = Math.random().toString(16).slice(2, 8);
    const msg = `Save ${stagedFiles.join(', ')}`;
    setCommits((prev) => [...prev, { id, msg, branch }]);
    setStagedFiles([]);
    setLogLine(`$ git commit -m "${msg}" -> Saved snapshot ${id} on ${branch}!`);
  }

  function gitSwitchBranch() {
    const next = branch === 'main' ? 'feature-ui' : 'main';
    setBranch(next);
    setLogLine(`$ git switch ${next === 'feature-ui' ? '-c feature-ui' : 'main'} -> HEAD now points to ${next}.`);
  }

  function gitPush() {
    if (remoteCount >= commits.length) {
      setLogLine('$ git push -> Everything up-to-date on GitHub.');
      return;
    }
    setRemoteCount(commits.length);
    setLogLine(`$ git push origin ${branch} -> Uploaded ${commits.length} commits to GitHub!`);
  }

  return (
    <div className="space-y-4">
      {/* Git Action Buttons */}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={editFile} className="btn-quest btn-quest-white px-3 py-2 text-xs rounded-xl">
          Edit File
        </button>
        <button type="button" onClick={gitAdd} className="btn-quest btn-quest-gold px-3.5 py-2 text-xs rounded-xl">
          git add .
        </button>
        <button type="button" onClick={gitCommit} className="btn-quest btn-quest-emerald px-3.5 py-2 text-xs rounded-xl">
          <GitCommitHorizontal className="w-3.5 h-3.5" />
          git commit
        </button>
        <button type="button" onClick={gitSwitchBranch} className="btn-quest btn-quest-cobalt px-3.5 py-2 text-xs rounded-xl">
          <GitBranch className="w-3.5 h-3.5" />
          Switch Branch ({branch})
        </button>
        <button type="button" onClick={gitPush} className="btn-quest btn-quest-cobalt px-3.5 py-2 text-xs rounded-xl">
          <UploadCloud className="w-3.5 h-3.5" />
          git push
        </button>
      </div>

      {/* Four Zones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-amber-50 border-2 border-amber-200">
          <div className="text-xs font-extrabold text-amber-800 mb-2">1. Working Directory</div>
          {workingFiles.length === 0 ? (
            <div className="text-xs text-slate-400 italic">Clean</div>
          ) : (
            workingFiles.map((f) => (
              <div key={f} className="text-xs font-mono bg-white px-2 py-1 rounded border border-amber-200 mb-1">
                {f}
              </div>
            ))
          )}
        </div>

        <div className="p-3.5 rounded-xl bg-blue-50 border-2 border-blue-200">
          <div className="text-xs font-extrabold text-blue-800 mb-2">2. Staging Area</div>
          {stagedFiles.length === 0 ? (
            <div className="text-xs text-slate-400 italic">Empty (run git add .)</div>
          ) : (
            stagedFiles.map((f) => (
              <div key={f} className="text-xs font-mono bg-white px-2 py-1 rounded border border-blue-200 mb-1">
                {f}
              </div>
            ))
          )}
        </div>

        <div className="p-3.5 rounded-xl bg-emerald-50 border-2 border-emerald-200">
          <div className="text-xs font-extrabold text-emerald-800 mb-2">3. Local Repo (HEAD: {branch})</div>
          <div className="space-y-1 max-h-28 overflow-y-auto">
            {commits
              .slice()
              .reverse()
              .map((c) => (
                <div key={c.id} className="text-[11px] font-mono bg-white px-2 py-1 rounded border border-emerald-200">
                  <span className="font-extrabold text-[#16A34A]">{c.id}</span> [{c.branch}] {c.msg}
                </div>
              ))}
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-indigo-50 border-2 border-indigo-200">
          <div className="text-xs font-extrabold text-indigo-800 mb-2">4. GitHub Remote</div>
          <div className="text-xs font-bold text-indigo-900">
            Synced commits: <span className="font-mono text-base">{remoteCount}</span> / {commits.length}
          </div>
          <div className="text-[11px] text-indigo-700 mt-1">
            {remoteCount < commits.length ? 'Local is ahead: click git push!' : 'Up to date with origin!'}
          </div>
        </div>
      </div>

      <div className="px-4 py-2.5 rounded-xl bg-[#0F172A] text-[#4ADE80] font-mono text-xs">{logLine}</div>
    </div>
  );
}

// ============================================================================
// WRAPPER EXPORT
// ============================================================================
const LAB_TITLES: Record<VisualizerId, string> = {
  'flowchart-trace': 'Interactive Lab: Flowchart Symbols & Live Trace Table',
  'operators-lab': 'Interactive Lab: Arithmetic, Floor Division & Remainder Explorer',
  'loop-range': 'Interactive Lab: range(start, stop, step) Block Stepper',
  'string-slicer': 'Interactive Lab: String Positive/Negative Index & Slicer',
  'list-aliasing': 'Interactive Lab: List Aliasing vs .copy() Memory Boxes',
  'set-venn': 'Interactive Lab: Set Operations Venn Visualizer',
  'structure-chart': 'Interactive Lab: Top-Down Structure Chart Explorer',
  'algo-arena': 'Interactive Lab: Search Race & Sorting Bar Animator',
  'git-timemachine': 'Interactive Lab: Git 3-Area Time Machine Simulator',
  'oop-blueprint': 'Pro Lab: Class Blueprint vs Independent Object Instances',
  'generator-pipeline': 'Pro Lab: Lazy Generator O(1) Memory vs Eager List RAM',
  'decorator-stack': 'Pro Lab: Interactive @decorator Call-Stack Onion',
  'bigo-curves': 'Pro Lab: Big-O Asymptotic Complexity Growth Curve',
  'asyncio-race': 'Pro Lab: Sync Blocking vs asyncio.gather() Event Loop Race',
};

export function InteractiveVisualizer({ id }: { id: VisualizerId }) {
  return (
    <section className="rounded-2xl border-2 border-[#BAE6FD] bg-gradient-to-br from-[#F0F9FF] via-white to-[#F5F3FF] p-5 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-9 h-9 rounded-xl bg-[#0B1220] text-[#F5C518] flex items-center justify-center shrink-0">
          <Sparkles className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-extrabold text-[#0B1220]">{LAB_TITLES[id]}</h3>
      </div>

      {id === 'flowchart-trace' && <FlowchartTraceLab />}
      {id === 'operators-lab' && <OperatorsLab />}
      {id === 'loop-range' && <LoopRangeLab />}
      {id === 'string-slicer' && <StringSlicerLab />}
      {id === 'list-aliasing' && <ListAliasingLab />}
      {id === 'set-venn' && <SetVennLab />}
      {id === 'structure-chart' && <StructureChartLab />}
      {id === 'algo-arena' && (
        <div className="space-y-6">
          <AlgoMasterStage defaultAlgo="binary-search" allowAlgoSwitch />
          <AlgoArenaLab />
        </div>
      )}
      {id === 'git-timemachine' && <GitTimeMachineLab />}
      {id === 'oop-blueprint' && <OopBlueprintLab />}
      {id === 'generator-pipeline' && <GeneratorPipelineLab />}
      {id === 'decorator-stack' && <DecoratorStackLab />}
      {id === 'bigo-curves' && <BigOCurvesLab />}
      {id === 'asyncio-race' && <AsyncioRaceLab />}
    </section>
  );
}
