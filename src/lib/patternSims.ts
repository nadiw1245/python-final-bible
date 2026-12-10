// Frame generators for the Pattern Lab: every algorithm pattern is simulated in
// TypeScript so the stage can animate instantly (no Python engine needed), while
// the same code can still be executed for real in the Pyodide runner.

export type Tone = 'amber' | 'emerald' | 'sky' | 'rose' | 'violet';

export interface ArrayRow {
  name: string;
  values: (number | string)[];
  active?: number[];
  done?: number[];
  dim?: number[];
  bad?: number[];
  window?: [number, number];
  pointers?: { label: string; index: number; tone?: Tone }[];
}

export interface LinkedView {
  values: number[];
  /** next[i] = index the node points to, or null for None */
  next: (number | null)[];
  pointers: { label: string; index: number | null; tone?: Tone }[];
  active?: number[];
}

export interface TreeView {
  /** heap-indexed values, null = no node */
  values: (number | null)[];
  active?: number[];
  done?: number[];
  queued?: number[];
}

export interface PatternFrame {
  line: number;
  note: string;
  vars: [string, string][];
  arrays?: ArrayRow[];
  stack?: { title: string; items: string[]; hiTop?: boolean; tone?: Tone };
  map?: { title: string; entries: [string, string][]; hi?: string };
  linked?: LinkedView;
  tree?: TreeView;
  calls?: { label: string; detail: string; state: 'active' | 'waiting' | 'returning' }[];
  result?: string;
}

export interface PatternQuiz {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PatternDef {
  id: string;
  title: string;
  family: string;
  difficulty: 'Easy' | 'Medium';
  tagline: string;
  idea: string;
  whenToUse: string[];
  time: string;
  space: string;
  code: string[];
  input: { label: string; kind: 'nums' | 'text'; default: string; hint: string };
  param?: { label: string; default: number; min: number; max: number };
  presets: { label: string; value: string; param?: number }[];
  generate: (raw: string, param: number) => PatternFrame[];
  runnable: (raw: string, param: number) => string;
  quiz: PatternQuiz;
}

export function parseNums(raw: string, max = 10): number[] {
  return raw
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter((s) => s !== '')
    .map(Number)
    .filter((n) => Number.isFinite(n))
    .slice(0, max);
}

function cleanText(raw: string, max = 12): string {
  return raw.replace(/\s+/g, '').slice(0, max);
}

const range = (a: number, b: number) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);

// ---------------------------------------------------------------------------
// 1. Sliding window
// ---------------------------------------------------------------------------
function slidingWindow(raw: string, kRaw: number): PatternFrame[] {
  const nums = parseNums(raw);
  const k = Math.max(1, Math.min(kRaw, nums.length));
  const f: PatternFrame[] = [];
  const row = (extra: Partial<ArrayRow>): ArrayRow[] => [{ name: 'nums', values: nums, ...extra }];
  if (nums.length === 0) return [{ line: 1, note: 'Enter at least one number.', vars: [] }];

  f.push({ line: 1, note: `Find the largest sum of any ${k} neighbours in the list.`, vars: [['k', String(k)]], arrays: row({}) });
  let window = nums.slice(0, k).reduce((a, b) => a + b, 0);
  f.push({
    line: 2,
    note: `Build the first window: sum(nums[:${k}]) = ${window}. This is the only full sum we ever compute.`,
    vars: [['k', String(k)], ['window', String(window)]],
    arrays: row({ window: [0, k - 1], active: range(0, k - 1) }),
  });
  let best = window;
  f.push({
    line: 3,
    note: `The first window is also the best so far: best = ${best}.`,
    vars: [['window', String(window)], ['best', String(best)]],
    arrays: row({ window: [0, k - 1] }),
  });
  for (let right = k; right < nums.length; right++) {
    const left = right - k;
    f.push({
      line: 4,
      note: `Slide right to index ${right}.`,
      vars: [['right', String(right)], ['window', String(window)], ['best', String(best)]],
      arrays: row({ window: [left, right - 1], pointers: [{ label: 'right', index: right, tone: 'sky' }] }),
    });
    window += nums[right];
    f.push({
      line: 5,
      note: `Add the new number ${nums[right]} entering on the right: window = ${window}.`,
      vars: [['right', String(right)], ['window', String(window)], ['best', String(best)]],
      arrays: row({ window: [left, right], active: [right], pointers: [{ label: 'right', index: right, tone: 'sky' }] }),
    });
    window -= nums[left];
    f.push({
      line: 6,
      note: `Drop ${nums[left]} leaving on the left (index ${left}): window = ${window}. No re-summing needed!`,
      vars: [['right', String(right)], ['window', String(window)], ['best', String(best)]],
      arrays: row({ window: [left + 1, right], bad: [left], dim: range(0, left), pointers: [{ label: 'right', index: right, tone: 'sky' }] }),
    });
    const improved = window > best;
    best = Math.max(best, window);
    f.push({
      line: 7,
      note: improved ? `New record! best = ${best}.` : `${window} is not bigger than ${best}, best stays.`,
      vars: [['right', String(right)], ['window', String(window)], ['best', String(best)]],
      arrays: row({ window: [left + 1, right], done: improved ? range(left + 1, right) : [], dim: range(0, left) }),
    });
  }
  f.push({ line: 8, note: `Done in one pass. The best window sum is ${best}.`, vars: [['best', String(best)]], arrays: row({}), result: String(best) });
  return f;
}

