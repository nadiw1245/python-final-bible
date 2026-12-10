import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const PY_KEYWORDS = new Set([
  'def', 'class', 'return', 'yield', 'if', 'elif', 'else', 'for', 'while', 'in', 'not',
  'and', 'or', 'is', 'import', 'from', 'as', 'try', 'except', 'finally', 'raise', 'with',
  'break', 'continue', 'pass', 'lambda', 'assert', 'async', 'await', 'match', 'case',
  'True', 'False', 'None',
]);

const PY_BUILTINS = new Set([
  'print', 'input', 'int', 'float', 'str', 'bool', 'list', 'dict', 'set', 'tuple',
  'len', 'range', 'sum', 'min', 'max', 'sorted', 'enumerate', 'zip', 'any', 'all',
  'type', 'isinstance', 'open', 'abs', 'round', 'ord', 'chr', 'super', 'next', 'iter',
]);

interface Token {
  text: string;
  cls: string;
}

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  const regex = /(#.*$|"""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|@[A-Za-z_]\w*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/gm;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      tokens.push({ text: line.slice(lastIdx, match.index), cls: 'text-slate-200' });
    }
    const word = match[0];
    let cls = 'text-slate-100';
    if (word.startsWith('#')) {
      cls = 'text-slate-400 italic';
    } else if (word.startsWith('"') || word.startsWith("'") || word.startsWith('f"') || word.startsWith("f'")) {
      cls = 'text-[#4ADE80]';
    } else if (word.startsWith('@')) {
      cls = 'text-[#F5C518] font-bold';
    } else if (/^\d/.test(word)) {
      cls = 'text-[#FBBF24]';
    } else if (PY_KEYWORDS.has(word)) {
      cls = 'text-[#93C5FD] font-bold';
    } else if (PY_BUILTINS.has(word)) {
      cls = 'text-[#67E8F9]';
    }
    tokens.push({ text: word, cls });
    lastIdx = match.index + word.length;
  }

  if (lastIdx < line.length) {
    tokens.push({ text: line.slice(lastIdx), cls: 'text-slate-200' });
  }
  return tokens;
}

export function CodeBlock({ code, title }: { code: string; title?: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  const lines = code.split('\n');

  return (
    <div className="rounded-2xl bg-[#0B1220] text-slate-100 border border-slate-700/80 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-[#141E33] border-b border-slate-700/80">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300/90" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
          {title && <span className="ml-2 text-xs font-bold text-slate-300">{title}</span>}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-[#4ADE80]" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="code-scroll p-4 text-[13.5px] leading-6 font-mono overflow-x-auto">
        {lines.map((line, i) => (
          <div key={i} className="table-row">
            <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs">
              {i + 1}
            </span>
            <span className="table-cell whitespace-pre">
              {tokenizeLine(line).map((t, j) => (
                <span key={j} className={t.cls}>
                  {t.text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </pre>
    </div>
  );
}
