import type { ReactElement, ReactNode, Ref } from 'react';
import type { WorldMeta } from '../../data/types';
import { MONO, glide, useSceneClock } from './sceneClock';
import { CodeCard, DotGrid } from './sceneKit';

type SceneProps = { world: WorldMeta };

const W = 480;
const H = 300;

function Frame({
  world,
  label,
  svgRef,
  children,
}: SceneProps & { label: string; svgRef: Ref<SVGSVGElement>; children: ReactNode }) {
  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      className="block w-full h-full [font-variant-ligatures:none]"
      role="img"
      aria-label={label}
    >
      <DotGrid id={`dots-${world.id}`} color={world.border} w={W} h={H} />
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Part I: a flowchart that decides whether a number is even          */
/* ------------------------------------------------------------------ */

const FLOW_VALUES = [12, 7, 30, 5];

function ThinkingScene({ world }: SceneProps) {
  const { ref, step } = useSceneClock(FLOW_VALUES.length * 5, 950, 3);
  const n = FLOW_VALUES[Math.floor(step / 5)];
  const phase = step % 5; // 0 start, 1 input, 2 decision, 3 output, 4 end
  const even = n % 2 === 0;
  const evenOn = phase === 3 && even;
  const oddOn = phase === 3 && !even;
  const evenPath = phase >= 3 && even;
  const oddPath = phase >= 3 && !even;

  const nodeStyle = (active: boolean) => ({
    fill: active ? world.accent : '#FFFFFF',
    stroke: active ? '#F5C518' : world.accent,
    strokeWidth: active ? 3 : 2,
    transition: glide(),
  });
  const textStyle = (active: boolean) => ({ fill: active ? '#FFFFFF' : '#0F172A', transition: glide() });
  // An edge carries the "flow" while the step it leads to is running.
  const edge = (active: boolean, arrow = true) => ({
    style: { stroke: active ? world.accent : '#94A3B8', strokeWidth: active ? 3 : 2, transition: glide() },
    className: active ? 'scene-flow' : undefined,
    strokeDasharray: active ? '5 4' : undefined,
    markerEnd: arrow ? `url(#flow-arrow${active ? '-on' : ''})` : undefined,
    fill: 'none',
  });

  return (
    <Frame
      world={world}
      svgRef={ref}
      label="A flowchart running live: from Start, a number is read, the decision n % 2 == 0 is checked, the matching branch prints Even or Odd, and both branches meet at End."
    >
      <defs>
        {[
          ['flow-arrow', '#94A3B8'],
          ['flow-arrow-on', world.accent],
        ].map(([id, color]) => (
          <marker key={id} id={id} viewBox="0 0 10 10" refX="10" refY="5" markerUnits="userSpaceOnUse" markerWidth="10" markerHeight="10" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill={color} />
          </marker>
        ))}
      </defs>

      {/* edges */}
      <line x1={150} y1={39} x2={150} y2={56} {...edge(phase === 1)} />
      <line x1={150} y1={86} x2={150} y2={102} {...edge(phase === 2)} />
      <polyline points="76,138 60,138 60,192" {...edge(evenOn)} />
      <polyline points="224,138 240,138 240,192" {...edge(oddOn)} />
      <polyline points="60,222 60,244 150,244" {...edge(phase === 4 && evenPath, false)} />
      <polyline points="240,222 240,244 150,244" {...edge(phase === 4 && oddPath, false)} />
      <line x1={150} y1={244} x2={150} y2={259} {...edge(phase === 4)} />
      <text x={66} y={170} fontSize={12} fontWeight={700} style={{ fill: evenPath ? world.accent : '#64748B', transition: glide() }}>True</text>
      <text x={246} y={170} fontSize={12} fontWeight={700} style={{ fill: oddPath ? world.accent : '#64748B', transition: glide() }}>False</text>

      {/* nodes: terminators are ovals, input/output parallelograms, the decision a diamond */}
      <ellipse cx={150} cy={24} rx={44} ry={15} style={nodeStyle(phase === 0)} />
      <text x={150} y={29} textAnchor="middle" fontSize={13} fontWeight={700} style={textStyle(phase === 0)}>Start</text>

      <polygon points="78,56 230,56 222,86 70,86" style={nodeStyle(phase === 1)} />
      <text x={150} y={75} textAnchor="middle" fontFamily={MONO} fontSize={11} style={textStyle(phase === 1)}>n = int(input())</text>

      <polygon points="150,102 224,138 150,174 76,138" style={nodeStyle(phase === 2)} />
      <text x={150} y={142} textAnchor="middle" fontFamily={MONO} fontSize={11} style={textStyle(phase === 2)}>n % 2 == 0</text>

      <polygon points="16,192 112,192 104,222 8,222" style={nodeStyle(evenOn)} />
      <text x={60} y={211} textAnchor="middle" fontFamily={MONO} fontSize={10} style={textStyle(evenOn)}>print("Even")</text>
      <polygon points="196,192 292,192 284,222 188,222" style={nodeStyle(oddOn)} />
      <text x={240} y={211} textAnchor="middle" fontFamily={MONO} fontSize={10} style={textStyle(oddOn)}>print("Odd")</text>

      <ellipse cx={150} cy={274} rx={44} ry={15} style={nodeStyle(phase === 4)} />
      <text x={150} y={279} textAnchor="middle" fontSize={13} fontWeight={700} style={textStyle(phase === 4)}>End</text>

      {/* live trace of what the flowchart is doing */}
      <g fontFamily={MONO} fontSize={12}>
        <rect x={318} y={70} width={146} height={128} rx={12} fill="#0B1220" />
        <text x={332} y={98} style={{ opacity: phase >= 1 ? 1 : 0.25, transition: glide() }}>
          <tspan fill="#E2E8F0">n = </tspan>
          <tspan fill="#86EFAC">{phase >= 1 ? n : '?'}</tspan>
        </text>
        <text x={332} y={126} fill="#E2E8F0" style={{ opacity: phase >= 2 ? 1 : 0.25, transition: glide() }}>
          {phase >= 2 ? `${n} % 2 == 0` : 'n % 2 == 0'}
        </text>
        <text x={332} y={150} fill="#F9A8D4" style={{ opacity: phase >= 2 ? 1 : 0, transition: glide() }}>
          → {even ? 'True' : 'False'}
        </text>
        <text x={332} y={180} style={{ opacity: phase >= 3 ? 1 : 0, transition: glide() }}>
          <tspan fill="#64748B">{'>>> '}</tspan>
          <tspan fill="#86EFAC">{even ? 'Even' : 'Odd'}</tspan>
        </text>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Part II: a loop counting letters into a dict                        */
/* ------------------------------------------------------------------ */

const WORD = 'banana';

function CoreScene({ world }: SceneProps) {
  const total = 1 + WORD.length * 2 + 2;
  const { ref, step } = useSceneClock(total, 800, 12);
  let line = 0;
  let index = -1;
  let counted = 0; // letters already added to the dict
  if (step >= 1 && step <= WORD.length * 2) {
    index = Math.ceil(step / 2) - 1;
    const updated = step % 2 === 0;
    line = updated ? 2 : 1;
    counted = updated ? index + 1 : index;
  } else if (step > WORD.length * 2) {
    index = WORD.length - 1;
    line = -1;
    counted = WORD.length;
  }
  const counts = new Map<string, number>();
  for (const ch of WORD.slice(0, counted)) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  const keys = ['b', 'a', 'n'];
  const justUpdated = line === 2 ? WORD[index] : null;

  return (
    <Frame
      world={world}
      svgRef={ref}
      label="A for loop running live over the string banana, adding one to each letter's count in a dictionary."
    >
      <CodeCard x={20} y={16} w={440} lines={['counts = {}', 'for ch in "banana":', '    counts[ch] = counts.get(ch, 0) + 1']} active={line} size={11.5} lh={19} />

      {WORD.split('').map((ch, i) => {
        const current = i === index && line !== -1;
        const done = i < counted || (i === index && line === -1);
        return (
          <g key={i} transform={`translate(${20 + i * 54} 112)`}>
            <rect
              width={46}
              height={46}
              rx={10}
              style={{
                fill: current ? world.accent : done ? world.border : '#FFFFFF',
                stroke: current ? '#F5C518' : world.accent,
                strokeWidth: current ? 3 : 1.5,
                transition: glide(),
              }}
            />
            <text x={23} y={30} textAnchor="middle" fontFamily={MONO} fontSize={18} fontWeight={700} style={{ fill: current ? '#FFFFFF' : '#0F172A', transition: glide() }}>
              {ch}
            </text>
          </g>
        );
      })}
      {/* the loop variable */}
      <g style={{ transform: `translateX(${Math.max(index, 0) * 54}px)`, opacity: index >= 0 && line !== -1 ? 1 : 0, transition: glide() }}>
        <path d="M37 166 l6 -7 l6 7 z" fill="#0B1220" />
        <rect x={23} y={166} width={40} height={20} rx={6} fill="#0B1220" />
        <text x={43} y={180} textAnchor="middle" fontFamily={MONO} fontSize={11} fontWeight={700} fill="#F5C518">ch</text>
      </g>

      <text x={360} y={141} fontFamily={MONO} fontSize={13} fill="#0F172A" style={{ opacity: index >= 0 ? 1 : 0, transition: glide() }}>
        ch = '{index >= 0 ? WORD[index] : ''}'
      </text>

      <text x={20} y={222} fontFamily={MONO} fontSize={12} fill="#475569">counts</text>
      {keys.map((k, j) => {
        const value = counts.get(k);
        const hot = justUpdated === k;
        return (
          <g key={k} transform={`translate(${86 + j * 104} 202)`} style={{ opacity: value ? 1 : 0.25, transition: glide() }}>
            <rect
              width={92}
              height={78}
              rx={12}
              style={{ fill: '#FFFFFF', stroke: hot ? '#F5C518' : world.accent, strokeWidth: hot ? 3.5 : 1.5, transition: glide() }}
            />
            <text x={46} y={24} textAnchor="middle" fontFamily={MONO} fontSize={13} fill="#475569">'{k}'</text>
            <text
              x={46}
              y={62}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={30}
              fontWeight={700}
              fill={world.accentDark}
              style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: `scale(${hot ? 1.18 : 1})`, transition: glide(300) }}
            >
              {value ?? 0}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Part III: reading a file, with try/except skipping a bad line        */
/* ------------------------------------------------------------------ */

const FILE_LINES = ['72', '85', 'abc', '64', '90'];
const GOOD = FILE_LINES.filter((l) => /^\d+$/.test(l)).map(Number);
const AVERAGE = GOOD.reduce((a, b) => a + b, 0) / GOOD.length;

function ProgramsScene({ world }: SceneProps) {
  const total = 1 + FILE_LINES.length * 2 + 1 + 2;
  const { ref, step } = useSceneClock(total, 850, 11);
  let line = 0;
  let row = -1;
  let processed = 0; // file lines fully handled
  let finished = false;
  if (step >= 1 && step <= FILE_LINES.length * 2) {
    row = Math.ceil(step / 2) - 1;
    const outcome = step % 2 === 0;
    const bad = FILE_LINES[row] === 'abc';
    line = outcome ? (bad ? 6 : 4) : 2;
    processed = outcome ? row + 1 : row;
  } else if (step > FILE_LINES.length * 2) {
    line = 7;
    processed = FILE_LINES.length;
    finished = true;
  }
  const handled = FILE_LINES.slice(0, processed);
  const kept = handled.filter((l) => l !== 'abc');
  const skipped = handled.includes('abc');
  const failingNow = line === 6;

  return (
    <Frame
      world={world}
      svgRef={ref}
      label="Python reading marks.txt line by line: numbers are added to a list, the line abc raises a ValueError that is caught and skipped, and the average is printed."
    >
      <CodeCard
        x={16}
        y={14}
        w={264}
        size={9.8}
        lh={16}
        active={line}
        lines={[
          'total = []',
          'with open("marks.txt") as f:',
          '    for line in f:',
          '        try:',
          '            total.append(int(line))',
          '        except ValueError:',
          '            print("skip", line.strip())',
          'print(sum(total) / len(total))',
        ]}
      />

      {/* the file */}
      <g transform="translate(296 14)">
        <path d="M0 10 Q0 0 10 0 H142 L168 26 V127 Q168 137 158 137 H10 Q0 137 0 127 Z" fill="#FFFFFF" stroke={world.accent} strokeWidth={1.5} />
        <path d="M142 0 V26 H168" fill={world.border} stroke={world.accent} strokeWidth={1.5} />
        <text x={14} y={24} fontFamily={MONO} fontSize={11} fontWeight={700} fill={world.accentDark}>marks.txt</text>
        <rect
          x={8}
          y={36}
          width={152}
          height={20}
          rx={5}
          style={{
            fill: failingNow ? '#FEE2E2' : world.border,
            transform: `translateY(${Math.max(row, 0) * 19}px)`,
            opacity: row >= 0 && !finished ? 1 : 0,
            transition: glide(),
          }}
        />
        {FILE_LINES.map((l, i) => (
          <text key={l} x={22} y={51 + i * 19} fontFamily={MONO} fontSize={12} fill={l === 'abc' && i < processed ? '#DC2626' : '#0F172A'}>
            {l}
          </text>
        ))}
      </g>

      {/* the list being built */}
      <text x={16} y={194} fontFamily={MONO} fontSize={12} fill="#475569">total =</text>
      {GOOD.map((v, i) => (
        <g key={v} transform={`translate(${74 + i * 50} 174)`} style={{ opacity: i < kept.length ? 1 : 0, transition: glide() }}>
          <rect width={44} height={30} rx={8} fill="#FFFFFF" stroke={world.accent} strokeWidth={1.5} />
          <text x={22} y={20} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill={world.accentDark}>{v}</text>
        </g>
      ))}
      <g style={{ opacity: failingNow ? 1 : 0, transition: glide() }}>
        <rect x={296} y={168} width={168} height={40} rx={10} fill="#FEE2E2" stroke="#F87171" />
        <text x={380} y={186} textAnchor="middle" fontFamily={MONO} fontSize={11} fontWeight={700} fill="#B91C1C">ValueError</text>
        <text x={380} y={200} textAnchor="middle" fontSize={10.5} fill="#B91C1C">caught, line skipped</text>
      </g>

      {/* console */}
      <rect x={16} y={222} width={448} height={64} rx={12} fill="#0B1220" />
      <g fontFamily={MONO} fontSize={12}>
        <g style={{ opacity: skipped ? 0 : 1, transition: glide() }}>
          <text x={30} y={248} fill="#64748B">{'>>>'}</text>
          <rect x={60} y={238} width={7} height={13} fill="#94A3B8" className="scene-caret" />
        </g>
        <text x={30} y={248} style={{ opacity: skipped ? 1 : 0, transition: glide() }}>
          <tspan fill="#64748B">{'>>> '}</tspan>
          <tspan fill="#FCA5A5">skip abc</tspan>
        </text>
        <text x={30} y={272} style={{ opacity: finished ? 1 : 0, transition: glide() }}>
          <tspan fill="#64748B">{'>>> '}</tspan>
          <tspan fill="#86EFAC">{AVERAGE}</tspan>
        </text>
      </g>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Part IV: a lazy generator pipeline                                   */
/* ------------------------------------------------------------------ */

type GenFrame = { item: number; pos: 'source' | 'filter' | 'drop' | 'map' | 'out'; line: number; printed: number[] };

const GEN_FRAMES: GenFrame[] = (() => {
  const frames: GenFrame[] = [];
  const printed: number[] = [];
  for (let n = 1; n <= 6; n++) {
    frames.push({ item: n, pos: 'source', line: 1, printed: [...printed] });
    frames.push({ item: n, pos: 'filter', line: 0, printed: [...printed] });
    if (n % 2) {
      frames.push({ item: n, pos: 'drop', line: 0, printed: [...printed] });
    } else {
      frames.push({ item: n, pos: 'map', line: 0, printed: [...printed] });
      printed.push(n * n);
      frames.push({ item: n, pos: 'out', line: 2, printed: [...printed] });
    }
  }
  const last = frames[frames.length - 1];
  frames.push({ ...last }, { ...last });
  return frames;
})();

const GEN_POS = { source: [86, 186], filter: [190, 186], drop: [190, 230], map: [300, 186], out: [0, 0] } as const;

function ProScene({ world }: SceneProps) {
  const staticStep = GEN_FRAMES.findIndex((f) => f.item === 4 && f.pos === 'map');
  const { ref, step } = useSceneClock(GEN_FRAMES.length, 650, staticStep);
  const f = GEN_FRAMES[step];
  const value = f.pos === 'map' || f.pos === 'out' ? f.item * f.item : f.item;
  const [tx, ty] = f.pos === 'out' ? [426, 156 + (f.printed.length - 1) * 30] : GEN_POS[f.pos];
  const waiting = [1, 2, 3, 4, 5, 6].filter((n) => n > f.item);

  return (
    <Frame
      world={world}
      svgRef={ref}
      label="A Python generator expression running live: numbers flow one at a time through the filter n % 2 == 0 and the map n * n, and only even squares are printed."
    >
      <CodeCard x={16} y={14} w={448} lines={['evens = (n * n for n in stream if n % 2 == 0)', 'for sq in evens:', '    print(sq)']} active={f.line} size={11} lh={18} />

      {/* belt */}
      <line x1={110} x2={388} y1={186} y2={186} stroke={world.accent} strokeWidth={3} strokeDasharray="8 6" className="scene-flow" opacity={0.5} />

      {/* source */}
      <rect x={16} y={146} width={90} height={80} rx={12} fill="#FFFFFF" stroke={world.accent} strokeWidth={1.5} />
      <text x={61} y={166} textAnchor="middle" fontFamily={MONO} fontSize={11} fontWeight={700} fill={world.accentDark}>stream</text>
      <text x={61} y={214} textAnchor="middle" fontFamily={MONO} fontSize={11} fill="#64748B">
        {waiting.join(' ') || '·'}
      </text>

      {/* filter gate and map station */}
      <text x={190} y={142} textAnchor="middle" fontFamily={MONO} fontSize={11} fill={world.accentDark}>if n % 2 == 0</text>
      <rect x={160} y={152} width={60} height={68} rx={12} fill="none" stroke={world.accent} strokeWidth={2} strokeDasharray="4 3" />
      <text x={300} y={142} textAnchor="middle" fontFamily={MONO} fontSize={11} fill={world.accentDark}>n * n</text>
      <rect x={270} y={152} width={60} height={68} rx={12} fill="none" stroke={world.accent} strokeWidth={2} strokeDasharray="4 3" />

      {/* output tray */}
      <rect x={390} y={110} width={74} height={150} rx={12} fill="#FFFFFF" stroke={world.accent} strokeWidth={1.5} />
      <text x={427} y={130} textAnchor="middle" fontFamily={MONO} fontSize={11} fontWeight={700} fill={world.accentDark}>print</text>
      {f.printed.map((v, i) =>
        f.pos === 'out' && i === f.printed.length - 1 ? null : (
          <text key={v} x={427} y={161 + i * 30} textAnchor="middle" fontFamily={MONO} fontSize={15} fontWeight={700} fill="#0F172A">
            {v}
          </text>
        ),
      )}

      {/* the one item that exists right now */}
      <g key={f.item} style={{ transform: `translate(${tx}px, ${ty}px)`, opacity: f.pos === 'drop' ? 0.25 : 1, transition: glide(520) }}>
        <circle r={17} style={{ fill: f.pos === 'drop' ? '#94A3B8' : world.accent, transition: glide() }} stroke="#F5C518" strokeWidth={f.pos === 'drop' ? 0 : 2.5} />
        <text y={5} textAnchor="middle" fontFamily={MONO} fontSize={13} fontWeight={700} fill="#FFFFFF">
          {value}
        </text>
      </g>

      <text x={16} y={262} fontSize={13} fontWeight={700} fill={world.accentDark}>One value in memory at a time</text>
      <text x={16} y={281} fontSize={11.5} fill="#475569">Odd numbers are filtered out before they are squared.</text>
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Part VI: embeddings and cosine similarity choosing the context       */
/* ------------------------------------------------------------------ */

const DOCS = [
  { name: 'pricing', angle: 10 },
  { name: 'refunds', angle: 35 },
  { name: 'shipping', angle: 60 },
  { name: 'passwords', angle: 85 },
];
const QUERIES = [
  { text: ['How do I get my', 'money back?'], angle: 38 },
  { text: ['Where is my', 'parcel right now?'], angle: 57 },
  { text: ['I forgot my', 'login details'], angle: 82 },
];
const OX = 30;
const OY = 262;
const R = 180;
const rad = (deg: number) => (deg * Math.PI) / 180;

function AiScene({ world }: SceneProps) {
  const { ref, step } = useSceneClock(QUERIES.length * 4, 1000, 2);
  const q = QUERIES[Math.floor(step / 4)];
  const phase = step % 4; // 0 embed, 1 score, 2-3 pick + send
  const scored = DOCS.map((d) => ({ ...d, sim: Math.cos(rad(q.angle - d.angle)) })).sort((a, b) => b.sim - a.sim);
  const best = scored[0].name;
  const rank = new Map(scored.map((d, i) => [d.name, i]));

  return (
    <Frame
      world={world}
      svgRef={ref}
      label="Embeddings live: a question becomes a vector, cosine similarity scores it against document vectors, and the closest document is sent to Claude with the question."
    >
      {/* vector plane */}
      <path d={`M${OX} ${OY - R} A${R} ${R} 0 0 1 ${OX + R} ${OY}`} fill="none" stroke={world.border} strokeWidth={2} strokeDasharray="4 5" />
      <line x1={OX} y1={OY} x2={OX + R + 8} y2={OY} stroke="#CBD5E1" strokeWidth={1.5} />
      <line x1={OX} y1={OY} x2={OX} y2={OY - R - 8} stroke="#CBD5E1" strokeWidth={1.5} />
      {DOCS.map((d) => {
        const x = OX + R * Math.cos(rad(d.angle));
        const y = OY - R * Math.sin(rad(d.angle));
        const isBest = phase >= 2 && d.name === best;
        return (
          <g key={d.name}>
            <line x1={OX} y1={OY} x2={x} y2={y} style={{ stroke: isBest ? world.accent : '#94A3B8', strokeWidth: isBest ? 3.5 : 2, transition: glide() }} />
            <circle cx={x} cy={y} r={5} style={{ fill: isBest ? world.accent : '#94A3B8', transition: glide() }} />
            <text x={x + 8} y={y + (d.angle > 50 ? 4 : -6)} fontSize={12} fontWeight={700} style={{ fill: isBest ? world.accentDark : '#475569', transition: glide() }}>
              {d.name}
            </text>
          </g>
        );
      })}
      <defs>
        <marker id="ai-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#F59E0B" />
        </marker>
      </defs>
      <g style={{ transformOrigin: `${OX}px ${OY}px`, transform: `rotate(${-q.angle}deg)`, transition: glide(700) }}>
        <line x1={OX} y1={OY} x2={OX + R * 0.78} y2={OY} stroke="#F59E0B" strokeWidth={4} strokeLinecap="round" markerEnd="url(#ai-arrow)" />
      </g>
      <circle cx={OX} cy={OY} r={4} fill="#0F172A" />

      {/* question */}
      <rect x={262} y={14} width={202} height={58} rx={12} fill="#FFFFFF" stroke="#F59E0B" strokeWidth={2} />
      <text x={276} y={38} fontSize={13} fontWeight={700} fill="#0F172A">{q.text[0]}</text>
      <text x={276} y={58} fontSize={13} fontWeight={700} fill="#0F172A">{q.text[1]}</text>

      {/* similarity ranking */}
      {DOCS.map((d) => {
        const sim = Math.cos(rad(q.angle - d.angle));
        const r = rank.get(d.name) ?? 0;
        const isBest = phase >= 2 && d.name === best;
        const width = phase >= 1 ? Math.max(0.04, (sim - 0.5) / 0.5) * 86 : 0;
        return (
          <g key={d.name} style={{ transform: `translateY(${86 + r * 28}px)`, transition: glide(500) }}>
            <text x={262} y={14} fontSize={12} fontWeight={isBest ? 700 : 400} fill={isBest ? world.accentDark : '#334155'}>{d.name}</text>
            <rect x={334} y={4} width={86} height={12} rx={6} fill="#E2E8F0" />
            <rect x={334} y={4} width={86} height={12} rx={6} style={{ fill: isBest ? world.accent : '#94A3B8', transformBox: 'fill-box', transformOrigin: '0 50%', transform: `scaleX(${width / 86})`, transition: glide(600) }} />
            <text x={426} y={14} fontFamily={MONO} fontSize={11} fill="#334155" style={{ opacity: phase >= 1 ? 1 : 0, transition: glide() }}>
              {sim.toFixed(2)}
            </text>
          </g>
        );
      })}

      <CodeCard x={262} y={208} w={202} size={10.5} lh={17} active={phase === 0 ? -1 : phase === 1 ? 0 : 1} lines={['best = max(docs, key=sim)', 'ask_claude(question, best)']} />
    </Frame>
  );
}

/* ------------------------------------------------------------------ */
/* Part V: a mock exam being auto-graded against the clock              */
/* ------------------------------------------------------------------ */

const EXAM = [
  { q: 'Spot the syntax error', marks: 10, right: true },
  { q: 'Trace the while loop', marks: 15, right: true },
  { q: "Slice 'COMPUTER'[2:5]", marks: 15, right: false },
  { q: 'Fix the off-by-one bug', marks: 20, right: true },
  { q: 'Write count_vowels()', marks: 20, right: true },
  { q: 'Explain list vs tuple', marks: 20, right: true },
];

function clock(seconds: number) {
  const s = Math.max(0, seconds);
  const pad = (v: number) => String(v).padStart(2, '0');
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}

function ArenaScene({ world }: SceneProps) {
  const total = EXAM.length + 3;
  const { ref, step, tick, reduced } = useSceneClock(total, 900, EXAM.length + 1);
  const graded = Math.min(step, EXAM.length);
  const score = EXAM.slice(0, graded).reduce((s, e) => s + (e.right ? e.marks : 0), 0);
  const circumference = 2 * Math.PI * 64;
  const remaining = 2 * 3600 - (reduced ? 95 : Math.floor((tick * 900) / 1000));

  return (
    <Frame
      world={world}
      svgRef={ref}
      label="A mock exam being auto-graded live: each answer gets a tick or a cross, the score ring fills toward 100, and the two-hour timer counts down."
    >
      <rect x={30} y={20} width={156} height={36} rx={10} fill="#0B1220" />
      <circle cx={50} cy={38} r={8} fill="none" stroke="#F5C518" strokeWidth={2} />
      <path d="M50 33 V38 L54 41" fill="none" stroke="#F5C518" strokeWidth={2} strokeLinecap="round" />
      <text x={68} y={44} fontFamily={MONO} fontSize={15} fontWeight={700} fill="#FDE68A">{clock(remaining)}</text>

      <g transform="translate(108 168)">
        <circle r={64} fill="#FFFFFF" stroke={world.border} strokeWidth={14} />
        <circle
          r={64}
          fill="none"
          stroke={world.accent}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: circumference * (1 - score / 100), transform: 'rotate(-90deg)', transition: `stroke-dashoffset 600ms ease` }}
        />
        <text y={8} textAnchor="middle" fontFamily={MONO} fontSize={34} fontWeight={700} fill="#0F172A">{score}</text>
        <text y={30} textAnchor="middle" fontSize={12} fill="#64748B">out of 100</text>
      </g>

      {EXAM.map((e, i) => {
        const done = i < graded;
        const current = i === graded - 1 && step <= EXAM.length;
        return (
          <g key={e.q} transform={`translate(226 ${20 + i * 44})`}>
            <rect width={238} height={36} rx={10} style={{ fill: '#FFFFFF', stroke: current ? '#F5C518' : world.border, strokeWidth: current ? 3 : 1.5, transition: glide() }} />
            <text x={10} y={23} fontFamily={MONO} fontSize={11} fontWeight={700} fill={world.accentDark}>Q{i + 1}</text>
            <text x={36} y={23} fontSize={12} fill="#0F172A">{e.q}</text>
            <text x={204} y={23} textAnchor="end" fontFamily={MONO} fontSize={11} fill="#64748B">{e.marks}</text>
            <circle cx={222} cy={18} r={9} style={{ fill: done ? (e.right ? '#16A34A' : '#DC2626') : '#E2E8F0', transition: glide() }} />
            {done && e.right && <path d="M217.5 18 l3 3 l5.5 -6" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />}
            {done && !e.right && <path d="M218.5 14.5 l7 7 M225.5 14.5 l-7 7" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />}
          </g>
        );
      })}
    </Frame>
  );
}

const SCENES: Record<WorldMeta['id'], (p: SceneProps) => ReactElement> = {
  'part-1': ThinkingScene,
  'part-2': CoreScene,
  'part-3': ProgramsScene,
  'part-4': ProScene,
  'part-ai': AiScene,
  'part-5': ArenaScene,
};

export default function WorldScene({ world }: SceneProps) {
  const Scene = SCENES[world.id];
  return <Scene world={world} />;
}