// ---------------------------------------------------------------------------
// 2. Two pointers: palindrome
// ---------------------------------------------------------------------------
function palindrome(raw: string): PatternFrame[] {
  const s = cleanText(raw).toLowerCase();
  const chars = s.split('');
  const f: PatternFrame[] = [];
  const row = (extra: Partial<ArrayRow>): ArrayRow[] => [{ name: 's', values: chars, ...extra }];
  f.push({ line: 1, note: `Is "${s}" the same forwards and backwards?`, vars: [['s', `'${s}'`]], arrays: row({}) });
  let left = 0;
  let right = s.length - 1;
  const ptrs = () => [
    { label: 'left', index: left, tone: 'amber' as Tone },
    { label: 'right', index: right, tone: 'sky' as Tone },
  ];
  const matched: number[] = [];
  f.push({ line: 2, note: `Put one pointer at each end: left = ${left}, right = ${right}.`, vars: [['left', String(left)], ['right', String(right)]], arrays: row({ pointers: ptrs() }) });
  while (true) {
    const ok = left < right;
    f.push({
      line: 3,
      note: ok ? `left (${left}) < right (${right}), so keep comparing.` : `The pointers met or crossed: every pair matched.`,
      vars: [['left', String(left)], ['right', String(right)]],
      arrays: row({ pointers: ptrs(), done: [...matched] }),
    });
    if (!ok) break;
    const same = chars[left] === chars[right];
    f.push({
      line: 4,
      note: `Compare s[${left}] = '${chars[left]}' with s[${right}] = '${chars[right]}': ${same ? 'they match' : 'different!'}.`,
      vars: [['left', String(left)], ['right', String(right)]],
      arrays: row({ pointers: ptrs(), active: same ? [left, right] : [], bad: same ? [] : [left, right], done: [...matched] }),
    });
    if (!same) {
      f.push({ line: 5, note: `One mismatch is enough: "${s}" is not a palindrome.`, vars: [['left', String(left)], ['right', String(right)]], arrays: row({ pointers: ptrs(), bad: [left, right], done: [...matched] }), result: 'False' });
      return f;
    }
    matched.push(left, right);
    left += 1;
    f.push({ line: 6, note: `Move left inward to ${left}.`, vars: [['left', String(left)], ['right', String(right)]], arrays: row({ pointers: ptrs(), done: [...matched] }) });
    right -= 1;
    f.push({ line: 7, note: `Move right inward to ${right}.`, vars: [['left', String(left)], ['right', String(right)]], arrays: row({ pointers: ptrs(), done: [...matched] }) });
  }
  f.push({ line: 8, note: `"${s}" is a palindrome.`, vars: [], arrays: row({ done: range(0, chars.length - 1) }), result: 'True' });
  return f;
}

// ---------------------------------------------------------------------------
// 3. Stack: valid parentheses
// ---------------------------------------------------------------------------
function validParens(raw: string): PatternFrame[] {
  const s = raw.replace(/[^()[\]{}]/g, '').slice(0, 12);
  const chars = s.split('');
  const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
  const f: PatternFrame[] = [];
  const stack: string[] = [];
  const row = (extra: Partial<ArrayRow>): ArrayRow[] => [{ name: 's', values: chars, ...extra }];
  const st = (hiTop = false) => ({ title: 'stack', items: [...stack], hiTop });
  f.push({ line: 1, note: `Check whether every bracket in "${s}" is closed in the right order.`, vars: [['s', `'${s}'`]], arrays: row({}), stack: st() });
  f.push({ line: 2, note: 'A lookup table: each closer points to the opener it needs.', vars: [], arrays: row({}), stack: st() });
  f.push({ line: 3, note: 'An empty stack holds the openers that are still waiting for a closer.', vars: [['stack', '[]']], arrays: row({}), stack: st() });
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    const seen = range(0, i - 1);
    f.push({ line: 4, note: `Read character ${i}: '${ch}'.`, vars: [['ch', `'${ch}'`]], arrays: row({ active: [i], done: seen, pointers: [{ label: 'ch', index: i }] }), stack: st() });
    const isCloser = ch in pairs;
    f.push({ line: 5, note: isCloser ? `'${ch}' is a closer.` : `'${ch}' is an opener.`, vars: [['ch', `'${ch}'`]], arrays: row({ active: [i], done: seen, pointers: [{ label: 'ch', index: i }] }), stack: st() });
    if (isCloser) {
      if (stack.length === 0) {
        f.push({ line: 6, note: `Nothing is waiting on the stack, so '${ch}' has no partner.`, vars: [['ch', `'${ch}'`]], arrays: row({ bad: [i], done: seen }), stack: st() });
        f.push({ line: 7, note: 'Invalid string.', vars: [], arrays: row({ bad: [i], done: seen }), stack: st(), result: 'False' });
        return f;
      }
      const top = stack.pop()!;
      const ok = top === pairs[ch];
      f.push({
        line: 6,
        note: ok ? `Pop '${top}' — it is exactly the opener '${ch}' needs. Matched pair!` : `Pop '${top}', but '${ch}' needs '${pairs[ch]}'. Wrong order!`,
        vars: [['ch', `'${ch}'`], ['popped', `'${top}'`]],
        arrays: row({ active: ok ? [i] : [], bad: ok ? [] : [i], done: seen }),
        stack: st(),
      });
      if (!ok) {
        f.push({ line: 7, note: 'Invalid string.', vars: [], arrays: row({ bad: [i], done: seen }), stack: st(), result: 'False' });
        return f;
      }
    } else {
      stack.push(ch);
      f.push({ line: 9, note: `Push '${ch}' on top: it waits for its closer.`, vars: [['ch', `'${ch}'`]], arrays: row({ active: [i], done: seen }), stack: st(true) });
    }
  }
  const ok = stack.length === 0;
  f.push({
    line: 10,
    note: ok ? 'The stack is empty: every opener found its closer. Valid!' : `${stack.length} opener(s) never closed. Invalid.`,
    vars: [['stack', `[${stack.map((c) => `'${c}'`).join(', ')}]`]],
    arrays: row({ done: ok ? range(0, chars.length - 1) : [] }),
    stack: st(),
    result: ok ? 'True' : 'False',
  });
  return f;
}

