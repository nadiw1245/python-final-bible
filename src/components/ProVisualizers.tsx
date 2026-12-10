import { useEffect, useState } from 'react';
import {
  Play,
  RotateCcw,
  StepForward,
  Plus,
  Layers,
  Zap,
  Clock,
  Cpu,
} from 'lucide-react';

// ============================================================================
// 10. CH 16: OOP CLASS BLUEPRINT & LIVE INSTANCE INSPECTOR
// ============================================================================
export function OopBlueprintLab() {
  const [currency, setCurrency] = useState<'USD' | 'LKR'>('USD');
  const [instances, setInstances] = useState([
    { id: 'w1', owner: 'Ada', balance: 250 },
    { id: 'w2', owner: 'Nadiw', balance: 100 },
  ]);
  const [eventLog, setEventLog] = useState('Blueprint ready: deposit on one object OR change shared class currency!');

  function deposit(id: string) {
    setInstances((prev) =>
      prev.map((w) => (w.id === id ? { ...w, balance: w.balance + 50 } : w))
    );
    const target = instances.find((w) => w.id === id);
    setEventLog(`${id}.deposit(50) -> ONLY ${target?.owner}'s instance balance changed!`);
  }

  function spawnInstance() {
    if (instances.length >= 4) return;
    const names = ['Ravi', 'Mei', 'Linus', 'Grace'];
    const name = names[instances.length % names.length];
    const nextId = `w${instances.length + 1}`;
    setInstances((prev) => [...prev, { id: nextId, owner: name, balance: 50 }]);
    setEventLog(`${nextId} = Wallet("${name}", 50) -> New independent object allocated in heap!`);
  }

  function toggleCurrency() {
    const next = currency === 'USD' ? 'LKR' : 'USD';
    setCurrency(next);
    setEventLog(`Wallet.currency = "${next}" -> Class attribute updated across ALL instances instantly!`);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={toggleCurrency} className="btn-quest btn-quest-cobalt px-3.5 py-2 text-xs rounded-xl">
          <Layers className="w-3.5 h-3.5" />
          Wallet.currency = "{currency === 'USD' ? 'LKR' : 'USD'}"
        </button>
        <button
          type="button"
          disabled={instances.length >= 4}
          onClick={spawnInstance}
          className="btn-quest btn-quest-emerald px-3.5 py-2 text-xs rounded-xl"
        >
          <Plus className="w-3.5 h-3.5" />
          Spawn New Wallet Instance
        </button>
        <button
          type="button"
          onClick={() => {
            setCurrency('USD');
            setInstances([
              { id: 'w1', owner: 'Ada', balance: 250 },
              { id: 'w2', owner: 'Nadiw', balance: 100 },
            ]);
            setEventLog('Reset class blueprint and instances.');
          }}
          className="btn-quest btn-quest-white px-3.5 py-2 text-xs rounded-xl"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Class Blueprint */}
        <div className="lg:col-span-4 p-4 rounded-2xl bg-[#EEF2FF] border-2 border-[#A5B4FC] space-y-2.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#4F46E5]">
            Class Blueprint (Shared)
          </div>
          <div className="font-mono text-sm font-extrabold text-[#0F172A]">class Wallet:</div>
          <div className="p-2.5 rounded-xl bg-white border border-[#C7D2FE] font-mono text-xs space-y-1">
            <div className="text-[#4F46E5] font-bold">currency = "{currency}"</div>
            <div className="text-slate-600">def __init__(self, owner, bal)</div>
            <div className="text-slate-600">def deposit(self, amount)</div>
          </div>
          <p className="text-xs text-slate-600">
            Changing <code className="font-mono font-bold">Wallet.currency</code> reflects on every object immediately.
          </p>
        </div>

        {/* Live Instances */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {instances.map((w) => (
            <div
              key={w.id}
              className="p-4 rounded-2xl bg-white border-2 border-slate-200 flex flex-col justify-between gap-3 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-lg bg-[#0F172A] text-[#F5C518] font-mono text-xs font-extrabold">
                  {w.id} (instance)
                </span>
                <span className="font-mono text-xs font-bold text-[#4F46E5]">
                  {currency}
                </span>
              </div>
              <div className="font-mono text-xs space-y-1 text-slate-700">
                <div>
                  self.owner = <span className="font-extrabold text-[#0F172A]">"{w.owner}"</span>
                </div>
                <div>
                  self._balance ={' '}
                  <span className="font-extrabold text-[#16A34A] text-sm">
                    {w.balance} {currency}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => deposit(w.id)}
                className="btn-quest btn-quest-emerald px-3 py-1.5 text-xs rounded-xl w-full"
              >
                +50 {w.id}.deposit(50)
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-2.5 rounded-xl bg-[#0F172A] text-[#4ADE80] font-mono text-xs">
        {eventLog}
      </div>
    </div>
  );
}

// ============================================================================
// 11. CH 17: LAZY GENERATOR PIPELINE VS EAGER LIST RAM LAB
// ============================================================================
export function GeneratorPipelineLab() {
  const [nExp, setNExp] = useState(4); // 10^1 .. 10^7
  const [pulled, setPulled] = useState<number[]>([]);

  const nSize = 10 ** nExp;
  const eagerBytes = Math.round(56 + nSize * 8.5);
  const lazyBytes = 200;

  function formatBytes(b: number) {
    if (b >= 1_000_000) return `${(b / 1_000_000).toFixed(1)} MB`;
    if (b >= 1_000) return `${(b / 1_000).toFixed(1)} KB`;
    return `${b} B`;
  }

  function pullNext() {
    const nextIdx = pulled.length + 1;
    if (nextIdx > 8) return;
    setPulled((prev) => [...prev, nextIdx * nextIdx]);
  }

  const ratioPct = Math.min(100, Math.max(8, (nExp / 7) * 100));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-slate-700">
            Dataset size N = <span className="font-mono text-[#4F46E5]">{nSize.toLocaleString()}</span>
          </span>
          <input
            type="range"
            min={1}
            max={7}
            value={nExp}
            onChange={(e) => setNExp(Number(e.target.value))}
            className="w-36 accent-[#4F46E5]"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setPulled([])}
            className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Stream
          </button>
          <button
            type="button"
            disabled={pulled.length >= 8}
            onClick={pullNext}
            className="btn-quest btn-quest-emerald px-4 py-1.5 text-xs rounded-xl"
          >
            <StepForward className="w-3.5 h-3.5" />
            Call next(gen) ({pulled.length}/8)
          </button>
        </div>
      </div>

      {/* RAM Comparison Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 space-y-2">
          <div className="flex justify-between items-center text-xs font-extrabold text-rose-800">
            <span>Eager List: [x*x for x in range(N)]</span>
            <span className="font-mono text-sm">{formatBytes(eagerBytes)} RAM</span>
          </div>
          <div className="h-4 rounded-full bg-white border border-rose-200 overflow-hidden">
            <div
              style={{ width: `${ratioPct}%` }}
              className="h-full bg-[#EF4444] rounded-full transition-[width] duration-300"
            />
          </div>
          <p className="text-xs text-rose-700">
            Allocates all {nSize.toLocaleString()} values in memory upfront before the loop even begins!
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200 space-y-2">
          <div className="flex justify-between items-center text-xs font-extrabold text-emerald-800">
            <span>Lazy Generator: (x*x for x in range(N))</span>
            <span className="font-mono text-sm">{lazyBytes} B (O(1) Flat!)</span>
          </div>
          <div className="h-4 rounded-full bg-white border border-emerald-200 overflow-hidden">
            <div style={{ width: '4%' }} className="h-full bg-[#16A34A] rounded-full" />
          </div>
          <p className="text-xs text-emerald-800">
            Holds ONLY the current frame + next instruction. Constant 200 bytes even for 10,000,000 items!
          </p>
        </div>
      </div>

      {/* Interactive Yield Valve Output */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
        <div className="text-xs font-bold text-slate-500">
          Values yielded one-by-one on demand via <code className="font-mono font-bold text-[#1D5B8A]">next(gen)</code>:
        </div>
        <div className="flex flex-wrap gap-2 min-h-11 items-center">
          {pulled.length === 0 ? (
            <span className="text-xs text-slate-400 italic">Generator suspended before first yield (click next(gen)!)</span>
          ) : (
            pulled.map((val, i) => (
              <div
                key={i}
                className="px-3.5 py-2 rounded-xl bg-[#4F46E5] text-white font-mono text-sm font-extrabold shadow-xs"
              >
                yield {val}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12. CH 18: INTERACTIVE @DECORATOR CALL-STACK ONION LAB
// ============================================================================
export function DecoratorStackLab() {
  const [useTrace, setUseTrace] = useState(true);
  const [useGuard, setUseGuard] = useState(true);
  const [useCache, setUseCache] = useState(true);
  const [cachedBefore, setCachedBefore] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    'Toggle decorators above and click Invoke to watch how wrapper layers intercept calls!',
  ]);

  function invoke(a: number, b: number) {
    const out: string[] = [];
    if (useTrace) out.push(`1. [@trace] -> Entering multiply(${a}, ${b})`);
    if (useGuard) {
      if (a < 0 || b < 0) {
        out.push(`2. [@ensure_non_negative] BLOCKED! Raised ValueError (core never ran).`);
        setLogs(out);
        return;
      }
      out.push(`2. [@ensure_non_negative] Validated args >= 0 OK`);
    }
    if (useCache && cachedBefore && a === 6 && b === 7) {
      out.push(`3. [@lru_cache] CACHE HIT for (6, 7) -> Instant return 42 in 0.001 ms! (core skipped)`);
      if (useTrace) out.push(`4. [@trace] <- Returned 42`);
      setLogs(out);
      return;
    }
    out.push(`3. [core multiply] Computing ${a} * ${b} = ${a * b}`);
    if (useCache && a === 6 && b === 7) {
      setCachedBefore(true);
      out.push(`4. [@lru_cache] Stored (6, 7) -> 42 in cache`);
    }
    if (useTrace) out.push(`5. [@trace] <- Returned ${a * b}`);
    setLogs(out);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setUseTrace((v) => !v)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold border-2 cursor-pointer ${
              useTrace ? 'bg-[#EFF6FF] border-[#1D5B8A] text-[#1D5B8A]' : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            @trace {useTrace ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => setUseGuard((v) => !v)}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold border-2 cursor-pointer ${
              useGuard ? 'bg-[#FEF3C7] border-[#D97706] text-[#92400E]' : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            @ensure_non_negative {useGuard ? 'ON' : 'OFF'}
          </button>
          <button
            type="button"
            onClick={() => {
              setUseCache((v) => !v);
              setCachedBefore(false);
            }}
            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-extrabold border-2 cursor-pointer ${
              useCache ? 'bg-[#DCFCE7] border-[#16A34A] text-[#166534]' : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            @lru_cache {useCache ? 'ON' : 'OFF'}
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => invoke(6, 7)}
            className="btn-quest btn-quest-emerald px-3.5 py-1.5 text-xs rounded-xl"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Call multiply(6, 7){useCache && cachedBefore ? ' (Cache Hit!)' : ''}
          </button>
          <button
            type="button"
            onClick={() => invoke(-3, 7)}
            className="btn-quest btn-quest-coral px-3.5 py-1.5 text-xs rounded-xl"
          >
            Test multiply(-3, 7)
          </button>
        </div>
      </div>

      {/* Concentric Onion Stack */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div
          className={`p-4 rounded-2xl border-2 transition-colors ${
            useTrace ? 'bg-[#EFF6FF] border-[#1D5B8A]' : 'bg-slate-50 border-dashed border-slate-300'
          }`}
        >
          <div className="font-mono text-xs font-extrabold text-[#1D5B8A] mb-2">@trace (outermost)</div>
          <div
            className={`p-4 rounded-2xl border-2 transition-colors ${
              useGuard ? 'bg-[#FEFCE8] border-[#D97706]' : 'bg-slate-50 border-dashed border-slate-300'
            }`}
          >
            <div className="font-mono text-xs font-extrabold text-[#B45309] mb-2">@ensure_non_negative</div>
            <div
              className={`p-4 rounded-2xl border-2 transition-colors ${
                useCache ? 'bg-[#F0FDF4] border-[#16A34A]' : 'bg-slate-50 border-dashed border-slate-300'
              }`}
            >
              <div className="font-mono text-xs font-extrabold text-[#166534] mb-2">@lru_cache</div>
              <div className="p-3 rounded-xl bg-[#0F172A] text-white font-mono text-xs font-extrabold text-center">
                def multiply(a, b): return a * b
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#0F172A] text-slate-100 font-mono text-xs leading-6 space-y-1 min-h-48">
          <div className="text-[#F5C518] font-extrabold uppercase mb-2">Live Wrapper Execution Trace</div>
          {logs.map((line, i) => (
            <div key={i} className={line.includes('BLOCKED') ? 'text-[#FCA5A5]' : line.includes('CACHE HIT') ? 'text-[#4ADE80] font-bold' : 'text-slate-200'}>
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 13. CH 19: INTERACTIVE BIG-O ASYMPTOTIC COMPLEXITY SVG GRAPH
// ============================================================================
export function BigOCurvesLab() {
  const [nVal, setNVal] = useState(64);

  // Build normalized SVG curves over x = 1..100 mapped onto 420x210 plot area
  const W = 420;
  const H = 200;
  const PAD_L = 36;
  const PAD_B = 26;
  const plotW = W - PAD_L - 16;
  const plotH = H - PAD_B - 14;
  const maxY = 180; // visual cap so all curves stay crisp and legible

  function makePath(fn: (x: number) => number) {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const n = 2 + (i / 60) * 98;
      const val = fn(n);
      const x = PAD_L + (i / 60) * plotW;
      const y = 14 + plotH - (val / maxY) * plotH;
      pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }

  const curves = [
    { label: 'O(1)', color: '#16A34A', example: 'dict[k], set lookup', ops: 1, path: makePath(() => 4) },
    { label: 'O(log n)', color: '#0D9488', example: 'Binary search', ops: Math.ceil(Math.log2(nVal)), path: makePath((x) => Math.log2(x) * 4) },
    { label: 'O(n)', color: '#1D5B8A', example: 'Linear scan, sum()', ops: nVal, path: makePath((x) => x * 1.1) },
    { label: 'O(n log n)', color: '#D97706', example: 'Timsort / sorted()', ops: Math.round(nVal * Math.log2(nVal)), path: makePath((x) => (x * Math.log2(x)) / 3.5) },
    { label: 'O(n^2)', color: '#EF4444', example: 'Nested pairs / Bubble sort', ops: nVal * nVal, path: makePath((x) => (x * x) / 14) },
  ];

  const cursorX = PAD_L + ((Math.min(100, nVal) - 2) / 98) * plotW;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex items-center gap-3">
          <Cpu className="w-5 h-5 text-[#4F46E5]" />
          <label className="text-sm font-extrabold text-slate-800">
            Input Elements n = <span className="font-mono text-[#4F46E5]">{nVal.toLocaleString()}</span>
          </label>
          <input
            type="range"
            min={4}
            max={1000}
            step={4}
            value={nVal}
            onChange={(e) => setNVal(Number(e.target.value))}
            className="w-40 accent-[#4F46E5]"
          />
        </div>
        <div className="flex gap-2">
          {[16, 100, 1000].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setNVal(preset)}
              className={`px-3 py-1 rounded-lg font-mono text-xs font-extrabold cursor-pointer ${
                nVal === preset ? 'bg-[#4F46E5] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              n = {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-white p-4 rounded-2xl border border-slate-200">
        <div className="lg:col-span-7">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto">
            <defs>
              <clipPath id="bigoPlotClip">
                <rect x={PAD_L} y={10} width={plotW} height={plotH + 6} />
              </clipPath>
            </defs>
            {/* Grid */}
            {[0.25, 0.5, 0.75, 1].map((frac) => {
              const y = 14 + plotH * (1 - frac);
              return <line key={frac} x1={PAD_L} y1={y} x2={W - 16} y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />;
            })}
            {/* Axes */}
            <line x1={PAD_L} y1={14} x2={PAD_L} y2={14 + plotH} stroke="#64748B" strokeWidth="1.5" />
            <line x1={PAD_L} y1={14 + plotH} x2={W - 16} y2={14 + plotH} stroke="#64748B" strokeWidth="1.5" />
            <text x={W / 2} y={H - 5} textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B">
              Input Size (n)
            </text>
            <text x="12" y={H / 2} textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748B" transform={`rotate(-90 12 ${H / 2})`}>
              Operations
            </text>

            {/* Sweep marker */}
            <line x1={cursorX} y1={14} x2={cursorX} y2={14 + plotH} stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="4 4" />

            {/* Curves cleanly clipped inside plot area */}
            <g clipPath="url(#bigoPlotClip)">
              {curves.map((c) => (
                <path key={c.label} d={c.path} fill="none" stroke={c.color} strokeWidth="3" strokeLinecap="round" />
              ))}
            </g>
          </svg>
        </div>

        <div className="lg:col-span-5 space-y-2">
          {curves.map((c) => (
            <div
              key={c.label}
              className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span style={{ backgroundColor: c.color }} className="w-3 h-3 rounded-full shrink-0" />
                <div className="min-w-0">
                  <div className="font-mono text-xs font-extrabold text-[#0F172A]">{c.label}</div>
                  <div className="text-[11px] text-slate-500 truncate">{c.example}</div>
                </div>
              </div>
              <span style={{ color: c.color }} className="font-mono text-xs font-extrabold shrink-0">
                ~{c.ops.toLocaleString()} ops
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 14. CH 20: SYNC BLOCKING VS ASYNCIO.GATHER() LIVE TIMELINE RACE
// ============================================================================
export function AsyncioRaceLab() {
  const tasks = [
    { name: 'LLM Call A (1.2s)', ms: 1200, color: '#1D5B8A' },
    { name: 'Vector DB B (0.9s)', ms: 900, color: '#0D9488' },
    { name: 'Tool API C (1.5s)', ms: 1500, color: '#4F46E5' },
  ];
  const syncTotal = 3600;
  const asyncTotal = 1500;

  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (elapsed >= syncTotal) {
      setRunning(false);
      return;
    }
    const id = window.setTimeout(() => setElapsed((e) => Math.min(syncTotal, e + 60)), 50);
    return () => window.clearTimeout(id);
  }, [running, elapsed]);

  function startRace() {
    setElapsed(0);
    setRunning(true);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-xl border border-slate-200">
        <div className="flex items-center gap-2.5">
          <Clock className="w-5 h-5 text-[#4F46E5]" />
          <span className="font-mono text-sm font-extrabold text-[#0F172A]">
            Clock: {(elapsed / 1000).toFixed(2)}s
          </span>
          {elapsed >= asyncTotal && (
            <span className="px-2.5 py-0.5 rounded-lg bg-[#DCFCE7] text-[#166534] text-xs font-extrabold">
              asyncio finished in 1.50s (2.4x faster!)
            </span>
          )}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setElapsed(0);
            }}
            className="btn-quest btn-quest-white px-3 py-1.5 text-xs rounded-xl"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={startRace}
            className="btn-quest btn-quest-emerald px-4 py-1.5 text-xs rounded-xl"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            {running ? 'Racing...' : 'Start Live Async Race'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Synchronous Sequential */}
        <div className="p-4 rounded-2xl bg-white border-2 border-rose-200 space-y-3">
          <div className="flex justify-between items-center text-xs font-extrabold">
            <span className="text-rose-700">Synchronous (One at a time)</span>
            <span className="font-mono text-rose-700">{(elapsed / 1000).toFixed(1)}s / 3.6s</span>
          </div>
          {tasks.map((t, i) => {
            const startAt = tasks.slice(0, i).reduce((s, x) => s + x.ms, 0);
            const prog = Math.max(0, Math.min(100, ((elapsed - startAt) / t.ms) * 100));
            return (
              <div key={t.name} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>{t.name}</span>
                  <span>{prog >= 100 ? 'Done' : prog > 0 ? 'Waiting...' : 'Blocked'}</span>
                </div>
                <div className="h-3.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${prog}%`, backgroundColor: '#EF4444' }}
                    className="h-full rounded-full transition-[width] duration-75"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Asyncio Gather */}
        <div className="p-4 rounded-2xl bg-white border-2 border-emerald-200 space-y-3">
          <div className="flex justify-between items-center text-xs font-extrabold">
            <span className="text-emerald-700">await asyncio.gather(A, B, C)</span>
            <span className="font-mono text-emerald-700">
              {(Math.min(elapsed, asyncTotal) / 1000).toFixed(1)}s / 1.5s
            </span>
          </div>
          {tasks.map((t) => {
            const prog = Math.max(0, Math.min(100, (elapsed / t.ms) * 100));
            return (
              <div key={t.name} className="space-y-1">
                <div className="flex justify-between text-xs font-bold text-slate-600">
                  <span>{t.name}</span>
                  <span className="text-emerald-700">{prog >= 100 ? 'Done!' : prog > 0 ? 'Concurrent' : 'Ready'}</span>
                </div>
                <div className="h-3.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    style={{ width: `${prog}%`, backgroundColor: t.color }}
                    className="h-full rounded-full transition-[width] duration-75"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
