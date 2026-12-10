import { MONO, glide } from './sceneClock';

const KEYWORDS = new Set(['for', 'in', 'if', 'else', 'elif', 'def', 'return', 'try', 'except', 'while', 'not', 'and', 'or', 'lambda', 'yield']);
const BUILTINS = new Set(['print', 'range', 'open', 'int', 'len', 'sum', 'max', 'min', 'input']);
const TOKEN = /("[^"]*"|'[^']*'|\d+(?:\.\d+)?|[A-Za-z_]\w*|\s+|.)/g;

function tokenColor(tok: string) {
  if (/^["']/.test(tok)) return '#FDE68A';
  if (/^\d/.test(tok)) return '#86EFAC';
  if (KEYWORDS.has(tok)) return '#F9A8D4';
  if (BUILTINS.has(tok)) return '#7DD3FC';
  return '#E2E8F0';
}

/** One line of syntax-coloured Python as SVG tspans (indentation kept). */
export function PyLine({ code }: { code: string }) {
  return (
    <>
      {(code.match(TOKEN) ?? []).map((tok, k) => (
        <tspan key={k} fill={tokenColor(tok)}>
          {tok.replace(/ /g, ' ')}
        </tspan>
      ))}
    </>
  );
}

/** A dark code card with a yellow bar marking the line that is running. */
export function CodeCard({
  x,
  y,
  w,
  lines,
  active,
  size = 11,
  lh = 18,
}: {
  x: number;
  y: number;
  w: number;
  lines: string[];
  active: number;
  size?: number;
  lh?: number;
}) {
  const pad = 9;
  const h = lines.length * lh + pad * 2;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} rx={10} fill="#0B1220" />
      <g style={{ transform: `translateY(${Math.max(active, 0) * lh}px)`, opacity: active < 0 ? 0 : 1, transition: glide(320) }}>
        <rect y={pad} width={w} height={lh} fill="#F5C518" opacity={0.16} />
        <rect y={pad} width={3} height={lh} fill="#F5C518" />
      </g>
      {lines.map((line, i) => (
        <text key={i} x={12} y={pad + i * lh + lh * 0.7} fontFamily={MONO} fontSize={size}>
          <PyLine code={line} />
        </text>
      ))}
    </g>
  );
}

/** Faint dot grid that gives every scene the same drafting-table ground. */
export function DotGrid({ id, color, w, h }: { id: string; color: string; w: number; h: number }) {
  return (
    <>
      <defs>
        <pattern id={id} width={16} height={16} patternUnits="userSpaceOnUse">
          <circle cx={1.5} cy={1.5} r={1.1} fill={color} />
        </pattern>
      </defs>
      <rect width={w} height={h} fill={`url(#${id})`} />
    </>
  );
}