// ---------------------------------------------------------------------------
// 4. Hash map counting: first unique character
// ---------------------------------------------------------------------------
function firstUnique(raw: string): PatternFrame[] {
  const s = cleanText(raw).toLowerCase();
  const chars = s.split('');
  const count = new Map<string, number>();
  const entries = (): [string, string][] => [...count.entries()].map(([k, v]) => [`'${k}'`, String(v)]);
  const row = (extra: Partial<ArrayRow>): ArrayRow[] => [{ name: 's', values: chars, ...extra }];
  const f: PatternFrame[] = [];
  f.push({ line: 1, note: `Find the first letter in "${s}" that appears only once.`, vars: [['s', `'${s}'`]], arrays: row({}) });
  f.push({ line: 2, note: 'Pass 1 builds a dictionary: letter → how many times it appears.', vars: [], arrays: row({}), map: { title: 'count', entries: [] } });
  chars.forEach((ch, i) => {
    f.push({ line: 3, note: `Read '${ch}'.`, vars: [['ch', `'${ch}'`]], arrays: row({ active: [i], pointers: [{ label: 'ch', index: i }] }), map: { title: 'count', entries: entries() } });
    count.set(ch, (count.get(ch) ?? 0) + 1);
    f.push({ line: 4, note: `count['${ch}'] becomes ${count.get(ch)}. Dictionary updates are O(1).`, vars: [['ch', `'${ch}'`]], arrays: row({ active: [i] }), map: { title: 'count', entries: entries(), hi: `'${ch}'` } });
  });
  const bad: number[] = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    f.push({ line: 5, note: `Pass 2: check index ${i}, '${ch}'.`, vars: [['i', String(i)], ['ch', `'${ch}'`]], arrays: row({ active: [i], bad: [...bad], pointers: [{ label: 'i', index: i }] }), map: { title: 'count', entries: entries(), hi: `'${ch}'` } });
    const c = count.get(ch)!;
    f.push({ line: 6, note: c === 1 ? `count['${ch}'] is 1 — it's unique!` : `count['${ch}'] is ${c}, so skip it.`, vars: [['i', String(i)], ['ch', `'${ch}'`]], arrays: row({ active: c === 1 ? [] : [i], done: c === 1 ? [i] : [], bad: [...bad] }), map: { title: 'count', entries: entries(), hi: `'${ch}'` } });
    if (c === 1) {
      f.push({ line: 7, note: `Return index ${i}.`, vars: [['i', String(i)]], arrays: row({ done: [i], bad: [...bad] }), map: { title: 'count', entries: entries(), hi: `'${ch}'` }, result: String(i) });
      return f;
    }
    bad.push(i);
  }
  f.push({ line: 8, note: 'Every letter repeats, so there is no unique one.', vars: [], arrays: row({ bad }), map: { title: 'count', entries: entries() }, result: '-1' });
  return f;
}

