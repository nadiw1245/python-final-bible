import { MONO, glide, useSceneClock } from './sceneClock';
import { CodeCard, DotGrid } from './sceneKit';

const LINES = ['squares = []', 'for n in range(1, 8):', '    squares.append(n * n)', 'print(squares)'];
const VALUES = [1, 4, 9, 16, 25, 36, 49];
const TOTAL_STEPS = 18;

// step 0: squares = [] | steps 1-14: two per loop pass | 15-17: print and hold
function frameAt(step: number) {
  if (step === 0) return { line: 0, n: null as number | null, count: 0, printed: false };
  if (step <= 14) {
    const n = Math.ceil(step / 2);
    const appended = step % 2 === 0;
    return { line: appended ? 2 : 1, n, count: appended ? n : n - 1, printed: false };
  }
  return { line: 3, n: 7, count: 7, printed: true };
}

const BASE_Y = 232;
const MAX_H = 176;
const SLOT = 40;
const BARS_X = 334;

export default function HeroScene() {
  const { ref, step } = useSceneClock(TOTAL_STEPS, 700, 15);
  const f = frameAt(step);
  const list = `[${VALUES.slice(0, f.count).join(', ')}]`;

  return (
    <svg
      ref={ref}
      viewBox="0 0 640 280"
      className="block w-full h-auto [font-variant-ligatures:none]"
      role="img"
      aria-label="A Python loop running live: each pass appends n times n to a list, the matching line of code lights up, a bar grows for every new square, and the finished list is printed."
    >
      <rect width={640} height={280} fill="#0B1220" />
      <DotGrid id="hero-dots" color="#1A2540" w={640} h={280} />

      <CodeCard x={28} y={30} w={272} lines={LINES} active={f.line} size={13} lh={22} />

      {/* Live variables */}
      <g fontFamily={MONO}>
        <rect x={28} y={152} width={110} height={50} rx={10} fill="#111A2E" stroke="#1E2B45" />
        <text x={42} y={171} fontSize={11} fill="#64748B">n</text>
        <text x={42} y={193} fontSize={18} fontWeight={700} fill="#F5C518">
          {f.n ?? '–'}
        </text>
        <rect x={148} y={152} width={152} height={50} rx={10} fill="#111A2E" stroke="#1E2B45" />
        <text x={162} y={171} fontSize={11} fill="#64748B">len(squares)</text>
        <text x={162} y={193} fontSize={18} fontWeight={700} fill="#7DD3FC">
          {f.count}
        </text>

        <rect x={28} y={214} width={272} height={40} rx={10} fill="#060A14" stroke="#1E2B45" />
        <text x={40} y={239} fontSize={11.5}>
          {f.printed ? (
            <>
              <tspan fill="#64748B">{'>>> '}</tspan>
              <tspan fill="#86EFAC">{list}</tspan>
            </>
          ) : (
            <>
              <tspan fill="#64748B">{'squares = '}</tspan>
              <tspan fill="#E2E8F0">{list}</tspan>
            </>
          )}
        </text>
      </g>

      {/* The list, drawn as bars that grow as values are appended */}
      <defs>
        <linearGradient id="hero-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#1D5B8A" />
        </linearGradient>
        <linearGradient id="hero-bar-hot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <line x1={BARS_X - 6} x2={612} y1={BASE_Y} y2={BASE_Y} stroke="#334155" strokeWidth={2} />
      {VALUES.map((v, i) => {
        const h = (v / 49) * MAX_H;
        const x = BARS_X + i * SLOT;
        const shown = i < f.count;
        const hot = shown && i === f.count - 1 && f.line === 2;
        return (
          <g key={v}>
            <rect
              x={x}
              y={BASE_Y - h}
              width={28}
              height={h}
              rx={6}
              fill={hot ? 'url(#hero-bar-hot)' : 'url(#hero-bar)'}
              style={{
                transformBox: 'fill-box',
                transformOrigin: '50% 100%',
                transform: `scaleY(${shown ? 1 : 0})`,
                transition: glide(520),
              }}
            />
            <text
              x={x + 14}
              y={BASE_Y - h - 8}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={12}
              fontWeight={700}
              fill={hot ? '#FCD34D' : '#E2E8F0'}
              style={{ opacity: shown ? 1 : 0, transition: glide(400) }}
            >
              {v}
            </text>
            <text x={x + 14} y={BASE_Y + 18} textAnchor="middle" fontFamily={MONO} fontSize={10} fill="#475569">
              [{i}]
            </text>
          </g>
        );
      })}
    </svg>
  );
}