// ---------------------------------------------------------------------------
// 5. Linked list reversal
// ---------------------------------------------------------------------------
function reverseList(raw: string): PatternFrame[] {
  const values = parseNums(raw, 7);
  const n = values.length;
  const next: (number | null)[] = values.map((_, i) => (i + 1 < n ? i + 1 : null));
  const f: PatternFrame[] = [];
  let prev: number | null = null;
  let curr: number | null = n > 0 ? 0 : null;
  let nxt: number | null = null;
  const name = (i: number | null) => (i === null ? 'None' : `Node(${values[i]})`);
  const snap = (line: number, note: string, active: number[] = [], showNxt = true, result?: string): PatternFrame => ({
    line,
    note,
    vars: [['prev', name(prev)], ['curr', name(curr)], ...(showNxt ? ([['nxt', name(nxt)]] as [string, string][]) : [])],
    linked: {
      values,
      next: [...next],
      pointers: [
        { label: 'prev', index: prev, tone: 'violet' },
        { label: 'curr', index: curr, tone: 'amber' },
        ...(showNxt ? [{ label: 'nxt', index: nxt, tone: 'sky' as Tone }] : []),
      ],
      active,
    },
    result,
  });
  f.push(snap(1, 'Reverse the arrows of the list, using only three pointers and no new nodes.', [], false));
  f.push(snap(2, 'prev starts at None: the old head will become the new tail.', [], false));
  f.push(snap(3, `curr starts at the head${n ? `, ${name(0)}` : ''}.`, [], false));
  while (true) {
    f.push(snap(4, curr === null ? 'curr is None: we walked past the last node.' : `curr is ${name(curr)}, keep going.`, curr === null ? [] : [curr]));
    if (curr === null) break;
    nxt = next[curr];
    f.push(snap(5, `Save nxt = ${name(nxt)} BEFORE we break the link, or we lose the rest of the list.`, [curr]));
    next[curr] = prev;
    f.push(snap(6, `Flip the arrow: ${name(curr)}.next now points back to ${name(prev)}.`, [curr]));
    prev = curr;
    f.push(snap(7, `Step prev forward to ${name(prev)}.`, [curr]));
    curr = nxt;
    f.push(snap(8, `Step curr forward to ${name(curr)}.`, curr === null ? [] : [curr]));
  }
  const order: number[] = [];
  for (let i = prev; i !== null; i = next[i]) order.push(values[i]);
  f.push(snap(9, `prev is the new head. List is now ${order.join(' → ')} → None.`, [], true, order.join(' → ')));
  return f;
}

// ---------------------------------------------------------------------------
// 6. Recursion: factorial call stack
// ---------------------------------------------------------------------------
function factorial(_raw: string, nRaw: number): PatternFrame[] {
  const n = Math.max(1, Math.min(nRaw, 6));
  type Call = { n: number; ret?: number };
  const calls: Call[] = [];
  const f: PatternFrame[] = [];
  const view = (activeIdx: number, returning = false) =>
    [...calls].reverse().map((c, ri) => {
      const idx = calls.length - 1 - ri;
      const state: 'active' | 'waiting' | 'returning' = idx === activeIdx ? (returning ? 'returning' : 'active') : 'waiting';
      return {
        label: `factorial(${c.n})`,
        detail: c.ret !== undefined ? `returns ${c.ret}` : idx < calls.length - 1 ? `waiting: ${c.n} * factorial(${c.n - 1})` : 'running…',
        state,
      };
    });
  f.push({ line: 6, note: `Call factorial(${n}). Each call gets its own box (frame) on the call stack.`, vars: [], calls: [] });
  for (let k = n; k >= 1; k--) {
    calls.push({ n: k });
    f.push({ line: 1, note: `Push a new frame for factorial(${k}) with its own n = ${k}.`, vars: [['n', String(k)]], calls: view(calls.length - 1) });
    f.push({ line: 2, note: k <= 1 ? `n = ${k} <= 1: this is the BASE CASE. Recursion stops here.` : `n = ${k} is not <= 1, so recurse.`, vars: [['n', String(k)]], calls: view(calls.length - 1) });
    if (k <= 1) {
      calls[calls.length - 1].ret = 1;
      f.push({ line: 3, note: 'Base case returns 1. Now the stack unwinds.', vars: [['n', String(k)]], calls: view(calls.length - 1, true) });
    } else {
      f.push({ line: 4, note: `${k} * factorial(${k - 1}) can't finish yet: this frame pauses and waits.`, vars: [['n', String(k)]], calls: view(calls.length - 1) });
    }
  }
  calls.pop();
  let acc = 1;
  while (calls.length) {
    const top = calls[calls.length - 1];
    acc = top.n * acc;
    top.ret = acc;
    f.push({ line: 4, note: `Back in factorial(${top.n}): ${top.n} * ${acc / top.n} = ${acc}. Pop the frame and return ${acc}.`, vars: [['n', String(top.n)]], calls: view(calls.length - 1, true) });
    calls.pop();
  }
  f.push({ line: 6, note: `All frames popped. print shows ${acc}.`, vars: [], calls: [], result: String(acc) });
  return f;
}

// ---------------------------------------------------------------------------
// 7. BFS level order on a binary tree
// ---------------------------------------------------------------------------
function parseTree(raw: string): (number | null)[] {
  const parts = raw.split(/[,\s]+/).filter(Boolean).slice(0, 15);
  const vals = parts.map((p) => (/^(null|none|-)$/i.test(p) ? null : Number.isFinite(Number(p)) ? Number(p) : null));
  // drop children of missing parents so the drawing stays honest
  for (let i = 1; i < vals.length; i++) if (vals[Math.floor((i - 1) / 2)] === null) vals[i] = null;
  return vals;
}

function bfs(raw: string): PatternFrame[] {
  const t = parseTree(raw);
  const f: PatternFrame[] = [];
  const result: number[] = [];
  const done: number[] = [];
  const queue: number[] = [];
  const qItems = () => queue.map((i) => String(t[i]));
  const snap = (line: number, note: string, active: number[] = [], res?: string): PatternFrame => ({
    line,
    note,
    vars: [['result', `[${result.join(', ')}]`]],
    tree: { values: t, active, done: [...done], queued: [...queue] },
    stack: { title: 'queue (front → back)', items: qItems(), tone: 'sky' },
    result: res,
  });
  if (!t.length || t[0] === null) return [{ line: 2, note: 'Empty tree.', vars: [], result: '[]' }];
  f.push(snap(2, 'Visit the tree level by level, left to right — Breadth-First Search.'));
  queue.push(0);
  f.push(snap(3, `Start the queue with the root (${t[0]}).`));
  while (true) {
    f.push(snap(4, queue.length ? `Queue has ${queue.length} node(s) waiting.` : 'Queue is empty: every node has been visited.'));
    if (!queue.length) break;
    const node = queue.shift()!;
    f.push(snap(5, `popleft() takes ${t[node]} from the FRONT. First in, first out.`, [node]));
    result.push(t[node]!);
    done.push(node);
    f.push(snap(6, `Record ${t[node]} in result.`, [node]));
    for (const [side, c] of [['left', 2 * node + 1], ['right', 2 * node + 2]] as const) {
      const exists = c < t.length && t[c] !== null;
      f.push(snap(8, exists ? `${side} child ${t[c]} exists.` : `No ${side} child.`, [node]));
      if (exists) {
        queue.push(c);
        f.push(snap(9, `Append ${t[c]} to the BACK of the queue.`, [node]));
      }
    }
  }
  f.push(snap(10, `Level order: [${result.join(', ')}].`, [], `[${result.join(', ')}]`));
  return f;
}

// ---------------------------------------------------------------------------
// 8. Prefix sums
// ---------------------------------------------------------------------------
function prefixSum(raw: string, iRaw: number): PatternFrame[] {
  const nums = parseNums(raw, 8);
  const f: PatternFrame[] = [];
  const prefix: number[] = [0];
  const rows = (extra: { n?: Partial<ArrayRow>; p?: Partial<ArrayRow> } = {}): ArrayRow[] => [
    { name: 'nums', values: nums, ...extra.n },
    { name: 'prefix', values: [...prefix], ...extra.p },
  ];
  if (!nums.length) return [{ line: 1, note: 'Enter some numbers.', vars: [] }];
  const i = 1 % nums.length;
  const j = Math.max(i, Math.min(iRaw, nums.length - 1));
  f.push({ line: 1, note: 'Precompute running totals once, then answer any range-sum question in O(1).', vars: [], arrays: rows() });
  f.push({ line: 2, note: 'prefix[0] = 0 means "the sum of nothing".', vars: [], arrays: rows({ p: { active: [0] } }) });
  nums.forEach((x, idx) => {
    f.push({ line: 3, note: `x = nums[${idx}] = ${x}.`, vars: [['x', String(x)]], arrays: rows({ n: { active: [idx] }, p: { active: [prefix.length - 1] } }) });
    prefix.push(prefix[prefix.length - 1] + x);
    f.push({
      line: 4,
      note: `prefix[${prefix.length - 1}] = prefix[${prefix.length - 2}] + ${x} = ${prefix[prefix.length - 1]} (sum of the first ${idx + 1} numbers).`,
      vars: [['x', String(x)]],
      arrays: rows({ n: { done: range(0, idx) }, p: { active: [prefix.length - 1] } }),
    });
  });
  f.push({ line: 5, note: 'Prefix array built in one O(n) pass.', vars: [], arrays: rows() });
  const ans = prefix[j + 1] - prefix[i];
  f.push({
    line: 7,
    note: `Question: what is sum(nums[${i}:${j + 1}])? (indexes ${i} to ${j})`,
    vars: [['i', String(i)], ['j', String(j)]],
    arrays: rows({ n: { window: [i, j], pointers: [{ label: 'i', index: i }, { label: 'j', index: j, tone: 'sky' }] } }),
  });
  f.push({
    line: 8,
    note: `prefix[${j + 1}] − prefix[${i}] = ${prefix[j + 1]} − ${prefix[i]} = ${ans}. Two lookups, no loop!`,
    vars: [['i', String(i)], ['j', String(j)]],
    arrays: rows({ n: { window: [i, j], done: range(i, j) }, p: { active: [j + 1], bad: [i] } }),
    result: String(ans),
  });
  return f;
}

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------
const pyList = (raw: string, max = 10) => `[${parseNums(raw, max).join(', ')}]`;

export const PATTERNS: PatternDef[] = [
  {
    id: 'sliding-window',
    title: 'Sliding Window',
    family: 'Arrays',
    difficulty: 'Easy',
    tagline: 'Reuse the last answer instead of starting over.',
    idea: 'When you need something about every run of k neighbours, do not re-add k numbers each time. Slide a window one step: add the number that enters, subtract the one that leaves.',
    whenToUse: ['"subarray / substring of size k"', 'longest / shortest run that satisfies a rule', 'moving averages and rolling stats'],
    time: 'O(n)',
    space: 'O(1)',
    code: [
      'def max_window_sum(nums, k):',
      '    window = sum(nums[:k])',
      '    best = window',
      '    for right in range(k, len(nums)):',
      '        window += nums[right]',
      '        window -= nums[right - k]',
      '        best = max(best, window)',
      '    return best',
    ],
    input: { label: 'nums', kind: 'nums', default: '2, 1, 5, 1, 3, 2, 6', hint: 'up to 10 numbers' },
    param: { label: 'k', default: 3, min: 1, max: 6 },
    presets: [
      { label: 'Classic', value: '2, 1, 5, 1, 3, 2, 6', param: 3 },
      { label: 'Negatives', value: '4, -2, -3, 7, 1, -1, 5', param: 2 },
      { label: 'Window = 4', value: '1, 9, 2, 8, 3, 7, 4, 6', param: 4 },
    ],
    generate: slidingWindow,
    runnable: (raw, k) =>
      `def max_window_sum(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for right in range(k, len(nums)):\n        window += nums[right]\n        window -= nums[right - k]\n        best = max(best, window)\n    return best\n\nprint(max_window_sum(${pyList(raw)}, ${k}))\n`,
    quiz: {
      prompt: 'For nums = [2, 1, 5, 1, 3, 2, 6] and k = 3, how many additions does the sliding window do AFTER the first sum?',
      options: ['21 — it re-adds 3 numbers for all 7 windows', '4 — one per slide', '7 — one per number', '3 — one per window size'],
      correctIndex: 1,
      explanation: 'There are 5 windows. The first is summed once; each of the 4 slides does exactly one add (and one subtract). That is why the pattern is O(n) instead of O(n·k).',
    },
  },
  {
    id: 'two-pointers',
    title: 'Two Pointers',
    family: 'Arrays & Strings',
    difficulty: 'Easy',
    tagline: 'Squeeze from both ends toward the middle.',
    idea: 'Put one index at the start and one at the end. Compare, then move one or both inward. Each step throws away options you never need to check, so one pass is enough.',
    whenToUse: ['palindromes and mirrored checks', 'pair sums in a sorted list', 'reversing or partitioning in place'],
    time: 'O(n)',
    space: 'O(1)',
    code: [
      'def is_palindrome(s):',
      '    left, right = 0, len(s) - 1',
      '    while left < right:',
      '        if s[left] != s[right]:',
      '            return False',
      '        left += 1',
      '        right -= 1',
      '    return True',
    ],
    input: { label: 's', kind: 'text', default: 'racecar', hint: 'a word, up to 12 letters' },
    presets: [
      { label: 'racecar', value: 'racecar' },
      { label: 'level', value: 'level' },
      { label: 'python', value: 'python' },
      { label: 'abccba', value: 'abccba' },
    ],
    generate: (raw) => palindrome(raw),
    runnable: (raw) =>
      `def is_palindrome(s):\n    left, right = 0, len(s) - 1\n    while left < right:\n        if s[left] != s[right]:\n            return False\n        left += 1\n        right -= 1\n    return True\n\nprint(is_palindrome('${cleanText(raw).toLowerCase()}'))\n`,
    quiz: {
      prompt: 'How many comparisons does is_palindrome("racecar") make before returning True?',
      options: ['7', '6', '3', '4'],
      correctIndex: 2,
      explanation: "It compares r/r, a/a, c/c. Then left = right = 3 (the middle 'e'), so the loop stops. A 7-letter word needs only ⌊7/2⌋ = 3 checks.",
    },
  },
  {
    id: 'stack',
    title: 'Stack Matching',
    family: 'Stacks',
    difficulty: 'Easy',
    tagline: 'Last in, first out — the most recent opener must close first.',
    idea: 'A Python list used with append() and pop() is a stack. Push every opener; when a closer arrives, the top of the stack must be its partner. Nesting works because the newest opener is always on top.',
    whenToUse: ['matching brackets or HTML tags', 'undo history and browser back button', '"next greater element" problems'],
    time: 'O(n)',
    space: 'O(n)',
    code: [
      'def is_valid(s):',
      "    pairs = {')': '(', ']': '[', '}': '{'}",
      '    stack = []',
      '    for ch in s:',
      '        if ch in pairs:',
      '            if not stack or stack.pop() != pairs[ch]:',
      '                return False',
      '        else:',
      '            stack.append(ch)',
      '    return not stack',
    ],
    input: { label: 's', kind: 'text', default: '{[()]}', hint: 'brackets only: ( ) [ ] { }' },
    presets: [
      { label: 'Nested ✓', value: '{[()]}' },
      { label: 'Sequence ✓', value: '()[]{}' },
      { label: 'Crossed ✗', value: '([)]' },
      { label: 'Unclosed ✗', value: '(([]' },
    ],
    generate: (raw) => validParens(raw),
    runnable: (raw) =>
      `def is_valid(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for ch in s:\n        if ch in pairs:\n            if not stack or stack.pop() != pairs[ch]:\n                return False\n        else:\n            stack.append(ch)\n    return not stack\n\nprint(is_valid('${raw.replace(/[^()[\]{}]/g, '').slice(0, 12)}'))\n`,
    quiz: {
      prompt: 'Why is "([)]" invalid even though it has two of each kind of bracket?',
      options: [
        'The stack is empty at the end',
        "When ')' arrives, the top of the stack is '[' — the wrong partner",
        'Square brackets cannot be inside round ones',
        'Strings must start with {',
      ],
      correctIndex: 1,
      explanation: "After pushing '(' and '[', the next closer is ')'. pop() returns '[', which is not '(', so the order is wrong. Counting brackets is not enough — order matters, and the stack checks order.",
    },
  },
  {
    id: 'hash-map',
    title: 'Hash Map Counting',
    family: 'Hashing',
    difficulty: 'Easy',
    tagline: 'Trade a little memory for instant lookups.',
    idea: 'A dict answers "how many?" or "have I seen this?" in O(1). Count everything in one pass, then use the counts in a second pass. Two O(n) passes beat one O(n²) nested loop.',
    whenToUse: ['frequencies, duplicates, anagrams', 'two-sum style "have I seen the complement?"', 'grouping items by a key'],
    time: 'O(n)',
    space: 'O(k) distinct keys',
    code: [
      'def first_unique(s):',
      '    count = {}',
      '    for ch in s:',
      '        count[ch] = count.get(ch, 0) + 1',
      '    for i, ch in enumerate(s):',
      '        if count[ch] == 1:',
      '            return i',
      '    return -1',
    ],
    input: { label: 's', kind: 'text', default: 'swiss', hint: 'a word, up to 12 letters' },
    presets: [
      { label: 'swiss', value: 'swiss' },
      { label: 'leetcode', value: 'leetcode' },
      { label: 'aabb', value: 'aabb' },
    ],
    generate: (raw) => firstUnique(raw),
    runnable: (raw) =>
      `def first_unique(s):\n    count = {}\n    for ch in s:\n        count[ch] = count.get(ch, 0) + 1\n    for i, ch in enumerate(s):\n        if count[ch] == 1:\n            return i\n    return -1\n\nprint(first_unique('${cleanText(raw).toLowerCase()}'))\n`,
    quiz: {
      prompt: 'What does first_unique("swiss") return?',
      options: ['0', '1', '2', '-1'],
      correctIndex: 1,
      explanation: "count = {'s': 3, 'w': 1, 'i': 1}. Scanning again, s (index 0) repeats, but 'w' at index 1 has count 1, so the answer is 1.",
    },
  },
  {
    id: 'linked-list',
    title: 'Reverse a Linked List',
    family: 'Linked Lists',
    difficulty: 'Easy',
    tagline: 'Flip arrows one node at a time with three pointers.',
    idea: 'Each node only knows its next node. To reverse, walk the list and point each node back at the previous one. Always save the next node first, or the rest of the list is lost.',
    whenToUse: ['in-place list rewiring', 'reversing part of a list', 'the building block for palindrome-list and reorder problems'],
    time: 'O(n)',
    space: 'O(1)',
    code: [
      'def reverse(head):',
      '    prev = None',
      '    curr = head',
      '    while curr:',
      '        nxt = curr.next',
      '        curr.next = prev',
      '        prev = curr',
      '        curr = nxt',
      '    return prev',
    ],
    input: { label: 'values', kind: 'nums', default: '1, 2, 3, 4', hint: 'up to 7 node values' },
    presets: [
      { label: '1→2→3→4', value: '1, 2, 3, 4' },
      { label: 'Five nodes', value: '10, 20, 30, 40, 50' },
      { label: 'Single node', value: '7' },
    ],
    generate: (raw) => reverseList(raw),
    runnable: (raw) =>
      `class Node:\n    def __init__(self, val, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse(head):\n    prev = None\n    curr = head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    return prev\n\nhead = None\nfor v in reversed(${pyList(raw, 7)}):\n    head = Node(v, head)\n\nnode = reverse(head)\nout = []\nwhile node:\n    out.append(str(node.val))\n    node = node.next\nprint(' -> '.join(out) + ' -> None')\n`,
    quiz: {
      prompt: 'What breaks if you delete the line  nxt = curr.next ?',
      options: [
        'Nothing, Python remembers it',
        'After curr.next = prev, the link to the rest of the list is gone',
        'prev becomes None forever',
        'The function returns the original head',
      ],
      correctIndex: 1,
      explanation: 'curr.next = prev overwrites the only reference to the next node. Without saving it in nxt first, the remaining nodes are unreachable and the walk cannot continue.',
    },
  },
  {
    id: 'recursion',
    title: 'Recursion & the Call Stack',
    family: 'Recursion',
    difficulty: 'Easy',
    tagline: 'Dive down to the base case, then unwind with answers.',
    idea: 'A recursive function calls itself on a smaller problem. Each call gets its own frame on the call stack and waits until the call below it returns. The base case stops the dive; the answers multiply back up.',
    whenToUse: ['problems defined in terms of smaller copies (factorial, trees)', 'divide and conquer: merge sort, binary search', 'backtracking: permutations, subsets'],
    time: 'O(n)',
    space: 'O(n) stack frames',
    code: [
      'def factorial(n):',
      '    if n <= 1:',
      '        return 1',
      '    return n * factorial(n - 1)',
      '',
      'print(factorial(N))',
    ],
    input: { label: 'note', kind: 'text', default: '', hint: '' },
    param: { label: 'N', default: 4, min: 1, max: 6 },
    presets: [
      { label: 'factorial(3)', value: '', param: 3 },
      { label: 'factorial(4)', value: '', param: 4 },
      { label: 'factorial(6)', value: '', param: 6 },
    ],
    generate: factorial,
    runnable: (_raw, n) =>
      `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(${n}))\n`,
    quiz: {
      prompt: 'How many frames are on the call stack at the deepest moment of factorial(4)?',
      options: ['1', '3', '4', '24'],
      correctIndex: 2,
      explanation: 'factorial(4) → factorial(3) → factorial(2) → factorial(1). All four are alive at once until the base case returns. Without a base case the stack would grow until RecursionError.',
    },
  },
  {
    id: 'bfs',
    title: 'Breadth-First Search',
    family: 'Trees & Graphs',
    difficulty: 'Medium',
    tagline: 'A queue explores the closest nodes first.',
    idea: 'BFS visits a tree level by level. A queue (collections.deque) keeps the nodes waiting to be visited: take from the front, add children to the back. On graphs the same idea finds shortest paths.',
    whenToUse: ['level-order traversal', 'shortest path in an unweighted graph or grid', '"minimum number of steps" questions'],
    time: 'O(n)',
    space: 'O(w) widest level',
    code: [
      'from collections import deque',
      'def level_order(root):',
      '    result, queue = [], deque([root])',
      '    while queue:',
      '        node = queue.popleft()',
      '        result.append(node.val)',
      '        for child in (node.left, node.right):',
      '            if child:',
      '                queue.append(child)',
      '    return result',
    ],
    input: { label: 'tree (level order)', kind: 'nums', default: '3, 9, 20, null, null, 15, 7', hint: 'level order, use null for gaps (max 15)' },
    presets: [
      { label: 'Classic', value: '3, 9, 20, null, null, 15, 7' },
      { label: 'Full tree', value: '1, 2, 3, 4, 5, 6, 7' },
      { label: 'Lopsided', value: '8, 4, 12, 2, 6, null, 14, 1' },
    ],
    generate: (raw) => bfs(raw),
    runnable: (raw) => {
      const t = parseTree(raw);
      return `from collections import deque\n\nclass Node:\n    def __init__(self, val):\n        self.val, self.left, self.right = val, None, None\n\nvals = [${t.map((v) => (v === null ? 'None' : v)).join(', ')}]\nnodes = [Node(v) if v is not None else None for v in vals]\nfor i, node in enumerate(nodes):\n    if node:\n        if 2 * i + 1 < len(nodes): node.left = nodes[2 * i + 1]\n        if 2 * i + 2 < len(nodes): node.right = nodes[2 * i + 2]\n\ndef level_order(root):\n    result, queue = [], deque([root])\n    while queue:\n        node = queue.popleft()\n        result.append(node.val)\n        for child in (node.left, node.right):\n            if child:\n                queue.append(child)\n    return result\n\nprint(level_order(nodes[0]))\n`;
    },
    quiz: {
      prompt: 'Why does BFS use deque.popleft() instead of list.pop(0)?',
      options: [
        'list.pop(0) returns the wrong node',
        'popleft() is O(1); list.pop(0) shifts every element, O(n)',
        'Lists cannot store tree nodes',
        'deque sorts the nodes automatically',
      ],
      correctIndex: 1,
      explanation: 'Both take the front item, but a list must shift all remaining items left. A deque is built for fast removal at both ends, keeping BFS at O(n) overall.',
    },
  },
  {
    id: 'prefix-sum',
    title: 'Prefix Sums',
    family: 'Arrays',
    difficulty: 'Medium',
    tagline: 'Pay O(n) once, answer range sums in O(1) forever.',
    idea: 'prefix[i] holds the total of the first i numbers. The sum of any slice nums[i..j] is then prefix[j+1] − prefix[i]: everything up to j, minus everything before i.',
    whenToUse: ['many range-sum queries on the same list', '"subarray sum equals k" (with a dict)', '2-D versions for image and grid sums'],
    time: 'O(n) build, O(1) query',
    space: 'O(n)',
    code: [
      'def build_prefix(nums):',
      '    prefix = [0]',
      '    for x in nums:',
      '        prefix.append(prefix[-1] + x)',
      '    return prefix',
      '',
      'def range_sum(prefix, i, j):',
      '    return prefix[j + 1] - prefix[i]',
    ],
    input: { label: 'nums', kind: 'nums', default: '3, 1, 4, 1, 5, 9', hint: 'up to 8 numbers' },
    param: { label: 'j', default: 4, min: 1, max: 7 },
    presets: [
      { label: 'Digits of π', value: '3, 1, 4, 1, 5, 9', param: 4 },
      { label: 'With negatives', value: '5, -2, 7, -1, 3', param: 3 },
    ],
    generate: prefixSum,
    runnable: (raw, j) => {
      const nums = parseNums(raw, 8);
      const i = nums.length ? 1 % nums.length : 0;
      const jj = Math.max(i, Math.min(j, nums.length - 1));
      return `def build_prefix(nums):\n    prefix = [0]\n    for x in nums:\n        prefix.append(prefix[-1] + x)\n    return prefix\n\ndef range_sum(prefix, i, j):\n    return prefix[j + 1] - prefix[i]\n\nnums = ${pyList(raw, 8)}\nprefix = build_prefix(nums)\nprint('prefix =', prefix)\nprint('sum of nums[${i}..${jj}] =', range_sum(prefix, ${i}, ${jj}))\n`;
    },
    quiz: {
      prompt: 'nums = [3, 1, 4, 1, 5, 9] gives prefix = [0, 3, 4, 8, 9, 14, 23]. What is the sum of nums[1..4]?',
      options: ['14', '11', '9', '10'],
      correctIndex: 1,
      explanation: 'prefix[5] − prefix[1] = 14 − 3 = 11, which matches 1 + 4 + 1 + 5. Two lookups instead of a loop.',
    },
  },
];
